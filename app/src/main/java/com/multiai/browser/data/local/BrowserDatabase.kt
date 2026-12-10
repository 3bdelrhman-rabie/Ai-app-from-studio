package com.multiai.browser.data.local

import android.content.Context
import androidx.room.Database
import androidx.room.Room
import androidx.room.RoomDatabase
import androidx.room.migration.Migration
import androidx.sqlite.db.SupportSQLiteDatabase

@Database(
    entities = [ChatTranscriptEntity::class, TopicEntity::class],
    version = 5,
    exportSchema = false
)
abstract class BrowserDatabase : RoomDatabase() {

    abstract fun chatTranscriptDao(): ChatTranscriptDao
    abstract fun topicDao(): TopicDao

    companion object {
        @Volatile
        private var INSTANCE: BrowserDatabase? = null

        /**
         * v4 -> v5: replace TEXT markdownContent column with
         * transcriptFilePath TEXT NOT NULL ('' default) and
         * previewText TEXT NOT NULL ('' default).
         *
         * Uses table-reconstruction (compatible with all Android SQLite versions)
         * rather than DROP COLUMN (requires SQLite 3.35+ / Android 12+).
         * Existing rows get empty strings for the new columns; transcript content
         * is already on disk at rawTranscriptPath so nothing is lost.
         */
        val MIGRATION_4_5 = object : Migration(4, 5) {
            override fun migrate(db: SupportSQLiteDatabase) {
                // 1. Create the new table without markdownContent.
                db.execSQL("""
                    CREATE TABLE IF NOT EXISTS chat_transcripts_new (
                        id INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL,
                        providerId TEXT NOT NULL,
                        providerLabel TEXT NOT NULL,
                        sourceUrl TEXT NOT NULL,
                        pageTitle TEXT NOT NULL,
                        messageCount INTEGER NOT NULL,
                        codeBlockCount INTEGER NOT NULL,
                        transcriptFilePath TEXT NOT NULL DEFAULT '',
                        previewText TEXT NOT NULL DEFAULT '',
                        rawTranscriptPath TEXT NOT NULL,
                        handoffBriefPath TEXT,
                        handoffBriefContent TEXT,
                        publicDownloadUri TEXT,
                        publicHandoffUri TEXT,
                        chainId TEXT NOT NULL DEFAULT '',
                        hopNumber INTEGER NOT NULL DEFAULT 1,
                        createdAtEpochMs INTEGER NOT NULL
                    )
                """.trimIndent())
                // 2. Copy existing rows; transcriptFilePath gets rawTranscriptPath as a
                //    sensible default so the file share path still works for old records.
                db.execSQL("""
                    INSERT INTO chat_transcripts_new
                        (id, providerId, providerLabel, sourceUrl, pageTitle, messageCount,
                         codeBlockCount, transcriptFilePath, previewText, rawTranscriptPath,
                         handoffBriefPath, handoffBriefContent, publicDownloadUri,
                         publicHandoffUri, chainId, hopNumber, createdAtEpochMs)
                    SELECT id, providerId, providerLabel, sourceUrl, pageTitle, messageCount,
                           codeBlockCount,
                           rawTranscriptPath,
                           SUBSTR(COALESCE(markdownContent, ''), 1, 500),
                           rawTranscriptPath,
                           handoffBriefPath, handoffBriefContent, publicDownloadUri,
                           publicHandoffUri,
                           COALESCE(chainId, 'chain_' || id),
                           COALESCE(hopNumber, 1),
                           createdAtEpochMs
                    FROM chat_transcripts
                """.trimIndent())
                // 3. Swap tables.
                db.execSQL("DROP TABLE chat_transcripts")
                db.execSQL("ALTER TABLE chat_transcripts_new RENAME TO chat_transcripts")
            }
        }

        fun getInstance(context: Context): BrowserDatabase {
            return INSTANCE ?: synchronized(this) {
                INSTANCE ?: Room.databaseBuilder(
                    context.applicationContext,
                    BrowserDatabase::class.java,
                    "multi_ai_browser.db"
                )
                    .addMigrations(MIGRATION_4_5)
                    .build()
                    .also { INSTANCE = it }
            }
        }
    }
}
