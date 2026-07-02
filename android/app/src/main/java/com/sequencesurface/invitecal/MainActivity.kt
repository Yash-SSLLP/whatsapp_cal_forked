package com.sequencesurface.invitecal

import android.Manifest
import android.content.ContentUris
import android.content.ContentValues
import android.content.Intent
import android.content.pm.PackageManager
import android.net.Uri
import android.os.Bundle
import android.provider.CalendarContract
import android.view.Menu
import android.view.MenuItem
import android.webkit.JavascriptInterface
import android.webkit.WebView
import android.webkit.WebViewClient
import androidx.appcompat.app.AppCompatActivity
import androidx.core.app.ActivityCompat
import androidx.core.content.ContextCompat
import org.json.JSONObject
import java.util.Calendar
import java.util.TimeZone

/**
 * Fully offline "Invite → Calendar".
 *
 * Everything — multilingual detection, chrono date parsing, the review UI — runs
 * inside the WebView from bundled assets (file:///android_asset/www). There is no
 * server and no Google login. Confirmed events are written straight into the phone's
 * calendar via the CalendarContract provider (with 1-day + 4-hour reminders), or, if
 * calendar permission is declined, handed to the system calendar composer to save.
 */
class MainActivity : AppCompatActivity() {

    private lateinit var web: WebView
    private var pendingSharedText: String? = null
    private var pageReady = false

