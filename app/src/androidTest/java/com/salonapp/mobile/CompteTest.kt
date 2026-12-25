package com.salonapp.mobile

import android.graphics.Bitmap
import androidx.compose.ui.test.ExperimentalTestApi
import androidx.compose.ui.test.hasTestTag
import androidx.compose.ui.test.hasText
import androidx.compose.ui.test.junit4.createAndroidComposeRule
import androidx.compose.ui.test.onNodeWithTag
import androidx.compose.ui.test.onNodeWithText
import androidx.compose.ui.test.performClick
import androidx.compose.ui.test.performScrollTo
import androidx.compose.ui.test.performTextInput
import androidx.compose.ui.test.performTextReplacement
import androidx.test.platform.app.InstrumentationRegistry
import org.junit.Rule
import org.junit.Test
import org.junit.rules.ExternalResource
import java.io.File

/** Parcours complet sur une base Firebase locale : aucun compte réel n'est créé. */
@OptIn(ExperimentalTestApi::class)
class CompteTest {
    private val contexte get() = InstrumentationRegistry.getInstrumentation().targetContext

    @get:Rule(order = 0)
    val baseLocale = object : ExternalResource() {
        override fun before() {
            Base.demarrer(contexte)
            Base.auth.useEmulator("10.0.2.2", 9099)
            Base.donnees.useEmulator("10.0.2.2", 8080)
            Base.auth.signOut()
        }
    }

    @get:Rule(order = 1)
    val ecran = createAndroidComposeRule<MainActivity>()

    @Test
    fun inscriptionDeconnexionConnexion() {
        ecran.onNodeWithText("Profil").performClick()
        ecran.waitUntilAtLeastOneExists(hasTestTag("changer"), 20_000)
        ecran.onNodeWithTag("changer").performScrollTo().performClick()
        saisir("prenom", "Aïcha")
        saisir("nom", "Essai")
        saisir("numero", "90 00 00 01")
        saisir("motDePasse", "secret-essai")
        ecran.onNodeWithTag("envoyer").performScrollTo().performClick()
        attendre("Bonjour Aïcha")
        attendre("+227 90 00 00 01")
        attendre("Inscrite le")
        photographier()

        ecran.onNodeWithText("Modifier mon nom").performScrollTo().performClick()
        ecran.onNodeWithTag("prenom").performTextReplacement("Fati")
        ecran.onNodeWithTag("envoyer").performScrollTo().performClick()
        attendre("Bonjour Fati")

        ecran.waitUntilAtLeastOneExists(hasTestTag("deconnexion"), 30_000)
        ecran.onNodeWithTag("deconnexion").performScrollTo().performClick()
        ecran.waitUntilAtLeastOneExists(hasTestTag("numero"), 20_000)
        saisir("numero", "+22790000001")
        saisir("motDePasse", "mauvais-mot")
        ecran.onNodeWithTag("envoyer").performScrollTo().performClick()
        attendre("Numéro ou mot de passe incorrect.")
        ecran.onNodeWithTag("motDePasse").performTextReplacement("secret-essai")
        ecran.onNodeWithTag("envoyer").performScrollTo().performClick()
        attendre("Bonjour Fati")
    }

    private fun saisir(repere: String, texte: String) =
        ecran.onNodeWithTag(repere).performScrollTo().performTextInput(texte)

    private fun attendre(texte: String) = ecran.waitUntilAtLeastOneExists(hasText(texte), 30_000)

    private fun photographier() {
        ecran.waitForIdle()
        Thread.sleep(1_000)
        val image = InstrumentationRegistry.getInstrumentation().uiAutomation.takeScreenshot()
        File(contexte.filesDir, "connectee.png").outputStream().use {
            image.compress(Bitmap.CompressFormat.PNG, 100, it)
        }
    }
}
