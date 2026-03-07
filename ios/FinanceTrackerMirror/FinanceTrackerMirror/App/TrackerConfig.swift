import Foundation

enum TrackerConfiguration {
    /// URL of the bundled index.html inside the WebMirror resource folder.
    /// This is always used — no remote URL needed.
    static var bundledHomeURL: URL? {
        Bundle.main.url(forResource: "index", withExtension: "html", subdirectory: "WebMirror")
    }
}
