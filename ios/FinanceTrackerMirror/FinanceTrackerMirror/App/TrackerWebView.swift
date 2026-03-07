import SwiftUI
import WebKit
import AuthenticationServices
import Vision
import UIKit

// MARK: - File Download Handler

/// Receives base64-encoded file data from JavaScript ("fileDownload" message handler)
/// and presents a native iOS share sheet so the user can save or AirDrop the file.
private final class FileDownloadHandler: NSObject, WKScriptMessageHandler {

    func userContentController(
        _ userContentController: WKUserContentController,
        didReceive message: WKScriptMessage
    ) {
        guard
            let body     = message.body as? [String: Any],
            let base64   = body["base64"]   as? String,
            let filename = body["filename"] as? String,
            let data     = Data(base64Encoded: base64)
        else { return }

        let tempURL = FileManager.default.temporaryDirectory
            .appendingPathComponent(filename)

        do { try data.write(to: tempURL) } catch { return }

        DispatchQueue.main.async {
            guard let vc = Self.topViewController() else { return }
            let share = UIActivityViewController(
                activityItems: [tempURL],
                applicationActivities: nil
            )
            if let pop = share.popoverPresentationController {
                pop.sourceView = vc.view
                pop.sourceRect = CGRect(
                    x: vc.view.bounds.midX, y: vc.view.bounds.midY,
                    width: 0, height: 0
                )
                pop.permittedArrowDirections = []
            }
            vc.present(share, animated: true)
            DispatchQueue.main.asyncAfter(deadline: .now() + 120) {
                try? FileManager.default.removeItem(at: tempURL)
            }
        }
    }

    private static func topViewController() -> UIViewController? {
        guard
            let scene = UIApplication.shared.connectedScenes
                .compactMap({ $0 as? UIWindowScene })
                .first(where: { $0.activationState == .foregroundActive }),
            let window = scene.windows.first(where: { $0.isKeyWindow })
        else { return nil }
        var vc = window.rootViewController
        while let presented = vc?.presentedViewController { vc = presented }
        return vc
    }
}

// MARK: - OneDrive OAuth Handler

/// Receives an OAuth authorization URL from JavaScript ("oneDriveAuth" message handler)
/// and opens it with ASWebAuthenticationSession — the Apple-approved OAuth method.
/// On completion it calls back into JavaScript: window.__oneDriveAuthResolve(code)
/// or window.__oneDriveAuthReject(errorMessage).
private final class OneDriveAuthHandler: NSObject,
    WKScriptMessageHandler,
    ASWebAuthenticationPresentationContextProviding
{
    weak var webView: WKWebView?
    private var session: ASWebAuthenticationSession?

    func userContentController(
        _ userContentController: WKUserContentController,
        didReceive message: WKScriptMessage
    ) {
        guard
            let body          = message.body as? [String: Any],
            let authURLString = body["authUrl"]       as? String,
            let expectedState = body["expectedState"] as? String,
            let authURL       = URL(string: authURLString)
        else { return }

        DispatchQueue.main.async { self.startSession(authURL: authURL, expectedState: expectedState) }
    }

    private func startSession(authURL: URL, expectedState: String) {
        session = ASWebAuthenticationSession(
            url: authURL,
            callbackURLScheme: "fintracker"
        ) { [weak self] callbackURL, error in
            guard let self else { return }

            if let error {
                let isCancelled = (error as? ASWebAuthenticationSessionError)?.code == .canceledLogin
                self.reject(isCancelled ? "Sign-in was cancelled." : error.localizedDescription)
                return
            }
            guard let callbackURL else {
                self.reject("No callback URL received.")
                return
            }

            let items    = URLComponents(url: callbackURL, resolvingAgainstBaseURL: false)?.queryItems ?? []
            let code     = items.first(where: { $0.name == "code"              })?.value ?? ""
            let state    = items.first(where: { $0.name == "state"             })?.value ?? ""
            let errCode  = items.first(where: { $0.name == "error"             })?.value ?? ""
            let errDesc  = items.first(where: { $0.name == "error_description" })?.value ?? ""

            if !errCode.isEmpty { self.reject(errDesc.isEmpty ? errCode : errDesc); return }
            guard state == expectedState else { self.reject("Security check failed — please retry."); return }
            guard !code.isEmpty          else { self.reject("No authorization code received."); return }
            self.resolve(code: code)
        }
        session?.presentationContextProvider = self
        session?.prefersEphemeralWebBrowserSession = false   // reuse Microsoft session cookies
        session?.start()
    }

    private func resolve(code: String) {
        let safe = jsEscape(code)
        callJS("window.__oneDriveAuthResolve && window.__oneDriveAuthResolve('\(safe)');")
    }

    private func reject(_ msg: String) {
        let safe = jsEscape(msg)
        callJS("window.__oneDriveAuthReject && window.__oneDriveAuthReject('\(safe)');")
    }

    private func jsEscape(_ s: String) -> String {
        s.replacingOccurrences(of: "\\", with: "\\\\")
         .replacingOccurrences(of: "'",  with: "\\'")
         .replacingOccurrences(of: "\n", with: "\\n")
    }

    private func callJS(_ js: String) {
        DispatchQueue.main.async { self.webView?.evaluateJavaScript(js) }
    }

    func presentationAnchor(for session: ASWebAuthenticationSession) -> ASPresentationAnchor {
        webView?.window ?? UIWindow()
    }
}

