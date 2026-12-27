package id.bintangkelas.koko;

import android.os.Bundle;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(Bundle savedInstanceState) {
        registerPlugin(KokoTools.class);
        super.onCreate(savedInstanceState);
    }
}
