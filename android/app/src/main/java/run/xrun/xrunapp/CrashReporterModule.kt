package run.xrun.xrunapp

import android.content.Context
import com.facebook.react.bridge.Arguments
import com.facebook.react.bridge.Promise
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.ReactContextBaseJavaModule
import com.facebook.react.bridge.ReactMethod
import com.facebook.react.bridge.WritableArray
import com.facebook.react.bridge.WritableMap
import org.json.JSONArray
import org.json.JSONObject
import java.io.File
import java.io.PrintWriter
import java.io.StringWriter

class CrashReporterModule(reactContext: ReactApplicationContext) : ReactContextBaseJavaModule(reactContext) {
    override fun getName() = "CrashReporter"

    @ReactMethod
    fun drainPending(promise: Promise) {
        try {
            val arr: WritableArray = Arguments.createArray()
            val dir = pendingDir(reactApplicationContext)
            val files = dir.listFiles { f -> f.isFile && f.name.endsWith(".json") } ?: emptyArray()

            files.sortBy { it.name }
            for (f in files) {
                try {
                    val text = f.readText(Charsets.UTF_8)
                    val obj = JSONObject(text)
                    val map: WritableMap = Arguments.createMap()
                    map.putDouble("timestamp", obj.optLong("timestamp", 0L).toDouble())
                    map.putString("threadName", obj.optString("threadName", "unknown"))
                    map.putString("message", obj.optString("message", ""))
                    map.putString("stack", obj.optString("stack", ""))
                    if (obj.has("buildVersionCode")) map.putInt("buildVersionCode", obj.optInt("buildVersionCode"))
                    if (obj.has("buildVersionName")) map.putString("buildVersionName", obj.optString("buildVersionName"))
                    arr.pushMap(map)
                } catch (_: Throwable) {

                } finally {
                    try { f.delete() } catch (_: Throwable) {  }
                }
            }
            promise.resolve(arr)
        } catch (e: Throwable) {
            promise.reject("DRAIN_PENDING_FAILED", e)
        }
    }

    companion object {
        private const val MAX_PENDING_FILES = 20
        private const val STACK_MAX_CHARS = 8000

        @Volatile private var installed = false

        @JvmStatic
        fun installHandler(appContext: Context) {
            if (installed) return
            installed = true
            val prev = Thread.getDefaultUncaughtExceptionHandler()
            Thread.setDefaultUncaughtExceptionHandler { thread, throwable ->
                try {
                    writePending(appContext, thread, throwable)
                } catch (_: Throwable) {

                }

                if (prev != null) {
                    try { prev.uncaughtException(thread, throwable) } catch (_: Throwable) {  }
                } else {
                    android.os.Process.killProcess(android.os.Process.myPid())
                }
            }
        }

        private fun writePending(appContext: Context, thread: Thread, throwable: Throwable) {
            val dir = pendingDir(appContext)
            if (!dir.exists()) dir.mkdirs()
            pruneOldFiles(dir)

            val sw = StringWriter()
            throwable.printStackTrace(PrintWriter(sw))
            val stack = sw.toString().let { if (it.length > STACK_MAX_CHARS) it.substring(0, STACK_MAX_CHARS) else it }

            val obj = JSONObject()
            val now = System.currentTimeMillis()
            obj.put("timestamp", now)
            obj.put("threadName", thread.name ?: "unknown")
            obj.put("message", throwable.message ?: throwable.javaClass.name)
            obj.put("stack", stack)
            try {
                val info = appContext.packageManager.getPackageInfo(appContext.packageName, 0)
                obj.put("buildVersionCode", info.longVersionCode.toInt())
                obj.put("buildVersionName", info.versionName ?: "")
            } catch (_: Throwable) {  }

            val file = File(dir, "${now}.json")
            file.writeText(obj.toString(), Charsets.UTF_8)
        }

        private fun pruneOldFiles(dir: File) {
            val files = dir.listFiles { f -> f.isFile && f.name.endsWith(".json") } ?: return
            if (files.size < MAX_PENDING_FILES) return
            files.sortBy { it.name }
            val toDelete = files.size - MAX_PENDING_FILES + 1
            for (i in 0 until toDelete) {
                try { files[i].delete() } catch (_: Throwable) {  }
            }
        }

        private fun pendingDir(appContext: Context): File {
            return File(appContext.filesDir, "crash_reporter_pending")
        }
    }
}
