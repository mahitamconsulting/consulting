package `in`.mahitamconsulting.admin.data

import org.json.JSONArray
import org.json.JSONObject
import java.io.BufferedReader
import java.io.InputStreamReader
import java.io.OutputStreamWriter
import java.net.HttpURLConnection
import java.net.URL

class ApiException(val statusCode: Int, message: String) : Exception(message)

object ApiClient {

    private fun normalizeBaseUrl(rawBase: String): String {
        val clean = rawBase.trim().trimEnd('/')
        return if (clean.endsWith("/api")) clean else "$clean/api"
    }

    private fun request(
        baseUrl: String,
        path: String,
        method: String = "GET",
        token: String? = null,
        body: JSONObject? = null
    ): JSONObject {
        val fullUrl = "${normalizeBaseUrl(baseUrl)}$path"
        val conn = (URL(fullUrl).openConnection() as HttpURLConnection).apply {
            requestMethod = method
            connectTimeout = 30_000
            readTimeout = 35_000
            setRequestProperty("Content-Type", "application/json")
            setRequestProperty("Accept", "application/json")
            if (!token.isNullOrBlank()) {
                setRequestProperty("Authorization", "Bearer $token")
            }
            if (body != null) {
                doOutput = true
            }
        }

        try {
            if (body != null) {
                OutputStreamWriter(conn.outputStream, Charsets.UTF_8).use { writer ->
                    writer.write(body.toString())
                    writer.flush()
                }
            }

            val code = conn.responseCode
            val stream = if (code in 200..299) conn.inputStream else (conn.errorStream ?: conn.inputStream)
            val text = stream?.use {
                BufferedReader(InputStreamReader(it, Charsets.UTF_8)).readText()
            }.orEmpty()

            val json = if (text.isNotBlank()) {
                runCatching { JSONObject(text) }.getOrElse { JSONObject() }
            } else {
                JSONObject()
            }

            if (code !in 200..299) {
                val msg = json.optString("message").ifBlank { "Request failed (HTTP $code)" }
                throw ApiException(code, msg)
            }
            return json
        } finally {
            conn.disconnect()
        }
    }

    fun loginAdmin(baseUrl: String, email: String, password: String): Triple<String, String, String> {
        val payload = JSONObject().apply {
            put("email", email.trim())
            put("password", password)
            put("role", "admin")
        }
        val res = request(baseUrl, "/auth/login", method = "POST", body = payload)
        val token = res.optString("token")
        val user = res.optJSONObject("user") ?: JSONObject()
        if (token.isBlank()) throw ApiException(500, "Missing auth token from server")
        return Triple(
            token,
            user.optString("email", email.trim()),
            user.optString("name", "MahiTam Admin")
        )
    }

    fun fetchNotifications(baseUrl: String, token: String): Pair<List<NotificationItem>, Int> {
        val res = request(baseUrl, "/notifications", token = token)
        val list = parseNotifications(res.optJSONArray("notifications"))
        val unread = res.optInt("unreadCount", list.count { !it.isRead })
        return Pair(list, unread)
    }

    fun fetchDashboard(baseUrl: String, token: String): DashboardPayload {
        val statsObj = request(baseUrl, "/admin/stats", token = token).optJSONObject("stats") ?: JSONObject()
        val bookingsRes = request(baseUrl, "/bookings", token = token)
        val sellRes = request(baseUrl, "/sell-requests", token = token)
        val contactsRes = request(baseUrl, "/contacts", token = token)
        val carsRes = request(baseUrl, "/cars", token = token)
        val notifRes = request(baseUrl, "/notifications", token = token)

        val notifications = parseNotifications(notifRes.optJSONArray("notifications"))
        val unreadCount = notifRes.optInt("unreadCount", notifications.count { !it.isRead })

        return DashboardPayload(
            stats = AdminStats(
                pendingSellRequests = statsObj.optInt("pendingSellRequests"),
                newContactInquiries = statsObj.optInt("newContactInquiries"),
                bookedCars = statsObj.optInt("bookedCars"),
                totalBookings = statsObj.optInt("totalBookings"),
                unreadNotifications = statsObj.optInt("unreadNotifications", unreadCount),
                availableCars = statsObj.optInt("availableCars"),
                totalCars = statsObj.optInt("totalCars")
            ),
            bookings = parseBookings(bookingsRes.optJSONArray("bookings")),
            sellRequests = parseSellRequests(sellRes.optJSONArray("sellRequests")),
            contacts = parseContacts(contactsRes.optJSONArray("inquiries")),
            cars = parseCars(carsRes.optJSONArray("cars")),
            notifications = notifications,
            unreadCount = unreadCount
        )
    }

