import settingsGradle from '../../settings.gradle.kts?raw';
import rootBuildGradle from '../../build.gradle.kts?raw';
import gradleProperties from '../../gradle.properties?raw';
import gradleWrapperProperties from '../../gradle/wrapper/gradle-wrapper.properties?raw';
import libsVersionsToml from '../../gradle/libs.versions.toml?raw';
import appBuildGradle from '../../app/build.gradle.kts?raw';
import proguardRules from '../../app/proguard-rules.pro?raw';
import androidManifest from '../../app/src/main/AndroidManifest.xml?raw';
import scraperProfilesJson from '../../app/src/main/assets/scraper_profiles.json?raw';
import stringsXml from '../../app/src/main/res/values/strings.xml?raw';
import themesXml from '../../app/src/main/res/values/themes.xml?raw';
import aiTabKt from '../../app/src/main/java/com/multiai/browser/model/AiTab.kt?raw';
import quotaDetectorBridgeKt from '../../app/src/main/java/com/multiai/browser/webview/QuotaDetectorBridge.kt?raw';
import sessionIsolationManagerKt from '../../app/src/main/java/com/multiai/browser/webview/SessionIsolationManager.kt?raw';
import userAgentSanitizerKt from '../../app/src/main/java/com/multiai/browser/webview/UserAgentSanitizer.kt?raw';
import webViewPoolKt from '../../app/src/main/java/com/multiai/browser/webview/WebViewPool.kt?raw';
import scraperConfigRepositoryKt from '../../app/src/main/java/com/multiai/browser/scraper/ScraperConfigRepository.kt?raw';
import transcriptExtractorKt from '../../app/src/main/java/com/multiai/browser/scraper/TranscriptExtractor.kt?raw';
import compressionServiceKt from '../../app/src/main/java/com/multiai/browser/scraper/CompressionService.kt?raw';
import handoffInjectorKt from '../../app/src/main/java/com/multiai/browser/scraper/HandoffInjector.kt?raw';
import compressionSettingsRepositoryKt from '../../app/src/main/java/com/multiai/browser/data/settings/CompressionSettingsRepository.kt?raw';
import sessionStateRepositoryKt from '../../app/src/main/java/com/multiai/browser/data/settings/SessionStateRepository.kt?raw';
import chatTranscriptEntityKt from '../../app/src/main/java/com/multiai/browser/data/local/ChatTranscriptEntity.kt?raw';
import chatTranscriptDaoKt from '../../app/src/main/java/com/multiai/browser/data/local/ChatTranscriptDao.kt?raw';
import topicEntityKt from '../../app/src/main/java/com/multiai/browser/data/local/TopicEntity.kt?raw';
import topicDaoKt from '../../app/src/main/java/com/multiai/browser/data/local/TopicDao.kt?raw';
import browserDatabaseKt from '../../app/src/main/java/com/multiai/browser/data/local/BrowserDatabase.kt?raw';
import transcriptExporterKt from '../../app/src/main/java/com/multiai/browser/data/export/TranscriptExporter.kt?raw';
import browserViewModelKt from '../../app/src/main/java/com/multiai/browser/ui/BrowserViewModel.kt?raw';
import persistentWebViewHostKt from '../../app/src/main/java/com/multiai/browser/ui/components/PersistentWebViewHost.kt?raw';
import browserBarsKt from '../../app/src/main/java/com/multiai/browser/ui/components/BrowserBars.kt?raw';
import browserScreenKt from '../../app/src/main/java/com/multiai/browser/ui/BrowserScreen.kt?raw';
import settingsScreenKt from '../../app/src/main/java/com/multiai/browser/ui/SettingsScreen.kt?raw';
import themeKt from '../../app/src/main/java/com/multiai/browser/ui/theme/Theme.kt?raw';
import mainActivityKt from '../../app/src/main/java/com/multiai/browser/MainActivity.kt?raw';
import filePathsXml from '../../app/src/main/res/xml/file_paths.xml?raw';
import userAgentSanitizerTestKt from '../../app/src/test/java/com/multiai/browser/UserAgentSanitizerTest.kt?raw';
import sessionIsolationManagerTestKt from '../../app/src/test/java/com/multiai/browser/SessionIsolationManagerTest.kt?raw';
import transcriptExtractorTestKt from '../../app/src/test/java/com/multiai/browser/TranscriptExtractorTest.kt?raw';
import quotaDetectorTestKt from '../../app/src/test/java/com/multiai/browser/QuotaDetectorTest.kt?raw';
import compressionServiceTestKt from '../../app/src/test/java/com/multiai/browser/CompressionServiceTest.kt?raw';
import handoffInjectorTestKt from '../../app/src/test/java/com/multiai/browser/HandoffInjectorTest.kt?raw';

