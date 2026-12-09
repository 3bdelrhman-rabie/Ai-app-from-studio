package com.multiai.browser.data.local

import android.os.Bundle
import android.os.Parcel
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext
import java.io.ByteArrayInputStream
import java.io.ByteArrayOutputStream
import java.util.zip.GZIPInputStream
import java.util.zip.GZIPOutputStream

/**
 * Handles serialization of WebView Bundle state to byte arrays for Room storage.
 * Uses Android Parcel to convert Bundle to/from ByteArray.
 * 
 * **BLOB Size Protection**: Android's SQLite CursorWindow crashes with
 * SQLiteBlobTooBigException when a single BLOB column exceeds ~2MB.
 * This repository caps saved state at 1.5MB to stay safely under that limit.
 * 
 * **GZIP Compression**: HTML/DOM state is highly compressible (~80% reduction).
 * Compression is applied before size check, raising effective limit from 1.5MB → ~7-10MB.
 */
class WebViewStateRepository(private val dao: WebViewStateDao) {

    companion object {
        /**
         * Maximum BLOB size in bytes for WebView state persistence.
         * Android SQLite CursorWindow limit is ~2MB; we cap at 1.5MB for safety margin.
         */
        private const val MAX_BLOB_SIZE_BYTES = 1_572_864 // 1.5 MB
    }

    private fun compress(data: ByteArray): ByteArray {
        val outputStream = ByteArrayOutputStream()
        GZIPOutputStream(outputStream).use { it.write(data) }
        return outputStream.toByteArray()
    }

    private fun decompress(data: ByteArray): ByteArray {
        return try {
            GZIPInputStream(ByteArrayInputStream(data)).use { it.readBytes() }
        } catch (e: Exception) {
            // Backward compatibility: if decompression fails, assume uncompressed legacy blob
            android.util.Log.i("WebViewStateRepository", "GZIP decompression failed, treating as uncompressed legacy blob")
            data
        }
    }

    suspend fun saveWebViewState(tabId: String, bundle: Bundle) = withContext(Dispatchers.IO) {
        val bytes = bundleToByteArray(bundle)
        val compressed = compress(bytes)
        
        // Android SQLite CursorWindow crashes on BLOB > ~2MB; cap compressed size at 1.5MB
        if (compressed.size > MAX_BLOB_SIZE_BYTES) {
            android.util.Log.w(
                "WebViewStateRepository",
                "Skipping WebView state save for tab $tabId: ${compressed.size} bytes (compressed from ${bytes.size}) " +
                "exceeds $MAX_BLOB_SIZE_BYTES byte limit (Android SQLite CursorWindow cap ~2MB). " +
                "Compression ratio: ${(100.0 * compressed.size / bytes.size).toInt()}%"
            )
            return@withContext
        }
        
        val entity = WebViewStateEntity(
            tabId = tabId,
            stateBundle = compressed,
            savedAtEpochMs = System.currentTimeMillis(),
            lastKnownUrl = null  // URL saved separately via saveLastKnownUrl()
        )
        dao.save(entity)
    }

    suspend fun loadWebViewState(tabId: String): Bundle? = withContext(Dispatchers.IO) {
        try {
            val entity = dao.load(tabId) ?: return@withContext null
            val compressed = entity.stateBundle ?: return@withContext null
            val bytes = decompress(compressed)  // Handles both compressed and legacy uncompressed
            byteArrayToBundle(bytes)
        } catch (e: Exception) {
            // Catch any corruption, deserialization failure, or SQLite errors
            android.util.Log.w("WebViewStateRepository", "Failed to load/decompress WebView state for tab $tabId", e)
            // Delete corrupted state to prevent repeated failures
            try { dao.delete(tabId) } catch (_: Exception) { }
            null
        }
    }

    suspend fun deleteWebViewState(tabId: String) = withContext(Dispatchers.IO) {
        dao.delete(tabId)
    }

    suspend fun clearAll() = withContext(Dispatchers.IO) {
        dao.deleteAll()
    }

    suspend fun saveLastKnownUrl(tabId: String, url: String) = withContext(Dispatchers.IO) {
        try {
            // Store URL as a separate column in WebViewStateEntity
            val entity = dao.load(tabId)
            if (entity != null) {
                dao.save(entity.copy(lastKnownUrl = url))
            } else {
                // Create new entity with just the URL (no state bundle yet)
                dao.save(WebViewStateEntity(
                    tabId = tabId,
                    stateBundle = null,
                    savedAtEpochMs = System.currentTimeMillis(),
                    lastKnownUrl = url
                ))
            }
        } catch (e: Exception) {
            android.util.Log.w("WebViewStateRepository", "Failed to save URL for tab $tabId", e)
        }
    }

    suspend fun loadLastKnownUrl(tabId: String): String? = withContext(Dispatchers.IO) {
        try {
            dao.load(tabId)?.lastKnownUrl
        } catch (e: Exception) {
            android.util.Log.w("WebViewStateRepository", "Failed to load URL for tab $tabId", e)
            null
        }
    }

    private fun bundleToByteArray(bundle: Bundle): ByteArray {
        val parcel = Parcel.obtain()
        return try {
            parcel.writeBundle(bundle)
            parcel.marshall()
        } finally {
            parcel.recycle()
        }
    }

    private fun byteArrayToBundle(bytes: ByteArray): Bundle? {
        val parcel = Parcel.obtain()
        return try {
            parcel.unmarshall(bytes, 0, bytes.size)
            parcel.setDataPosition(0)
            parcel.readBundle(Bundle::class.java.classLoader)
        } finally {
            parcel.recycle()
        }
    }
}
