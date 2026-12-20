package `in`.mahitamconsulting.admin.data

import android.content.Context

class AdminPrefs(context: Context) {
    private val prefs = context.getSharedPreferences("mahitam_admin_prefs", Context.MODE_PRIVATE)

    companion object {
        const val DEFAULT_API_URL = "https://consulting-d0pm.onrender.com/api"
        private const val KEY_TOKEN = "token"
        private const val KEY_EMAIL = "email"
        private const val KEY_NAME = "name"
        private const val KEY_API_URL = "api_url"
        private const val KEY_LIVE_ALERTS = "live_alerts"
        private const val KEY_SEEN_IDS = "seen_notification_ids"
    }

    fun getToken(): String? = prefs.getString(KEY_TOKEN, null)

    fun saveSession(token: String, email: String, name: String) {
        prefs.edit()
            .putString(KEY_TOKEN, token)
            .putString(KEY_EMAIL, email)
            .putString(KEY_NAME, name)
            .apply()
    }

    fun clearSession() {
        prefs.edit()
            .remove(KEY_TOKEN)
            .remove(KEY_EMAIL)
            .remove(KEY_NAME)
            .remove(KEY_SEEN_IDS)
            .apply()
    }

    fun getAdminEmail(): String = prefs.getString(KEY_EMAIL, "") ?: ""
    fun getAdminName(): String = prefs.getString(KEY_NAME, "MahiTam Admin") ?: "MahiTam Admin"

    fun getApiUrl(): String {
        val saved = prefs.getString(KEY_API_URL, DEFAULT_API_URL)?.trim().orEmpty()
        return if (saved.isBlank()) DEFAULT_API_URL else saved.trimEnd('/')
    }

    fun setApiUrl(url: String) {
        val clean = url.trim().trimEnd('/').ifBlank { DEFAULT_API_URL }
        prefs.edit().putString(KEY_API_URL, clean).apply()
    }

    fun isLiveAlertsEnabled(): Boolean = prefs.getBoolean(KEY_LIVE_ALERTS, true)

    fun setLiveAlertsEnabled(enabled: Boolean) {
        prefs.edit().putBoolean(KEY_LIVE_ALERTS, enabled).apply()
    }

    fun getSeenNotificationIds(): Set<String> {
        return prefs.getStringSet(KEY_SEEN_IDS, emptySet())?.toSet() ?: emptySet()
    }

    fun markNotificationIdsSeen(ids: Collection<String>) {
        if (ids.isEmpty()) return
        val merged = (getSeenNotificationIds() + ids).toList().takeLast(200).toSet()
        prefs.edit().putStringSet(KEY_SEEN_IDS, merged).apply()
    }
}
