// Jalankan dari root proyek, setelah `npx cap add android`.
// Membuat ikon splash Android 12+ (dompet putih) dan mengatur latar biru di styles.xml.
const fs = require("fs");
const path = require("path");

const res = path.join("android", "app", "src", "main", "res");
const ikon = path.join(res, "drawable", "splash_icon.xml");
const styles = path.join(res, "values", "styles.xml");

const dompet = "M21 7h-6a5.4 5.4 0 0 0-1.487.225c-3.991 1.24-4.771 6.583-1.309 8.921c.837.565 1.794.829 2.796.854h6c0 .093.027.998-.026 1.324c-.16.984-1.005 1.637-1.974 1.676H5c-1.146-.046-1.954-.854-2-2V6c.026-.641.293-1.229.819-1.614C4.17 4.129 4.57 4.017 5 4h14c.969.039 1.814.692 1.974 1.676C21.027 6.002 21 6.907 21 7m-.676 2.026c.984.16 1.637 1.005 1.676 1.974v2c-.026.641-.293 1.229-.819 1.614c-.351.257-.751.369-1.181.386h-5c-1.066-.036-2.043-.551-2.59-1.486a3.02 3.02 0 0 1-.303-2.312C12.474 9.866 13.644 9.046 15 9h5Zm-5.553 2c-1.274.297-.823 2.246.458 1.948c1.274-.297.823-2.246-.458-1.948";

fs.mkdirSync(path.dirname(ikon), { recursive: true });
fs.writeFileSync(ikon, `<?xml version="1.0" encoding="utf-8"?>
<vector xmlns:android="http://schemas.android.com/apk/res/android"
    android:width="288dp"
    android:height="288dp"
    android:viewportWidth="288"
    android:viewportHeight="288">
    <group android:translateX="72" android:translateY="72" android:scaleX="6" android:scaleY="6">
        <path android:fillColor="#FFFFFF" android:pathData="${dompet}"/>
    </group>
</vector>
`);

let s = fs.readFileSync(styles, "utf8");
if (!s.includes("windowSplashScreenBackground")) {
  const baris = '<item name="android:background">@drawable/splash</item>';
  if (!s.includes(baris)) throw new Error("styles.xml tidak sesuai template, periksa AppTheme.NoActionBarLaunch");
  s = s.replace(baris, baris +
    '\n        <item name="windowSplashScreenBackground">#0F3D91</item>' +
    '\n        <item name="windowSplashScreenAnimatedIcon">@drawable/splash_icon</item>');
  fs.writeFileSync(styles, s);
}
console.log("Splash Android 12 siap");