// MARK: - Native OCR Handler

/// Receives base64 image payloads from JavaScript ("nativeOCR" message handler),
/// runs Vision text recognition on-device, and returns extracted text back to JS.
private final class NativeOCRHandler: NSObject, WKScriptMessageHandler {
    weak var webView: WKWebView?

    func userContentController(
        _ userContentController: WKUserContentController,
        didReceive message: WKScriptMessage
    ) {
        guard
            let body = message.body as? [String: Any],
            let requestId = body["requestId"] as? String,
            let imageDataUrl = body["imageDataUrl"] as? String
        else { return }

        DispatchQueue.global(qos: .userInitiated).async { [weak self] in
            guard let self else { return }
            do {
                let text = try self.extractText(from: imageDataUrl)
                self.sendResult(requestId: requestId, text: text, error: nil)
            } catch {
                self.sendResult(requestId: requestId, text: "", error: error.localizedDescription)
            }
        }
    }

    private func extractText(from dataUrl: String) throws -> String {
        let imageData: Data
        if let commaIndex = dataUrl.firstIndex(of: ",") {
            let base64 = String(dataUrl[dataUrl.index(after: commaIndex)...])
            guard let decoded = Data(base64Encoded: base64) else {
                throw NSError(domain: "NativeOCR", code: 1, userInfo: [NSLocalizedDescriptionKey: "Invalid image payload."])
            }
            imageData = decoded
        } else {
            guard let decoded = Data(base64Encoded: dataUrl) else {
                throw NSError(domain: "NativeOCR", code: 2, userInfo: [NSLocalizedDescriptionKey: "Invalid base64 image data."])
            }
            imageData = decoded
        }

        guard let image = UIImage(data: imageData), let cgImage = image.cgImage else {
            throw NSError(domain: "NativeOCR", code: 3, userInfo: [NSLocalizedDescriptionKey: "Unsupported image format."])
        }

        let request = VNRecognizeTextRequest()
        request.recognitionLevel = .accurate
        request.usesLanguageCorrection = true
        request.recognitionLanguages = ["en-US"]

        let handler = VNImageRequestHandler(cgImage: cgImage, options: [:])
        try handler.perform([request])

        let observations = request.results ?? []
        let lines = observations.compactMap { $0.topCandidates(1).first?.string }
        return lines.joined(separator: "\n")
    }

    private func sendResult(requestId: String, text: String, error: String?) {
        let payload: [String: Any] = [
            "requestId": requestId,
            "text": text,
            "error": error ?? ""
        ]
        guard
            let jsonData = try? JSONSerialization.data(withJSONObject: payload),
            let json = String(data: jsonData, encoding: .utf8)
        else { return }
        DispatchQueue.main.async { [weak self] in
            self?.webView?.evaluateJavaScript("window.__nativeOcrResult && window.__nativeOcrResult(\(json));")
        }
    }
}

// MARK: - Web View Store (Observable State)

final class TrackerWebViewStore: NSObject, ObservableObject {
    @Published var canGoBack    = false
    @Published var canGoForward = false
    @Published var isLoading    = true

