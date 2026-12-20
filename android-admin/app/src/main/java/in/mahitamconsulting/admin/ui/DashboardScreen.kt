package `in`.mahitamconsulting.admin.ui

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.horizontalScroll
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Add
import androidx.compose.material.icons.filled.Call
import androidx.compose.material.icons.filled.CheckCircle
import androidx.compose.material.icons.filled.Delete
import androidx.compose.material.icons.filled.DoneAll
import androidx.compose.material.icons.filled.Logout
import androidx.compose.material.icons.filled.NotificationsActive
import androidx.compose.material.icons.filled.Refresh
import androidx.compose.material.icons.filled.Send
import androidx.compose.material3.AlertDialog
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.FloatingActionButton
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Switch
import androidx.compose.material3.SwitchDefaults
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.material3.TopAppBar
import androidx.compose.material3.TopAppBarDefaults
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateMapOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import `in`.mahitamconsulting.admin.data.AdminTab
import `in`.mahitamconsulting.admin.data.BookingItem
import `in`.mahitamconsulting.admin.data.CarItem
import `in`.mahitamconsulting.admin.data.ContactInquiryItem
import `in`.mahitamconsulting.admin.data.NotificationItem
import `in`.mahitamconsulting.admin.data.SellRequestItem
import `in`.mahitamconsulting.admin.notifications.NotificationHelper

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun DashboardScreen(
    vm: AdminViewModel,
    hasNotificationPermission: Boolean,
    onRequestNotificationPermission: () -> Unit
) {
    val context = LocalContext.current
    var showAddCar by remember { mutableStateOf(false) }
    var previewImage by remember { mutableStateOf<Pair<String, String>?>(null) }
    var deleteConfirmCar by remember { mutableStateOf<CarItem?>(null) }
    val adminNoteMap = remember { mutableStateMapOf<String, String>() }

    Scaffold(
        containerColor = Navy950,
        topBar = {
            TopAppBar(
                colors = TopAppBarDefaults.topAppBarColors(
                    containerColor = Navy900,
                    titleContentColor = TextPrimary
                ),
                title = {
                    Column {
                        Text("MahiTam Admin", fontWeight = FontWeight.ExtraBold, fontSize = 18.sp)
                        Text(vm.adminEmail, color = TextMuted, fontSize = 11.sp)
                    }
                },
                actions = {
                    IconButton(onClick = { vm.refreshAll() }) {
                        Icon(Icons.Default.Refresh, contentDescription = "Refresh", tint = GoldLight)
                    }
                    IconButton(onClick = { vm.logout() }) {
                        Icon(Icons.Default.Logout, contentDescription = "Logout", tint = TextMuted)
                    }
                }
            )
        },
        floatingActionButton = {
            if (vm.activeTab == AdminTab.CARS) {
                FloatingActionButton(
                    onClick = { showAddCar = true },
                    containerColor = GoldMain,
                    contentColor = Navy950
                ) {
                    Icon(Icons.Default.Add, contentDescription = "Add Car")
                }
            }
        }
    ) { padding ->
        Column(
            modifier = Modifier
                .fillMaxSize()
                .padding(padding)
        ) {
            // Live Alerts Banner
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .background(Navy900)
                    .padding(horizontal = 16.dp, vertical = 10.dp),
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.SpaceBetween
            ) {
                Row(
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(8.dp),
                    modifier = Modifier.weight(1f)
                ) {
                    Icon(
                        imageVector = Icons.Default.NotificationsActive,
                        contentDescription = null,
                        tint = if (vm.liveAlertsEnabled) StatusGreen else TextMuted,
                        modifier = Modifier.size(18.dp)
                    )
                    Column {
                        Text(
                            text = "Live Mobile Alerts",
                            color = TextPrimary,
                            fontSize = 13.sp,
                            fontWeight = FontWeight.SemiBold
                        )
                        Text(
                            text = if (!hasNotificationPermission) {
                                "Tap Enable to allow Android notification popups"
                            } else if (vm.liveAlertsEnabled) {
                                "Checking every 25s for new enquiries & sell requests"
                            } else {
                                "Background notifications paused"
                            },
                            color = if (!hasNotificationPermission) StatusAmber else TextMuted,
                            fontSize = 11.sp
                        )
                    }
                }
                if (!hasNotificationPermission) {
                    Button(
                        onClick = onRequestNotificationPermission,
                        colors = ButtonDefaults.buttonColors(containerColor = GoldMain, contentColor = Navy950),
                        contentPadding = PaddingValues(horizontal = 12.dp, vertical = 4.dp)
                    ) {
                        Text("Enable", fontSize = 12.sp, fontWeight = FontWeight.Bold)
                    }
                } else {
                    Switch(
                        checked = vm.liveAlertsEnabled,
                        onCheckedChange = { vm.toggleLiveAlerts(it) },
                        colors = SwitchDefaults.colors(
                            checkedThumbColor = Navy950,
                            checkedTrackColor = GoldMain
                        )
                    )
                }
            }

            // Stats Strip
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .horizontalScroll(rememberScrollState())
                    .padding(horizontal = 14.dp, vertical = 10.dp),
                horizontalArrangement = Arrangement.spacedBy(10.dp)
            ) {
                StatChip("Unread Alerts", vm.unreadCount, StatusRed)
                StatChip("Pending Cars", vm.stats.pendingSellRequests, StatusAmber)
                StatChip("New Contacts", vm.stats.newContactInquiries, StatusBlue)
                StatChip("Booked Cars", vm.stats.bookedCars, GoldLight)
                StatChip("Total Enquiries", vm.stats.totalBookings, StatusGreen)
            }

            // Tab Bar
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .horizontalScroll(rememberScrollState())
                    .padding(horizontal = 14.dp, vertical = 4.dp),
                horizontalArrangement = Arrangement.spacedBy(8.dp)
            ) {
                AdminTab.entries.forEach { tab ->
                    val count = when (tab) {
                        AdminTab.BOOKINGS -> vm.bookings.size
                        AdminTab.SELL_REQUESTS -> vm.sellRequests.size
                        AdminTab.CONTACTS -> vm.contacts.size
                        AdminTab.CARS -> vm.cars.size
                        AdminTab.ALERTS -> vm.unreadCount
                    }
                    val selected = vm.activeTab == tab
                    Box(
                        modifier = Modifier
                            .clip(RoundedCornerShape(10.dp))
                            .background(if (selected) GoldMain else Navy800)
                            .border(
                                1.dp,
                                if (selected) GoldMain else NavyBorder,
                                RoundedCornerShape(10.dp)
                            )
                    ) {
                        TextButton(
                            onClick = { vm.selectTab(tab) },
                            contentPadding = PaddingValues(horizontal = 14.dp, vertical = 6.dp)
                        ) {
                            Text(
                                text = "${tab.label} ($count)",
                                color = if (selected) Navy950 else TextPrimary,
                                fontWeight = if (selected) FontWeight.Bold else FontWeight.Medium,
                                fontSize = 13.sp
                            )
                        }
                    }
                }
            }

            if (vm.errorMessage.isNotBlank()) {
                BannerBox(vm.errorMessage, isError = true, onDismiss = { vm.clearBannerMessages() })
            }
            if (vm.statusMessage.isNotBlank()) {
                BannerBox(vm.statusMessage, isError = false, onDismiss = { vm.clearBannerMessages() })
            }

            if (vm.isLoading && vm.bookings.isEmpty() && vm.sellRequests.isEmpty() && vm.cars.isEmpty()) {
                Box(modifier = Modifier.fillMaxSize(), contentAlignment = Alignment.Center) {
                    CircularProgressIndicator(color = GoldMain)
                }
            } else {
                LazyColumn(
                    modifier = Modifier.fillMaxSize(),
                    contentPadding = PaddingValues(14.dp),
                    verticalArrangement = Arrangement.spacedBy(12.dp)
                ) {
                    when (vm.activeTab) {
                        AdminTab.BOOKINGS -> {
                            if (vm.bookings.isEmpty()) {
                                item { EmptyStateCard("No buyer enquiries or bookings yet.") }
                            } else {
                                items(vm.bookings, key = { it.id }) { booking ->
                                    BookingCard(
                                        booking = booking,
                                        noteValue = adminNoteMap[booking.id] ?: booking.adminNote,
                                        onNoteChange = { adminNoteMap[booking.id] = it },
                                        busy = vm.isActionBusy,
                                        onNotifySeller = {
                                            vm.notifySeller(
                                                booking.id,
                                                adminNoteMap[booking.id] ?: booking.adminNote
                                            )
                                        },
                                        onComplete = { vm.updateBookingStatus(booking.id, "Completed") },
                                        onCancel = { vm.updateBookingStatus(booking.id, "Cancelled") },
                                        onCallBuyer = { dialPhone(context, booking.buyerPhone) },
                                        onWhatsAppBuyer = {
                                            openWhatsApp(
                                                context,
                                                booking.buyerPhone,
                                                "Hello ${booking.buyerName}, this is MahiTam Car Consulting regarding your enquiry for ${booking.carName}."
                                            )
                                        }
                                    )
                                }
                            }
                        }

                        AdminTab.SELL_REQUESTS -> {
                            if (vm.sellRequests.isEmpty()) {
                                item { EmptyStateCard("No car sell requests submitted yet.") }
                            } else {
                                items(vm.sellRequests, key = { it.id }) { req ->
                                    SellRequestCard(
                                        req = req,
                                        apiBaseUrl = vm.apiBaseUrl,
                                        busy = vm.isActionBusy,
                                        onApprove = { vm.approveSellRequest(req.id) },
                                        onReject = { vm.rejectSellRequest(req.id) },
                                        onCallSeller = { dialPhone(context, req.sellerPhone) },
                                        onPreviewPhoto = { title, src -> previewImage = title to src }
                                    )
                                }
                            }
                        }

                        AdminTab.CONTACTS -> {
                            if (vm.contacts.isEmpty()) {
                                item { EmptyStateCard("No consultation / contact forms yet.") }
                            } else {
                                items(vm.contacts, key = { it.id }) { item ->
                                    ContactCard(
                                        item = item,
                                        busy = vm.isActionBusy,
                                        onMarkReviewed = { vm.reviewContact(item.id) },
                                        onCall = { dialPhone(context, item.phone) },
                                        onWhatsApp = {
                                            openWhatsApp(
                                                context,
                                                item.phone,
                                                "Hello ${item.name}, thank you for contacting MahiTam Car Consulting regarding ${item.inquiryType}."
                                            )
                                        }
                                    )
                                }
                            }
                        }

                        AdminTab.CARS -> {
                            item {
                                Button(
                                    onClick = { showAddCar = true },
                                    colors = ButtonDefaults.buttonColors(
                                        containerColor = GoldMain,
                                        contentColor = Navy950
                                    ),
                                    modifier = Modifier.fillMaxWidth()
                                ) {
                                    Icon(Icons.Default.Add, contentDescription = null)
                                    Spacer(Modifier.width(6.dp))
                                    Text("Add New Car Listing", fontWeight = FontWeight.Bold)
                                }
                            }
                            if (vm.cars.isEmpty()) {
                                item { EmptyStateCard("No cars in catalog.") }
                            } else {
                                items(vm.cars, key = { it.id }) { car ->
                                    AdminCarCard(
                                        car = car,
                                        apiBaseUrl = vm.apiBaseUrl,
                                        busy = vm.isActionBusy,
                                        onDelete = { deleteConfirmCar = car }
                                    )
                                }
                            }
                        }

                        AdminTab.ALERTS -> {
                            if (vm.notifications.isNotEmpty() && vm.unreadCount > 0) {
                                item {
                                    OutlinedButton(
                                        onClick = { vm.markAllNotificationsRead() },
                                        enabled = !vm.isActionBusy,
                                        modifier = Modifier.fillMaxWidth()
                                    ) {
                                        Icon(Icons.Default.DoneAll, contentDescription = null, tint = GoldLight)
                                        Spacer(Modifier.width(6.dp))
                                        Text("Mark All Read", color = GoldLight)
                                    }
                                }
                            }
                            if (vm.notifications.isEmpty()) {
                                item { EmptyStateCard("No alerts yet.") }
                            } else {
                                items(vm.notifications, key = { it.id }) { notif ->
                                    AlertCard(
                                        notif = notif,
                                        onMarkRead = { vm.markNotificationRead(notif.id) },
                                        onOpenTarget = {
                                            if (!notif.isRead) vm.markNotificationRead(notif.id)
                                            vm.selectTab(NotificationHelper.targetTabForType(notif.type))
                                        }
                                    )
                                }
                            }
                        }
                    }
                    item { Spacer(Modifier.height(64.dp)) }
                }
            }
        }
    }

    if (showAddCar) {
        AddCarDialog(
            submitting = vm.isActionBusy,
            onDismiss = { showAddCar = false },
            onSubmit = { name, brand, model, year, fuel, trans, price, mileage, color, location, desc, img ->
                vm.addCar(name, brand, model, year, fuel, trans, price, mileage, color, location, desc, img) {
                    showAddCar = false
                }
            }
        )
    }

    previewImage?.let { (title, src) ->
        ImagePreviewDialog(
            title = title,
            source = src,
            apiBaseUrl = vm.apiBaseUrl,
            onDismiss = { previewImage = null }
        )
    }

    deleteConfirmCar?.let { car ->
        AlertDialog(
            onDismissRequest = { deleteConfirmCar = null },
            containerColor = Navy800,
            title = { Text("Remove Car Listing?", color = TextPrimary, fontWeight = FontWeight.Bold) },
            text = { Text("Remove \"${car.name}\" from the website?", color = TextMuted) },
            confirmButton = {
                Button(
                    onClick = {
                        vm.deleteCar(car.id)
                        deleteConfirmCar = null
                    },
                    colors = ButtonDefaults.buttonColors(containerColor = StatusRed, contentColor = Color.White)
                ) {
                    Text("Remove")
                }
            },
            dismissButton = {
                OutlinedButton(onClick = { deleteConfirmCar = null }) {
                    Text("Cancel", color = TextPrimary)
                }
            }
        )
    }
}

