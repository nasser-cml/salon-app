package com.salonapp.mobile

import android.graphics.Color
import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.SystemBarStyle
import androidx.activity.compose.BackHandler
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.consumeWindowInsets
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.DateRange
import androidx.compose.material.icons.filled.Favorite
import androidx.compose.material.icons.filled.Home
import androidx.compose.material.icons.filled.Person
import androidx.compose.material.icons.filled.Place
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.NavigationBar
import androidx.compose.material3.NavigationBarItem
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.unit.dp
import androidx.lifecycle.viewmodel.compose.viewModel

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        Base.demarrer(this)
        val barres = SystemBarStyle.dark(Color.TRANSPARENT)
        enableEdgeToEdge(statusBarStyle = barres, navigationBarStyle = barres)
        setContent { SalonTheme { Application() } }
    }
}

/** Les cinq onglets de l'espace cliente. */
private enum class Onglet(
    val menu: String,
    val titre: String,
    val texte: String,
    val icone: ImageVector,
) {
    ACCUEIL("Accueil", "Accueil", "", Icons.Filled.Home),
    MODELES("Modèles", "Nos modèles", "Les photos, les prix et les durées seront ajoutés par la propriétaire.", Icons.Filled.Favorite),
    RENDEZ_VOUS("Agenda", "Mes rendez-vous", "La réservation arrive dans une prochaine version. Vous pouvez déjà créer votre compte dans Profil.", Icons.Filled.DateRange),
    CONTACT("Contact", "Nous trouver", "L'adresse, les horaires et le numéro WhatsApp du salon seront affichés ici.", Icons.Filled.Place),
    PROFIL("Profil", "Mon profil", "", Icons.Filled.Person),
}

@Composable
private fun Application(compte: CompteModele = viewModel()) {
    var actif by rememberSaveable { mutableStateOf(Onglet.ACCUEIL) }
    BackHandler(enabled = actif != Onglet.ACCUEIL) { actif = Onglet.ACCUEIL }

    Scaffold(
        bottomBar = {
            NavigationBar {
                Onglet.entries.forEach { onglet ->
                    NavigationBarItem(
                        selected = onglet == actif,
                        onClick = { actif = onglet },
                        icon = { Icon(onglet.icone, contentDescription = null) },
                        label = { Text(onglet.menu, maxLines = 1) },
                    )
                }
            }
        },
    ) { marges ->
        if (actif == Onglet.ACCUEIL) {
            Accueil(
                voirModeles = { actif = Onglet.MODELES },
                prendreRendezVous = { actif = Onglet.RENDEZ_VOUS },
                modifier = Modifier.padding(marges),
            )
            return@Scaffold
        }
        if (actif == Onglet.PROFIL) {
            Profil(compte, Modifier.padding(marges).consumeWindowInsets(marges))
            return@Scaffold
        }
        Column(
            modifier = Modifier
                .fillMaxSize()
                .padding(marges)
                .verticalScroll(rememberScrollState())
                .padding(24.dp),
            verticalArrangement = Arrangement.spacedBy(20.dp),
        ) {
            Text(
                actif.titre,
                style = MaterialTheme.typography.headlineLarge,
                color = MaterialTheme.colorScheme.primary,
            )
            Card(
                modifier = Modifier.fillMaxWidth(),
                colors = CardDefaults.cardColors(
                    containerColor = MaterialTheme.colorScheme.primaryContainer,
                ),
            ) {
                Text(
                    actif.texte,
                    modifier = Modifier.padding(20.dp),
                    style = MaterialTheme.typography.bodyLarge,
                )
            }
            Text(
                "Version d'essai ${BuildConfig.VERSION_NAME}",
                style = MaterialTheme.typography.bodySmall,
            )
        }
    }
}
