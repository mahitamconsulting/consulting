package `in`.mahitamconsulting.admin.notifications

import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import `in`.mahitamconsulting.admin.data.AdminPrefs

class BootReceiver : BroadcastReceiver() {
    override fun onReceive(context: Context, intent: Intent) {
        if (intent.action == Intent.ACTION_BOOT_COMPLETED) {
            val prefs = AdminPrefs(context)
            if (!prefs.getToken().isNullOrBlank() && prefs.isLiveAlertsEnabled()) {
                AlertSyncWorker.schedule(context)
                AlertMonitorService.start(context)
            }
        }
    }
}