@Composable
private fun StatChip(label: String, value: Int, accent: Color) {
    Column(
        modifier = Modifier
            .clip(RoundedCornerShape(12.dp))
            .background(Navy800)
            .border(1.dp, NavyBorder, RoundedCornerShape(12.dp))
            .padding(horizontal = 14.dp, vertical = 10.dp)
    ) {
        Text(label, color = TextMuted, fontSize = 11.sp)
        Text(value.toString(), color = accent, fontSize = 20.sp, fontWeight = FontWeight.ExtraBold)
    }
}

@Composable
private fun BannerBox(message: String, isError: Boolean, onDismiss: () -> Unit) {
    val accent = if (isError) StatusRed else StatusGreen
    Row(
        modifier = Modifier
            .fillMaxWidth()
            .padding(horizontal = 14.dp, vertical = 6.dp)
            .clip(RoundedCornerShape(10.dp))
            .background(accent.copy(alpha = 0.16f))
            .border(1.dp, accent.copy(alpha = 0.45f), RoundedCornerShape(10.dp))
            .padding(horizontal = 12.dp, vertical = 8.dp),
        verticalAlignment = Alignment.CenterVertically,
        horizontalArrangement = Arrangement.SpaceBetween
    ) {
        Text(
            text = message,
            color = TextPrimary,
            fontSize = 12.sp,
            modifier = Modifier.weight(1f)
        )
        TextButton(onClick = onDismiss) {
            Text("OK", color = GoldLight, fontSize = 12.sp)
        }
    }
}

