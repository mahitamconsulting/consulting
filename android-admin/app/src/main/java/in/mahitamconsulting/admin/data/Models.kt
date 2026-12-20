package `in`.mahitamconsulting.admin.data

enum class AdminTab(val label: String) {
    BOOKINGS("Enquiries"),
    SELL_REQUESTS("Sell Requests"),
    CONTACTS("Contacts"),
    CARS("Cars"),
    ALERTS("Alerts")
}

data class AdminStats(
    val pendingSellRequests: Int = 0,
    val newContactInquiries: Int = 0,
    val bookedCars: Int = 0,
    val totalBookings: Int = 0,
    val unreadNotifications: Int = 0,
    val availableCars: Int = 0,
    val totalCars: Int = 0
)

data class CarItem(
    val id: String,
    val name: String,
    val brand: String,
    val model: String,
    val year: Int?,
    val fuelType: String,
    val transmission: String,
    val price: Long,
    val kilometersDriven: Long,
    val location: String,
    val color: String,
    val description: String,
    val status: String,
    val slug: String,
    val image: String,
    val sellerName: String
)

data class SellRequestItem(
    val id: String,
    val sellerName: String,
    val sellerPhone: String,
    val sellerEmail: String,
    val carName: String,
    val brand: String,
    val model: String,
    val fuelType: String,
    val transmission: String,
    val price: Long,
    val kilometersDriven: Long,
    val ownerCount: String,
    val vehicleNumber: String,
    val insuranceValidDate: String,
    val fcValidMonthYear: String,
    val pollutionValidDate: String,
    val color: String,
    val location: String,
    val description: String,
    val status: String,
    val image: String,
    val rcBookPhoto: String,
    val createdAt: String
)

data class BookingItem(
    val id: String,
    val status: String,
    val carName: String,
    val carFuel: String,
    val carPrice: Long,
    val carStatus: String,
    val buyerName: String,
    val buyerPhone: String,
    val buyerAddress: String,
    val buyerNote: String,
    val sellerName: String,
    val sellerPhone: String,
    val adminNote: String,
    val createdAt: String
)

data class ContactInquiryItem(
    val id: String,
    val name: String,
    val phone: String,
    val email: String,
    val inquiryType: String,
    val preferredDetails: String,
    val message: String,
    val status: String,
    val createdAt: String
)

data class NotificationItem(
    val id: String,
    val type: String,
    val title: String,
    val message: String,
    val isRead: Boolean,
    val createdAt: String
)

data class DashboardPayload(
    val stats: AdminStats,
    val bookings: List<BookingItem>,
    val sellRequests: List<SellRequestItem>,
    val contacts: List<ContactInquiryItem>,
    val cars: List<CarItem>,
    val notifications: List<NotificationItem>,
    val unreadCount: Int
)
