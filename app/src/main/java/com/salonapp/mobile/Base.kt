package com.salonapp.mobile

import android.content.Context
import com.google.firebase.FirebaseApp
import com.google.firebase.FirebaseOptions
import com.google.firebase.auth.FirebaseAuth
import com.google.firebase.firestore.FirebaseFirestore

/**
 * Liaison avec le projet Firebase « Chafas Golden Hand ».
 * Ces identifiants sont publics par nature : ils se trouvent dans chaque APK.
 * La protection des données vient de firestore.rules.
 */
object Base {
    const val DOMAINE = "chafas-golden-hand.firebaseapp.com"

    fun demarrer(contexte: Context) {
        if (FirebaseApp.getApps(contexte).isNotEmpty()) return
        FirebaseApp.initializeApp(
            contexte.applicationContext,
            FirebaseOptions.Builder()
                .setProjectId("chafas-golden-hand")
                .setApplicationId("1:812206771176:android:a539ce9e0dab96f506325d")
                .setGcmSenderId("812206771176")
                .setApiKey("AIzaSyDrQWC1540YchFBAwod-Vx_gZwe3v9KGY8")
                .build(),
        )
    }

    val auth: FirebaseAuth get() = FirebaseAuth.getInstance()
    val donnees: FirebaseFirestore get() = FirebaseFirestore.getInstance()
}