@Composable
private fun EmptyStateCard(text: String) {
    Box(
        modifier = Modifier
            .fillMaxWidth()
            .clip(RoundedCornerShape(14.dp))
            .background(Navy800)
            .border(1.dp, NavyBorder, RoundedCornerShape(14.dp))
            .padding(24.dp),
        contentAlignment = Alignment.Center
    ) {
        Text(text, color = TextMuted, fontSize = 14.sp)
    }
}

@Composable
private fun BookingCard(
    booking: BookingItem,
    noteValue: String,
    onNoteChange: (String) -> Unit,
    busy: Boolean,
    onNotifySeller: () -> Unit,
    onComplete: () -> Unit,
    onCancel: () -> Unit,
    onCallBuyer: () -> Unit,
    onWhatsAppBuyer: () -> Unit
) {
    Column(
        modifier = Modifier
            .fillMaxWidth()
            .clip(RoundedCornerShape(14.dp))
            .background(Navy800)
            .border(1.dp, NavyBorder, RoundedCornerShape(14.dp))
            .padding(14.dp),
        verticalArrangement = Arrangement.spacedBy(8.dp)
    ) {
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically
        ) {
            Text(booking.carName, color = TextPrimary, fontWeight = FontWeight.Bold, fontSize = 16.sp, modifier = Modifier.weight(1f))
            StatusPill(booking.status)
        }
        Text(
            text = "${booking.carFuel} · ${formatInr(booking.carPrice)}",
            color = GoldLight,
            fontWeight = FontWeight.SemiBold,
            fontSize = 13.sp
        )
        Text(
            text = "Buyer: ${booking.buyerName} (${booking.buyerPhone}) · ${booking.buyerAddress}",
            color = TextPrimary,
            fontSize = 13.sp
        )
        if (booking.buyerNote.isNotBlank()) {
            Text("Buyer Note: ${booking.buyerNote}", color = TextMuted, fontSize = 12.sp)
        }
        Text(
            text = "Seller: ${booking.sellerName}${if (booking.sellerPhone.isNotBlank()) " (${booking.sellerPhone})" else ""}",
            color = TextMuted,
            fontSize = 12.sp
        )

        Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
            OutlinedButton(onClick = onCallBuyer, modifier = Modifier.weight(1f)) {
                Icon(Icons.Default.Call, contentDescription = null, tint = GoldLight, modifier = Modifier.size(16.dp))
                Spacer(Modifier.width(4.dp))
                Text("Call Buyer", color = TextPrimary, fontSize = 12.sp)
            }
            OutlinedButton(onClick = onWhatsAppBuyer, modifier = Modifier.weight(1f)) {
                Text("WhatsApp Buyer", color = StatusGreen, fontSize = 12.sp, fontWeight = FontWeight.SemiBold)
            }
        }

        if (booking.status == "Admin Notified" || booking.status == "Booked") {
            OutlinedTextField(
                value = noteValue,
                onValueChange = onNoteChange,
                label = { Text("Note for seller (optional)") },
                singleLine = true,
                modifier = Modifier.fillMaxWidth()
            )
            Button(
                onClick = onNotifySeller,
                enabled = !busy,
                colors = ButtonDefaults.buttonColors(containerColor = GoldMain, contentColor = Navy950),
                modifier = Modifier.fillMaxWidth()
            ) {
                Icon(Icons.Default.Send, contentDescription = null, modifier = Modifier.size(16.dp))
                Spacer(Modifier.width(6.dp))
                Text("Notify Seller", fontWeight = FontWeight.Bold)
            }
        }

        if (booking.status != "Completed" && booking.status != "Cancelled") {
            Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                Button(
                    onClick = onComplete,
                    enabled = !busy,
                    colors = ButtonDefaults.buttonColors(containerColor = StatusGreen, contentColor = Color.White),
                    modifier = Modifier.weight(1f)
                ) {
                    Text("Mark Sold", fontSize = 12.sp, fontWeight = FontWeight.Bold)
                }
                Button(
                    onClick = onCancel,
                    enabled = !busy,
                    colors = ButtonDefaults.buttonColors(containerColor = StatusRed, contentColor = Color.White),
                    modifier = Modifier.weight(1f)
                ) {
                    Text("Cancel", fontSize = 12.sp, fontWeight = FontWeight.Bold)
                }
            }
        }
    }
}

