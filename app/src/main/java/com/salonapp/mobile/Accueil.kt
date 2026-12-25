package com.salonapp.mobile

import androidx.annotation.DrawableRes
import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.Image
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.IntrinsicSize
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.aspectRatio
import androidx.compose.foundation.layout.fillMaxHeight
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.widthIn
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.Button
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp

private class Service(val nom: String, @DrawableRes val image: Int)

private val services = listOf(
    Service("Henné", R.drawable.service_henne),
    Service("Tresses et coiffure", R.drawable.service_tresse),
    Service("Maquillage", R.drawable.service_maquillage),
)

@Composable
fun Accueil(
    voirModeles: () -> Unit,
    prendreRendezVous: () -> Unit,
    modifier: Modifier = Modifier,
) {
    Column(
        modifier = modifier
            .fillMaxSize()
            .verticalScroll(rememberScrollState())
            .padding(horizontal = 20.dp)
            .padding(top = 8.dp, bottom = 28.dp),
        horizontalAlignment = Alignment.CenterHorizontally,
    ) {
        Image(
            painter = painterResource(R.drawable.logo),
            contentDescription = "Logo Chafa's Golden Hand",
            modifier = Modifier.widthIn(max = 420.dp).fillMaxWidth(),
        )
        Text(
            "La beauté entre des mains d'or",
            style = MaterialTheme.typography.headlineSmall,
            color = MaterialTheme.colorScheme.primary,
            textAlign = TextAlign.Center,
            modifier = Modifier.padding(top = 4.dp, bottom = 20.dp),
        )
        Button(
            onClick = prendreRendezVous,
            modifier = Modifier.fillMaxWidth().heightIn(min = 52.dp),
        ) {
            Text("Prendre rendez-vous", fontWeight = FontWeight.SemiBold)
        }
        OutlinedButton(
            onClick = voirModeles,
            border = BorderStroke(1.dp, MaterialTheme.colorScheme.outline),
            modifier = Modifier.fillMaxWidth().padding(top = 10.dp).heightIn(min = 52.dp),
        ) {
            Text("Voir les modèles")
        }
        Text(
            "Nos prestations",
            style = MaterialTheme.typography.headlineSmall,
            modifier = Modifier.fillMaxWidth().padding(top = 32.dp, bottom = 12.dp),
        )
        Row(
            modifier = Modifier.fillMaxWidth().height(IntrinsicSize.Min),
            horizontalArrangement = Arrangement.spacedBy(10.dp),
        ) {
            services.forEach { service ->
                CarteService(service, voirModeles, Modifier.weight(1f).fillMaxHeight())
            }
        }
    }
}

@Composable
private fun CarteService(service: Service, ouvrir: () -> Unit, modifier: Modifier) {
    Surface(
        onClick = ouvrir,
        modifier = modifier,
        shape = RoundedCornerShape(16.dp),
        color = Color.Black,
        border = BorderStroke(1.dp, MaterialTheme.colorScheme.outline),
    ) {
        Column(
            modifier = Modifier.padding(horizontal = 6.dp, vertical = 12.dp),
            horizontalAlignment = Alignment.CenterHorizontally,
        ) {
            Image(
                painter = painterResource(service.image),
                contentDescription = null,
                modifier = Modifier.fillMaxWidth(0.8f).aspectRatio(0.82f),
            )
            Text(
                service.nom,
                style = MaterialTheme.typography.labelLarge,
                textAlign = TextAlign.Center,
                modifier = Modifier.padding(top = 8.dp),
            )
        }
    }
}
