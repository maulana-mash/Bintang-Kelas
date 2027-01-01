package id.bintangkelas.koko;

import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.Context;
import android.content.ComponentName;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.graphics.Canvas;
import android.graphics.Color;
import android.graphics.Paint;
import android.graphics.RectF;
import android.graphics.Typeface;
import android.graphics.pdf.PdfDocument;
import android.net.Uri;
import android.os.Build;
import android.print.PrintAttributes;
import android.print.PrintJob;
import android.print.PrintManager;
import android.text.Layout;
import android.text.StaticLayout;
import android.text.TextPaint;
import androidx.activity.result.ActivityResult;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.ActivityCallback;
import com.getcapacitor.annotation.CapacitorPlugin;
import java.io.BufferedInputStream;
import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.util.ArrayList;
import java.util.Iterator;
import java.util.List;
import java.util.zip.ZipEntry;
import java.util.zip.ZipInputStream;
import org.json.JSONArray;
import org.json.JSONObject;

@CapacitorPlugin(name = "KokoTools")
public class KokoTools extends Plugin {
    private final KokoReader reader = new KokoReader();
    @PluginMethod public void speakNeural(PluginCall call) { reader.speak(getContext(), call); }
    @PluginMethod public void stopNeural(PluginCall call) { reader.stop(); call.resolve(); }
    @PluginMethod public void volumeNeural(PluginCall call) { reader.volume(call.getFloat("volume",1f)); call.resolve(); }
    @Override protected void handleOnPause() { reader.stop(); super.handleOnPause(); }
    @Override protected void handleOnDestroy() { reader.close(); super.handleOnDestroy(); }
    private static final String[] ICONS = {"orbit", "laut", "rimba", "es", "nusantara", "batik", "surya", "prasejarah", "pertanian", "bajak", "robotika", "kerajaan", "transportasi", "laboratorium", "dokter", "arsitek", "koki", "detektif"};
    private static final Object ICON_LOCK = new Object();
    private static volatile String pendingIconSkin = null;
    private static volatile boolean pickerInFlight = false;
    private static volatile boolean inBackground = false;

    public static boolean isPickerInFlight() {
        return pickerInFlight;
    }

    public static void clearPickerInFlight() {
        synchronized (ICON_LOCK) {
            pickerInFlight = false;
        }
    }

    public static void onActivityForeground() {
        synchronized (ICON_LOCK) {
            inBackground = false;
            pickerInFlight = false;
        }
    }

    public static boolean onActivityBackground(Context ctx, boolean changingConfig) {
        synchronized (ICON_LOCK) {
            if (changingConfig || pickerInFlight) return false;
            inBackground = true;
            return applyPendingIconLocked(ctx != null ? ctx.getApplicationContext() : null);
        }
    }

    private static boolean needsIconChangeLocked(Context ctx, String skin) {
        PackageManager pm = ctx.getPackageManager();
        String pkg = ctx.getPackageName();
        for (String key : ICONS) {
            ComponentName name = new ComponentName(pkg, pkg + ".Koko_" + key);
            int state = pm.getComponentEnabledSetting(name);
            boolean on = state == PackageManager.COMPONENT_ENABLED_STATE_ENABLED ||
                    (state == PackageManager.COMPONENT_ENABLED_STATE_DEFAULT && key.equals("orbit"));
            if (key.equals(skin) && !on) return true;
            if (!key.equals(skin) && on) return true;
        }
        return false;
    }

    // Dijalankan dari MainActivity.onStop() (atau saat setIcon tiba ketika aplikasi sudah di latar belakang)
    // agar OS Android/HyperOS tidak menutup paksa aplikasi yang sedang dipakai saat alias peluncur diganti.
    public static boolean applyPendingIcon(Context ctx) {
        synchronized (ICON_LOCK) {
            return applyPendingIconLocked(ctx != null ? ctx.getApplicationContext() : null);
        }
    }

    private static boolean applyPendingIconLocked(Context ctx) {
        String skin = pendingIconSkin;
        if (skin == null || ctx == null) return false;
        pendingIconSkin = null;
        PackageManager pm = ctx.getPackageManager();
        String pkg = ctx.getPackageName();
        try {
            List<ComponentName> disable = new ArrayList<>();
            ComponentName enable = null;
            for (String key : ICONS) {
                ComponentName name = new ComponentName(pkg, pkg + ".Koko_" + key);
                int state = pm.getComponentEnabledSetting(name);
                boolean on = state == PackageManager.COMPONENT_ENABLED_STATE_ENABLED ||
                        (state == PackageManager.COMPONENT_ENABLED_STATE_DEFAULT && key.equals("orbit"));
                if (key.equals(skin) && !on) enable = name;
                if (!key.equals(skin) && on) disable.add(name);
            }
            if (enable == null && disable.isEmpty()) return false;
            if (Build.VERSION.SDK_INT >= 33) {
                List<PackageManager.ComponentEnabledSetting> updates = new ArrayList<>();
                if (enable != null) updates.add(new PackageManager.ComponentEnabledSetting(enable,
                        PackageManager.COMPONENT_ENABLED_STATE_ENABLED, PackageManager.DONT_KILL_APP));
                for (ComponentName name : disable) updates.add(new PackageManager.ComponentEnabledSetting(name,
                        PackageManager.COMPONENT_ENABLED_STATE_DISABLED, PackageManager.DONT_KILL_APP));
                pm.setComponentEnabledSettings(updates);
            } else {
                if (enable != null) pm.setComponentEnabledSetting(enable,
                        PackageManager.COMPONENT_ENABLED_STATE_ENABLED, PackageManager.DONT_KILL_APP);
                for (ComponentName name : disable) pm.setComponentEnabledSetting(name,
                        PackageManager.COMPONENT_ENABLED_STATE_DISABLED, PackageManager.DONT_KILL_APP);
            }
            return true;
        } catch (RuntimeException ignored) {
            return false;
        }
    }

