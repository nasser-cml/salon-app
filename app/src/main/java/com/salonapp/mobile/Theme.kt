package com.salonapp.mobile

import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.lightColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.ui.graphics.Color

/** Couleurs provisoires, à remplacer par celles du salon. */
private val Prune = Color(0xFF5B2245)
private val RosePoudre = Color(0xFFF3DDE0)
private val OrMat = Color(0xFFB8893B)
private val Ivoire = Color(0xFFFBF7F4)
private val Brun = Color(0xFF2B1B24)

private val Couleurs = lightColorScheme(
    primary = Prune,
    onPrimary = Color.White,
    primaryContainer = RosePoudre,
    onPrimaryContainer = Prune,
    secondary = OrMat,
    onSecondary = Color.White,
    secondaryContainer = RosePoudre,
    onSecondaryContainer = Prune,
    background = Ivoire,
    onBackground = Brun,
    surface = Ivoire,
    onSurface = Brun,
    surfaceContainer = Color.White,
)

@Composable
fun SalonTheme(contenu: @Composable () -> Unit) {
    MaterialTheme(colorScheme = Couleurs, content = contenu)
}
