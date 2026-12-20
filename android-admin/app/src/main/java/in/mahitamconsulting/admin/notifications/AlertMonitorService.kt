package `in`.mahitamconsulting.admin.notifications

import android.app.PendingIntent
import android.app.Service
import android.content.Context
import android.content.Intent
import android.os.IBinder
import androidx.core.app.NotificationCompat
import androidx.core.content.ContextCompat
import `in`.mahitamconsulting.admin.MainActivity
import `in`.mahitamconsulting.admin.R
import `in`.mahitamconsulting.admin.data.AdminPrefs
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.Job
import kotlinx.coroutines.SupervisorJob
import kotlinx.coroutines.cancel
import kotlinx.coroutines.delay
import kotlinx.coroutines.isActive
import kotlinx.coroutines.launch

class AlertMonitorService : Service() {
    private val serviceScope = CoroutineScope(SupervisorJob() + Dispatchers.IO)
    private var loopJob: Job? = null

    companion object {
        private const val FOREGROUND_ID = 1001
        private const val POLL_INTERVAL_MS = 25_000L

        fun start(context: Context) {
            val prefs = AdminPrefs(context)
            if (prefs.getToken().isNullOrBlank() || !prefs.isLiveAlertsEnabled()) return
            val intent = Intent(context, AlertMonitorService::class.java)
            ContextCompat.startForegroundService(context, intent)
        }

        fun stop(context: Context) {
            context.stopService(Intent(context, AlertMonitorService::class.java))
        }
    }

    override fun onBind(intent: Intent?): IBinder? = null

    override fun onCreate() {
        super.onCreate()
        NotificationHelper.ensureChannels(this)

        val openIntent = Intent(this, MainActivity::class.java).apply {
            flags = Intent.FLAG_ACTIVITY_SINGLE_TOP or Intent.FLAG_ACTIVITY_CLEAR_TOP
        }
        val pending = PendingIntent.getActivity(
            this,
            FOREGROUND_ID,
            openIntent,
            PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
        )

        val ongoing = NotificationCompat.Builder(this, NotificationHelper.CHANNEL_MONITOR)
            .setSmallIcon(R.drawable.ic_launcher_mahitam)
            .setContentTitle("MahiTam Admin Live Alerts")
            .setContentText("Listening for enquiries, bookings & new car requests")
            .setOngoing(true)
            .setSilent(true)
            .setContentIntent(pending)
            .build()

        startForeground(FOREGROUND_ID, ongoing)
    }

    override fun onStartCommand(intent: Intent?, flags: Int, startId: Int): Int {
        if (loopJob?.isActive != true) {
            loopJob = serviceScope.launch {
                while (isActive) {
                    val prefs = AdminPrefs(applicationContext)
                    if (prefs.getToken().isNullOrBlank() || !prefs.isLiveAlertsEnabled()) {
                        stopSelf()
                        break
                    }
                    val keepGoing = NotificationHelper.pollAndNotify(applicationContext)
                    if (!keepGoing) {
                        stopSelf()
                        break
                    }
                    delay(POLL_INTERVAL_MS)
                }
            }
        }
        return START_STICKY
    }

    override fun onDestroy() {
        serviceScope.cancel()
        super.onDestroy()
    }
}
