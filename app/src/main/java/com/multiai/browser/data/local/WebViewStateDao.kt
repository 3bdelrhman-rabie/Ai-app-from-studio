package com.multiai.browser.data.local

import androidx.room.Dao
import androidx.room.Insert
import androidx.room.OnConflictStrategy
import androidx.room.Query

@Dao
interface WebViewStateDao {

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun save(state: WebViewStateEntity)

    @Query("SELECT * FROM webview_states WHERE tab_id = :tabId")
    suspend fun load(tabId: String): WebViewStateEntity?

    @Query("DELETE FROM webview_states WHERE tab_id = :tabId")
    suspend fun delete(tabId: String)

    @Query("DELETE FROM webview_states")
    suspend fun deleteAll()
}
