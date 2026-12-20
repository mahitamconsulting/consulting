package `in`.mahitamconsulting.admin.ui

import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.darkColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.ui.graphics.Color

val Navy950 = Color(0xFF050811)
val Navy900 = Color(0xFF0A0F1E)
val Navy800 = Color(0xFF11192E)
val NavyBorder = Color(0xFF23304F)
val GoldMain = Color(0xFFD4A843)
val GoldLight = Color(0xFFF0C96D)
val TextPrimary = Color(0xFFF8FAFC)
val TextMuted = Color(0xFF94A3B8)
val StatusGreen = Color(0xFF22C55E)
val StatusAmber = Color(0xFFF59E0B)
val StatusRed = Color(0xFFEF4444)
val StatusBlue = Color(0xFF3B82F6)

private val MahiTamColorScheme = darkColorScheme(
    primary = GoldMain,
    onPrimary = Navy950,
    secondary = GoldLight,
    onSecondary = Navy950,
    background = Navy950,
    onBackground = TextPrimary,
    surface = Navy800,
    onSurface = TextPrimary,
    surfaceVariant = Navy900,
    onSurfaceVariant = TextMuted,
    outline = NavyBorder,
    error = StatusRed,
    onError = Color.White
)

@Composable
fun MahiTamAdminTheme(content: @Composable () -> Unit) {
    MaterialTheme(
        colorScheme = MahiTamColorScheme,
        content = content
    )
}
