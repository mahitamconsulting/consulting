package `in`.mahitamconsulting.admin.ui

import android.app.Application
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.setValue
import androidx.lifecycle.AndroidViewModel
import androidx.lifecycle.viewModelScope
import `in`.mahitamconsulting.admin.data.AdminPrefs
import `in`.mahitamconsulting.admin.data.AdminStats
import `in`.mahitamconsulting.admin.data.AdminTab
import `in`.mahitamconsulting.admin.data.ApiClient
import `in`.mahitamconsulting.admin.data.ApiException
import `in`.mahitamconsulting.admin.data.BookingItem
import `in`.mahitamconsulting.admin.data.CarItem
import `in`.mahitamconsulting.admin.data.ContactInquiryItem
import `in`.mahitamconsulting.admin.data.NotificationItem
import `in`.mahitamconsulting.admin.data.SellRequestItem
import `in`.mahitamconsulting.admin.notifications.AlertMonitorService
import `in`.mahitamconsulting.admin.notifications.AlertSyncWorker
import `in`.mahitamconsulting.admin.notifications.NotificationHelper
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.launch
import kotlinx.coroutines.withContext

class AdminViewModel(application: Application) : AndroidViewModel(application) {
    private val prefs = AdminPrefs(application)

    var isLoggedIn by mutableStateOf(!prefs.getToken().isNullOrBlank())
        private set
    var adminEmail by mutableStateOf(prefs.getAdminEmail())
        private set
    var apiBaseUrl by mutableStateOf(prefs.getApiUrl())
        private set
    var liveAlertsEnabled by mutableStateOf(prefs.isLiveAlertsEnabled())
        private set

    var activeTab by mutableStateOf(AdminTab.BOOKINGS)
    var isLoading by mutableStateOf(false)
        private set
    var isActionBusy by mutableStateOf(false)
        private set
    var errorMessage by mutableStateOf("")
        private set
    var statusMessage by mutableStateOf("")
        private set

    var stats by mutableStateOf(AdminStats())
        private set
    var bookings by mutableStateOf<List<BookingItem>>(emptyList())
        private set
    var sellRequests by mutableStateOf<List<SellRequestItem>>(emptyList())
        private set
    var contacts by mutableStateOf<List<ContactInquiryItem>>(emptyList())
        private set
    var cars by mutableStateOf<List<CarItem>>(emptyList())
        private set
    var notifications by mutableStateOf<List<NotificationItem>>(emptyList())
        private set
    var unreadCount by mutableStateOf(0)
        private set

    init {
        if (isLoggedIn) {
            syncBackgroundMonitorState()
            refreshAll()
        }
    }

    fun selectTab(tab: AdminTab) {
        activeTab = tab
    }

    fun clearBannerMessages() {
        errorMessage = ""
        statusMessage = ""
    }

    fun login(email: String, password: String, customApiUrl: String) {
        viewModelScope.launch {
            isLoading = true
            errorMessage = ""
            statusMessage = ""
            try {
                prefs.setApiUrl(customApiUrl)
                apiBaseUrl = prefs.getApiUrl()

                val (token, loggedEmail, loggedName) = withContext(Dispatchers.IO) {
                    ApiClient.loginAdmin(apiBaseUrl, email, password)
                }
                prefs.saveSession(token, loggedEmail, loggedName)
                adminEmail = loggedEmail
                isLoggedIn = true
                syncBackgroundMonitorState()
                refreshAll()
            } catch (e: Exception) {
                errorMessage = e.message ?: "Login failed."
            } finally {
                isLoading = false
            }
        }
    }

    fun logout() {
        val ctx = getApplication<Application>()
        AlertMonitorService.stop(ctx)
        AlertSyncWorker.cancel(ctx)
        prefs.clearSession()
        isLoggedIn = false
        adminEmail = ""
        bookings = emptyList()
        sellRequests = emptyList()
        contacts = emptyList()
        cars = emptyList()
        notifications = emptyList()
        unreadCount = 0
        statusMessage = ""
        errorMessage = ""
    }