    let webView: WKWebView

    private let downloadHandler = FileDownloadHandler()
    private let authHandler     = OneDriveAuthHandler()
    private let nativeOCRHandler = NativeOCRHandler()
    private var didLoad         = false

    override init() {
        let config = WKWebViewConfiguration()
        config.websiteDataStore = .default()                              // persistent localStorage
        config.preferences.javaScriptCanOpenWindowsAutomatically = true
        config.defaultWebpagePreferences.allowsContentJavaScript = true
        config.allowsInlineMediaPlayback = true
        config.mediaTypesRequiringUserActionForPlayback = []

        // Register JS message handlers
        let uc = WKUserContentController()
        config.userContentController = uc

        webView = WKWebView(frame: .zero, configuration: config)
        webView.allowsBackForwardNavigationGestures = true
        webView.scrollView.keyboardDismissMode = .onDrag
        webView.isOpaque = false
        webView.backgroundColor = .clear

        super.init()

        uc.add(downloadHandler, name: "fileDownload")
        uc.add(authHandler,     name: "oneDriveAuth")
        uc.add(nativeOCRHandler, name: "nativeOCR")
        authHandler.webView = webView
        nativeOCRHandler.webView = webView
    }

    func loadInitialIfNeeded() {
        guard !didLoad else { return }
        didLoad = true
        loadBundledApp()
    }

    func loadBundledApp() {
        guard let url = TrackerConfiguration.bundledHomeURL else { return }
        webView.loadFileURL(url, allowingReadAccessTo: url.deletingLastPathComponent())
    }

    func refresh()   { webView.reload() }
    func goBack()    { if webView.canGoBack    { webView.goBack()    } }
    func goForward() { if webView.canGoForward { webView.goForward() } }

    func syncState() {
        canGoBack    = webView.canGoBack
        canGoForward = webView.canGoForward
        isLoading    = webView.isLoading
    }
}

// MARK: - SwiftUI Web View Wrapper

struct TrackerWebView: UIViewRepresentable {
    @ObservedObject var store: TrackerWebViewStore

    func makeCoordinator() -> Coordinator { Coordinator(store: store) }

    func makeUIView(context: Context) -> WKWebView {
        store.webView.navigationDelegate = context.coordinator
        store.webView.uiDelegate         = context.coordinator
        store.loadInitialIfNeeded()
        return store.webView
    }

    func updateUIView(_ uiView: WKWebView, context: Context) {}

    // MARK: Coordinator
    final class Coordinator: NSObject, WKNavigationDelegate, WKUIDelegate {
        private let store: TrackerWebViewStore
        init(store: TrackerWebViewStore) { self.store = store }

        func webView(_ wv: WKWebView, didStartProvisionalNavigation _: WKNavigation!) { store.syncState() }
        func webView(_ wv: WKWebView, didFinish _: WKNavigation!)                     { store.syncState() }
        func webView(_ wv: WKWebView, didFail _: WKNavigation!, withError _: Error)   { store.syncState() }
        func webView(_ wv: WKWebView, didFailProvisionalNavigation _: WKNavigation!, withError _: Error) { store.syncState() }

        func webViewWebContentProcessDidTerminate(_ webView: WKWebView) {
            store.loadBundledApp()   // reload bundled app if web process crashes
        }

        func webView(
            _ webView: WKWebView,
            decidePolicyFor action: WKNavigationAction,
            decisionHandler: @escaping (WKNavigationActionPolicy) -> Void
        ) {
            guard let url = action.request.url else { decisionHandler(.allow); return }
            let scheme = url.scheme?.lowercased() ?? ""
            if ["tel", "mailto", "sms", "maps"].contains(scheme) {
                UIApplication.shared.open(url)
                decisionHandler(.cancel)
                return
            }
            decisionHandler(.allow)
        }

        // window.open → load in the same WebView
        func webView(
            _ webView: WKWebView,
            createWebViewWith _: WKWebViewConfiguration,
            for action: WKNavigationAction,
            windowFeatures _: WKWindowFeatures
        ) -> WKWebView? {
            if action.targetFrame == nil, let url = action.request.url {
                webView.load(URLRequest(url: url))
            }
            return nil
        }
    }
}