    fun notifySeller(baseUrl: String, token: String, bookingId: String, adminNote: String): String {
        val body = JSONObject().apply { put("adminNote", adminNote.trim()) }
        val res = request(baseUrl, "/bookings/$bookingId/notify-seller", method = "POST", token = token, body = body)
        return res.optString("message", "Seller notified.")
    }

    fun updateBookingStatus(baseUrl: String, token: String, bookingId: String, status: String): String {
        val body = JSONObject().apply { put("status", status) }
        val res = request(baseUrl, "/bookings/$bookingId/status", method = "PATCH", token = token, body = body)
        return res.optString("message", "Booking updated.")
    }

    fun approveSellRequest(baseUrl: String, token: String, requestId: String): String {
        val res = request(baseUrl, "/sell-requests/$requestId/approve", method = "POST", token = token, body = JSONObject())
        return res.optString("message", "Car approved and published.")
    }

    fun rejectSellRequest(baseUrl: String, token: String, requestId: String): String {
        val res = request(baseUrl, "/sell-requests/$requestId/reject", method = "PATCH", token = token, body = JSONObject())
        return res.optString("message", "Sell request rejected.")
    }

    fun reviewContact(baseUrl: String, token: String, inquiryId: String): String {
        val res = request(baseUrl, "/contacts/$inquiryId/review", method = "PATCH", token = token, body = JSONObject())
        return res.optString("message", "Marked as reviewed.")
    }

    fun addCar(
        baseUrl: String,
        token: String,
        name: String,
        brand: String,
        model: String,
        year: Int,
        fuelType: String,
        transmission: String,
        price: Long,
        mileage: Long,
        color: String,
        location: String,
        description: String,
        image: String
    ): String {
        val body = JSONObject().apply {
            put("name", name.trim())
            put("brand", brand.trim())
            put("model", model.trim())
            put("year", year)
            put("fuelType", fuelType)
            put("transmission", transmission)
            put("price", price)
            put("mileage", mileage)
            put("color", color.trim().ifBlank { "Silver" })
            put("location", location.trim().ifBlank { "Tiruppur" })
            put("description", description.trim())
            if (image.isNotBlank()) put("image", image.trim())
        }
        val res = request(baseUrl, "/cars", method = "POST", token = token, body = body)
        val carName = res.optJSONObject("car")?.optString("name").orEmpty()
        return if (carName.isNotBlank()) "\"$carName\" added." else "Car added."
    }

    fun deleteCar(baseUrl: String, token: String, carId: String): String {
        val res = request(baseUrl, "/cars/$carId", method = "DELETE", token = token)
        return res.optString("message", "Car deleted.")
    }

    fun markNotificationRead(baseUrl: String, token: String, notificationId: String) {
        request(baseUrl, "/notifications/$notificationId/read", method = "PATCH", token = token, body = JSONObject())
    }

    fun markAllNotificationsRead(baseUrl: String, token: String) {
        request(baseUrl, "/notifications/read-all", method = "PATCH", token = token, body = JSONObject())
    }

    private fun parseNotifications(arr: JSONArray?): List<NotificationItem> {
        if (arr == null) return emptyList()
        return (0 until arr.length()).map { idx ->
            val o = arr.getJSONObject(idx)
            NotificationItem(
                id = o.optString("_id"),
                type = o.optString("type"),
                title = o.optString("title"),
                message = o.optString("message"),
                isRead = o.optBoolean("isRead", false),
                createdAt = o.optString("createdAt")
            )
        }
    }

