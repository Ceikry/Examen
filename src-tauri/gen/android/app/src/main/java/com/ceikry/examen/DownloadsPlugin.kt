package com.ceikry.examen

import android.Manifest
import android.app.Activity
import android.content.ContentValues
import android.os.Build
import android.os.Environment
import android.provider.MediaStore
import app.tauri.PermissionState
import app.tauri.annotation.Command
import app.tauri.annotation.InvokeArg
import app.tauri.annotation.Permission
import app.tauri.annotation.PermissionCallback
import app.tauri.annotation.TauriPlugin
import app.tauri.plugin.Invoke
import app.tauri.plugin.JSObject
import app.tauri.plugin.Plugin
import java.io.File

@InvokeArg
class SaveArgs {
  lateinit var fileName: String
  lateinit var contents: String
}

/**
 * Saves a confession guide into the public Downloads folder, where every
 * file manager (and the "Files"/"Downloads" app) shows it.
 * Registered from Rust in src-tauri/src/export.rs.
 */
@TauriPlugin(
  permissions = [
    Permission(strings = [Manifest.permission.WRITE_EXTERNAL_STORAGE], alias = "storage")
  ]
)
class DownloadsPlugin(private val activity: Activity) : Plugin(activity) {
  @Command
  fun saveToDownloads(invoke: Invoke) {
    // Android 10+ needs no permission for MediaStore Downloads; older
    // versions need WRITE_EXTERNAL_STORAGE (declared with maxSdkVersion 28).
    if (Build.VERSION.SDK_INT < Build.VERSION_CODES.Q && getPermissionState("storage") != PermissionState.GRANTED) {
      requestPermissionForAlias("storage", invoke, "storagePermissionCallback")
      return
    }
    write(invoke)
  }

  @PermissionCallback
  private fun storagePermissionCallback(invoke: Invoke) {
    if (getPermissionState("storage") == PermissionState.GRANTED) {
      write(invoke)
    } else {
      invoke.reject("Storage permission is needed to save to Downloads.")
    }
  }

  private fun write(invoke: Invoke) {
    try {
      val args = invoke.parseArgs(SaveArgs::class.java)
      val bytes = args.contents.toByteArray(Charsets.UTF_8)
      val savedName: String
      if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
        val resolver = activity.contentResolver
        val values = ContentValues().apply {
          put(MediaStore.MediaColumns.DISPLAY_NAME, args.fileName)
          put(MediaStore.MediaColumns.MIME_TYPE, "text/plain")
          put(MediaStore.MediaColumns.RELATIVE_PATH, Environment.DIRECTORY_DOWNLOADS)
          put(MediaStore.MediaColumns.IS_PENDING, 1)
        }
        val uri = resolver.insert(MediaStore.Downloads.EXTERNAL_CONTENT_URI, values)
          ?: throw IllegalStateException("Could not create the file in Downloads.")
        try {
          resolver.openOutputStream(uri)?.use { it.write(bytes) }
            ?: throw IllegalStateException("Could not open the file for writing.")
          resolver.update(uri, ContentValues().apply { put(MediaStore.MediaColumns.IS_PENDING, 0) }, null, null)
        } catch (e: Exception) {
          resolver.delete(uri, null, null)
          throw e
        }
        // MediaStore may have renamed it (e.g. "name (1).txt") to avoid a clash.
        savedName = resolver.query(uri, arrayOf(MediaStore.MediaColumns.DISPLAY_NAME), null, null, null)?.use {
          if (it.moveToFirst()) it.getString(0) else null
        } ?: args.fileName
      } else {
        @Suppress("DEPRECATION")
        val dir = Environment.getExternalStoragePublicDirectory(Environment.DIRECTORY_DOWNLOADS)
        dir.mkdirs()
        var file = File(dir, args.fileName)
        var n = 1
        while (file.exists()) {
          file = File(dir, args.fileName.replace(Regex("\\.txt$"), "") + " (${n++}).txt")
        }
        file.writeBytes(bytes)
        savedName = file.name
      }
      val ret = JSObject()
      ret.put("location", "Downloads/$savedName")
      invoke.resolve(ret)
    } catch (e: Exception) {
      invoke.reject(e.message ?: "Could not save to Downloads.")
    }
  }
}
