plugins {
    id("com.android.application")
    id("org.jetbrains.kotlin.android")
    id("org.jetbrains.kotlin.plugin.compose")
}

val numeroVersion = (System.getenv("GITHUB_RUN_NUMBER") ?: "1").toInt()

android {
    namespace = "com.salonapp.mobile"
    compileSdk = 35

    defaultConfig {
        applicationId = "com.salonapp.mobile"
        minSdk = 24
        targetSdk = 35
        versionCode = numeroVersion
        versionName = "0.1.$numeroVersion"
    }
    val cleEssai = rootProject.file("essai.keystore")
    if (cleEssai.exists()) {
        signingConfigs.getByName("debug") {
            storeFile = cleEssai
            storePassword = "android"
            keyAlias = "essai"
            keyPassword = "android"
        }
    }
    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }
    kotlinOptions { jvmTarget = "17" }
    buildFeatures {
        compose = true
        buildConfig = true
    }
}

dependencies {
    implementation(platform("androidx.compose:compose-bom:2024.12.01"))
    implementation("androidx.compose.material3:material3")
    implementation("androidx.compose.material:material-icons-core")
    implementation("androidx.activity:activity-compose:1.9.3")
}
