package id.bintangkelas.koko;

import android.content.Context;
import android.content.res.AssetManager;
import android.media.AudioAttributes;
import android.media.AudioFormat;
import android.media.AudioTrack;
import com.getcapacitor.PluginCall;
import com.k2fsa.sherpa.onnx.*;
import java.io.*;
import java.util.concurrent.*;
import java.util.concurrent.atomic.AtomicInteger;

/** One synthesizer and one serial queue. A new tap invalidates both synthesis and queued playback. */
final class KokoReader {
    private final ExecutorService queue = Executors.newSingleThreadExecutor();
    private final AtomicInteger epoch = new AtomicInteger();
    private OfflineTts engine;
    private AudioTrack active;

    private void prepare(Context ctx) throws IOException {
        if (engine != null) return;
        // eSpeak reads its dictionaries by filename. Copy only dictionaries, never the network.
        File espeak = new File(ctx.getNoBackupFilesDir(), "koko-id-126/espeak-ng-data");
        copyTree(ctx.getAssets(), "tts-id/espeak-ng-data", espeak);
        OfflineTtsVitsModelConfig vits = new OfflineTtsVitsModelConfig();
        vits.setModel("tts-id/id.onnx");
        vits.setTokens("tts-id/tokens.txt");
        vits.setDataDir(espeak.getAbsolutePath());
        OfflineTtsModelConfig model = new OfflineTtsModelConfig();
        model.setVits(vits);
        model.setNumThreads(2);
        OfflineTtsConfig config = new OfflineTtsConfig();
        config.setModel(model);
        engine = new OfflineTts(ctx.getAssets(), config);
    }

    private void copyTree(AssetManager assets, String src, File out) throws IOException {
        String[] names = assets.list(src);
        if (names != null && names.length > 0) {
            if (!out.isDirectory() && !out.mkdirs()) throw new IOException("Kamus tidak tersedia");
            for (String child : names) copyTree(assets, src + "/" + child, new File(out,child));
        } else if (!out.isFile()) {
            File temp = new File(out.getParentFile(),out.getName()+".part");
            try (InputStream in = assets.open(src); OutputStream os = new FileOutputStream(temp)) {
                byte[] bytes = new byte[8192];
                for (int count; (count = in.read(bytes)) > 0;) os.write(bytes,0,count);
            }
            if (!temp.renameTo(out)) throw new IOException("Gagal menyalin kamus");
        }
    }

    synchronized int stop() {
        if (active != null) {
            try { active.pause(); active.flush(); } catch (IllegalStateException ignored) { }
        }
        return epoch.incrementAndGet();
    }

    synchronized void volume(float level) {
        if (active != null) active.setVolume(Math.max(0, Math.min(1, level)));
    }

    void speak(Context ctx, PluginCall call) {
        final String text = call.getString("text", "").trim();
        final float gain = call.getFloat("volume", 1f);
        final float speed = Math.max(.75f,Math.min(1.25f,call.getFloat("rate", .95f)));
        final int ticket = stop();
        if (text.length() > 1600 || text.isEmpty() || gain <= 0) { call.resolve(); return; }
        queue.execute(() -> {
            AudioTrack track = null;
            try {
                if (ticket != epoch.get()) { call.resolve(); return; }
                prepare(ctx);
                GeneratedAudio audio = engine.generate(text,0,speed);
                float[] samples = audio.getSamples();
                if (samples.length == 0) throw new IllegalStateException();
                if (ticket != epoch.get()) { call.resolve(); return; }
                track = new AudioTrack.Builder().setAudioAttributes(new AudioAttributes.Builder()
                    .setUsage(AudioAttributes.USAGE_MEDIA).setContentType(AudioAttributes.CONTENT_TYPE_SPEECH).build())
                    .setAudioFormat(new AudioFormat.Builder().setSampleRate(audio.getSampleRate())
                    .setChannelMask(AudioFormat.CHANNEL_OUT_MONO).setEncoding(AudioFormat.ENCODING_PCM_FLOAT).build())
                    .setTransferMode(AudioTrack.MODE_STREAM).setBufferSizeInBytes(32768).build();
                synchronized (this) {
                    if (ticket != epoch.get()) { call.resolve(); return; }
                    active = track;
                    volume(gain);
                    track.play();
                }
                int offset = 0;
                long limit = android.os.SystemClock.elapsedRealtime() + 3000L + samples.length * 1000L / audio.getSampleRate();
                while (ticket == epoch.get() && android.os.SystemClock.elapsedRealtime() < limit) {
                    if (offset < samples.length) {
                        int size = track.write(samples,offset,Math.min(4096,samples.length-offset),AudioTrack.WRITE_NON_BLOCKING);
                        if (size < 0) throw new IllegalStateException();
                        offset += size;
                        if (size > 0) continue;
                    } else if (track.getPlaybackHeadPosition() >= offset) break;
                    Thread.sleep(12);
                }
                call.resolve();
            } catch (Exception | LinkageError e) {
                call.reject("Suara luring belum dapat diputar.");
            } finally {
                synchronized (this) {
                    if (active == track) active = null;
                    if (track != null) track.release();
                }
            }
        });
    }

    void close() {
        stop();
        queue.execute(() -> { if (engine != null) engine.release(); engine = null; });
        queue.shutdown();
    }
}