export interface AndroidProjectFile {
  path: string;
  name: string;
  group: 'Kotlin UI' | 'WebView & Scraper' | 'Room & Export' | 'Gradle & Assets' | 'Tests';
  language: 'kotlin' | 'xml' | 'toml' | 'gradle' | 'json' | 'properties';
  summary: string;
  content: string;
}

export const BUNDLED_SCRAPER_PROFILES_JSON = scraperProfilesJson;

export const ANDROID_PROJECT_FILES: AndroidProjectFile[] = [
  {
    path: 'app/src/main/java/com/multiai/browser/MainActivity.kt',
    name: 'MainActivity.kt',
    group: 'Kotlin UI',
    language: 'kotlin',
    summary: 'ComponentActivity with edge-to-edge insets, deduplicated dark mode sync, onConfigurationChanged WebView theme refresh, SAF CreateDocument("text/markdown"), expanded image/code MIME file chooser, and clean teardown onDestroy.',
    content: mainActivityKt,
  },
  {
    path: 'app/src/main/java/com/multiai/browser/ui/BrowserScreen.kt',
    name: 'BrowserScreen.kt',
    group: 'Kotlin UI',
    language: 'kotlin',
    summary: 'Edge-to-edge Scaffold (contentWindowInsets=Zero) with NestedScrollConnection auto-hiding bottom bar, PersistentWebViewHost at 90%+ height, WindowInsets/imePadding keyboard handling, Settings overlay with shared SnackbarHost, Saved Briefs archive, and Target AI Picker.',
    content: browserScreenKt,
  },
  {
    path: 'app/src/main/java/com/multiai/browser/ui/SettingsScreen.kt',
    name: 'SettingsScreen.kt',
    group: 'Kotlin UI',
    language: 'kotlin',
    summary: 'Material 3 settings (file-level @OptIn, shapes.large cards, two-line TopAppBar) with API profiles, Test Connection probe, Dark Mode for Websites, Auto-Continue Same Provider, Chunk Size / Target Budget / Verbatim Tail controls, and live scraper_profiles.json editor.',
    content: settingsScreenKt,
  },
  {
    path: 'app/src/main/java/com/multiai/browser/ui/components/PersistentWebViewHost.kt',
    name: 'PersistentWebViewHost.kt',
    group: 'Kotlin UI',
    language: 'kotlin',
    summary: 'Persistent FrameLayout host keeping active and busy summarizing WebViews attached and View.VISIBLE (alpha 0.01f behind active foreground view) so Android/Chromium never throttles JS timers or layout, plus Connection Error overlay.',
    content: persistentWebViewHostKt,
  },
  {
    path: 'app/src/main/java/com/multiai/browser/ui/components/BrowserBars.kt',
    name: 'BrowserBars.kt',
    group: 'Kotlin UI',
    language: 'kotlin',
    summary: 'Compact 44 dp header bar consolidating address info + 3-dot MoreVert overflow (layout toggle moved to overflow, settings, back/fwd/reload/home), TopicSwitcherBar, TopAiTabSwitcher, and AnimatedVisibility auto-hiding BottomAiNavigationBar with windowInsetsPadding(navigationBars).',
    content: browserBarsKt,
  },
  {
    path: 'app/src/main/java/com/multiai/browser/ui/theme/Theme.kt',
    name: 'Theme.kt',
    group: 'Kotlin UI',
    language: 'kotlin',
    summary: 'Material 3 theme with edge-to-edge SideEffect (WindowCompat status/nav bar icon tint), surfaceContainerLow tokens, isSystemInDarkTheme default, and dynamic color on API 31+.',
    content: themeKt,
  },
  {
    path: 'app/src/main/java/com/multiai/browser/webview/WebViewPool.kt',
    name: 'WebViewPool.kt',
    group: 'WebView & Scraper',
    language: 'kotlin',
    summary: '2-slot LRU WebView pool with hardware acceleration, nested scrolling enabled, vertical scrollbar hidden (edge-to-edge), modern mobile Chrome UA via UserAgentSanitizer, plus IntersectionObserver hooks, X-Requested-With suppression, HTTPS upgrade, tracker blocking, fail-closed SSL, Draft Guardian, and RFC 5987 downloads.',
    content: webViewPoolKt,
  },
  {
    path: 'app/src/main/java/com/multiai/browser/webview/SessionIsolationManager.kt',
    name: 'SessionIsolationManager.kt',
    group: 'WebView & Scraper',
    language: 'kotlin',
    summary: 'Domain-partitioned isolation with dirty-checked cookie/storage writes, CookieManager runCatching guards, deleted-slot live cookie scrub, dual localStorage/sessionStorage v2 isolation, and shared OAuth protection.',
    content: sessionIsolationManagerKt,
  },
  {
    path: 'app/src/main/java/com/multiai/browser/webview/QuotaDetectorBridge.kt',
    name: 'QuotaDetectorBridge.kt',
    group: 'WebView & Scraper',
    language: 'kotlin',
    summary: '@JavascriptInterface bridge & debounced MutationObserver with passive onChatLengthUpdated telemetry, +25,000 char increment gating, and __multiAiThresholdSuppressed suppression.',
    content: quotaDetectorBridgeKt,
  },
  {
    path: 'app/src/main/java/com/multiai/browser/webview/UserAgentSanitizer.kt',
    name: 'UserAgentSanitizer.kt',
    group: 'WebView & Scraper',
    language: 'kotlin',
    summary: 'Strips control chars (\\u0000/\\r/\\n), "; wv", and Version/x.y tokens for Google OAuth while switching cleanly between Mobile Chrome and Desktop Chrome User-Agents.',
    content: userAgentSanitizerKt,
  },
  {
    path: 'app/src/main/java/com/multiai/browser/scraper/ScraperConfigRepository.kt',
    name: 'ScraperConfigRepository.kt',
    group: 'WebView & Scraper',
    language: 'kotlin',
    summary: 'Seeds filesDir/scraper_profiles.json from bundled assets, resolves profiles via OAuth-safe strict host boundaries, and supports live Save & Reset to Defaults without rebuilding the APK.',
    content: scraperConfigRepositoryKt,
  },
  {
    path: 'app/src/main/java/com/multiai/browser/scraper/TranscriptExtractor.kt',
    name: 'TranscriptExtractor.kt',
    group: 'WebView & Scraper',
    language: 'kotlin',
    summary: 'Two-tier extractor (chatgpt-exporter + deepseek-exporter + SingleFile IntersectionObserver/lazy-resource hook + Turndown v7.2.5): Tier 1 session-API fetch + Tier 2 boundary-confirmed full-history hydration. Adds ChunkedTranscriptBridge (@JavascriptInterface) for streaming large transcripts in 48 KB chunks to disk, plus buildChunkedDeliveryScript, buildExtractionStoreScript, and buildMetadataScript to avoid Binder 1 MB IPC limit.',
    content: transcriptExtractorKt,
  },
  {
    path: 'app/src/main/java/com/multiai/browser/scraper/CompressionService.kt',
    name: 'CompressionService.kt',
    group: 'WebView & Scraper',
    language: 'kotlin',
    summary: 'Strict real-AI summarization compiler (Web-Tab AI & External API) with direct assistant-bubble DOM reader across ChatGPT/Claude/Gemini/DeepSeek, SPA-redirect-safe >20-char + 2.5s stability detection with a 15s stale-stream grace and no turn-count gating, attachment/speaker echo stripping, and >6,000-char .md attachment prompt mode.',
    content: compressionServiceKt,
  },
  {
    path: 'app/src/main/java/com/multiai/browser/scraper/HandoffInjector.kt',
    name: 'HandoffInjector.kt',
    group: 'WebView & Scraper',
    language: 'kotlin',
    summary: 'Shadow-DOM & iframe prompt injector with compatible file-input detection (buildHasCompatibleFileInputScript), IME compositionend, delta _valueTracker, didApplyPrompt check, Trusted-Types <p> fallback, strict markdown accept filtering, and File attachment.',
    content: handoffInjectorKt,
  },
  {
    path: 'app/src/main/java/com/multiai/browser/ui/BrowserViewModel.kt',
    name: 'BrowserViewModel.kt',
    group: 'WebView & Scraper',
    language: 'kotlin',
    summary: 'Orchestrates Tier 1/2 extraction using ChunkedTranscriptBridge for large transcripts (streams to filesDir/transcripts/ via @JavascriptInterface, reads metadata via buildMetadataScript). Stores transcriptFilePath+previewText in Room instead of markdownContent. All export and re-inject paths read from disk file. Preserves strict real-AI summarization, SAF exports, and NonCancellable cleanup.',
    content: browserViewModelKt,
  },
  {
    path: 'app/src/main/java/com/multiai/browser/model/AiTab.kt',
    name: 'AiTab.kt',
    group: 'WebView & Scraper',
    language: 'kotlin',
    summary: 'AiPreset, TopicWorkspaceUiState, TabUiState (isBusySummarizing, activeChainSourceKey, pendingChainContinuation, liveContextCharCount, cooldownUntilEpochMs), SummarizationErrorState, Saved Briefs archive UI state, and HandoffReadyEvent.',
    content: aiTabKt,
  },
  {
    path: 'app/src/main/java/com/multiai/browser/data/settings/SessionStateRepository.kt',
    name: 'SessionStateRepository.kt',
    group: 'Room & Export',
    language: 'kotlin',
    summary: 'Jetpack DataStore Preferences repository persisting activeTopicId, darkModeForWebsites, multi-account tabs, URLs, Desktop UA flags, cooldown timers, and relay chain state.',
    content: sessionStateRepositoryKt,
  },
  {
    path: 'app/src/main/java/com/multiai/browser/data/settings/CompressionSettingsRepository.kt',
    name: 'CompressionSettingsRepository.kt',
    group: 'Room & Export',
    language: 'kotlin',
    summary: 'EncryptedSharedPreferences persisting SummarizationMode (WEB_TAB_SUMMARIZER default / EXTERNAL_API), 6 provider presets, summarizerTabId, autoContinueSameProvider, targetBudgetChars (default 18k), and verbatimTailTurns (2-12).',
    content: compressionSettingsRepositoryKt,
  },
  {
    path: 'app/src/main/java/com/multiai/browser/data/local/TopicEntity.kt',
    name: 'TopicEntity.kt',
    group: 'Room & Export',
    language: 'kotlin',
    summary: 'Room database entity storing topicId, title, activeAccountSlotId, lastChatUrl, hopCount, activeChainId, latestHandoffBrief, and rawTranscriptPath.',
    content: topicEntityKt,
  },
  {
    path: 'app/src/main/java/com/multiai/browser/data/local/TopicDao.kt',
    name: 'TopicDao.kt',
    group: 'Room & Export',
    language: 'kotlin',
    summary: 'Room DAO for upserting, observing, counting, and deleting decoupled Topic Workspaces.',
    content: topicDaoKt,
  },
  {
    path: 'app/src/main/java/com/multiai/browser/data/local/ChatTranscriptEntity.kt',
    name: 'ChatTranscriptEntity.kt',
    group: 'Room & Export',
    language: 'kotlin',
    summary: 'Room database entity storing transcriptFilePath (absolute path to full markdown on disk), previewText (first ≤500 chars), rawTranscriptPath (.md), handoffBriefPath (.txt), chainId, and hopNumber for multi-hop relay tracking. markdownContent removed in v5 migration to avoid SQLite 2 MB CursorWindow limit.',
    content: chatTranscriptEntityKt,
  },
  {
    path: 'app/src/main/java/com/multiai/browser/data/local/ChatTranscriptDao.kt',
    name: 'ChatTranscriptDao.kt',
    group: 'Room & Export',
    language: 'kotlin',
    summary: 'Room DAO for inserting, observing all, counting, and deleting extracted transcripts.',
    content: chatTranscriptDaoKt,
  },
  {
    path: 'app/src/main/java/com/multiai/browser/data/local/BrowserDatabase.kt',
    name: 'BrowserDatabase.kt',
    group: 'Room & Export',
    language: 'kotlin',
    summary: 'Room database (v5) providing ChatTranscriptDao and TopicDao. MIGRATION_4_5 adds transcriptFilePath and previewText columns and drops markdownContent.',
    content: browserDatabaseKt,
  },
  {
    path: 'app/src/main/java/com/multiai/browser/data/export/TranscriptExporter.kt',
    name: 'TranscriptExporter.kt',
    group: 'Room & Export',
    language: 'kotlin',
    summary: 'Exports transcripts (.md), handoff briefs (.txt), temporary handoff_source_transcript.md attachments, and WebView binary downloads to internal storage and MediaStore Downloads.',
    content: transcriptExporterKt,
  },
  {
    path: 'app/src/main/assets/scraper_profiles.json',
    name: 'scraper_profiles.json',
    group: 'Gradle & Assets',
    language: 'json',
    summary: 'Hardened DOM selectors ([data-turn-key], .bg-user-message), DeepSeek DeepThink/search/citation stripSelectors (.ds-think-content, .ds-thinking, .ds-markdown-cite), ChatGPT/Claude/Gemini/DeepSeek inputSelectors, fileInputSelector, and quotaTriggers.',
    content: scraperProfilesJson,
  },
  {
    path: 'app/src/main/AndroidManifest.xml',
    name: 'AndroidManifest.xml',
    group: 'Gradle & Assets',
    language: 'xml',
    summary: 'Declares INTERNET, RECORD_AUDIO, allowBackup=false, WebView.MetricsOptOut=true, FileProvider authority, and MainActivity configChanges (including smallestScreenSize and uiMode).',
    content: androidManifest,
  },
  {
    path: 'app/src/main/res/xml/file_paths.xml',
    name: 'file_paths.xml',
    group: 'Gradle & Assets',
    language: 'xml',
    summary: 'FileProvider XML paths exposing internal transcripts/ and handoffs/ folders safely via content:// URIs.',
    content: filePathsXml,
  },
  {
    path: 'app/build.gradle.kts',
    name: 'app/build.gradle.kts',
    group: 'Gradle & Assets',
    language: 'gradle',
    summary: 'Module Gradle build script with Compose BOM, androidx.webkit, Room, KSP, DataStore, OkHttp, unitTests.isReturnDefaultValues, and org.json test dependency.',
    content: appBuildGradle,
  },
  {
    path: 'gradle/wrapper/gradle-wrapper.properties',
    name: 'gradle-wrapper.properties',
    group: 'Gradle & Assets',
    language: 'properties',
    summary: 'Gradle 8.9 wrapper distribution configuration for GitHub Actions CI builds.',
    content: gradleWrapperProperties,
  },
  {
    path: 'gradle/libs.versions.toml',
    name: 'libs.versions.toml',
    group: 'Gradle & Assets',
    language: 'toml',
    summary: 'Version catalog for AGP 8.7.2, Kotlin 2.0.21, org.jetbrains.kotlin.plugin.compose, androidx.webkit 1.12.1, KSP, Compose BOM, Room, DataStore, OkHttp, and Security Crypto.',
    content: libsVersionsToml,
  },
  {
    path: 'build.gradle.kts',
    name: 'build.gradle.kts',
    group: 'Gradle & Assets',
    language: 'gradle',
    summary: 'Top-level Gradle plugins declaration including KSP.',
    content: rootBuildGradle,
  },
  {
    path: 'settings.gradle.kts',
    name: 'settings.gradle.kts',
    group: 'Gradle & Assets',
    language: 'gradle',
    summary: 'Project repositories and :app module registration.',
    content: settingsGradle,
  },
  {
    path: 'gradle.properties',
    name: 'gradle.properties',
    group: 'Gradle & Assets',
    language: 'gradle',
    summary: 'JVM memory and AndroidX configuration.',
    content: gradleProperties,
  },
  {
    path: 'app/proguard-rules.pro',
    name: 'proguard-rules.pro',
    group: 'Gradle & Assets',
    language: 'gradle',
    summary: 'ProGuard keep rules for release builds.',
    content: proguardRules,
  },
  {
    path: 'app/src/main/res/values/strings.xml',
    name: 'strings.xml',
    group: 'Gradle & Assets',
    language: 'xml',
    summary: 'Application string resources.',
    content: stringsXml,
  },
  {
    path: 'app/src/main/res/values/themes.xml',
    name: 'themes.xml',
    group: 'Gradle & Assets',
    language: 'xml',
    summary: 'Base Android window theme for Edge-to-Edge Compose hosting.',
    content: themesXml,
  },
  {
    path: 'app/src/test/java/com/multiai/browser/UserAgentSanitizerTest.kt',
    name: 'UserAgentSanitizerTest.kt',
    group: 'Tests',
    language: 'kotlin',
    summary: 'JUnit 4 unit tests verifying "; wv" removal, Chrome Mobile UA, and Desktop Chrome UA switching.',
    content: userAgentSanitizerTestKt,
  },
  {
    path: 'app/src/test/java/com/multiai/browser/SessionIsolationManagerTest.kt',
    name: 'SessionIsolationManagerTest.kt',
    group: 'Tests',
    language: 'kotlin',
    summary: 'JUnit 4 tests verifying Google/Apple/Auth0/Microsoft OAuth preservation, same-provider CookieSwapPlan, OAuth popup return, X-Requested-With suppression, RFC 5987 filenames, v2 sessionStorage, HTTPS upgrade, and tracker filtering.',
    content: sessionIsolationManagerTestKt,
  },
  {
    path: 'app/src/test/java/com/multiai/browser/TranscriptExtractorTest.kt',
    name: 'TranscriptExtractorTest.kt',
    group: 'Tests',
    language: 'kotlin',
    summary: 'JUnit 4 tests verifying SingleFile IntersectionObserver hydration hook, Gemini English/Arabic heading stripping, Tier 1 ChatGPT/Claude/DeepSeek parsers, and Tier 2 Turndown rules.',
    content: transcriptExtractorTestKt,
  },
  {
    path: 'app/src/test/java/com/multiai/browser/QuotaDetectorTest.kt',
    name: 'QuotaDetectorTest.kt',
    group: 'Tests',
    language: 'kotlin',
    summary: 'JUnit 4 unit tests verifying QuotaDetectorBridge observer script generation and chat-message exclusion.',
    content: quotaDetectorTestKt,
  },
  {
    path: 'app/src/test/java/com/multiai/browser/CompressionServiceTest.kt',
    name: 'CompressionServiceTest.kt',
    group: 'Tests',
    language: 'kotlin',
    summary: 'JUnit 4 tests verifying direct assistant-bubble DOM reader across ChatGPT/Claude/Gemini/DeepSeek, turn-count-independent >20-char + 2.5s completion with stale-stream grace, multi-turn post-prompt aggregation, >6,000-char .md attachment delegation, Test Connection probe, and normalizeConversationChainKey.',
    content: compressionServiceTestKt,
  },
  {
    path: 'app/src/test/java/com/multiai/browser/HandoffInjectorTest.kt',
    name: 'HandoffInjectorTest.kt',
    group: 'Tests',
    language: 'kotlin',
    summary: 'JUnit 4 tests verifying compatible file-input availability detection, quota-aware raw .md auto-suggest policy, iframe/inert/visibility guards, IME compositionend, Trusted-Types <p> fallback, markdown file filter, and zero auto-submit.',
    content: handoffInjectorTestKt,
  },
];