    // Event JSON waiting on the calendar-permission prompt.
    private var pendingEvent: JSONObject? = null

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_main)

        web = findViewById(R.id.web)
        web.settings.javaScriptEnabled = true
        web.settings.domStorageEnabled = true
        web.addJavascriptInterface(Bridge(), "AndroidCal")
        web.webViewClient = object : WebViewClient() {
            override fun onPageFinished(view: WebView?, url: String?) {
                pageReady = true
                flushSharedText()
            }
        }
        web.loadUrl("file:///android_asset/www/index.html")

        stageIntent(intent)
    }

    override fun onNewIntent(intent: Intent) {
        super.onNewIntent(intent)
        setIntent(intent)
        stageIntent(intent)
        if (pageReady) flushSharedText()
    }

    /** Pull shared invite text out of a SEND intent and hold it for the page. */
    private fun stageIntent(intent: Intent?) {
        if (intent?.action == Intent.ACTION_SEND && intent.type == "text/plain") {
            val shared = intent.getStringExtra(Intent.EXTRA_TEXT).orEmpty()
            if (shared.isNotBlank()) pendingSharedText = shared
        }
    }

    private fun flushSharedText() {
        val text = pendingSharedText ?: return
        pendingSharedText = null
        val js = "window.receiveSharedText(" + JSONObject.quote(text) + ");"
        web.evaluateJavascript(js, null)
    }

    private fun jsResult(ok: Boolean, message: String) {
        val js = "window.__calResult(" + ok + "," + JSONObject.quote(message) + ");"
        runOnUiThread { web.evaluateJavascript(js, null) }
    }

    // ------------------------------------------------------------------
    // JS ↔ native bridge
    // ------------------------------------------------------------------
    inner class Bridge {
        /** Called from the page with the confirmed event as JSON. */
        @JavascriptInterface
        fun addEvent(json: String) {
            val ev = try { JSONObject(json) } catch (e: Exception) {
                jsResult(false, "Couldn't read the event details."); return
            }
            runOnUiThread {
                if (hasCalendarPermission()) {
                    insertDirect(ev)
                } else {
                    pendingEvent = ev
                    ActivityCompat.requestPermissions(
                        this@MainActivity,
                        arrayOf(Manifest.permission.WRITE_CALENDAR, Manifest.permission.READ_CALENDAR),
                        REQ_CAL,
                    )
                }
            }
        }

        /** Open an external URL (used only for the optional Google Calendar web link). */
        @JavascriptInterface
        fun openUrl(url: String) {
            runOnUiThread {
                try {
                    startActivity(Intent(Intent.ACTION_VIEW, Uri.parse(url)))
                } catch (e: Exception) {
                    jsResult(false, "No app could open that link.")
                }
            }
        }
    }

    private fun hasCalendarPermission(): Boolean =
        ContextCompat.checkSelfPermission(this, Manifest.permission.WRITE_CALENDAR) ==
            PackageManager.PERMISSION_GRANTED

    override fun onRequestPermissionsResult(
        requestCode: Int,
        permissions: Array<out String>,
        grantResults: IntArray,
    ) {
        super.onRequestPermissionsResult(requestCode, permissions, grantResults)
        if (requestCode != REQ_CAL) return
        val ev = pendingEvent
        pendingEvent = null
        if (ev == null) return
        if (grantResults.isNotEmpty() && grantResults[0] == PackageManager.PERMISSION_GRANTED) {
            insertDirect(ev)
        } else {
            // No permission — let the system calendar app take it instead.
            openComposer(ev)
        }
    }

    // ------------------------------------------------------------------
    // Calendar writing
    // ------------------------------------------------------------------

    /** Write the event straight into a writable calendar, with reminders. */
    private fun insertDirect(ev: JSONObject) {
        try {
            val calId = pickWritableCalendarId()
            if (calId == null) { openComposer(ev); return }

            val allDay = ev.optBoolean("allDay", false)
            val tz = TimeZone.getDefault().id
            val values = ContentValues().apply {
                put(CalendarContract.Events.CALENDAR_ID, calId)
                put(CalendarContract.Events.TITLE, ev.optString("title", "Event"))
                ev.optString("location").takeIf { it.isNotBlank() }
                    ?.let { put(CalendarContract.Events.EVENT_LOCATION, it) }
                ev.optString("description").takeIf { it.isNotBlank() }
                    ?.let { put(CalendarContract.Events.DESCRIPTION, it) }
                put(CalendarContract.Events.HAS_ALARM, 1)
                if (allDay) {
                    val dayStart = utcMidnight(ev.optLong("startMillis"))
                    put(CalendarContract.Events.ALL_DAY, 1)
                    put(CalendarContract.Events.EVENT_TIMEZONE, "UTC")
                    put(CalendarContract.Events.DTSTART, dayStart)
                    put(CalendarContract.Events.DTEND, dayStart + DAY_MS)
                } else {
                    put(CalendarContract.Events.EVENT_TIMEZONE, tz)
                    put(CalendarContract.Events.DTSTART, ev.optLong("startMillis"))
                    put(CalendarContract.Events.DTEND, ev.optLong("endMillis"))
                }
            }

            val uri = contentResolver.insert(CalendarContract.Events.CONTENT_URI, values)
            val eventId = uri?.let { ContentUris.parseId(it) }
            if (eventId == null || eventId <= 0) { openComposer(ev); return }

            // Reminders: 1 day + 4 hours before (or whatever the page requested).
            val reminders = ev.optJSONArray("reminders")
            if (reminders != null) {
                for (i in 0 until reminders.length()) {
                    val minutes = reminders.optInt(i, -1)
                    if (minutes < 0) continue
                    val r = ContentValues().apply {
                        put(CalendarContract.Reminders.EVENT_ID, eventId)
                        put(CalendarContract.Reminders.MINUTES, minutes)
                        put(CalendarContract.Reminders.METHOD, CalendarContract.Reminders.METHOD_ALERT)
                    }
                    contentResolver.insert(CalendarContract.Reminders.CONTENT_URI, r)
                }
            }

            jsResult(true, "✅ Added to your calendar with reminders.")
        } catch (e: Exception) {
            // Anything unexpected — fall back to the composer so the user isn't stuck.
            openComposer(ev)
        }
    }

    /** Find a visible, writable calendar; prefer the primary account calendar. */
    private fun pickWritableCalendarId(): Long? {
        val projection = arrayOf(
            CalendarContract.Calendars._ID,
            CalendarContract.Calendars.CALENDAR_ACCESS_LEVEL,
            CalendarContract.Calendars.IS_PRIMARY,
            CalendarContract.Calendars.VISIBLE,
        )
        contentResolver.query(CalendarContract.Calendars.CONTENT_URI, projection, null, null, null)
            ?.use { c ->
                var fallback: Long? = null
                while (c.moveToNext()) {
                    val id = c.getLong(0)
                    val access = c.getInt(1)
                    val isPrimary = c.getInt(2)
                    val visible = c.getInt(3)
                    val writable = access >= CalendarContract.Calendars.CAL_ACCESS_CONTRIBUTOR
                    if (!writable || visible != 1) continue
                    if (isPrimary == 1) return id
                    if (fallback == null) fallback = id
                }
                return fallback
            }
        return null
    }

    /** Hand the event to the system calendar composer (no permission needed). */
    private fun openComposer(ev: JSONObject) {
        try {
            val allDay = ev.optBoolean("allDay", false)
            val intent = Intent(Intent.ACTION_INSERT)
                .setData(CalendarContract.Events.CONTENT_URI)
                .putExtra(CalendarContract.Events.TITLE, ev.optString("title", "Event"))
                .putExtra(CalendarContract.EXTRA_EVENT_BEGIN_TIME, ev.optLong("startMillis"))
                .putExtra(CalendarContract.EXTRA_EVENT_END_TIME, ev.optLong("endMillis"))
                .putExtra(CalendarContract.EXTRA_EVENT_ALL_DAY, allDay)
            ev.optString("location").takeIf { it.isNotBlank() }
                ?.let { intent.putExtra(CalendarContract.Events.EVENT_LOCATION, it) }
            ev.optString("description").takeIf { it.isNotBlank() }
                ?.let { intent.putExtra(CalendarContract.Events.DESCRIPTION, it) }

            if (intent.resolveActivity(packageManager) != null) {
                startActivity(intent)
                jsResult(true, "Opening your calendar — review and tap Save.")
            } else {
                jsResult(false, "No calendar app found to add the event.")
            }
        } catch (e: Exception) {
            jsResult(false, "Couldn't open a calendar app.")
        }
    }

    /** UTC midnight of the calendar day that [localMillis] falls on (for all-day events). */
    private fun utcMidnight(localMillis: Long): Long {
        val local = Calendar.getInstance().apply { timeInMillis = localMillis }
        return Calendar.getInstance(TimeZone.getTimeZone("UTC")).apply {
            clear()
            set(local.get(Calendar.YEAR), local.get(Calendar.MONTH), local.get(Calendar.DAY_OF_MONTH), 0, 0, 0)
        }.timeInMillis
    }

    // ------------------------------------------------------------------
    override fun onCreateOptionsMenu(menu: Menu): Boolean {
        menu.add(0, MENU_HOME, 0, "Home")
        return true
    }

    override fun onOptionsItemSelected(item: MenuItem): Boolean = when (item.itemId) {
        MENU_HOME -> { web.loadUrl("file:///android_asset/www/index.html"); true }
        else -> super.onOptionsItemSelected(item)
    }

    @Deprecated("Deprecated in Java")
    override fun onBackPressed() {
        if (this::web.isInitialized && web.canGoBack()) web.goBack() else super.onBackPressed()
    }

    companion object {
        private const val REQ_CAL = 101
        private const val MENU_HOME = 1
        private const val DAY_MS = 24L * 60 * 60 * 1000
    }
}
