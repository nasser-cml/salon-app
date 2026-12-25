package com.salonapp.mobile

import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ColumnScope
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.imePadding
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.text.KeyboardActions
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.Button
import androidx.compose.material3.Card
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.semantics.LiveRegionMode
import androidx.compose.ui.semantics.liveRegion
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.text.input.ImeAction
import androidx.compose.ui.text.input.KeyboardCapitalization
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.text.input.PasswordVisualTransformation
import androidx.compose.ui.text.input.VisualTransformation
import androidx.compose.ui.unit.dp
import java.text.DateFormat
import java.util.Locale

@Composable
fun Profil(compte: CompteModele, modifier: Modifier = Modifier) {
    Column(
        modifier = modifier
            .fillMaxSize()
            .imePadding()
            .verticalScroll(rememberScrollState())
            .padding(24.dp),
        verticalArrangement = Arrangement.spacedBy(14.dp),
    ) {
        when (val etat = compte.etat) {
            EtatCompte.Chargement -> {
                Titre("Mon profil")
                Box(Modifier.fillMaxWidth().padding(32.dp), contentAlignment = Alignment.Center) {
                    CircularProgressIndicator()
                }
                Erreur(compte.erreur)
            }
            EtatCompte.Deconnectee -> Acces(compte)
            EtatCompte.FicheManquante -> {
                Titre("Terminez votre inscription")
                FormulaireNom("", "", compte) {}
                TextButton(onClick = compte::deconnecter) { Text("Se déconnecter") }
            }
            is EtatCompte.Connectee -> Connectee(etat, compte)
        }
        Text("Version d'essai ${BuildConfig.VERSION_NAME}", style = MaterialTheme.typography.bodySmall)
    }
}

@Composable
private fun ColumnScope.Acces(compte: CompteModele) {
    var inscription by rememberSaveable { mutableStateOf(false) }
    var prenom by rememberSaveable { mutableStateOf("") }
    var nom by rememberSaveable { mutableStateOf("") }
    var numero by rememberSaveable { mutableStateOf("") }
    // Le mot de passe n'est jamais conservé hors de la mémoire de l'écran.
    var motDePasse by remember { mutableStateOf("") }
    val envoyer = {
        if (inscription) compte.inscrire(prenom, nom, numero, motDePasse)
        else compte.connecter(numero, motDePasse)
    }

    Titre(if (inscription) "Créer mon compte" else "Se connecter")
    if (inscription) {
        Champ("Prénom", prenom, "prenom") { prenom = it }
        Champ("Nom", nom, "nom") { nom = it }
    }
    OutlinedTextField(
        value = numero,
        onValueChange = { numero = it.take(24) },
        label = { Text("Numéro WhatsApp") },
        supportingText = { Text("Exemple : 90 12 34 56") },
        singleLine = true,
        keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Phone, imeAction = ImeAction.Next),
        modifier = Modifier.fillMaxWidth().testTag("numero"),
    )
    MotDePasse(motDePasse, if (inscription) "6 caractères au minimum" else null, envoyer) { motDePasse = it }
    Erreur(compte.erreur)
    BoutonEnvoi(if (inscription) "Créer mon compte" else "Se connecter", compte.occupe, envoyer)
    TextButton(
        onClick = {
            inscription = !inscription
            motDePasse = ""
            compte.effacerErreur()
        },
        enabled = !compte.occupe,
        modifier = Modifier.align(Alignment.CenterHorizontally).testTag("changer"),
    ) {
        Text(if (inscription) "J'ai déjà un compte" else "Nouvelle cliente ? Créer un compte")
    }
    if (!inscription) {
        Text(
            "Mot de passe oublié ? Contactez le salon.",
            style = MaterialTheme.typography.bodySmall,
            modifier = Modifier.align(Alignment.CenterHorizontally),
        )
    }
}

