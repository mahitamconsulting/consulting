package `in`.mahitamconsulting.admin

import android.Manifest
import android.content.Intent
import android.os.Build
import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.activity.result.contract.ActivityResultContracts
import androidx.activity.viewModels
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.setValue
import `in`.mahitamconsulting.admin.data.AdminTab
import `in`.mahitamconsulting.admin.notifications.NotificationHelper
import `in`.mahitamconsulting.admin.ui.AdminViewModel
import `in`.mahitamconsulting.admin.ui.DashboardScreen
import `in`.mahitamconsulting.admin.ui.LoginScreen
import `in`.mahitamconsulting.admin.ui.MahiTamAdminTheme

class MainActivity : ComponentActivity() {
    private val viewModel: AdminViewModel by viewModels()
    private var hasNotificationPermission by mutableStateOf(true)

    private val requestPermissionLauncher = registerForActivityResult(
        ActivityResultContracts.RequestPermission()
    ) { granted ->
        hasNotificationPermission = granted
        if (granted) {
            viewModel.syncBackgroundMonitorState()
        }
    }

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        NotificationHelper.ensureChannels(this)
        hasNotificationPermission = NotificationHelper.canPostNotifications(this)
        handleOpenTabIntent(intent)

        if (!hasNotificationPermission && Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
            requestPermissionLauncher.launch(Manifest.permission.POST_NOTIFICATIONS)
        }

        setContent {
            MahiTamAdminTheme {
                if (!viewModel.isLoggedIn) {
                    LoginScreen(
                        defaultApiUrl = viewModel.apiBaseUrl,
                        isLoading = viewModel.isLoading,
                        errorMessage = viewModel.errorMessage,
                        onLogin = { email, password, url ->
                            viewModel.login(email, password, url)
                        }
                    )
                } else {
                    DashboardScreen(
                        vm = viewModel,
                        hasNotificationPermission = hasNotificationPermission,
                        onRequestNotificationPermission = {
                            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
                                requestPermissionLauncher.launch(Manifest.permission.POST_NOTIFICATIONS)
                            }
                        }
                    )
                }
            }
        }
    }

    override fun onNewIntent(intent: Intent) {
        super.onNewIntent(intent)
        setIntent(intent)
        handleOpenTabIntent(intent)
        if (viewModel.isLoggedIn) {
            viewModel.refreshAll()
        }
    }

    override fun onResume() {
        super.onResume()
        hasNotificationPermission = NotificationHelper.canPostNotifications(this)
        if (viewModel.isLoggedIn) {
            viewModel.refreshAll()
        }
    }

    private fun handleOpenTabIntent(intent: Intent?) {
        val tabName = intent?.getStringExtra(NotificationHelper.EXTRA_OPEN_TAB) ?: return
        runCatching { AdminTab.valueOf(tabName) }.getOrNull()?.let { tab ->
            viewModel.selectTab(tab)
        }
    }
}
