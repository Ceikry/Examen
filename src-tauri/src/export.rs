//! Saving a confession guide outside the app.
//!
//! - Desktop: a native "Save as" dialog, starting in the Documents folder.
//! - Android: straight into the public Downloads folder (via MediaStore).
//! - iOS: the app's Documents folder, which the Files app shows under
//!   "On My iPhone › Examen" (see `Info.ios.plist`).

use tauri::plugin::{Builder, TauriPlugin};
use tauri::{AppHandle, Runtime, WebviewWindow};

#[cfg(target_os = "android")]
use tauri::Manager;

#[cfg(target_os = "android")]
struct AndroidDownloads<R: Runtime>(tauri::plugin::PluginHandle<R>);

/// Registers the native Android half of the exporter (`DownloadsPlugin.kt`).
pub fn plugin<R: Runtime>() -> TauriPlugin<R> {
    Builder::new("examen-export")
        .setup(|_app, _api| {
            #[cfg(target_os = "android")]
            {
                let handle = _api.register_android_plugin("com.ceikry.examen", "DownloadsPlugin")?;
                _app.manage(AndroidDownloads(handle));
            }
            Ok(())
        })
        .build()
}

/// Keeps only characters that are safe in a file name on every platform.
pub fn sanitize_file_name(name: &str) -> String {
    let cleaned: String = name
        .chars()
        .map(|c| if c.is_ascii_alphanumeric() || matches!(c, '-' | '_' | '.' | ' ') { c } else { '-' })
        .collect();
    let cleaned = cleaned.trim().trim_start_matches('.').to_string();
    let stem = if cleaned.is_empty() { "Confession guide".to_string() } else { cleaned };
    if stem.to_ascii_lowercase().ends_with(".txt") { stem } else { format!("{stem}.txt") }
}

/// Returns a human-readable location for the saved file, or `None` if the
/// user cancelled.
#[cfg(desktop)]
pub async fn save<R: Runtime>(
    app: &AppHandle<R>,
    window: &WebviewWindow<R>,
    file_name: &str,
    contents: &str,
) -> Result<Option<String>, String> {
    use tauri::Manager;
    use tauri_plugin_dialog::DialogExt;

    let mut dialog = app
        .dialog()
        .file()
        .set_title("Save confession guide")
        .set_file_name(file_name)
        .add_filter("Text file", &["txt"])
        .set_parent(window);
    if let Ok(dir) = app.path().document_dir() {
        dialog = dialog.set_directory(dir);
    }
    let picked = tauri::async_runtime::spawn_blocking(move || dialog.blocking_save_file())
        .await
        .map_err(|e| e.to_string())?;
    let Some(picked) = picked else { return Ok(None) };
    let path = picked.into_path().map_err(|e| e.to_string())?;
    std::fs::write(&path, contents).map_err(|e| format!("Could not write {}: {e}", path.display()))?;
    Ok(Some(path.display().to_string()))
}

#[cfg(target_os = "android")]
pub async fn save<R: Runtime>(
    app: &AppHandle<R>,
    _window: &WebviewWindow<R>,
    file_name: &str,
    contents: &str,
) -> Result<Option<String>, String> {
    #[derive(serde::Deserialize)]
    struct Saved {
        location: String,
    }
    let handle = app.state::<AndroidDownloads<R>>();
    let saved: Saved = handle
        .0
        .run_mobile_plugin_async(
            "saveToDownloads",
            serde_json::json!({ "fileName": file_name, "contents": contents }),
        )
        .await
        .map_err(|e| e.to_string())?;
    Ok(Some(saved.location))
}

#[cfg(target_os = "ios")]
pub async fn save<R: Runtime>(
    app: &AppHandle<R>,
    _window: &WebviewWindow<R>,
    file_name: &str,
    contents: &str,
) -> Result<Option<String>, String> {
    use tauri::Manager;

    let dir = app.path().document_dir().map_err(|e| e.to_string())?;
    std::fs::create_dir_all(&dir).map_err(|e| e.to_string())?;
    std::fs::write(dir.join(file_name), contents).map_err(|e| format!("Could not save: {e}"))?;
    Ok(Some(format!("Files › On My iPhone › Examen › {file_name}")))
}

#[cfg(test)]
mod tests {
    use super::sanitize_file_name;

    #[test]
    fn strips_paths_and_adds_extension() {
        assert_eq!(sanitize_file_name("../../etc/passwd"), "-..-etc-passwd.txt");
        assert_eq!(sanitize_file_name("Confession 2026-12-27"), "Confession 2026-12-27.txt");
        assert_eq!(sanitize_file_name("notes.TXT"), "notes.TXT");
        assert_eq!(sanitize_file_name("  "), "Confession guide.txt");
    }
}