    fun toggleLiveAlerts(enabled: Boolean) {
        liveAlertsEnabled = enabled
        prefs.setLiveAlertsEnabled(enabled)
        syncBackgroundMonitorState()
        statusMessage = if (enabled) {
            "Live Alerts enabled. You will receive notifications for new enquiries & car requests."
        } else {
            "Live Alerts paused."
        }
    }

    fun syncBackgroundMonitorState() {
        val ctx = getApplication<Application>()
        if (isLoggedIn && liveAlertsEnabled) {
            AlertSyncWorker.schedule(ctx)
            AlertMonitorService.start(ctx)
        } else {
            AlertMonitorService.stop(ctx)
            AlertSyncWorker.cancel(ctx)
        }
    }

    fun refreshAll() {
        val token = prefs.getToken() ?: return
        viewModelScope.launch {
            isLoading = true
            errorMessage = ""
            try {
                val payload = withContext(Dispatchers.IO) {
                    ApiClient.fetchDashboard(prefs.getApiUrl(), token)
                }
                stats = payload.stats
                bookings = payload.bookings
                sellRequests = payload.sellRequests
                contacts = payload.contacts
                cars = payload.cars
                notifications = payload.notifications
                unreadCount = payload.unreadCount
                NotificationHelper.postAlertsForUnseen(getApplication(), payload.notifications)
            } catch (e: ApiException) {
                if (e.statusCode == 401 || e.statusCode == 403) {
                    logout()
                    errorMessage = "Session expired. Please sign in again."
                } else {
                    errorMessage = e.message ?: "Failed to load dashboard."
                }
            } catch (e: Exception) {
                errorMessage = e.message ?: "Network error while contacting server."
            } finally {
                isLoading = false
            }
        }
    }

    private fun runAdminAction(block: suspend (String, String) -> String) {
        val token = prefs.getToken() ?: return
        viewModelScope.launch {
            isActionBusy = true
            errorMessage = ""
            statusMessage = ""
            try {
                val message = withContext(Dispatchers.IO) {
                    block(prefs.getApiUrl(), token)
                }
                statusMessage = message
                refreshAll()
            } catch (e: Exception) {
                errorMessage = e.message ?: "Action failed."
            } finally {
                isActionBusy = false
            }
        }
    }

    fun notifySeller(bookingId: String, adminNote: String) =
        runAdminAction { base, tok -> ApiClient.notifySeller(base, tok, bookingId, adminNote) }

    fun updateBookingStatus(bookingId: String, status: String) =
        runAdminAction { base, tok -> ApiClient.updateBookingStatus(base, tok, bookingId, status) }

    fun approveSellRequest(requestId: String) =
        runAdminAction { base, tok -> ApiClient.approveSellRequest(base, tok, requestId) }

    fun rejectSellRequest(requestId: String) =
        runAdminAction { base, tok -> ApiClient.rejectSellRequest(base, tok, requestId) }

    fun reviewContact(inquiryId: String) =
        runAdminAction { base, tok -> ApiClient.reviewContact(base, tok, inquiryId) }

    fun addCar(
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
        image: String,
        onDone: () -> Unit
    ) {
        val token = prefs.getToken() ?: return
        viewModelScope.launch {
            isActionBusy = true
            errorMessage = ""
            statusMessage = ""
            try {
                val msg = withContext(Dispatchers.IO) {
                    ApiClient.addCar(
                        prefs.getApiUrl(),
                        token,
                        name,
                        brand,
                        model,
                        year,
                        fuelType,
                        transmission,
                        price,
                        mileage,
                        color,
                        location,
                        description,
                        image
                    )
                }
                statusMessage = msg
                onDone()
                refreshAll()
            } catch (e: Exception) {
                errorMessage = e.message ?: "Failed to add car."
            } finally {
                isActionBusy = false
            }
        }
    }

    fun deleteCar(carId: String) =
        runAdminAction { base, tok -> ApiClient.deleteCar(base, tok, carId) }

    fun markNotificationRead(id: String) =
        runAdminAction { base, tok ->
            ApiClient.markNotificationRead(base, tok, id)
            "Marked alert as read."
        }

    fun markAllNotificationsRead() =
        runAdminAction { base, tok ->
            ApiClient.markAllNotificationsRead(base, tok)
            "All alerts marked as read."
        }
}
