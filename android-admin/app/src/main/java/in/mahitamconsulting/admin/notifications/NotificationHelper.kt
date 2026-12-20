package `in`.mahitamconsulting.admin.notifications

import android.Manifest
import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.PendingIntent
import android.content.Context
import android.content.Intent
import android.content.pm.PackageManager
import android.os.Build
import androidx.core.app.NotificationCompat
import androidx.core.app.NotificationManagerCompat
import androidx.core.content.ContextCompat
import `in`.mahitamconsulting.admin.MainActivity
import `in`.mahitamconsulting.admin.R
import `in`.mahitamconsulting.admin.data.AdminPrefs
import `in`.mahitamconsulting.admin.data.AdminTab
import `in`.mahitamconsulting.admin.data.ApiClient
import `in`.mahitamconsulting.admin.data.ApiException
import `in`.mahitamconsulting.admin.data.NotificationItem

object NotificationHelper {
    const val CHANNEL_ALERTS = "mahitam_alerts"
    const val CHANNEL_MONITOR = "mahitam_monitor"
    const val EXTRA_OPEN_TAB = "open_tab"

    fun ensureChannels(context: Context) {
        val manager = context.getSystemService(Context.NOTIFICATION_SERVICE) as NotificationManager

        val alertsChannel = NotificationChannel(
            CHANNEL_ALERTS,
            "Enquiries & Car Requests",
            NotificationManager.IMPORTANCE_HIGH
        ).apply {
            description = "Alerts when a buyer sends an enquiry, booking, or a seller submits a car."
            enableVibration(true)
        }

        val monitorChannel = NotificationChannel(
            CHANNEL_MONITOR,
            "Live Alert Connection",
            NotificationManager.IMPORTANCE_LOW
        ).apply {
            description = "Keeps MahiTam Admin listening for new enquiries in the background."
            setShowBadge(false)
        }

        manager.createNotificationChannel(alertsChannel)
        manager.createNotificationChannel(monitorChannel)
    }

    fun targetTabForType(type: String): AdminTab {
        return when (type) {
            "CAR_BOOKED" -> AdminTab.BOOKINGS
            "SELL_REQUEST" -> AdminTab.SELL_REQUESTS
            "CONTACT_INQUIRY" -> AdminTab.CONTACTS
            else -> AdminTab.ALERTS
        }
    }

    fun canPostNotifications(context: Context): Boolean {
        return if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
            ContextCompat.checkSelfPermission(
                context,
                Manifest.permission.POST_NOTIFICATIONS
            ) == PackageManager.PERMISSION_GRANTED
        } else {
            true
        }
    }

    fun postAlertsForUnseen(context: Context, notifications: List<NotificationItem>) {
        ensureChannels(context)
        val prefs = AdminPrefs(context)
        val seen = prefs.getSeenNotificationIds()
        val unreadNew = notifications.filter { !it.isRead && !seen.contains(it.id) }
        if (unreadNew.isEmpty()) return

        if (canPostNotifications(context)) {
            val nm = NotificationManagerCompat.from(context)
            unreadNew.take(5).forEach { item ->
                val tab = targetTabForType(item.type)
                val intent = Intent(context, MainActivity::class.java).apply {
                    flags = Intent.FLAG_ACTIVITY_SINGLE_TOP or Intent.FLAG_ACTIVITY_CLEAR_TOP
                    putExtra(EXTRA_OPEN_TAB, tab.name)
                }
                val pendingIntent = PendingIntent.getActivity(
                    context,
                    item.id.hashCode(),
                    intent,
                    PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
                )

                val notif = NotificationCompat.Builder(context, CHANNEL_ALERTS)
                    .setSmallIcon(R.drawable.ic_launcher_mahitam)
                    .setContentTitle(item.title.ifBlank { "New MahiTam Alert" })
                    .setContentText(item.message)
                    .setStyle(NotificationCompat.BigTextStyle().bigText(item.message))
                    .setPriority(NotificationCompat.PRIORITY_HIGH)
                    .setAutoCancel(true)
                    .setContentIntent(pendingIntent)
                    .build()

                nm.notify(item.id.hashCode(), notif)
            }
        }

        prefs.markNotificationIdsSeen(unreadNew.map { it.id })
    }

    fun pollAndNotify(context: Context): Boolean {
        val prefs = AdminPrefs(context)
        val token = prefs.getToken() ?: return false
        return try {
            val (list, _) = ApiClient.fetchNotifications(prefs.getApiUrl(), token)
            postAlertsForUnseen(context, list)
            true
        } catch (e: ApiException) {
            if (e.statusCode == 401 || e.statusCode == 403) {
                prefs.clearSession()
                false
            } else {
                true
            }
        } catch (_: Exception) {
            true
        }
    }
}
