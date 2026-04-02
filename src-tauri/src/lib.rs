use tokio::io::{AsyncReadExt, AsyncWriteExt};
use tokio::net::TcpListener;

#[tauri::command]
async fn start_oauth_listener() -> Result<String, String> {
    let listener = TcpListener::bind("127.0.0.1:0")
        .await
        .map_err(|e| e.to_string())?;
    let port = listener.local_addr().map_err(|e| e.to_string())?.port();

    let port_str = port.to_string();

    tauri::async_runtime::spawn(async move {
        if let Ok((mut stream, _)) = listener.accept().await {
            let mut buf = vec![0u8; 4096];
            let n = stream.read(&mut buf).await.unwrap_or(0);
            let request = String::from_utf8_lossy(&buf[..n]).to_string();

            let path = request
                .lines()
                .next()
                .and_then(|line| line.split_whitespace().nth(1))
                .unwrap_or("/");

            let response_body = "<html><body><h2>Sign-in successful!</h2><p>You can close this window and return to the app.</p><script>window.close();</script></body></html>".to_string();
            let response = format!(
                "HTTP/1.1 200 OK\r\nContent-Type: text/html\r\nContent-Length: {}\r\nConnection: close\r\n\r\n{}",
                response_body.len(),
                response_body
            );
            let _ = stream.write_all(response.as_bytes()).await;
            let _ = stream.flush().await;

            let temp_dir = std::env::temp_dir();
            let oauth_file = temp_dir.join("eoc_oauth_callback.txt");
            let _ = std::fs::write(&oauth_file, path);
        }
    });

    Ok(port_str)
}

#[tauri::command]
async fn poll_oauth_callback() -> Result<Option<String>, String> {
    let temp_dir = std::env::temp_dir();
    let oauth_file = temp_dir.join("eoc_oauth_callback.txt");

    if oauth_file.exists() {
        let content = std::fs::read_to_string(&oauth_file).map_err(|e| e.to_string())?;
        let _ = std::fs::remove_file(&oauth_file);
        Ok(Some(content))
    } else {
        Ok(None)
    }
}

#[tauri::command]
async fn fetch_ccc(paragraph: String) -> Result<String, String> {
    let url = format!("http://www.scborromeo.org/ccc/para/{}.htm", paragraph);

    // Use a simple TCP connection to avoid TLS/reqwest issues with plain HTTP
    use tokio::net::TcpStream;

    let stream = TcpStream::connect("www.scborromeo.org:80")
        .await
        .map_err(|e| format!("Connect failed: {}", e))?;

    let request = format!(
        "GET /ccc/para/{}.htm HTTP/1.1\r\nHost: www.scborromeo.org\r\nConnection: close\r\nUser-Agent: ExaminationOfConscience/1.0\r\n\r\n",
        paragraph
    );

    let (mut reader, mut writer) = stream.into_split();

    use tokio::io::AsyncWriteExt;
    writer.write_all(request.as_bytes()).await.map_err(|e| format!("Write failed: {}", e))?;
    writer.shutdown().await.map_err(|e| format!("Shutdown failed: {}", e))?;

    use tokio::io::AsyncReadExt;
    let mut response = Vec::new();
    reader.read_to_end(&mut response).await.map_err(|e| format!("Read failed: {}", e))?;

    let html = String::from_utf8_lossy(&response).to_string();

    // Check for HTTP 200
    if !html.starts_with("HTTP/1.1 200") && !html.starts_with("HTTP/1.0 200") {
        let first_line = html.lines().next().unwrap_or("unknown");
        return Err(format!("HTTP error: {}", first_line));
    }

    // Extract text between <td class=text> and </td>
    if let Some(start) = html.find("<td class=text>") {
        let after = &html[start + 15..];
        if let Some(end) = after.find("</td>") {
            let raw = &after[..end];
            // Strip HTML tags
            let mut text = String::new();
            let mut in_tag = false;
            for ch in raw.chars() {
                if ch == '<' {
                    in_tag = true;
                } else if ch == '>' {
                    in_tag = false;
                } else if !in_tag {
                    text.push(ch);
                }
            }
            // Clean up whitespace
            let text = text.split_whitespace().collect::<Vec<_>>().join(" ");
            return Ok(text.trim().to_string());
        }
    }

    Err(format!("Could not extract paragraph text. URL: {}", url))
}

#[tauri::command]
async fn open_url(app: tauri::AppHandle, url: String) -> Result<(), String> {
    tauri_plugin_shell::ShellExt::shell(&app)
        .open(&url, None)
        .map_err(|e| format!("Failed to open URL: {}", e))
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_store::Builder::default().build())
        .plugin(tauri_plugin_shell::init())
        .plugin(tauri_plugin_http::init())
        .setup(|app| {
            if cfg!(debug_assertions) {
                app.handle().plugin(
                    tauri_plugin_log::Builder::default()
                        .level(log::LevelFilter::Info)
                        .build(),
                )?;
            }
            Ok(())
        })
        .invoke_handler(tauri::generate_handler![
            start_oauth_listener,
            poll_oauth_callback,
            fetch_ccc,
            open_url
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
