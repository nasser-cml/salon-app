package com.salonapp.mobile

import android.os.SystemClock
import android.view.InputDevice
import android.view.MotionEvent
import androidx.test.core.app.ActivityScenario
import androidx.test.platform.app.InstrumentationRegistry
import org.junit.Assert.assertEquals
import org.junit.Assert.assertTrue
import org.junit.Test
import java.util.concurrent.CountDownLatch
import java.util.concurrent.TimeUnit

/** Parcours réel sur un téléphone virtuel : pages incluses, base en ligne, photo, liens et retour. */
class ApplicationTest {
    private val outils = InstrumentationRegistry.getInstrumentation()
    private lateinit var scene: ActivityScenario<MainActivity>
    private val salon = BuildConfig.PAGE.startsWith("admin")

    private fun js(code: String): String {
        var r = ""
        val fin = CountDownLatch(1)
        scene.onActivity { it.vue.evaluateJavascript("(()=>{try{return String($code)}catch(e){return 'erreur '+e}})()") { v -> r = v.trim('"'); fin.countDown() } }
        assertTrue(fin.await(20, TimeUnit.SECONDS))
        return r
    }
    private fun attendre(code: String) {
        val limite = SystemClock.uptimeMillis() + 60_000
        var r = ""
        while (SystemClock.uptimeMillis() < limite) { r = js(code); if (r == "true") return; SystemClock.sleep(300) }
        throw AssertionError("$code -> $r ; page : " + js("document.body.innerText.slice(0,400)"))
    }
    private fun toucherCentre() {
        val m = outils.targetContext.resources.displayMetrics
        toucher(m.widthPixels / 2f, m.heightPixels / 2f)
    }
    /** Appuie comme un doigt : Android ignore les changements de page faits sans geste dans l'historique. */
    private fun toucher(choix: String) {
        val (x, y) = js("(()=>{const b=document.querySelector('$choix').getBoundingClientRect(),d=devicePixelRatio;return (b.x+b.width/2)*d+';'+(b.y+b.height/2)*d})()")
            .split(';').map { it.toFloat() }
        val coin = IntArray(2)
        scene.onActivity { it.vue.getLocationOnScreen(coin) }
        toucher(coin[0] + x, coin[1] + y)
        SystemClock.sleep(500)
    }
    private fun toucher(x: Float, y: Float) {
        val t = SystemClock.uptimeMillis()
        for (a in listOf(MotionEvent.ACTION_DOWN, MotionEvent.ACTION_UP)) {
            val e = MotionEvent.obtain(t, SystemClock.uptimeMillis(), a, x, y, 0)
            e.source = InputDevice.SOURCE_TOUCHSCREEN
            outils.uiAutomation.injectInputEvent(e, true)
            SystemClock.sleep(60)
        }
    }
    private fun devant() = outils.uiAutomation.rootInActiveWindow?.packageName?.toString().orEmpty()
    private fun attendreDevant(nous: Boolean) {
        val moi = outils.targetContext.packageName
        repeat(60) { val d = devant(); if (d.isNotEmpty() && (d == moi) == nous) return; SystemClock.sleep(500) }
        throw AssertionError("devant : ${devant()}")
    }
    private fun revenir() {
        repeat(5) {
            if (devant() == outils.targetContext.packageName) return
            outils.uiAutomation.performGlobalAction(android.accessibilityservice.AccessibilityService.GLOBAL_ACTION_BACK)
            SystemClock.sleep(1500)
        }
        attendreDevant(true)
    }

    @Test
    fun parcours() {
        scene = ActivityScenario.launch(MainActivity::class.java)
        attendre("document.readyState==='complete'")
        val logo = if (salon) "#acces .logo img" else "#accueil .logo img"
        attendre("document.querySelector('$logo').naturalWidth>1000 && document.querySelector('$logo').offsetWidth>200")
        SystemClock.sleep(1500)
        photographier(if (salon) "salon-connexion" else "cliente-accueil")

        // Connexion refusée proprement : le service de comptes répond bien à l'application.
        if (!salon) js("location.hash='#profil'")
        attendre("!document.getElementById('acces').hidden")
        js("document.getElementById('numero').value='90000099'")
        js("document.getElementById('mdp').value='essai-invalide'")
        js("document.getElementById('envoyer').click()")
        attendre("/incorrect/i.test(document.getElementById('erreur').textContent)")

        if (!salon) {
            toucher("nav.client-seul a:nth-child(2)")
            attendre("document.querySelectorAll('#grille .modele').length>0")
            attendre("[...document.querySelectorAll('#grille img')].every(i=>i.naturalWidth>0)")
            SystemClock.sleep(1000)
            photographier("cliente-modeles")
            toucher("#grille .modele")
            attendre("!document.getElementById('detail').hidden")
            toucher("#d-reserver")
            attendre("!document.getElementById('reserver').hidden")
            attendre("document.querySelectorAll('#r-modele option').length>1")
            photographier("cliente-reserver")
            // Le bouton retour d'Android revient à la page précédente.
            scene.onActivity { it.onBackPressedDispatcher.onBackPressed() }
            attendre("location.hash.startsWith('#modele/')")
        } else {
            assertEquals("https://nasser-cml.github.io/salon-app/", js("document.getElementById('voir-clientes').href"))
            assertTrue(js("decodeURIComponent(document.getElementById('partager').href)").contains("nasser-cml.github.io/salon-app/"))
        }

        // Le choix d'une photo ouvre la galerie, puis l'application répond encore.
        js("(()=>{const i=document.createElement('input');i.type='file';i.accept='image/*';i.id='zz';i.style='position:fixed;inset:0;width:100vw;height:100vh;z-index:99;background:#fff';document.body.append(i)})()")
        SystemClock.sleep(800)
        toucherCentre()
        attendreDevant(false)
        revenir()
        js("document.getElementById('zz').remove()")

        // Un lien extérieur sort de l'application sans la remplacer.
        js("(()=>{const a=document.createElement('a');a.href='tel:+22780857432';a.id='yy';a.target='_blank';a.style='position:fixed;inset:0;z-index:99;background:#fff';document.body.append(a)})()")
        SystemClock.sleep(800)
        toucherCentre()
        attendreDevant(false)
        revenir()
        attendre("document.getElementById('yy')!==null")
        scene.close()
    }

    private fun photographier(nom: String) {
        outils.uiAutomation.executeShellCommand("screencap -p /data/local/tmp/$nom.png").close()
        SystemClock.sleep(1500)
    }
}
