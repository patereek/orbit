# Orbit · 日月軌跡

[開啟 Orbit](https://patereek.github.io/orbit/)

繁體中文的 3D 地球、日月軌道與觀星工具。星表和圖像隨網站載入，無需 API 金鑰。

## 手機使用

在 HTTPS 網站開啟 Orbit，點「安裝」查看步驟。iPhone 使用 Safari 的「分享」→「加入主畫面」。Android 使用 Chrome 選單的「安裝」。安裝後連網開啟一次，等候「離線星圖已就緒」。

- 月亮觀測顯示月相、亮面比例、方位、仰角及月出月落。點「星圖找月亮」查看它在天空中的位置。
- 地球近景可拖曳、縮放、切換比例。點「夜景特寫」查看城市燈光隨日落變亮的模擬效果。
- 雙軌道全景提供日地月相對位置。軌道線和食象圖為簡化示意。
- 我的星空預設採台北範例，請先選觀測城市、輸入座標或允許定位。時間以裝置時區顯示。
- AR 觀星使用後鏡頭與方向感測。選擇亮星並對準中心校準。若設備不支援，可用手動星圖。感測器與鏡頭視角會影響準確度，尚未完成手機實機驗證。

播放時可以按「＋／−」或用速度選單改變模擬時間的快慢。按「回到現在」恢復即時觀測。

相機與定位在使用者選擇後才會請求權限。應用程式在裝置上計算，不會將座標或影像傳到伺服器。

## 部署

將儲存庫根目錄作為靜態網站提供。GitHub Pages 可選 main 分支的 / (root)。本機可執行 `python3 -m http.server 8000 --bind 127.0.0.1` 並開啟 http://localhost:8000/ 。更新資源時請一併修改 sw.js 的快取版本。

## 資料與第三方程式

- [Three.js](https://github.com/mrdoob/three.js) 與 [天體貼圖](https://threejs.org/examples/textures/planets/)
- [Astronomy Engine](https://github.com/cosinekitty/astronomy)
- [D3-Celestial](https://github.com/ofrohn/d3-celestial) 的星表及星座連線
- [three-globe](https://github.com/vasturiano/three-globe) 的地球夜景貼圖

程式庫及星表的授權聲明保留在 index.html 中。