    @PluginMethod
    public void setIcon(PluginCall call) {
        String skin = call.getString("skin");
        if (skin == null || !java.util.Arrays.asList(ICONS).contains(skin)) {
            call.reject("Kostum tidak dikenal");
            return;
        }
        Context ctx = getContext();
        if (ctx == null) {
            call.reject("Konteks aplikasi belum siap");
            return;
        }
        try {
            boolean changed;
            boolean deferred = false;
            synchronized (ICON_LOCK) {
                changed = needsIconChangeLocked(ctx, skin);
                if (!changed) {
                    pendingIconSkin = null;
                } else {
                    pendingIconSkin = skin;
                    if (inBackground && !pickerInFlight) {
                        changed = applyPendingIconLocked(ctx.getApplicationContext());
                        deferred = false;
                    } else {
                        deferred = true;
                    }
                }
            }
            JSObject ret = new JSObject();
            ret.put("skin", skin);
            ret.put("changed", changed);
            ret.put("deferred", deferred);
            call.resolve(ret);
        } catch (RuntimeException e) {
            call.reject("Ikon Koko gagal dijadwalkan", e);
        }
    }

    private static final int A4_WIDTH = 595;
    private static final int A4_HEIGHT = 842;
    private static final float MARGIN_X = 36f;
    private static final float MARGIN_TOP = 38f;
    private static final float MARGIN_BOTTOM = 44f;
    private static final float CONTENT_W = A4_WIDTH - (MARGIN_X * 2f);

    @PluginMethod
    public void pulse(PluginCall call) {
        getActivity().runOnUiThread(() -> {
            android.view.View view = getBridge().getWebView();
            boolean finish = Boolean.TRUE.equals(call.getBoolean("finish", false));
            int type = android.view.HapticFeedbackConstants.KEYBOARD_TAP;
            if (Build.VERSION.SDK_INT >= 30 && finish) {
                type = android.view.HapticFeedbackConstants.CONFIRM;
            }
            view.performHapticFeedback(type);
            call.resolve();
        });
    }

    @PluginMethod
    public void save(PluginCall call) {
        String data = call.getString("data");
        if (data == null || data.length() > 2097152) {
            call.reject("Cadangan tidak valid", "INVALID");
            return;
        }
        String name = call.getString("filename", "Bintang-Kelas.json");
        Intent intent = new Intent(Intent.ACTION_CREATE_DOCUMENT);
        intent.addCategory(Intent.CATEGORY_OPENABLE);
        intent.setType("application/json");
        intent.putExtra(Intent.EXTRA_TITLE, name);
        try {
            pickerInFlight = true;
            startActivityForResult(call, intent, "writeBackup");
        } catch (Exception error) {
            pickerInFlight = false;
            call.reject("Pemilih dokumen tidak tersedia", "UNAVAILABLE", error);
        }
    }

    @ActivityCallback
    private void writeBackup(PluginCall call, ActivityResult result) {
        pickerInFlight = false;
        if (call == null) return;
        Intent answer = result.getData();
        if (result.getResultCode() != Activity.RESULT_OK || answer == null || answer.getData() == null) {
            call.reject("Batal", "CANCEL");
            return;
        }
        Uri uri = answer.getData();
        String data = call.getString("data");
        if (data == null || !"content".equals(uri.getScheme())) {
            call.reject("Dokumen tidak tersedia", "FAILED");
            return;
        }
        try (OutputStream out = getContext().getContentResolver().openOutputStream(uri, "wt")) {
            if (out == null) throw new IOException("Tidak ada lokasi penyimpanan");
            out.write(data.getBytes(StandardCharsets.UTF_8));
            out.flush();
        } catch (Exception err) {
            call.reject("Gagal menulis cadangan", "FAILED", err);
            return;
        }
        call.resolve();
    }

    @PluginMethod
    public void savePdf(PluginCall call) {
        String reportJson = call.getString("report");
        if (reportJson == null || reportJson.trim().isEmpty() || reportJson.length() > 2097152) {
            call.reject("Data rapor tidak valid.", "INVALID");
            return;
        }
        String rawName = call.getString("filename", "Rapor-Bintang-Kelas.pdf");
        String safeName = sanitizeFilename(rawName);
        Intent intent = new Intent(Intent.ACTION_CREATE_DOCUMENT);
        intent.addCategory(Intent.CATEGORY_OPENABLE);
        intent.setType("application/pdf");
        intent.putExtra(Intent.EXTRA_TITLE, safeName);

        PackageManager pm = getContext().getPackageManager();
        if (intent.resolveActivity(pm) == null) {
            call.reject("Pemilih lokasi penyimpanan dokumen belum tersedia di perangkat ini.", "UNAVAILABLE");
            return;
        }
        try {
            pickerInFlight = true;
            startActivityForResult(call, intent, "writePdfReport");
        } catch (ActivityNotFoundException err) {
            pickerInFlight = false;
            call.reject("Pemilih lokasi penyimpanan dokumen belum tersedia di perangkat ini.", "UNAVAILABLE", err);
        } catch (Exception err) {
            pickerInFlight = false;
            call.reject("Tidak dapat membuka pemilih penyimpanan PDF.", "FAILED", err);
        }
    }

