plugins {
    id("com.android.application")
    id("org.jetbrains.kotlin.android")
}

val numeroVersion = (System.getenv("GITHUB_RUN_NUMBER") ?: "1").toInt()

android {
    namespace = "com.salonapp.mobile"
    compileSdk = 35

    defaultConfig {
        applicationId = "com.salonapp.mobile"
        minSdk = 24
        targetSdk = 35
        testInstrumentationRunner = "androidx.test.runner.AndroidJUnitRunner"
        versionCode = numeroVersion
        versionName = "0.3.$numeroVersion"
    }
    // Deux applications issues du même code : une pour les clientes, une pour le salon.
    flavorDimensions += "espace"
    productFlavors {
        create("cliente") { dimension = "espace"; buildConfigField("String", "PAGE", "\"index.html\"") }
        create("salon") {
            dimension = "espace"
            applicationIdSuffix = ".salon"
            buildConfigField("String", "PAGE", "\"admin/index.html\"")
        }
    }
    val cle = signingConfigs.getByName("debug")
    val cleEssai = rootProject.file("essai.keystore")
    if (cleEssai.exists()) {
        cle.storeFile = cleEssai
        cle.storePassword = "android"
        cle.keyAlias = "essai"
        cle.keyPassword = "android"
    }
    buildTypes { getByName("release") { signingConfig = cle } }
    testBuildType = "release"

    // Les pages de l'application sont celles du dossier docs/, incluses dans l'APK.
    sourceSets.getByName("main").assets.srcDir("../docs")

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }
    kotlinOptions { jvmTarget = "17" }
    buildFeatures { buildConfig = true }
    lint { checkReleaseBuilds = false }
}

dependencies {
    implementation("androidx.activity:activity-ktx:1.9.3")
    implementation("androidx.core:core-ktx:1.15.0")
    implementation("androidx.webkit:webkit:1.12.1")

    androidTestImplementation("junit:junit:4.13.2")
    androidTestImplementation("androidx.test:runner:1.6.2")
    androidTestImplementation("androidx.test:core-ktx:1.6.1")
}
