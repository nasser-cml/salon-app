package com.salonapp.mobile

import org.junit.Assert.assertEquals
import org.junit.Assert.assertNull
import org.junit.Test

class TelephoneTest {
    @Test
    fun toutesLesEcrituresDonnentLeMemeNumero() {
        listOf("90123456", "90 12 34 56", "+227 90 12 34 56", "0022790123456", "22790123456").forEach {
            assertEquals(it, "22790123456", Telephone.normaliser(it))
        }
    }

    @Test
    fun numeroEtrangerAvecIndicatif() = assertEquals("33612345678", Telephone.normaliser("+33 6 12 34 56 78"))

    @Test
    fun numerosRefuses() {
        listOf("", "9012345", "901234567", "+227 9012", "abc", "nom@mail.com").forEach {
            assertNull(it, Telephone.normaliser(it))
        }
    }

    @Test
    fun affichage() = assertEquals("+227 90 12 34 56", Telephone.afficher("22790123456"))
}