@Composable
private fun SellRequestCard(
    req: SellRequestItem,
    apiBaseUrl: String,
    busy: Boolean,
    onApprove: () -> Unit,
    onReject: () -> Unit,
    onCallSeller: () -> Unit,
    onPreviewPhoto: (title: String, source: String) -> Unit
) {
    Column(
        modifier = Modifier
            .fillMaxWidth()
            .clip(RoundedCornerShape(14.dp))
            .background(Navy800)
            .border(1.dp, NavyBorder, RoundedCornerShape(14.dp))
            .padding(14.dp),
        verticalArrangement = Arrangement.spacedBy(8.dp)
    ) {
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically
        ) {
            Text(req.carName, color = TextPrimary, fontWeight = FontWeight.Bold, fontSize = 16.sp, modifier = Modifier.weight(1f))
            StatusPill(req.status)
        }

        Text(
            text = "${req.brand} ${req.model} · ${req.fuelType} · ${req.transmission} · ${formatInr(req.price)}",
            color = GoldLight,
            fontSize = 13.sp,
            fontWeight = FontWeight.SemiBold
        )
        Text(
            text = "Seller: ${req.sellerName} (${req.sellerPhone}) · ${req.location}",
            color = TextPrimary,
            fontSize = 13.sp
        )
        Text(
            text = "Reg: ${req.vehicleNumber} · ${req.ownerCount} · ${req.kilometersDriven} km",
            color = TextMuted,
            fontSize = 12.sp
        )
        Text(
            text = "Ins: ${req.insuranceValidDate} | FC: ${req.fcValidMonthYear} | PUC: ${req.pollutionValidDate}",
            color = TextMuted,
            fontSize = 12.sp
        )
        if (req.description.isNotBlank()) {
            Text(req.description, color = TextMuted, fontSize = 12.sp)
        }

        Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
            if (req.image.isNotBlank()) {
                VehicleImage(
                    source = req.image,
                    apiBaseUrl = apiBaseUrl,
                    contentDescription = req.carName,
                    modifier = Modifier
                        .weight(1f)
                        .height(92.dp)
                        .clip(RoundedCornerShape(10.dp)),
                    onClick = { onPreviewPhoto("${req.carName} Photo", req.image) }
                )
            }
            if (req.rcBookPhoto.isNotBlank()) {
                VehicleImage(
                    source = req.rcBookPhoto,
                    apiBaseUrl = apiBaseUrl,
                    contentDescription = "RC Book",
                    modifier = Modifier
                        .weight(1f)
                        .height(92.dp)
                        .clip(RoundedCornerShape(10.dp)),
                    onClick = { onPreviewPhoto("${req.carName} RC Book", req.rcBookPhoto) }
                )
            }
        }

        OutlinedButton(onClick = onCallSeller, modifier = Modifier.fillMaxWidth()) {
            Icon(Icons.Default.Call, contentDescription = null, tint = GoldLight, modifier = Modifier.size(16.dp))
            Spacer(Modifier.width(6.dp))
            Text("Call Seller (${req.sellerPhone})", color = TextPrimary, fontSize = 12.sp)
        }

        if (req.status == "Pending") {
            Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                Button(
                    onClick = onApprove,
                    enabled = !busy,
                    colors = ButtonDefaults.buttonColors(containerColor = StatusGreen, contentColor = Color.White),
                    modifier = Modifier.weight(1f)
                ) {
                    Text("Approve & Publish", fontSize = 12.sp, fontWeight = FontWeight.Bold)
                }
                Button(
                    onClick = onReject,
                    enabled = !busy,
                    colors = ButtonDefaults.buttonColors(containerColor = StatusRed, contentColor = Color.White),
                    modifier = Modifier.weight(1f)
                ) {
                    Text("Reject", fontSize = 12.sp, fontWeight = FontWeight.Bold)
                }
            }
        }
    }
}

