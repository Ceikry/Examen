mod export;
mod store;

use store::{AppData, Examination, Settings, Store};
use tauri::{AppHandle, Manager, State, WebviewWindow};

#[tauri::command]
fn load_data(store: State<'_, Store>) -> AppData {
    store.snapshot()
}

#[tauri::command]
fn save_settings(store: State<'_, Store>, settings: Settings) -> Result<(), String> {
    store.update(|d| d.settings = settings)
}

/// Inserts or replaces an examination, keeping the newest first.
#[tauri::command]
fn save_examination(store: State<'_, Store>, examination: Examination) -> Result<(), String> {
    store.update(|d| {
        d.examinations.retain(|e| e.id != examination.id);
        d.examinations.push(examination);
        d.examinations.sort_by(|a, b| b.created_at.cmp(&a.created_at));
    })
}

#[tauri::command]
fn delete_examinations(store: State<'_, Store>, ids: Vec<String>) -> Result<(), String> {
    store.update(|d| d.examinations.retain(|e| !ids.contains(&e.id)))
}

#[tauri::command]
fn save_draft(store: State<'_, Store>, draft: Option<serde_json::Value>) -> Result<(), String> {
    store.update(|d| d.draft = draft)
}

/// Records that the user went to confession on `date` (`YYYY-MM-DD`),
/// optionally marking the examination they used.
#[tauri::command]
fn record_confession(
    store: State<'_, Store>,
    date: String,
    examination_id: Option<String>,
) -> Result<AppData, String> {
    store.update(|d| {
        d.settings.last_confession = Some(date.clone());
        d.settings.first_confession = false;
        if let Some(id) = examination_id {
            if let Some(exam) = d.examinations.iter_mut().find(|e| e.id == id) {
                exam.confessed_at = Some(date);
            }
        }
        d.clone()
    })
}

#[tauri::command]
async fn export_script(
    app: AppHandle,
    window: WebviewWindow,
    file_name: String,
    contents: String,
) -> Result<Option<String>, String> {
    let file_name = export::sanitize_file_name(&file_name);
    export::save(&app, &window, &file_name, &contents).await
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_dialog::init())
        .plugin(export::plugin())
        .setup(|app| {
            let dir = app.path().app_data_dir()?;
            app.manage(Store::load(dir)?);
            Ok(())
        })
        .invoke_handler(tauri::generate_handler![
            load_data,
            save_settings,
            save_examination,
            delete_examinations,
            save_draft,
            record_confession,
            export_script,
        ])
        .run(tauri::generate_context!())
        .expect("error while running Examen");
}
