import UIKit
import Capacitor
import WebKit

class KokoViewController: CAPBridgeViewController {
    override func capacitorDidLoad() {
        bridge?.registerPluginInstance(KokoTools())
    }
}

@objc(KokoTools)
public class KokoTools: CAPPlugin, CAPBridgedPlugin {
    public let identifier = "KokoTools"
    public let jsName = "KokoTools"
    public let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "pulse", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "save", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "printPage", returnType: CAPPluginReturnPromise)
    ]

    @objc func pulse(_ call: CAPPluginCall) {
        DispatchQueue.main.async {
            let generator = UIImpactFeedbackGenerator(style: .light)
            generator.impactOccurred(intensity: call.getBool("finish", false) ? 0.85 : 0.50)
            call.resolve()
        }
    }

    @objc func save(_ call: CAPPluginCall) {
        guard let data = call.getString("data"), data.utf8.count <= 1048576 else {
            call.reject("Cadangan tidak valid")
            return
        }
        DispatchQueue.main.async {
            guard let vc = self.bridge?.viewController else {
                call.reject("Layar tidak tersedia")
                return
            }
            let file = FileManager.default.temporaryDirectory
                .appendingPathComponent("Bintang-Kelas-\(UUID().uuidString.prefix(6)).json")
            do {
                try Data(data.utf8).write(to: file, options: .atomic)
                let share = UIActivityViewController(activityItems: [file], applicationActivities: nil)
                share.popoverPresentationController?.sourceView = vc.view
                share.popoverPresentationController?.sourceRect = CGRect(x: vc.view.bounds.midX, y: vc.view.bounds.midY, width: 1, height: 1)
                share.completionWithItemsHandler = { _, sent, _, error in
                    try? FileManager.default.removeItem(at: file)
                    if let error = error { call.reject(error.localizedDescription) }
                    else if sent { call.resolve() }
                    else { call.reject("Batal", "CANCEL") }
                }
                vc.present(share, animated: true)
            } catch { call.reject(error.localizedDescription) }
        }
    }

    @objc func printPage(_ call: CAPPluginCall) {
        DispatchQueue.main.async {
            guard UIPrintInteractionController.isPrintingAvailable, let page = self.bridge?.webView else {
                call.reject("Cetak belum tersedia")
                return
            }
            let controller = UIPrintInteractionController.shared
            controller.printFormatter = page.viewPrintFormatter()
            let rect = CGRect(x: page.bounds.midX, y: page.bounds.midY, width: 1, height: 1)
            controller.present(from: rect, in: page, animated: true, completionHandler: nil)
            call.resolve()
        }
    }
}
