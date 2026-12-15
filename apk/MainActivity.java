package com.perezbalseiro.aventurasalba;

import android.content.Intent;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.core.view.WindowInsetsControllerCompat;
import com.getcapacitor.BridgeActivity;

/* Pantalla completa (modo inmersivo): oculta la barra de estado (hora, cobertura...) y la de
   navegación para que no tapen los botones de arriba. Se pueden ver un momento deslizando
   desde el borde y se vuelven a ocultar solas. */
public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) {
            WindowManager.LayoutParams lp = getWindow().getAttributes();
            lp.layoutInDisplayCutoutMode = WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES;
            getWindow().setAttributes(lp);
        }
        hideSystemBars();
        // Botón «Salir» del catálogo: la web llama a AlbaApp.exit()
        getBridge().getWebView().addJavascriptInterface(new Object() {
            @JavascriptInterface
            public void exit() { runOnUiThread(() -> finishAndRemoveTask()); }
            // Versión de la APK instalada (versionCode), para avisar si hay una nueva
            @JavascriptInterface
            public int version() {
                try { return (int) getPackageManager().getPackageInfo(getPackageName(), 0).getLongVersionCode(); }
                catch (Exception e) { return 0; }
            }
            // Abre una dirección fuera de la app (el navegador descarga la APK nueva)
            @JavascriptInterface
            public void openUrl(String url) {
                if (url == null || !url.startsWith("https://aventurasalba.es/")) return;
                runOnUiThread(() -> startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse(url)).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)));
            }
        }, "AlbaApp");
    }

    @Override
    public void onResume() {
        super.onResume();
        hideSystemBars();
    }

    @Override
    public void onWindowFocusChanged(boolean hasFocus) {
        super.onWindowFocusChanged(hasFocus);
        if (hasFocus) hideSystemBars();
    }

    private void hideSystemBars() {
        WindowCompat.setDecorFitsSystemWindows(getWindow(), false);
        WindowInsetsControllerCompat c = WindowCompat.getInsetsController(getWindow(), getWindow().getDecorView());
        c.hide(WindowInsetsCompat.Type.systemBars());
        c.setSystemBarsBehavior(WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
    }
}
