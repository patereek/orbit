# Orbit · 日月軌跡

[開啟 Orbit](https://patereek.github.io/orbit/)

繁體中文的 3D 地球、日月軌道與觀星工具。星表和圖像隨網站載入，無需 API 金鑰。

## 手機使用

在 HTTPS 網站開啟 Orbit，點「安裝」查看步驟。iPhone 使用 Safari 的「分享」→「加入主畫面」。Android 使用 Chrome 選單的「安裝」。安裝後連網開啟一次，等候「離線星圖已就緒」。

- 月亮觀測顯示月相、亮面比例、方位、仰角及月出月落。點「星圖找月亮」查看它在天空中的位置。
- 地球近景支援雙指縮放至 256 倍。選擇城市後點「聚焦地點」定位，再用右側 ＋／− 調整倍率。點「夜景特寫」查看城市燈光隨日落變亮的模擬效果。
- 雙軌道全景提供日地月相對位置。軌道線和食象圖為簡化示意。
- 我的星空預設採台北範例，請先選觀測城市、輸入座標或允許定位。時間以裝置時區顯示。
- 「我的星空」可以分別開關星座圖案與連線。點「清單」勾選圖案，或選擇一個星座後點「只看所選」。點「天蠍示範」會切換到台北夏夜，按「回到現在」恢復即時時間。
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

## 星座插圖與定位資料

85 幅圖涵蓋 88 個星座。船底座、船尾座及船帆座共用南船圖，蛇夫座與巨蛇座也合繪。

[Stellarium 團隊的 Modern 星座圖集](https://github.com/Stellarium/stellarium/tree/master/skycultures/modern) 由 Orbit 轉繪為點線輪廓。原圖及點線改作採用 [Free Art License](https://artlibre.org/licence/lal/en/)。[星位錨點](https://github.com/Stellarium/stellarium/blob/master/skycultures/modern/index.json) 經座標正規化，原資料及其改編採用 [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)。

## 地圖細節

全球城市及海岸線取自 [Natural Earth](https://www.naturalearthdata.com/)，另補香港地名。香港附近內建 NASA GIBS 的 Blue Marble 和 2016 年 VIIRS Black Marble 日夜影像，並非即時攝影。

其他地區可在「高清地圖」開啟連網圖磚。預設關閉。啟用後瀏覽器會向 [NASA GIBS](https://gibs.earthdata.nasa.gov/) 下載所見區域的影像，圖磚編號會顯示大致瀏覽範圍。
