//! Native shell for Orbital Lab.
//!
//! The whole lab is a static web app bundled into the binary (see `frontendDist`),
//! so it runs fully offline. The only native behaviour we add is sending external
//! links (GitHub, docs) to the system browser instead of navigating the app window.

use tauri::{WebviewUrl, WebviewWindowBuilder};
use tauri_plugin_opener::OpenerExt;

fn is_internal(url: &url::Url) -> bool {
    match url.scheme() {
        "tauri" | "asset" | "about" | "data" | "blob" => true,
        "http" | "https" => matches!(
            url.host_str(),
            Some("tauri.localhost") | Some("localhost") | Some("127.0.0.1")
        ),
        _ => false,
    }
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .setup(|app| {
            let handle = app.handle().clone();
            let builder = WebviewWindowBuilder::new(app, "main", WebviewUrl::default())
                .on_navigation(move |url| {
                    if is_internal(url) {
                        return true;
                    }
                    let _ = handle.opener().open_url(url.as_str(), None::<&str>);
                    false
                });

            #[cfg(desktop)]
            let builder = builder
                .title("Orbital Lab — Interactive Organometallic Chemistry")
                .inner_size(1440.0, 920.0)
                .min_inner_size(960.0, 640.0)
                .center()
                .resizable(true);

            builder.build()?;
            Ok(())
        })
        .run(tauri::generate_context!())
        .expect("error while running Orbital Lab");
}
