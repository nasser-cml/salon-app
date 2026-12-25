package com.salonapp.mobile

import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Typography
import androidx.compose.material3.darkColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.Font
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight

/** Couleurs relevées sur le logo Chafa's Golden Hand. */
val Or = Color(0xFFD9B56C)
val OrSombre = Color(0xFF6E5427)
private val Encre = Color(0xFF161210)
private val Creme = Color(0xFFF6EBD8)
private val Sable = Color(0xFFC9B99F)

private val Couleurs = darkColorScheme(
    primary = Or,
    onPrimary = Color(0xFF1C1405),
    primaryContainer = Encre,
    onPrimaryContainer = Creme,
    secondary = Or,
    onSecondary = Color(0xFF1C1405),
    secondaryContainer = Color(0xFF3A2C13),
    onSecondaryContainer = Or,
    background = Color.Black,
    onBackground = Creme,
    surface = Color.Black,
    onSurface = Creme,
    onSurfaceVariant = Sable,
    surfaceContainer = Encre,
    surfaceContainerHigh = Encre,
    surfaceContainerHighest = Encre,
    outline = OrSombre,
)

private val Titres = FontFamily(Font(R.font.cormorant_bold, FontWeight.Bold))

private val Textes = Typography().run {
    copy(
        headlineLarge = headlineLarge.copy(fontFamily = Titres, fontWeight = FontWeight.Bold),
        headlineSmall = headlineSmall.copy(fontFamily = Titres, fontWeight = FontWeight.Bold),
    )
}

@Composable
fun SalonTheme(contenu: @Composable () -> Unit) {
    MaterialTheme(colorScheme = Couleurs, typography = Textes, content = contenu)
}
