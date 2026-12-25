package com.salonapp.mobile

import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.setValue
import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import com.google.firebase.FirebaseNetworkException
import com.google.firebase.FirebaseTooManyRequestsException
import com.google.firebase.auth.FirebaseAuth
import com.google.firebase.auth.FirebaseAuthInvalidCredentialsException
import com.google.firebase.auth.FirebaseAuthInvalidUserException
import com.google.firebase.auth.FirebaseAuthUserCollisionException
import com.google.firebase.auth.FirebaseAuthWeakPasswordException
import com.google.firebase.firestore.DocumentSnapshot
import com.google.firebase.firestore.FieldValue
import com.google.firebase.firestore.ListenerRegistration
import kotlinx.coroutines.CancellationException
import kotlinx.coroutines.TimeoutCancellationException
import kotlinx.coroutines.launch
import kotlinx.coroutines.tasks.await
import kotlinx.coroutines.withTimeout
import java.util.Date

data class Fiche(val nom: String, val prenom: String, val telephone: String, val inscriteLe: Date?)

sealed interface EtatCompte {
    data object Deconnectee : EtatCompte
    data object Chargement : EtatCompte
    /** Le compte existe, mais son nom n'a pas pu être enregistré. */
    data object FicheManquante : EtatCompte
    data class Connectee(val fiche: Fiche, val proprietaire: Boolean) : EtatCompte
}

class CompteModele : ViewModel() {
    var etat by mutableStateOf<EtatCompte>(EtatCompte.Chargement)
        private set
    var occupe by mutableStateOf(false)
        private set
    var erreur by mutableStateOf<String?>(null)
        private set

    private var fiche: Fiche? = null
    private var ficheLue = false
    private var proprietaire = false
    private var suivi: ListenerRegistration? = null
    private var suiviAcces: ListenerRegistration? = null
    private var utilisatrice: String? = null

    private val ecouteur = FirebaseAuth.AuthStateListener { suivre(it.currentUser?.uid) }

    init {
        Base.auth.addAuthStateListener(ecouteur)
    }

    private fun suivre(uid: String?) {
        if (uid != null && uid == utilisatrice) return
        suivi?.remove()
        suiviAcces?.remove()
        utilisatrice = uid
        fiche = null
        ficheLue = false
        proprietaire = false
        if (uid == null) {
            etat = EtatCompte.Deconnectee
            return
        }
        etat = EtatCompte.Chargement
        suivi = Base.donnees.collection("clientes").document(uid).addSnapshotListener { doc, probleme ->
            if (probleme != null) {
                erreur = message(probleme)
                return@addSnapshotListener
            }
            if (doc == null || (!doc.exists() && doc.metadata.isFromCache)) return@addSnapshotListener
            ficheLue = true
            fiche = if (!doc.exists()) null else Fiche(
                nom = doc.getString("nom").orEmpty(),
                prenom = doc.getString("prenom").orEmpty(),
                telephone = doc.getString("telephone").orEmpty(),
                inscriteLe = doc.getDate("inscriteLe", DocumentSnapshot.ServerTimestampBehavior.ESTIMATE),
            )
            publier()
        }
        suiviAcces = Base.donnees.collection("admins").document(uid).addSnapshotListener { doc, _ ->
            proprietaire = doc?.exists() == true
            publier()
        }
    }

    private fun publier() {
        if (!ficheLue) return
        etat = fiche?.let { EtatCompte.Connectee(it, proprietaire) }
            ?: if (occupe) EtatCompte.Chargement else EtatCompte.FicheManquante
    }

    fun inscrire(prenom: String, nom: String, saisie: String, motDePasse: String) {
        val numero = Telephone.normaliser(saisie)
        when {
            prenom.isBlank() || nom.isBlank() -> erreur = "Indiquez votre prénom et votre nom."
            numero == null -> erreur = NUMERO_INVALIDE
            motDePasse.length < 6 -> erreur = "Le mot de passe doit avoir au moins 6 caractères."
            else -> lancer {
                Base.auth.createUserWithEmailAndPassword(adresse(numero), motDePasse).await()
                enregistrer(prenom, nom, nouvelle = true)
            }
        }
    }

    fun connecter(saisie: String, motDePasse: String) {
        val numero = Telephone.normaliser(saisie)
        when {
            numero == null -> erreur = NUMERO_INVALIDE
            motDePasse.isEmpty() -> erreur = "Indiquez votre mot de passe."
            else -> lancer {
                Base.auth.signInWithEmailAndPassword(adresse(numero), motDePasse).await()
            }
        }
    }

    fun changerNom(prenom: String, nom: String, reussi: () -> Unit = {}) {
        if (prenom.isBlank() || nom.isBlank()) {
            erreur = "Indiquez votre prénom et votre nom."
            return
        }
        lancer {
            enregistrer(prenom, nom, nouvelle = fiche == null)
            reussi()
        }
    }

    fun deconnecter() {
        erreur = null
        Base.auth.signOut()
    }

    fun effacerErreur() {
        erreur = null
    }

    private suspend fun enregistrer(prenom: String, nom: String, nouvelle: Boolean) {
        val compte = checkNotNull(Base.auth.currentUser)
        val document = Base.donnees.collection("clientes").document(compte.uid)
        val noms = mapOf("prenom" to prenom.trim().take(60), "nom" to nom.trim().take(60))
        if (nouvelle) {
            val numero = compte.email.orEmpty().substringBefore("@")
            document.set(noms + mapOf("telephone" to numero, "inscriteLe" to FieldValue.serverTimestamp())).await()
        } else {
            document.update(noms).await()
        }
    }

    private fun lancer(action: suspend () -> Unit) {
        if (occupe) return
        occupe = true
        erreur = null
        viewModelScope.launch {
            try {
                withTimeout(30_000) { action() }
            } catch (e: TimeoutCancellationException) {
                erreur = RESEAU
            } catch (e: CancellationException) {
                throw e
            } catch (e: Exception) {
                erreur = message(e)
            } finally {
                occupe = false
                publier()
            }
        }
    }

    private fun message(e: Exception): String = when (e) {
        is FirebaseAuthWeakPasswordException -> "Choisissez un mot de passe plus long."
        is FirebaseAuthUserCollisionException -> "Ce numéro a déjà un compte. Connectez-vous."
        is FirebaseAuthInvalidCredentialsException,
        is FirebaseAuthInvalidUserException -> "Numéro ou mot de passe incorrect."
        is FirebaseTooManyRequestsException -> "Trop d'essais. Attendez quelques minutes."
        is FirebaseNetworkException -> RESEAU
        else -> "Une erreur est survenue. Réessayez dans un instant."
    }

    override fun onCleared() {
        Base.auth.removeAuthStateListener(ecouteur)
        suivi?.remove()
        suiviAcces?.remove()
    }

    private companion object {
        const val NUMERO_INVALIDE = "Vérifiez le numéro : 8 chiffres, ou l'indicatif du pays avec +."
        const val RESEAU = "Connexion Internet trop faible. Réessayez."
        fun adresse(numero: String) = "$numero@${Base.DOMAINE}"
    }
}