@Composable
private fun Connectee(etat: EtatCompte.Connectee, compte: CompteModele) {
    var modification by rememberSaveable { mutableStateOf(false) }
    val fiche = etat.fiche
    Titre("Bonjour ${fiche.prenom}")
    if (etat.proprietaire) {
        Card(Modifier.fillMaxWidth()) {
            Column(Modifier.padding(20.dp), verticalArrangement = Arrangement.spacedBy(6.dp)) {
                Text("Accès propriétaire activé", color = MaterialTheme.colorScheme.primary)
                Text("Les outils de gestion du salon arrivent dans une prochaine version.")
            }
        }
    }
    if (modification) {
        FormulaireNom(fiche.prenom, fiche.nom, compte) { modification = false }
        TextButton(onClick = { modification = false; compte.effacerErreur() }) { Text("Annuler") }
        return
    }
    Card(Modifier.fillMaxWidth()) {
        Column(Modifier.padding(20.dp), verticalArrangement = Arrangement.spacedBy(12.dp)) {
            Ligne("Nom", "${fiche.prenom} ${fiche.nom}")
            Ligne("WhatsApp", Telephone.afficher(fiche.telephone))
            fiche.inscriteLe?.let {
                Ligne("Inscrite le", DateFormat.getDateInstance(DateFormat.LONG, Locale.FRENCH).format(it))
            }
        }
    }
    OutlinedButton(
        onClick = { modification = true },
        border = BorderStroke(1.dp, MaterialTheme.colorScheme.outline),
        modifier = Modifier.fillMaxWidth().heightIn(min = 52.dp),
    ) { Text("Modifier mon nom") }
    TextButton(
        onClick = compte::deconnecter,
        modifier = Modifier.fillMaxWidth().testTag("deconnexion"),
    ) { Text("Se déconnecter") }
}

@Composable
private fun FormulaireNom(prenomActuel: String, nomActuel: String, compte: CompteModele, fini: () -> Unit) {
    var prenom by rememberSaveable { mutableStateOf(prenomActuel) }
    var nom by rememberSaveable { mutableStateOf(nomActuel) }
    Champ("Prénom", prenom, "prenom") { prenom = it }
    Champ("Nom", nom, "nom") { nom = it }
    Erreur(compte.erreur)
    BoutonEnvoi("Enregistrer", compte.occupe) { compte.changerNom(prenom, nom, fini) }
}

@Composable
private fun Titre(texte: String) = Text(
    texte,
    style = MaterialTheme.typography.headlineLarge,
    color = MaterialTheme.colorScheme.primary,
)

@Composable
private fun Ligne(intitule: String, valeur: String) = Column {
    Text(intitule, style = MaterialTheme.typography.labelMedium, color = MaterialTheme.colorScheme.onSurfaceVariant)
    Text(valeur, style = MaterialTheme.typography.bodyLarge)
}

@Composable
private fun Champ(intitule: String, valeur: String, repere: String, changer: (String) -> Unit) = OutlinedTextField(
    value = valeur,
    onValueChange = { changer(it.take(60)) },
    label = { Text(intitule) },
    singleLine = true,
    keyboardOptions = KeyboardOptions(capitalization = KeyboardCapitalization.Words, imeAction = ImeAction.Next),
    modifier = Modifier.fillMaxWidth().testTag(repere),
)

@Composable
private fun MotDePasse(valeur: String, aide: String?, envoyer: () -> Unit, changer: (String) -> Unit) {
    var visible by remember { mutableStateOf(false) }
    OutlinedTextField(
        value = valeur,
        onValueChange = { changer(it.take(128)) },
        label = { Text("Mot de passe") },
        supportingText = aide?.let { { Text(it) } },
        singleLine = true,
        visualTransformation = if (visible) VisualTransformation.None else PasswordVisualTransformation(),
        trailingIcon = {
            TextButton(onClick = { visible = !visible }) { Text(if (visible) "Cacher" else "Voir") }
        },
        keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Password, imeAction = ImeAction.Done),
        keyboardActions = KeyboardActions(onDone = { envoyer() }),
        modifier = Modifier.fillMaxWidth().testTag("motDePasse"),
    )
}

@Composable
private fun Erreur(texte: String?) {
    if (texte == null) return
    Text(
        texte,
        color = MaterialTheme.colorScheme.error,
        modifier = Modifier.semantics { liveRegion = LiveRegionMode.Polite },
    )
}

@Composable
private fun BoutonEnvoi(texte: String, occupe: Boolean, envoyer: () -> Unit) = Button(
    onClick = envoyer,
    enabled = !occupe,
    modifier = Modifier.fillMaxWidth().heightIn(min = 52.dp).testTag("envoyer"),
) {
    if (occupe) CircularProgressIndicator(Modifier.size(22.dp), strokeWidth = 2.dp) else Text(texte)
}