@Composable
private fun ContactCard(
    item: ContactInquiryItem,
    busy: Boolean,
    onMarkReviewed: () -> Unit,
    onCall: () -> Unit,
    onWhatsApp: () -> Unit
) {
    Column(
        modifier = Modifier
            .fillMaxWidth()
            .clip(RoundedCornerShape(14.dp))
            .background(Navy800)
            .border(1.dp, NavyBorder, RoundedCornerShape(14.dp))
            .padding(14.dp),
        verticalArrangement = Arrangement.spacedBy(8.dp)
    ) {
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically
        ) {
            Text(item.name, color = TextPrimary, fontWeight = FontWeight.Bold, fontSize = 16.sp, modifier = Modifier.weight(1f))
            StatusPill(item.status)
        }
        Text("${item.inquiryType}${if (item.preferredDetails.isNotBlank()) " · ${item.preferredDetails}" else ""}", color = GoldLight, fontSize = 13.sp)
        Text("${item.phone} · ${item.email}", color = TextMuted, fontSize = 12.sp)
        Text(item.message, color = TextPrimary, fontSize = 13.sp)

        Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
            OutlinedButton(onClick = onCall, modifier = Modifier.weight(1f)) {
                Icon(Icons.Default.Call, contentDescription = null, tint = GoldLight, modifier = Modifier.size(16.dp))
                Spacer(Modifier.width(4.dp))
                Text("Call", color = TextPrimary, fontSize = 12.sp)
            }
            OutlinedButton(onClick = onWhatsApp, modifier = Modifier.weight(1f)) {
                Text("WhatsApp", color = StatusGreen, fontSize = 12.sp, fontWeight = FontWeight.SemiBold)
            }
        }

        if (item.status == "New") {
            Button(
                onClick = onMarkReviewed,
                enabled = !busy,
                colors = ButtonDefaults.buttonColors(containerColor = GoldMain, contentColor = Navy950),
                modifier = Modifier.fillMaxWidth()
            ) {
                Icon(Icons.Default.CheckCircle, contentDescription = null, modifier = Modifier.size(16.dp))
                Spacer(Modifier.width(6.dp))
                Text("Mark Reviewed", fontWeight = FontWeight.Bold)
            }
        }
    }
}