    private fun parseBookings(arr: JSONArray?): List<BookingItem> {
        if (arr == null) return emptyList()
        return (0 until arr.length()).map { idx ->
            val o = arr.getJSONObject(idx)
            val car = o.optJSONObject("car") ?: JSONObject()
            val buyer = o.optJSONObject("buyerDetails") ?: JSONObject()
            val sellerInfo = o.optJSONObject("sellerInfo") ?: JSONObject()
            val seller = o.optJSONObject("seller") ?: JSONObject()
            BookingItem(
                id = o.optString("_id"),
                status = o.optString("status"),
                carName = car.optString("name", "Car"),
                carFuel = car.optString("fuelType"),
                carPrice = car.optLong("price", 0),
                carStatus = car.optString("status"),
                buyerName = buyer.optString("fullName"),
                buyerPhone = buyer.optString("phone"),
                buyerAddress = buyer.optString("address"),
                buyerNote = o.optString("buyerNote"),
                sellerName = sellerInfo.optString("name").ifBlank { seller.optString("name", "Seller") },
                sellerPhone = sellerInfo.optString("phone").ifBlank { seller.optString("phone") },
                adminNote = o.optString("adminNote"),
                createdAt = o.optString("createdAt")
            )
        }
    }

    private fun parseSellRequests(arr: JSONArray?): List<SellRequestItem> {
        if (arr == null) return emptyList()
        return (0 until arr.length()).map { idx ->
            val o = arr.getJSONObject(idx)
            val imagesArr = o.optJSONArray("images")
            val firstImage = o.optString("image").ifBlank {
                if (imagesArr != null && imagesArr.length() > 0) imagesArr.optString(0) else ""
            }
            SellRequestItem(
                id = o.optString("_id"),
                sellerName = o.optString("sellerName"),
                sellerPhone = o.optString("sellerPhone"),
                sellerEmail = o.optString("sellerEmail"),
                carName = o.optString("carName"),
                brand = o.optString("brand"),
                model = o.optString("model"),
                fuelType = o.optString("fuelType"),
                transmission = o.optString("transmission"),
                price = o.optLong("price", 0),
                kilometersDriven = o.optLong("kilometersDriven", 0),
                ownerCount = o.optString("ownerCount"),
                vehicleNumber = o.optString("vehicleNumber"),
                insuranceValidDate = o.optString("insuranceValidDate"),
                fcValidMonthYear = o.optString("fcValidMonthYear"),
                pollutionValidDate = o.optString("pollutionValidDate"),
                color = o.optString("color"),
                location = o.optString("location"),
                description = o.optString("description"),
                status = o.optString("status"),
                image = firstImage,
                rcBookPhoto = o.optString("rcBookPhoto"),
                createdAt = o.optString("createdAt")
            )
        }
    }

    private fun parseContacts(arr: JSONArray?): List<ContactInquiryItem> {
        if (arr == null) return emptyList()
        return (0 until arr.length()).map { idx ->
            val o = arr.getJSONObject(idx)
            ContactInquiryItem(
                id = o.optString("_id"),
                name = o.optString("name"),
                phone = o.optString("phone"),
                email = o.optString("email"),
                inquiryType = o.optString("inquiryType"),
                preferredDetails = o.optString("preferredDetails"),
                message = o.optString("message"),
                status = o.optString("status"),
                createdAt = o.optString("createdAt")
            )
        }
    }

    private fun parseCars(arr: JSONArray?): List<CarItem> {
        if (arr == null) return emptyList()
        return (0 until arr.length()).map { idx ->
            val o = arr.getJSONObject(idx)
            val sellerInfo = o.optJSONObject("sellerInfo") ?: JSONObject()
            val seller = o.optJSONObject("seller") ?: JSONObject()
            CarItem(
                id = o.optString("_id"),
                name = o.optString("name"),
                brand = o.optString("brand"),
                model = o.optString("model"),
                year = if (o.has("year") && !o.isNull("year")) o.optInt("year") else null,
                fuelType = o.optString("fuelType"),
                transmission = o.optString("transmission"),
                price = o.optLong("price", 0),
                kilometersDriven = o.optLong("kilometersDriven", o.optLong("mileage", 0)),
                location = o.optString("location"),
                color = o.optString("color"),
                description = o.optString("description"),
                status = o.optString("status"),
                slug = o.optString("slug"),
                image = o.optString("image"),
                sellerName = sellerInfo.optString("name").ifBlank { seller.optString("name", "MahiTam") }
            )
        }
    }
}
