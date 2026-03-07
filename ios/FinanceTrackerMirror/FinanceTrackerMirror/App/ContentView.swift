import SwiftUI

struct ContentView: View {
    @StateObject private var store = TrackerWebViewStore()

    var body: some View {
        ZStack(alignment: .topTrailing) {
            // Full-screen web app — no chrome cluttering the finance UI
            TrackerWebView(store: store)
                .ignoresSafeArea()

            // Minimal floating controls
            HStack(spacing: 10) {
                // Back button only appears when navigating away from the main app
                // (e.g., Microsoft OneDrive sign-in page)
                if store.canGoBack {
                    CircleButton(systemImage: "chevron.left", label: "Back") {
                        store.goBack()
                    }
                    .transition(.scale.combined(with: .opacity))
                }

                CircleButton(
                    systemImage: store.isLoading ? "xmark" : "arrow.clockwise",
                    label: store.isLoading ? "Stop" : "Refresh"
                ) {
                    store.refresh()
                }
            }
            .padding(.top, 60)
            .padding(.trailing, 16)
            .animation(.easeInOut(duration: 0.2), value: store.canGoBack)
        }
    }
}

// MARK: - Floating action button

private struct CircleButton: View {
    let systemImage: String
    let label: String
    let action: () -> Void

    var body: some View {
        Button(action: action) {
            Image(systemName: systemImage)
                .font(.system(size: 15, weight: .semibold))
                .foregroundStyle(.primary)
                .frame(width: 38, height: 38)
                .background(.ultraThinMaterial, in: Circle())
                .shadow(color: .black.opacity(0.15), radius: 4, y: 2)
        }
        .accessibilityLabel(label)
    }
}

#Preview {
    ContentView()
}