@Composable
private fun AdminCarCard(
    car: CarItem,
    apiBaseUrl: String,
    busy: Boolean,
    onDelete: () -> Unit
) {
    Row(
        modifier = Modifier
            .fillMaxWidth()
            .clip(RoundedCornerShape(14.dp))
            .background(Navy800)
            .border(1.dp, NavyBorder, RoundedCornerShape(14.dp))
            .padding(12.dp),
        horizontalArrangement = Arrangement.spacedBy(12.dp),
        verticalAlignment = Alignment.CenterVertically
    ) {
        VehicleImage(
            source = car.image,
            apiBaseUrl = apiBaseUrl,
            contentDescription = car.name,
            modifier = Modifier
                .size(84.dp)
                .clip(RoundedCornerShape(10.dp))
        )
        Column(modifier = Modifier.weight(1f), verticalArrangement = Arrangement.spacedBy(4.dp)) {
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                Text(car.name, color = TextPrimary, fontWeight = FontWeight.Bold, fontSize = 15.sp, modifier = Modifier.weight(1f))
                StatusPill(car.status)
            }
            Text("${car.fuelType} · ${car.transmission} · ${car.location}", color = TextMuted, fontSize = 12.sp)
            Text(formatInr(car.price), color = GoldLight, fontWeight = FontWeight.Bold, fontSize = 14.sp)
            if (car.slug.isNotBlank()) {
                Text("/cars/${car.slug}", color = TextMuted, fontSize = 11.sp)
            }
        }
        IconButton(onClick = onDelete, enabled = !busy) {
            Icon(Icons.Default.Delete, contentDescription = "Remove", tint = StatusRed)
        }
    }
}