    @ActivityCallback
    private void writePdfReport(PluginCall call, ActivityResult result) {
        pickerInFlight = false;
        if (call == null) return;
        Intent answer = result.getData();
        if (result.getResultCode() != Activity.RESULT_OK || answer == null || answer.getData() == null) {
            call.reject("Penyimpanan dibatalkan.", "CANCEL");
            return;
        }
        Uri uri = answer.getData();
        if (!"content".equals(uri.getScheme())) {
            call.reject("Lokasi penyimpanan tidak valid.", "FAILED");
            return;
        }
        String reportJson = call.getString("report");
        String filename = sanitizeFilename(call.getString("filename", "Rapor-Bintang-Kelas.pdf"));
        if (reportJson == null) {
            call.reject("Data rapor tidak tersedia.", "FAILED");
            return;
        }
        try {
            JSONObject rep = new JSONObject(reportJson);
            PdfBuildResult built = buildReportPdf(rep);
            try (OutputStream out = getContext().getContentResolver().openOutputStream(uri, "wt")) {
                if (out == null) throw new IOException("Gagal membuka stream tujuan PDF.");
                out.write(built.bytes);
                out.flush();
            }
            JSObject ret = new JSObject();
            ret.put("status", "saved");
            ret.put("bytes", built.bytes.length);
            ret.put("pages", built.pages);
            ret.put("filename", filename);
            call.resolve(ret);
        } catch (Exception err) {
            call.reject("Rapor belum berhasil disimpan. Silakan coba lagi.", "FAILED", err);
        }
    }

    @PluginMethod
    public void printPage(PluginCall call) {
        final String title = call.getString("title", "Rapor Bintang Kelas");
        getActivity().runOnUiThread(() -> {
            try {
                PrintManager manager = (PrintManager) getActivity().getSystemService(Context.PRINT_SERVICE);
                if (manager == null) {
                    call.reject("Layanan cetak belum tersedia di perangkat ini.", "UNAVAILABLE");
                    return;
                }
                PrintAttributes attrs = new PrintAttributes.Builder()
                    .setMediaSize(PrintAttributes.MediaSize.ISO_A4)
                    .setColorMode(PrintAttributes.COLOR_MODE_COLOR)
                    .setMinMargins(PrintAttributes.Margins.NO_MARGINS)
                    .build();
                pickerInFlight = true;
                PrintJob job = manager.print(title, getBridge().getWebView().createPrintDocumentAdapter(title), attrs);
                if (job == null) {
                    pickerInFlight = false;
                    call.reject("Layanan cetak belum tersedia di perangkat ini.", "UNAVAILABLE");
                    return;
                }
                JSObject ret = new JSObject();
                ret.put("status", "print_dialog_opened");
                ret.put("title", title);
                call.resolve(ret);
            } catch (ActivityNotFoundException | SecurityException err) {
                pickerInFlight = false;
                call.reject("Layanan cetak belum tersedia di perangkat ini.", "UNAVAILABLE", err);
            } catch (Exception err) {
                pickerInFlight = false;
                call.reject("Layanan cetak belum tersedia di perangkat ini.", "UNAVAILABLE", err);
            }
        });
    }

    private static String sanitizeFilename(String name) {
        if (name == null || name.trim().isEmpty()) return "Rapor-Bintang-Kelas.pdf";
        String cleaned = name.trim().replaceAll("[^a-zA-Z0-9._-]+", "-").replaceAll("-{2,}", "-");
        if (cleaned.startsWith("-") || cleaned.startsWith(".")) cleaned = "Rapor" + cleaned;
        if (!cleaned.toLowerCase().endsWith(".pdf")) cleaned = cleaned + ".pdf";
        if (cleaned.length() > 110) cleaned = cleaned.substring(0, 106) + ".pdf";
        return cleaned;
    }

    private static final class PdfBuildResult {
        final byte[] bytes;
        final int pages;
        PdfBuildResult(byte[] bytes, int pages) {
            this.bytes = bytes;
            this.pages = pages;
        }
    }

