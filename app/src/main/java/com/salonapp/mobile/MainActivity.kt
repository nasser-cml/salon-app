package com.salonapp.mobile

import android.annotation.SuppressLint
import android.app.Activity
import android.content.ActivityNotFoundException
import android.content.Intent
import android.graphics.Color
import android.net.Uri
import android.os.Bundle
import android.view.ViewGroup.LayoutParams.MATCH_PARENT
import android.webkit.ValueCallback
import android.webkit.WebChromeClient
import android.webkit.WebResourceRequest
import android.webkit.WebResourceResponse
import android.webkit.WebView
import android.widget.FrameLayout
import android.widget.Toast
import androidx.activity.ComponentActivity
import androidx.activity.OnBackPressedCallback
import androidx.activity.SystemBarStyle
import androidx.activity.enableEdgeToEdge
import androidx.activity.result.contract.ActivityResultContracts
import androidx.core.view.ViewCompat
import androidx.core.view.WindowInsetsCompat
import androidx.webkit.WebViewAssetLoader
import androidx.webkit.WebViewClientCompat

/** Affiche les pages incluses dans l'APK. Seules les données (modèles, rendez-vous…) viennent d'Internet. */
class MainActivity : ComponentActivity() {
    lateinit var vue: WebView
        private set
    private var photoDemandee: ValueCallback<Array<Uri>>? = null
    private val choisirPhoto = registerForActivityResult(ActivityResultContracts.StartActivityForResult()) { r ->
        val photo = r.data?.data?.takeIf { r.resultCode == Activity.RESULT_OK }
        photoDemandee?.onReceiveValue(photo?.let { arrayOf(it) })
        photoDemandee = null
    }

    @SuppressLint("SetJavaScriptEnabled") // Uniquement nos propres pages : tout autre lien s'ouvre ailleurs.
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        val barres = SystemBarStyle.dark(Color.TRANSPARENT)
        enableEdgeToEdge(statusBarStyle = barres, navigationBarStyle = barres)

        val fichiers = WebViewAssetLoader.Builder()
            .addPathHandler("/", WebViewAssetLoader.AssetsPathHandler(this))
            .build()
        vue = WebView(this).apply {
            setBackgroundColor(Color.BLACK)
            settings.javaScriptEnabled = true
            settings.domStorageEnabled = true
            settings.allowFileAccess = false
            webViewClient = object : WebViewClientCompat() {
                override fun shouldInterceptRequest(view: WebView, request: WebResourceRequest): WebResourceResponse? =
                    fichiers.shouldInterceptRequest(request.url)

                override fun shouldOverrideUrlLoading(view: WebView, request: WebResourceRequest): Boolean {
                    if (request.url.host == HOTE) return false
                    ouvrirAilleurs(request.url)
                    return true
                }
            }
            webChromeClient = object : WebChromeClient() {
                override fun onShowFileChooser(
                    webView: WebView,
                    filePathCallback: ValueCallback<Array<Uri>>,
                    fileChooserParams: FileChooserParams,
                ): Boolean {
                    photoDemandee?.onReceiveValue(null)
                    photoDemandee = filePathCallback
                    try {
                        choisirPhoto.launch(Intent(Intent.ACTION_GET_CONTENT).addCategory(Intent.CATEGORY_OPENABLE).setType("image/*"))
                    } catch (_: ActivityNotFoundException) {
                        photoDemandee?.onReceiveValue(null)
                        photoDemandee = null
                        prevenir("Aucune galerie de photos trouvée.")
                    }
                    return true
                }
            }
        }
        val cadre = FrameLayout(this).apply {
            setBackgroundColor(Color.BLACK)
            addView(vue, FrameLayout.LayoutParams(MATCH_PARENT, MATCH_PARENT))
        }
        setContentView(cadre)
        ViewCompat.setOnApplyWindowInsetsListener(cadre) { v, marges ->
            val m = marges.getInsets(
                WindowInsetsCompat.Type.systemBars() or WindowInsetsCompat.Type.displayCutout() or WindowInsetsCompat.Type.ime(),
            )
            v.setPadding(m.left, m.top, m.right, m.bottom)
            WindowInsetsCompat.CONSUMED
        }
        onBackPressedDispatcher.addCallback(this, object : OnBackPressedCallback(true) {
            override fun handleOnBackPressed() {
                if (vue.canGoBack()) vue.goBack() else finish()
            }
        })
        if (savedInstanceState == null || vue.restoreState(savedInstanceState) == null) {
            vue.loadUrl("https://$HOTE/${BuildConfig.PAGE}")
        }
    }

    /** WhatsApp, téléphone, Google Maps : chacun dans sa propre application. */
    private fun ouvrirAilleurs(adresse: Uri) {
        if (adresse.scheme !in setOf("https", "http", "tel", "mailto")) return
        val action = if (adresse.scheme == "tel") Intent.ACTION_DIAL else Intent.ACTION_VIEW
        try {
            startActivity(Intent(action, adresse))
        } catch (_: ActivityNotFoundException) {
            prevenir("Aucune application ne peut ouvrir ce lien.")
        }
    }

    private fun prevenir(texte: String) = Toast.makeText(this, texte, Toast.LENGTH_LONG).show()

    override fun onSaveInstanceState(outState: Bundle) {
        super.onSaveInstanceState(outState)
        vue.saveState(outState)
    }

    override fun onDestroy() {
        vue.destroy()
        super.onDestroy()
    }

    private companion object {
        const val HOTE = WebViewAssetLoader.DEFAULT_DOMAIN
    }
}
