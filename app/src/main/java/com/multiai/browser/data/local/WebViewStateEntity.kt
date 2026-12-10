package com.multiai.browser.data.local

import androidx.room.ColumnInfo
import androidx.room.Entity
import androidx.room.PrimaryKey

/**
 * Stores WebView saveState() Bundle data for tab restoration after process death.
 * Each tab's navigation history, scroll position, and form data are serialized
 * as a byte array from Bundle.
 */
@Entity(tableName = "webview_states")
data class WebViewStateEntity(
    @PrimaryKey
    @ColumnInfo(name = "tab_id")
    val tabId: String,

    /**
     * Serialized WebView Bundle from saveState(Bundle).
     * Null means no saved state available.
     */
    @ColumnInfo(name = "state_bundle", typeAffinity = ColumnInfo.BLOB)
    val stateBundle: ByteArray?,

    @ColumnInfo(name = "saved_at_epoch_ms")
    val savedAtEpochMs: Long,

    /**
     * Last known URL for this tab, persisted independently of state bundle.
     * Used for URL restoration when state bundle save was skipped due to size limit,
     * or when SPA navigation (pushState/replaceState) updates URL without page reload.
     */
    @ColumnInfo(name = "last_known_url")
    val lastKnownUrl: String? = null
) {
    override fun equals(other: Any?): Boolean {
        if (this === other) return true
        if (javaClass != other?.javaClass) return false

        other as WebViewStateEntity

        if (tabId != other.tabId) return false
        if (stateBundle != null) {
            if (other.stateBundle == null) return false
            if (!stateBundle.contentEquals(other.stateBundle)) return false
        } else if (other.stateBundle != null) return false
        if (savedAtEpochMs != other.savedAtEpochMs) return false

        return true
    }

    override fun hashCode(): Int {
        var result = tabId.hashCode()
        result = 31 * result + (stateBundle?.contentHashCode() ?: 0)
        result = 31 * result + savedAtEpochMs.hashCode()
        return result
    }
}
