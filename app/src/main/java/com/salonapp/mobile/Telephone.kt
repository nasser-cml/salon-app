package com.salonapp.mobile

/** Numéros WhatsApp, enregistrés avec l'indicatif du pays et sans « + ». */
object Telephone {
    private const val NIGER = "227"

    /** Renvoie par exemple 22790123456, ou null si le numéro n'est pas valable. */
    fun normaliser(saisie: String): String? {
        val texte = saisie.trim()
        if (texte.any { !it.isDigit() && it !in " +-.()" }) return null
        val chiffres = texte.filter { it.isDigit() }
        val international = texte.startsWith("+") || chiffres.startsWith("00")
        val numero = chiffres.removePrefix("00")
        return when {
            international -> numero.takeIf {
                it.length in 9..15 && (!it.startsWith(NIGER) || it.length == 11)
            }
            chiffres.length == 8 -> NIGER + chiffres
            chiffres.length == 11 && chiffres.startsWith(NIGER) -> chiffres
            else -> null
        }
    }

    fun afficher(numero: String): String =
        if (numero.length == 11 && numero.startsWith(NIGER)) {
            "+227 " + numero.drop(3).chunked(2).joinToString(" ")
        } else {
            "+$numero"
        }
}
