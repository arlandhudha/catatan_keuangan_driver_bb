const sharp = require("sharp");
const fs = require("fs");
const WARNA = "#0f3d91";
const PUTIH = "#ffffff";
const BENING = { r: 0, g: 0, b: 0, alpha: 0 };

(async () => {
  await sharp("assets/icon.png").resize(1024, 1024, { fit: "contain", background: PUTIH })
    .png().toFile("assets/icon-only.png");
  await sharp("assets/icon.png").resize(640, 640, { fit: "contain", background: BENING })
    .extend({ top: 192, bottom: 192, left: 192, right: 192, background: BENING })
    .png().toFile("assets/icon-foreground.png");
  await sharp({ create: { width: 1024, height: 1024, channels: 4, background: PUTIH } })
    .png().toFile("assets/icon-background.png");
  await sharp("assets/splash.png").resize(2732, 2732, { fit: "contain", background: WARNA })
    .png().toFile("assets/splash-besar.png");
  fs.renameSync("assets/splash-besar.png", "assets/splash.png");
  fs.copyFileSync("assets/splash.png", "assets/splash-dark.png");
})();