@Composable
private fun AlertCard(
    notif: NotificationItem,
    onMarkRead: () -> Unit,
    onOpenTarget: () -> Unit
) {
    Column(
        modifier = Modifier
            .fillMaxWidth()
            .clip(RoundedCornerShape(14.dp))
            .background(if (notif.isRead) Navy800 else GoldMain.copy(alpha = 0.12f))
            .border(
                1.dp,
                if (notif.isRead) NavyBorder else GoldMain.copy(alpha = 0.5f),
                RoundedCornerShape(14.dp)
            )
            .padding(14.dp),
        verticalArrangement = Arrangement.spacedBy(6.dp)
    ) {
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically
        ) {
            Text(notif.title, color = TextPrimary, fontWeight = FontWeight.Bold, fontSize = 14.sp, modifier = Modifier.weight(1f))
            if (!notif.isRead) StatusPill("New")
        }
        Text(notif.message, color = TextMuted, fontSize = 13.sp)
        Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
            Button(
                onClick = onOpenTarget,
                colors = ButtonDefaults.buttonColors(containerColor = GoldMain, contentColor = Navy950)
            ) {
                Text("Open", fontSize = 12.sp, fontWeight = FontWeight.Bold)
            }
            if (!notif.isRead) {
                OutlinedButton(onClick = onMarkRead) {
                    Text("Mark Read", color = TextPrimary, fontSize = 12.sp)
                }
            }
        }
    }
}
