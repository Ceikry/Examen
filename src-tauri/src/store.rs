//! Local persistence. Everything lives in a single JSON file in the app's
//! private data directory; nothing ever leaves the device.

use serde::{Deserialize, Serialize};
use std::fs;
use std::path::PathBuf;
use std::sync::Mutex;

#[derive(Debug, Clone, Default, Serialize, Deserialize)]
#[serde(rename_all = "camelCase", default)]
pub struct Settings {
    /// Date of the last confession, `YYYY-MM-DD`.
    pub last_confession: Option<String>,
    /// The user has never been to confession.
    pub first_confession: bool,
    /// States of life used to skip questions that don't apply
    /// (e.g. "married", "parent", "child", "student", "employer").
    pub life_states: Vec<String>,
    /// Whether the user has reviewed their states of life at least once.
    pub profile_set: bool,
    /// Text size multiplier chosen in the app (None = 1.0).
    pub text_scale: Option<f64>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct ExamItem {
    pub question_id: String,
    pub section: String,
    pub text: String,
    pub confession: String,
    pub gravity: String,
    pub count: u32,
    /// The count is the user's best estimate.
    #[serde(default)]
    pub approximate: bool,
    #[serde(default)]
    pub note: Option<String>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct Examination {
    pub id: String,
    pub created_at: String,
    #[serde(default)]
    pub completed_at: Option<String>,
    /// Snapshot of the last-confession setting when the examination was made.
    #[serde(default)]
    pub last_confession: Option<String>,
    #[serde(default)]
    pub first_confession: bool,
    pub opening_prayer: String,
    pub act_of_contrition: String,
    pub items: Vec<ExamItem>,
    #[serde(default)]
    pub confessed_at: Option<String>,
}

#[derive(Debug, Clone, Default, Serialize, Deserialize)]
#[serde(rename_all = "camelCase", default)]
pub struct AppData {
    pub settings: Settings,
    pub examinations: Vec<Examination>,
    /// An examination in progress, owned entirely by the frontend.
    pub draft: Option<serde_json::Value>,
}

pub struct Store {
    path: PathBuf,
    data: Mutex<AppData>,
}

impl Store {
    pub fn load(dir: PathBuf) -> Result<Self, String> {
        fs::create_dir_all(&dir).map_err(|e| format!("Could not create data directory: {e}"))?;
        let path = dir.join("examen.json");
        let data = match fs::read_to_string(&path) {
            Ok(text) => serde_json::from_str(&text).unwrap_or_else(|e| {
                // Keep the unreadable file around rather than silently losing it.
                let _ = fs::rename(&path, path.with_extension("json.corrupt"));
                eprintln!("examen.json was unreadable ({e}); starting fresh");
                AppData::default()
            }),
            Err(_) => AppData::default(),
        };
        Ok(Self { path, data: Mutex::new(data) })
    }

    pub fn snapshot(&self) -> AppData {
        self.data.lock().unwrap().clone()
    }

    /// Applies `f` to the data and persists the result atomically.
    pub fn update<T>(&self, f: impl FnOnce(&mut AppData) -> T) -> Result<T, String> {
        let mut data = self.data.lock().unwrap();
        let out = f(&mut data);
        let json = serde_json::to_string_pretty(&*data).map_err(|e| e.to_string())?;
        let tmp = self.path.with_extension("json.tmp");
        fs::write(&tmp, json).map_err(|e| format!("Could not save: {e}"))?;
        fs::rename(&tmp, &self.path).map_err(|e| format!("Could not save: {e}"))?;
        Ok(out)
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    /// Shapes exactly as the frontend (src/lib/api.ts) sends them.
    const EXAM: &str = r#"{
        "id": "abc", "createdAt": "2026-12-27T08:00:00.000Z", "completedAt": "2026-12-27T08:30:00.000Z",
        "lastConfession": "2026-11-02", "firstConfession": false,
        "openingPrayer": "veni-sancte", "actOfContrition": "traditional", "confessedAt": null,
        "items": [{ "questionId": "c3-missed-mass", "section": "Third Commandment", "text": "Have I…?",
                    "confession": "I missed Mass", "gravity": "grave", "count": 2, "approximate": true, "note": null }]
    }"#;

    #[test]
    fn examination_round_trips_with_frontend_field_names() {
        let exam: Examination = serde_json::from_str(EXAM).unwrap();
        assert_eq!(exam.items[0].count, 2);
        assert!(exam.items[0].approximate);
        let back = serde_json::to_value(&exam).unwrap();
        assert_eq!(back["items"][0]["questionId"], "c3-missed-mass");
        assert_eq!(back["lastConfession"], "2026-11-02");
    }

    #[test]
    fn store_persists_and_reloads() {
        let dir = std::env::temp_dir().join(format!("examen-test-{}", std::process::id()));
        let store = Store::load(dir.clone()).unwrap();
        store
            .update(|d| {
                d.settings.last_confession = Some("2026-11-02".into());
                d.settings.life_states = vec!["married".into()];
                d.examinations.push(serde_json::from_str(EXAM).unwrap());
            })
            .unwrap();
        let reloaded = Store::load(dir.clone()).unwrap().snapshot();
        assert_eq!(reloaded.settings.last_confession.as_deref(), Some("2026-11-02"));
        assert_eq!(reloaded.examinations.len(), 1);
        let json: serde_json::Value =
            serde_json::from_str(&fs::read_to_string(dir.join("examen.json")).unwrap()).unwrap();
        assert_eq!(json["settings"]["lifeStates"][0], "married");
        fs::remove_dir_all(dir).unwrap();
    }

    #[test]
    fn corrupt_file_is_set_aside_not_lost() {
        let dir = std::env::temp_dir().join(format!("examen-corrupt-{}", std::process::id()));
        fs::create_dir_all(&dir).unwrap();
        fs::write(dir.join("examen.json"), "{not json").unwrap();
        let store = Store::load(dir.clone()).unwrap();
        assert!(store.snapshot().examinations.is_empty());
        assert!(dir.join("examen.json.corrupt").exists());
        fs::remove_dir_all(dir).unwrap();
    }
}
