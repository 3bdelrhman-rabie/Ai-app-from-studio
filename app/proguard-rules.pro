# Add project specific ProGuard rules here.
# You can control the set of applied configuration files using the
# proguardFiles setting in build.gradle.kts.
#
# For more details, see
#   http://developer.android.com/guide/developing/tools/proguard.html

# ==============================================================================
# CRITICAL: WebView JavaScript Bridge
# ==============================================================================
# Keep all @JavascriptInterface annotated methods from being obfuscated/stripped
# Without these rules, R8 will rename or remove the methods, breaking JS-to-Kotlin bridge
-keepattributes JavascriptInterface
-keepclassmembers class * {
    @android.webkit.JavascriptInterface <methods>;
}

# Keep ChunkedTranscriptBridge for transcript extraction (1M+ word conversations)
-keep class com.multiai.browser.scraper.TranscriptExtractor$ChunkedTranscriptBridge {
    public <methods>;
}

# Keep QuotaDetectorBridge for quota/limit detection
-keep class com.multiai.browser.webview.QuotaDetectorBridge {
    public <methods>;
}

# Keep WebViewPool inner bridge classes (DraftBackupBridge, BlobDownloadBridge)
-keep class com.multiai.browser.webview.WebViewPool$* {
    @android.webkit.JavascriptInterface <methods>;
}

# ==============================================================================
# Room Database
# ==============================================================================
# Keep Room entities from being obfuscated
-keep class com.multiai.browser.data.local.** { *; }

# Keep Room DAOs
-keep interface com.multiai.browser.data.local.*Dao { *; }

# Keep Room database class
-keep class com.multiai.browser.data.local.BrowserDatabase { *; }

# Keep Room entity column names (needed for migrations)
-keepclassmembers class com.multiai.browser.data.local.* {
    @androidx.room.ColumnInfo <fields>;
}

# ==============================================================================
# JSON Serialization (scraper_profiles.json, settings, state persistence)
# ==============================================================================
# Keep all data classes used for JSON deserialization
-keep class com.multiai.browser.scraper.ScraperProfile { *; }
-keep class com.multiai.browser.scraper.ScraperConfig { *; }
-keep class com.multiai.browser.scraper.QuotaTriggers { *; }
-keep class com.multiai.browser.data.settings.ApiProfile { *; }
-keep class com.multiai.browser.data.settings.PersistedSessionState { *; }

# Keep data class field names for reflection-based JSON parsing
-keepclassmembers class com.multiai.browser.scraper.** {
    <fields>;
}
-keepclassmembers class com.multiai.browser.data.settings.** {
    <fields>;
}

# Keep model classes used in UI state
-keep class com.multiai.browser.model.** { *; }

# ==============================================================================
# OkHttp
# ==============================================================================
# OkHttp platform used only on JVM and when Conscrypt dependency is available.
-dontwarn org.conscrypt.**
-dontwarn org.bouncycastle.**
-dontwarn org.openjsse.**

# OkHttp uses reflection to access platform-specific SSL features
-keepnames class okhttp3.internal.publicsuffix.PublicSuffixDatabase

# ==============================================================================
# AndroidX WebKit
# ==============================================================================
# Keep WebView classes used via reflection
-keep class androidx.webkit.** { *; }

# ==============================================================================
# Kotlinx Coroutines
# ==============================================================================
# ServiceLoader support
-keepnames class kotlinx.coroutines.internal.MainDispatcherFactory {}
-keepnames class kotlinx.coroutines.CoroutineExceptionHandler {}

# Most of volatile fields are updated with AFU and should not be mangled
-keepclassmembers class kotlinx.coroutines.** {
    volatile <fields>;
}

# ==============================================================================
# Compose
# ==============================================================================
# Keep Compose runtime classes
-keep class androidx.compose.** { *; }
-dontwarn androidx.compose.**

# ==============================================================================
# General Android
# ==============================================================================
# Keep native methods
-keepclasseswithmembernames class * {
    native <methods>;
}

# Keep custom View constructors
-keepclasseswithmembers class * {
    public <init>(android.content.Context, android.util.AttributeSet);
}
-keepclasseswithmembers class * {
    public <init>(android.content.Context, android.util.AttributeSet, int);
}

# Keep enum classes
-keepclassmembers enum * {
    public static **[] values();
    public static ** valueOf(java.lang.String);
}

# Keep Parcelable implementation
-keepclassmembers class * implements android.os.Parcelable {
    public static final ** CREATOR;
}

# Keep serialization
-keepclassmembers class * implements java.io.Serializable {
    static final long serialVersionUID;
    private static final java.io.ObjectStreamField[] serialPersistentFields;
    private void writeObject(java.io.ObjectOutputStream);
    private void readObject(java.io.ObjectInputStream);
    java.lang.Object writeReplace();
    java.lang.Object readResolve();
}

# ==============================================================================
# Google Tink (compile-time ErrorProne annotations)
# ==============================================================================
# Suppress warnings for Google ErrorProne annotations used by Tink (compile-time only)
-dontwarn com.google.errorprone.annotations.**
