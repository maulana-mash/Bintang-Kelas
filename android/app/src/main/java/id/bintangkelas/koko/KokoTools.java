package id.bintangkelas.koko;

import android.app.Activity;
import android.content.Context;
import android.content.Intent;
import android.net.Uri;
import android.print.PrintAttributes;
import android.print.PrintManager;
import androidx.activity.result.ActivityResult;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.ActivityCallback;
import com.getcapacitor.annotation.CapacitorPlugin;
import java.io.OutputStream;
import java.io.IOException;
import java.nio.charset.StandardCharsets;

@CapacitorPlugin(name = "KokoTools")
public class KokoTools extends Plugin {
    @PluginMethod
    public void pulse(PluginCall call) {
        getActivity().runOnUiThread(() -> {
            android.view.View view = getBridge().getWebView();
            boolean finish = Boolean.TRUE.equals(call.getBoolean("finish", false));
            int type = android.view.HapticFeedbackConstants.KEYBOARD_TAP;
            if (android.os.Build.VERSION.SDK_INT >= 30 && finish) {
                type = android.view.HapticFeedbackConstants.CONFIRM;
            }
            view.performHapticFeedback(type);
            call.resolve();
        });
    }

    @PluginMethod
    public void save(PluginCall call) {
        String data = call.getString("data");
        if (data == null || data.length() > 1048576) {
            call.reject("Cadangan tidak valid");
            return;
        }
        Intent intent = new Intent(Intent.ACTION_CREATE_DOCUMENT);
        intent.addCategory(Intent.CATEGORY_OPENABLE);
        intent.setType("application/json");
        intent.putExtra(Intent.EXTRA_TITLE, "Bintang-Kelas.json");
        try {
            startActivityForResult(call, intent, "writeBackup");
        } catch (Exception error) {
            call.reject("Pemilih dokumen tidak tersedia", error);
        }
    }

    @ActivityCallback
    private void writeBackup(PluginCall call, ActivityResult result) {
        if (call == null) return;
        Intent answer = result.getData();
        if (result.getResultCode() != Activity.RESULT_OK || answer == null || answer.getData() == null) {
            call.reject("Batal", "CANCEL");
            return;
        }
        Uri uri = answer.getData();
        String data = call.getString("data");
        if (data == null || !"content".equals(uri.getScheme())) {
            call.reject("Dokumen tidak tersedia");
            return;
        }
        try (OutputStream out = getContext().getContentResolver().openOutputStream(uri, "wt")) {
            if (out == null) throw new IOException("Tidak ada lokasi penyimpanan");
            out.write(data.getBytes(StandardCharsets.UTF_8));
        } catch (Exception err) {
            call.reject("Gagal menulis cadangan", err);
            return;
        }
        call.resolve();
    }

    @PluginMethod
    public void printPage(PluginCall call) {
        getActivity().runOnUiThread(() -> {
            try {
                PrintManager manager = (PrintManager) getActivity().getSystemService(Context.PRINT_SERVICE);
                String title = "Soal Bintang Kelas";
                manager.print(title, getBridge().getWebView().createPrintDocumentAdapter(title),
                    new PrintAttributes.Builder().build());
                call.resolve();
            } catch (Exception err) {
                call.reject("Cetak belum tersedia", err);
            }
        });
    }
}