    private static StaticLayout makeLayout(String text, TextPaint paint, int width) {
        String safe = text == null ? "" : text;
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
            return StaticLayout.Builder.obtain(safe, 0, safe.length(), paint, Math.max(20, width))
                .setAlignment(Layout.Alignment.ALIGN_NORMAL)
                .setLineSpacing(2f, 1.05f)
                .setIncludePad(false)
                .build();
        }
        return new StaticLayout(safe, paint, Math.max(20, width), Layout.Alignment.ALIGN_NORMAL, 1.05f, 2f, false);
    }

    private static final class ReportCanvasWriter {
        final PdfDocument doc = new PdfDocument();
        PdfDocument.Page currentPage;
        Canvas canvas;
        int pageNum = 0;
        float y = MARGIN_TOP;
        final String childName;
        final String gradeLabel;
        final String generatedAt;

        final TextPaint titlePaint = new TextPaint(Paint.ANTI_ALIAS_FLAG);
        final TextPaint subPaint = new TextPaint(Paint.ANTI_ALIAS_FLAG);
        final TextPaint sectionPaint = new TextPaint(Paint.ANTI_ALIAS_FLAG);
        final TextPaint bodyPaint = new TextPaint(Paint.ANTI_ALIAS_FLAG);
        final TextPaint boldPaint = new TextPaint(Paint.ANTI_ALIAS_FLAG);
        final TextPaint mutedPaint = new TextPaint(Paint.ANTI_ALIAS_FLAG);
        final TextPaint kpiValPaint = new TextPaint(Paint.ANTI_ALIAS_FLAG);
        final TextPaint kpiLblPaint = new TextPaint(Paint.ANTI_ALIAS_FLAG);
        final Paint fillPaint = new Paint(Paint.ANTI_ALIAS_FLAG);
        final Paint strokePaint = new Paint(Paint.ANTI_ALIAS_FLAG);

        ReportCanvasWriter(String childName, String gradeLabel, String generatedAt) {
            this.childName = childName;
            this.gradeLabel = gradeLabel;
            this.generatedAt = generatedAt;

            titlePaint.setColor(Color.parseColor("#181D46"));
            titlePaint.setTextSize(17f);
            titlePaint.setTypeface(Typeface.create(Typeface.SANS_SERIF, Typeface.BOLD));

            subPaint.setColor(Color.parseColor("#3D4B73"));
            subPaint.setTextSize(9.5f);

            sectionPaint.setColor(Color.parseColor("#181D46"));
            sectionPaint.setTextSize(11.5f);
            sectionPaint.setTypeface(Typeface.create(Typeface.SANS_SERIF, Typeface.BOLD));

            bodyPaint.setColor(Color.parseColor("#1F2437"));
            bodyPaint.setTextSize(9.2f);

            boldPaint.setColor(Color.parseColor("#181D46"));
            boldPaint.setTextSize(9.2f);
            boldPaint.setTypeface(Typeface.create(Typeface.SANS_SERIF, Typeface.BOLD));

            mutedPaint.setColor(Color.parseColor("#54607E"));
            mutedPaint.setTextSize(8.2f);

            kpiValPaint.setColor(Color.parseColor("#181D46"));
            kpiValPaint.setTextSize(13.5f);
            kpiValPaint.setTypeface(Typeface.create(Typeface.SANS_SERIF, Typeface.BOLD));

            kpiLblPaint.setColor(Color.parseColor("#475577"));
            kpiLblPaint.setTextSize(8f);

            strokePaint.setStyle(Paint.Style.STROKE);
            strokePaint.setColor(Color.parseColor("#CBD5EC"));
            strokePaint.setStrokeWidth(0.8f);

            startNewPage();
        }

        void startNewPage() {
            if (currentPage != null) {
                drawFooter();
                doc.finishPage(currentPage);
            }
            pageNum++;
            PdfDocument.PageInfo info = new PdfDocument.PageInfo.Builder(A4_WIDTH, A4_HEIGHT, pageNum).create();
            currentPage = doc.startPage(info);
            canvas = currentPage.getCanvas();
            canvas.drawColor(Color.WHITE);
            y = MARGIN_TOP;
            if (pageNum > 1) {
                canvas.drawText("Bintang Kelas  |  Rapor Belajar: " + childName + " (" + gradeLabel + ")", MARGIN_X, y + 9f, mutedPaint);
                y += 15f;
                canvas.drawLine(MARGIN_X, y, A4_WIDTH - MARGIN_X, y, strokePaint);
                y += 10f;
            }
        }

        void drawFooter() {
            float fy = A4_HEIGHT - 22f;
            canvas.drawLine(MARGIN_X, fy - 10f, A4_WIDTH - MARGIN_X, fy - 10f, strokePaint);
            canvas.drawText("Bintang Kelas · Laporan lokal offline (tanpa PIN dan tanpa unggah otomatis)", MARGIN_X, fy, mutedPaint);
            String pg = "Halaman " + pageNum;
            float pw = mutedPaint.measureText(pg);
            canvas.drawText(pg, A4_WIDTH - MARGIN_X - pw, fy, mutedPaint);
        }

        void ensureSpace(float needed) {
            if (y + needed > A4_HEIGHT - MARGIN_BOTTOM) {
                startNewPage();
            }
        }

        void drawSectionTitle(String heading) {
            ensureSpace(28f);
            y += 6f;
            canvas.drawText(heading, MARGIN_X, y + 11f, sectionPaint);
            y += 15f;
            Paint accent = new Paint(Paint.ANTI_ALIAS_FLAG);
            accent.setColor(Color.parseColor("#3B4FD9"));
            accent.setStrokeWidth(1.2f);
            canvas.drawLine(MARGIN_X, y, A4_WIDTH - MARGIN_X, y, accent);
            y += 8f;
        }

        void drawParagraph(String labelText, String contentText) {
            String full = (labelText == null || labelText.isEmpty()) ? contentText : (labelText + " " + contentText);
            StaticLayout sl = makeLayout(full, bodyPaint, (int) CONTENT_W);
            ensureSpace(sl.getHeight() + 6f);
            canvas.save();
            canvas.translate(MARGIN_X, y);
            sl.draw(canvas);
            canvas.restore();
            y += sl.getHeight() + 5f;
        }

        void drawTable(String[] headers, float[] colRatios, List<String[]> rows) {
            float[] colX = new float[headers.length];
            float[] colW = new float[headers.length];
            float cx = MARGIN_X;
            for (int i = 0; i < headers.length; i++) {
                colX[i] = cx;
                colW[i] = CONTENT_W * colRatios[i];
                cx += colW[i];
            }
            Runnable drawHead = () -> {
                ensureSpace(24f);
                fillPaint.setColor(Color.parseColor("#EEF2FC"));
                canvas.drawRect(MARGIN_X, y, A4_WIDTH - MARGIN_X, y + 20f, fillPaint);
                canvas.drawRect(MARGIN_X, y, A4_WIDTH - MARGIN_X, y + 20f, strokePaint);
                for (int i = 0; i < headers.length; i++) {
                    StaticLayout hl = makeLayout(headers[i], boldPaint, (int) (colW[i] - 8f));
                    canvas.save();
                    canvas.translate(colX[i] + 4f, y + 4f);
                    hl.draw(canvas);
                    canvas.restore();
                }
                y += 20f;
            };
            drawHead.run();
            if (rows.isEmpty()) {
                ensureSpace(20f);
                canvas.drawRect(MARGIN_X, y, A4_WIDTH - MARGIN_X, y + 20f, strokePaint);
                canvas.drawText("Belum ada data tercatat.", MARGIN_X + 6f, y + 13f, mutedPaint);
                y += 24f;
                return;
            }
            for (int rIdx = 0; rIdx < rows.size(); rIdx++) {
                String[] row = rows.get(rIdx);
                StaticLayout[] cells = new StaticLayout[headers.length];
                float maxH = 14f;
                for (int c = 0; c < headers.length; c++) {
                    String val = c < row.length && row[c] != null ? row[c] : "-";
                    cells[c] = makeLayout(val, bodyPaint, (int) (colW[c] - 8f));
                    if (cells[c].getHeight() > maxH) maxH = cells[c].getHeight();
                }
                float rowH = maxH + 8f;
                if (y + rowH > A4_HEIGHT - MARGIN_BOTTOM) {
                    startNewPage();
                    drawHead.run();
                }
                if (rIdx % 2 == 1) {
                    fillPaint.setColor(Color.parseColor("#F8FAFF"));
                    canvas.drawRect(MARGIN_X, y, A4_WIDTH - MARGIN_X, y + rowH, fillPaint);
                }
                canvas.drawLine(MARGIN_X, y + rowH, A4_WIDTH - MARGIN_X, y + rowH, strokePaint);
                for (int c = 0; c < headers.length; c++) {
                    canvas.save();
                    canvas.translate(colX[c] + 4f, y + 4f);
                    cells[c].draw(canvas);
                    canvas.restore();
                }
                y += rowH;
            }
            y += 6f;
        }

        PdfBuildResult finish() throws IOException {
            if (currentPage != null) {
                drawFooter();
                doc.finishPage(currentPage);
                currentPage = null;
            }
            ByteArrayOutputStream bos = new ByteArrayOutputStream();
            doc.writeTo(bos);
            doc.close();
            return new PdfBuildResult(bos.toByteArray(), pageNum);
        }
    }

    private PdfBuildResult buildReportPdf(JSONObject rep) throws Exception {
        JSONObject prof = rep.optJSONObject("profile");
        if (prof == null) prof = new JSONObject();
        JSONObject sum = rep.optJSONObject("summary");
        if (sum == null) sum = new JSONObject();

        String childName = prof.optString("nama", "Penjelajah");
        String gradeLabel = prof.optString("kelasLabel", "Kelas 3 SD");
        String generatedAt = rep.optString("generatedAt", "-");
        String appVersion = rep.optString("appVersion", "1.15.0");

        ReportCanvasWriter w = new ReportCanvasWriter(childName, gradeLabel, generatedAt);

        // 1. Header Banner
        StaticLayout nameLayout = makeLayout("Nama Anak: " + childName + "  |  Jenjang: " + gradeLabel, w.boldPaint, (int) (CONTENT_W - 24f));
        float headerH = 54f + nameLayout.getHeight();
        w.fillPaint.setColor(Color.parseColor("#F2F5FF"));
        RectF headerBox = new RectF(MARGIN_X, w.y, A4_WIDTH - MARGIN_X, w.y + headerH);
        w.canvas.drawRoundRect(headerBox, 8f, 8f, w.fillPaint);
        w.canvas.drawRoundRect(headerBox, 8f, 8f, w.strokePaint);
        w.canvas.drawText("BINTANG KELAS · Petualangan Belajar bersama Koko (v" + appVersion + ")", MARGIN_X + 12f, w.y + 16f, w.subPaint);
        w.canvas.drawText("Rapor Belajar Anak", MARGIN_X + 12f, w.y + 35f, w.titlePaint);
        w.canvas.save();
        w.canvas.translate(MARGIN_X + 12f, w.y + 42f);
        nameLayout.draw(w.canvas);
        w.canvas.restore();
        w.canvas.drawText("Tanggal pembuatan: " + generatedAt, MARGIN_X + 12f, w.y + headerH - 6f, w.mutedPaint);
        w.y += headerH + 10f;

        // 2. KPI Grid (3 cols x 3 rows = 9 KPIs covering all required metrics)
        String[][] kpis = new String[][] {
            { String.valueOf(sum.optInt("uniqueActivities", 0)), "Latihan diselesaikan" },
            { sum.optInt("totalAnswered", 0) > 0 ? String.valueOf(sum.optInt("totalAnswered", 0)) : "0 (belum ada)", "Soal dijawab" },
            { String.valueOf(sum.optInt("totalStars", 0)), "Bintang rapor" },
            { String.valueOf(sum.optInt("balance", 0)), "Saldo kostum" },
            { sum.optString("firstTryRate", "Belum ada data"), "Tepat percobaan 1" },
            { String.valueOf(sum.optInt("assistedCount", 0)), "Berhasil dibantu" },
            { rep.optInt("medalTotal", 0) + "/" + rep.optInt("worldCount"), "Medali misi akhir" },
            { rep.optInt("badgeTotal", 0) + "/9", "Lencana pencapaian" },
            { rep.optInt("relicTotal", 0) + "/" + rep.optInt("findCount"), "Benda temuan" }
        };
        float gap = 8f;
        float cardW = (CONTENT_W - gap * 2f) / 3f;
        float cardH = 38f;
        for (int r = 0; r < 3; r++) {
            w.ensureSpace(cardH + 6f);
            for (int c = 0; c < 3; c++) {
                int idx = r * 3 + c;
                float cx = MARGIN_X + c * (cardW + gap);
                RectF box = new RectF(cx, w.y, cx + cardW, w.y + cardH);
                w.fillPaint.setColor(Color.parseColor("#FAFBFF"));
                w.canvas.drawRoundRect(box, 6f, 6f, w.fillPaint);
                w.canvas.drawRoundRect(box, 6f, 6f, w.strokePaint);
                w.canvas.drawText(kpis[idx][0], cx + 8f, w.y + 18f, w.kpiValPaint);
                w.canvas.drawText(kpis[idx][1], cx + 8f, w.y + 31f, w.kpiLblPaint);
            }
            w.y += cardH + 6f;
        }
        w.drawParagraph("Catatan bintang:", "Bintang rapor (" + sum.optInt("totalStars", 0) + ") tidak berkurang saat membeli kostum. Saldo kostum saat ini: " + sum.optInt("balance", 0) + " bintang.");

        // 3. Progres per Mata Pelajaran
        w.drawSectionTitle("Progres per Mata Pelajaran");
        List<String[]> subjRows = new ArrayList<>();
        JSONObject subjects = rep.optJSONObject("subjects");
        if (subjects != null) {
            Iterator<String> keys = subjects.keys();
            while (keys.hasNext()) {
                String name = keys.next();
                JSONObject s = subjects.optJSONObject(name);
                if (s == null) continue;
                subjRows.add(new String[] {
                    name,
                    String.valueOf(s.optInt("count", 0)),
                    s.optInt("benar", 0) + "/" + s.optInt("total", 0),
                    s.optInt("stars", 0) + " bintang"
                });
            }
        }
        w.drawTable(
            new String[] { "Mata Pelajaran", "Latihan", "Skor", "Bintang" },
            new float[] { 0.46f, 0.16f, 0.19f, 0.19f },
            subjRows
        );

        // 4. Penguasaan Materi
        w.drawSectionTitle("Penguasaan Materi");
        w.drawParagraph("Sudah dikuasai:", joinJsonArray(rep.optJSONArray("mastered"), "Belum ada data"));
        w.drawParagraph("Perlu latihan tambahan:", joinJsonArray(rep.optJSONArray("needsWork"), "Belum ada data"));

        // 5. Progres 13 Dunia & Medali Misi Akhir
        w.drawSectionTitle("Progres " + rep.optInt("worldCount") + " Dunia & Medali Misi Akhir (" + rep.optInt("medalTotal", 0) + "/" + rep.optInt("worldCount") + ")");
        List<String[]> worldRows = new ArrayList<>();
        JSONArray worlds = rep.optJSONArray("worlds");
        if (worlds != null) {
            for (int i = 0; i < worlds.length(); i++) {
                JSONObject wo = worlds.optJSONObject(i);
                if (wo == null) continue;
                String relTxt = wo.isNull("relics") ? "-" : (wo.optInt("relics", 0) + "/5");
                worldRows.add(new String[] {
                    wo.optString("name", "-"),
                    wo.optString("costume", "-"),
                    wo.optInt("stopsDone", 0) + "/5",
                    wo.optBoolean("medal", false) ? "Diraih" : "Belum",
                    relTxt
                });
            }
        }
        w.drawTable(
            new String[] { "Dunia", "Kostum", "Tujuan", "Medali", "Temuan" },
            new float[] { 0.28f, 0.24f, 0.14f, 0.17f, 0.17f },
            worldRows
        );

        // 6. Lencana Pencapaian
        w.drawSectionTitle("Lencana Pencapaian (" + rep.optInt("badgeTotal", 0) + "/9)");
        List<String[]> badgeRows = new ArrayList<>();
        JSONArray badges = rep.optJSONArray("badges");
        if (badges != null) {
            for (int i = 0; i < badges.length(); i++) {
                JSONObject b = badges.optJSONObject(i);
                if (b == null) continue;
                badgeRows.add(new String[] {
                    b.optString("nama", "-"),
                    b.optString("syarat", "-"),
                    b.optBoolean("unlocked", false) ? "Tercapai" : "Belum"
                });
            }
        }
        w.drawTable(
            new String[] { "Lencana", "Keterangan", "Status" },
            new float[] { 0.30f, 0.52f, 0.18f },
            badgeRows
        );

        // 7. Riwayat Belajar
        JSONArray hist = rep.optJSONArray("history");
        int histLen = hist != null ? hist.length() : 0;
        w.drawSectionTitle("Riwayat Belajar (" + histLen + " catatan)");
        List<String[]> histRows = new ArrayList<>();
        if (hist != null) {
            for (int i = 0; i < hist.length(); i++) {
                JSONObject h = hist.optJSONObject(i);
                if (h == null) continue;
                histRows.add(new String[] {
                    String.valueOf(i + 1),
                    h.optString("title", "-"),
                    h.optInt("benar", 0) + "/" + h.optInt("total", 0),
                    h.optInt("stars", 0) + " bintang"
                });
            }
        }
        w.drawTable(
            new String[] { "No", "Aktivitas / Tujuan", "Skor", "Bintang" },
            new float[] { 0.08f, 0.58f, 0.16f, 0.18f },
            histRows
        );

        // 8. Rekomendasi Belajar Berikutnya
        w.drawSectionTitle("Rekomendasi Belajar Berikutnya");
        JSONArray recs = rep.optJSONArray("recommendations");
        if (recs != null) {
            for (int i = 0; i < recs.length(); i++) {
                w.drawParagraph((i + 1) + ".", recs.optString(i, ""));
            }
        }
        JSONArray homeActs = rep.optJSONArray("homeActivities");
        if (homeActs != null && homeActs.length() > 0) {
            w.drawParagraph("Aktivitas pendampingan di rumah:", "");
            for (int i = 0; i < homeActs.length(); i++) {
                w.drawParagraph("-", homeActs.optString(i, ""));
            }
        }

        return w.finish();
    }

    private static String joinJsonArray(JSONArray arr, String fallback) {
        if (arr == null || arr.length() == 0) return fallback;
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < arr.length(); i++) {
            if (i > 0) sb.append(", ");
            sb.append(arr.optString(i, ""));
        }
        return sb.length() == 0 ? fallback : sb.toString();
    }

    // === Paket Data Tambahan Offline (Single Button Download, SHA-256 Verified, Zip-Slip Safe) ===
    private static final String PACK_DIR_NAME = "bk_data_pack";
    private static final String PACK_META_NAME = "bk_data_pack.json";

    private File getPackDir() {
        return new File(getContext().getFilesDir(), PACK_DIR_NAME);
    }

    private File getPackMetaFile() {
        return new File(getContext().getFilesDir(), PACK_META_NAME);
    }

    private JSObject buildPackStatus() {
        JSObject res = new JSObject();
        File dir = getPackDir();
        File metaFile = getPackMetaFile();
        if (!dir.isDirectory() || !metaFile.isFile()) {
            res.put("installed", false);
            res.put("bytes", 0L);
            res.put("fileCount", 0);
            res.put("files", new JSONArray());
            return res;
        }
        try {
            byte[] raw = readAllBytes(metaFile);
            JSONObject meta = new JSONObject(new String(raw, StandardCharsets.UTF_8));
            JSONArray filesArr = new JSONArray();
            long bytes = collectPackFiles(dir, "", filesArr);
            res.put("installed", filesArr.length() > 0);
            res.put("version", meta.optString("version", ""));
            res.put("sha256", meta.optString("sha256", ""));
            res.put("bytes", bytes);
            res.put("fileCount", filesArr.length());
            res.put("basePath", dir.getAbsolutePath());
            res.put("files", filesArr);
        } catch (Exception e) {
            res.put("installed", false);
            res.put("bytes", 0L);
            res.put("fileCount", 0);
            res.put("files", new JSONArray());
        }
        return res;
    }

    private static long collectPackFiles(File dir, String relPrefix, JSONArray out) {
        long total = 0;
        File[] list = dir.listFiles();
        if (list == null) return 0;
        for (File f : list) {
            String rel = relPrefix.isEmpty() ? f.getName() : relPrefix + "/" + f.getName();
            if (f.isDirectory()) {
                total += collectPackFiles(f, rel, out);
            } else if (f.isFile()) {
                total += f.length();
                out.put(rel);
            }
        }
        return total;
    }

    private static byte[] readAllBytes(File file) throws IOException {
        try (InputStream in = new FileInputStream(file); ByteArrayOutputStream out = new ByteArrayOutputStream()) {
            byte[] buf = new byte[8192];
            int n;
            while ((n = in.read(buf)) >= 0) out.write(buf, 0, n);
            return out.toByteArray();
        }
    }

    private static void deleteRecursive(File target) {
        if (target == null || !target.exists()) return;
        if (target.isDirectory()) {
            File[] children = target.listFiles();
            if (children != null) {
                for (File c : children) deleteRecursive(c);
            }
        }
        target.delete();
    }

    private static String bytesToHex(byte[] b) {
        StringBuilder sb = new StringBuilder(b.length * 2);
        for (byte x : b) sb.append(String.format("%02x", x & 0xff));
        return sb.toString();
    }

    private void emitPackProgress(String phase, int percent, long received, long total) {
        JSObject evt = new JSObject();
        evt.put("phase", phase);
        evt.put("percent", percent);
        evt.put("received", received);
        evt.put("total", total);
        notifyListeners("dataPackProgress", evt);
    }

    @PluginMethod
    public void dataPackStatus(PluginCall call) {
        call.resolve(buildPackStatus());
    }

    @PluginMethod
    public void removeDataPack(PluginCall call) {
        deleteRecursive(getPackDir());
        getPackMetaFile().delete();
        call.resolve(buildPackStatus());
    }

    @PluginMethod
    public void downloadDataPack(PluginCall call) {
        final String urlStr = call.getString("url", "");
        final String expectedSha = call.getString("sha256", "").trim().toLowerCase();
        final String version = call.getString("version", "2.2.0").trim();
        if (urlStr == null || !urlStr.startsWith("https://")) {
            call.reject("Tautan unduhan tidak valid (wajib HTTPS).");
            return;
        }
        new Thread(() -> {
            File tmpZip = new File(getContext().getCacheDir(), "bk_data_pack_tmp.zip");
            File tmpDir = new File(getContext().getFilesDir(), PACK_DIR_NAME + "_tmp");
            File finalDir = getPackDir();
            HttpURLConnection conn = null;
            try {
                emitPackProgress("download", 2, 0, 0);
                String currentUrl = urlStr;
                for (int hop = 0; hop < 6; hop++) {
                    URL u = new URL(currentUrl);
                    if (!"https".equalsIgnoreCase(u.getProtocol())) {
                        throw new IOException("Redirect non-HTTPS ditolak.");
                    }
                    conn = (HttpURLConnection) u.openConnection();
                    conn.setInstanceFollowRedirects(false);
                    conn.setConnectTimeout(15000);
                    conn.setReadTimeout(30000);
                    conn.setRequestProperty("User-Agent", "BintangKelas-Android");
                    int code = conn.getResponseCode();
                    if (code >= 300 && code < 400) {
                        String loc = conn.getHeaderField("Location");
                        conn.disconnect();
                        if (loc == null || loc.isEmpty()) throw new IOException("Redirect kosong.");
                        currentUrl = new URL(u, loc).toString();
                        continue;
                    }
                    if (code != 200) throw new IOException("Server merespons HTTP " + code);
                    break;
                }
                if (conn == null) throw new IOException("Koneksi gagal.");
                long total = conn.getContentLengthLong();
                MessageDigest md = MessageDigest.getInstance("SHA-256");
                long received = 0;
                int lastPct = -1;
                try (InputStream in = new BufferedInputStream(conn.getInputStream());
                     FileOutputStream out = new FileOutputStream(tmpZip)) {
                    byte[] buf = new byte[16384];
                    int n;
                    while ((n = in.read(buf)) >= 0) {
                        out.write(buf, 0, n);
                        md.update(buf, 0, n);
                        received += n;
                        if (total > 0) {
                            int pct = (int) Math.min(82, (received * 82L) / total);
                            if (pct != lastPct) {
                                lastPct = pct;
                                emitPackProgress("download", pct, received, total);
                            }
                        }
                    }
                }
                String actualSha = bytesToHex(md.digest());
                if (!expectedSha.isEmpty() && !expectedSha.equals(actualSha)) {
                    throw new IOException("Checksum SHA-256 tidak cocok. Berkas dibatalkan.");
                }
                emitPackProgress("extract", 86, received, total);
                deleteRecursive(tmpDir);
                if (!tmpDir.mkdirs()) throw new IOException("Gagal menyiapkan folder data.");
                String rootCanonical = tmpDir.getCanonicalPath() + File.separator;
                try (ZipInputStream zis = new ZipInputStream(new BufferedInputStream(new FileInputStream(tmpZip)))) {
                    ZipEntry ze;
                    byte[] buf = new byte[16384];
                    while ((ze = zis.getNextEntry()) != null) {
                        if (ze.isDirectory()) {
                            zis.closeEntry();
                            continue;
                        }
                        String name = ze.getName().replace('\\', '/');
                        if (name.startsWith("/") || name.contains("..")) {
                            throw new IOException("Entri arsip tidak aman: " + name);
                        }
                        File outFile = new File(tmpDir, name);
                        if (!outFile.getCanonicalPath().startsWith(rootCanonical)) {
                            throw new IOException("Path arsip keluar folder tujuan.");
                        }
                        File parent = outFile.getParentFile();
                        if (parent != null && !parent.exists()) parent.mkdirs();
                        try (FileOutputStream fos = new FileOutputStream(outFile)) {
                            int r;
                            while ((r = zis.read(buf)) >= 0) fos.write(buf, 0, r);
                        }
                        zis.closeEntry();
                    }
                }
                emitPackProgress("verify", 95, received, total);
                deleteRecursive(finalDir);
                if (!tmpDir.renameTo(finalDir)) {
                    throw new IOException("Gagal memasang paket data.");
                }
                JSONObject meta = new JSONObject();
                meta.put("version", version);
                meta.put("sha256", actualSha);
                meta.put("installedAt", System.currentTimeMillis());
                try (FileOutputStream mf = new FileOutputStream(getPackMetaFile())) {
                    mf.write(meta.toString().getBytes(StandardCharsets.UTF_8));
                }
                tmpZip.delete();
                emitPackProgress("done", 100, received, received);
                call.resolve(buildPackStatus());
            } catch (Exception e) {
                tmpZip.delete();
                deleteRecursive(tmpDir);
                call.reject(e.getMessage() != null ? e.getMessage() : "Gagal mengunduh data tambahan.");
            } finally {
                if (conn != null) conn.disconnect();
            }
        }).start();
    }
}
