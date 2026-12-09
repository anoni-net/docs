/*
 * 離線內容管理頁（offline.md）的介面，也是起步索引頁（start/index.md）上路徑下載按鈕
 * 的介面。根節點是 #offline-library 就畫章節清單，是 #start-offline 就畫每條路徑各一顆
 * 按鈕，見 renderPicker。兩邊共用同一套 service worker 的等待、詢問與進度回饋。
 *
 * 資料有兩個來源：offline-index.json 說這個語系有哪些頁面、多大，service worker 說
 * 哪些已經在裝置上。管理頁把兩邊疊起來，讀者勾選之後由 service worker 實際存取。
 *
 * 為什麼需要這一頁：sw.js 的預設下載清單刻意排除了指導單一受威脅身分的頁面，
 * 因為那些頁面躺在 Cache Storage 裡本身就是指向性證據。排除是對的，但排除之後
 * 想離線帶著走的人就沒有辦法了。這一頁讓那個選擇回到讀者手上，預設仍然不下載。
 *
 * 三個語系共用這一份，docs/en/js/ 與 docs/zh-CN/js/ 底下是指向這裡的 symlink，
 * 跟 overrides_en/base.html 同一個做法。介面文字依 document.documentElement.lang
 * 挑，zh-CN 版那個值是 "zh"（mkdocs_cn.yml 的 theme.language）。
 */
(function () {
  const root =
    document.getElementById("offline-library") || document.getElementById("start-offline");
  if (!root) return;
  // 起步索引頁那個根節點只畫路徑按鈕，不畫章節清單
  const PICKER = root.id === "start-offline";

  // 樣式跟著這支走。三個語系的 stylesheets/extra.css 是各自獨立的檔案，寫在那裡
  // 要維護三份，而這些規則只有這一頁用得到。
  //
  // 章節列表刻意不用 <details> 也不用 .md-button。mkdocs-material 把每個原生
  // <details> 當成 admonition 渲染：藍色外框、note 圖示、展開箭頭、font-size .64rem，
  // 而那個圖示是絕對定位在 left .6rem 的 ::before，蓋在標題文字上。十八個章節排下來
  // 就是十八個警告框。這裡改用 div 加 button 自己畫，跟 theme 的元件樣式脫鉤。
  const CSS = `
    #offline-library { margin: 1em 0; }
    #offline-library button {
      font: inherit; color: inherit; cursor: pointer; background: none;
      border: .05rem solid var(--md-default-fg-color--lighter);
      border-radius: .1rem; padding: .3rem .7rem;
    }
    /* 填了底色的按鈕不套這條，不然滑鼠放上去文字就跟底色融在一起。這條多一個
       button 型別選擇器，特異性比 .ol-primary 與 .ol-danger 自己的 hover 都高，
       漏排除哪一個，哪一個的文字色就會被換成 accent。 */
    #offline-library button:hover:not(:disabled):not(.ol-primary):not(.ol-danger) {
      border-color: var(--md-accent-fg-color); color: var(--md-accent-fg-color);
    }
    #offline-library .ol-primary:hover:not(:disabled) {
      filter: brightness(1.1);
    }
    #offline-library button:disabled { opacity: .5; cursor: default; }
    #offline-library .ol-status { line-height: 1.8; margin: .4rem 0; }
    #offline-library .ol-message {
      border-left: .15rem solid var(--md-accent-fg-color);
      margin: .8rem 0; padding: .1rem 0 .1rem .6rem;
    }
    #offline-library .ol-auto { display: block; cursor: pointer; margin: 1em 0 .2rem; }
    #offline-library .ol-hint {
      margin: 0 0 1em 1.4rem; opacity: .7; font-size: .7rem; line-height: 1.6;
    }
    #offline-library .ol-actions {
      display: flex; flex-wrap: wrap; gap: .4rem; margin: 0 0 1.2rem;
    }
    #offline-library .ol-group {
      margin: 1.4rem 0 .1rem; font-weight: 700; font-size: .72rem;
      opacity: .7; letter-spacing: .04em;
    }
    #offline-library .ol-group:first-of-type { margin-top: .6rem; }
    /* 頂層章節底下只有一組時不掛標題，改用留白分隔，否則它會看起來像上一組的一部分 */
    #offline-library .ol-section--gap { margin-top: 1.4rem; }
    #offline-library .ol-section {
      border-bottom: .05rem solid var(--md-default-fg-color--lightest);
    }
    #offline-library .ol-toggle {
      display: flex; align-items: baseline; flex-wrap: nowrap; gap: .5rem;
      width: 100%; border: 0; border-radius: 0; padding: .45rem .2rem; text-align: left;
    }
    #offline-library .ol-toggle:hover:not(:disabled) {
      background: var(--md-default-fg-color--lightest); color: inherit;
    }
    #offline-library .ol-mark { flex: 0 0 .8rem; opacity: .55; }
    #offline-library .ol-name {
      flex: 1 1 auto; min-width: 0;
      overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
    }
    #offline-library .ol-meta, #offline-library .ol-count,
    #offline-library .ol-size, #offline-library .ol-badge {
      flex: none; opacity: .6; font-size: .7rem;
    }
    #offline-library .ol-count { font-variant-numeric: tabular-nums; opacity: .85; }
    #offline-library .ol-body { padding: 0 0 .8rem 1.3rem; }
    #offline-library .ol-pages { list-style: none; margin: .5rem 0 0; padding: 0; }
    #offline-library .ol-pages li {
      display: flex; align-items: baseline; gap: .4rem; margin: 0 0 .25rem;
    }
    /* 勾選框的觸控範圍。撐開之後用負 margin 收回，免得每一列都變高 */
    #offline-library .ol-pick {
      flex: none; display: inline-flex; align-items: center;
      padding: .35rem .25rem; margin: -.35rem 0; cursor: pointer;
    }
    #offline-library .ol-pages input { flex: none; margin: 0; }
    #offline-library .ol-title {
      flex: 1 1 auto; min-width: 0;
      overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
    }
    /* 還沒存下來的。連結留著，線上時點得開，視覺上退一階 */
    #offline-library .ol-title--absent { color: inherit; opacity: .55; }
    #offline-library .ol-filter { display: block; cursor: pointer; margin: 1.4rem 0 .2rem; }
    #offline-library .ol-legend { margin-bottom: .4rem; }
    /* 二段式確認的第二顆。平常就填滿紅底，不等 hover 才變色：那是不可逆的操作，
       而觸控裝置沒有 hover 可用，靠 hover 表達危險等於在手機上表達不出來。
       #c62828 配白字的對比是 5.6:1，過 WCAG AA。 */
    #offline-library .ol-danger {
      border-color: #c62828; background: #c62828; color: #fff;
    }
    #offline-library .ol-danger:hover:not(:disabled) {
      background: #b71c1c; border-color: #b71c1c; color: #fff;
    }
    /* 進度條。原本把進度寫在按鈕文字上，一邊跑一邊改字會讓按鈕寬度跟著跳。 */
    #offline-library .ol-progress { margin: .2rem 0 1rem; }
    #offline-library .ol-progress__track {
      height: .2rem; border-radius: .1rem; overflow: hidden;
      background: var(--md-default-fg-color--lightest);
    }
    #offline-library .ol-progress__fill {
      height: 100%; width: 0;
      background: var(--md-accent-fg-color); transition: width .2s ease;
    }
    #offline-library .ol-progress__track--idle .ol-progress__fill {
      width: 30%; animation: ol-sweep 1.1s ease-in-out infinite;
    }
    #offline-library .ol-progress__text {
      margin: .3rem 0 0; font-size: .7rem; opacity: .8;
    }
    @keyframes ol-sweep {
      0% { margin-left: -30%; }
      100% { margin-left: 100%; }
    }
    /* 做完的訊息閃一下。原本靜靜出現在狀態列下面，捲過去就看不到，
       按了半天不知道有沒有成功。 */
    @keyframes ol-flash {
      from { background: var(--md-accent-fg-color); filter: opacity(0.18); }
      to { background: transparent; }
    }
    #offline-library .ol-message { animation: ol-flash 1.4s ease-out; }
    @media (prefers-reduced-motion: reduce) {
      #offline-library .ol-message { animation: none; }
      #offline-library .ol-progress__fill { transition: none; }
      #offline-library .ol-progress__track--idle .ol-progress__fill {
        width: 100%; animation: none;
      }
    }
    #offline-library .ol-primary {
      border-color: var(--md-primary-fg-color);
      background: var(--md-primary-fg-color);
      color: var(--md-primary-bg-color);
    }
    @media screen and (max-width: 44.9375em) {
      #offline-library .ol-badge { display: none; }
      #offline-library .ol-body { padding-left: .6rem; }
    }
    #offline-library .ol-apply {
      position: sticky; bottom: 0; z-index: 1;
      background: var(--md-default-bg-color);
      border-top: .05rem solid var(--md-default-fg-color--lighter);
      margin: 0; padding: .7rem 0;
      /* 清除完成那則訊息有好幾行，不讓它吃掉整個畫面 */
      max-height: 45vh; overflow-y: auto;
    }
    #offline-library .ol-apply__row {
      display: flex; align-items: center; flex-wrap: wrap; gap: .6rem;
    }
    /* 進度條與訊息本來在文件流裡各自留了外距，進到這條就不需要了 */
    #offline-library .ol-apply .ol-progress,
    #offline-library .ol-apply .ol-message { margin: 0; }
    #offline-library .ol-apply .ol-apply__row + .ol-message { margin-top: .6rem; }
    /* 起步索引頁的路徑按鈕，一條一列，提醒緊貼在自己那顆按鈕底下 */
    #offline-library .ol-paths {
      display: flex; flex-direction: column; gap: .8rem; margin: .8rem 0 1.2rem;
    }
    #offline-library .ol-path__done { margin: 0; opacity: .7; }
    #offline-library .ol-path .ol-hint { margin: .3rem 0 0; }
    #offline-library .ol-paths ~ .ol-hint { margin-left: 0; }
    /* 觸控裝置上把按鈕與整行的勾選標籤撐到約 44px，站上其他工具都有這一條，這一頁漏了 */
    @media (pointer: coarse) {
      #offline-library button { min-height: 2.2rem; }
      #offline-library .ol-auto, #offline-library .ol-filter { padding: .5rem 0; }
    }
  `;
  const style = document.createElement("style");
  // 規則寫的是 #offline-library，起步索引頁的根節點是 #start-offline，注入時換掉
  style.textContent = CSS.split("#offline-library").join("#" + root.id);
  document.head.appendChild(style);

  const STRINGS = {
    "zh-TW": {
      loading: "讀取中",
      preparing: "離線功能還在準備，裝置上的狀態稍後才會顯示。",
      noSupport:
        "這個瀏覽器沒有提供離線儲存，或者停用了 Service Worker（Tor Browser 屬於後者，onion 版本也不啟用）。這一頁其他段落的說明仍然適用。",
      noIndex: "讀不到頁面清單，可能是目前離線且這份清單還沒被存下來。恢復連線後重新整理即可。",
      countLine: "裝置上有你自己選存的 {saved} 頁、網站自動存的 {auto} 頁。",
      usage: "本站在這台裝置上佔用 {used}。",
      version: "離線內容版本 {version}",
      readyOk: "沒有網路時，{items}都可以開啟。",
      readyMissing: "沒有網路時無法開啟：{items}。連上網路後會自動補回來。",
      readyJoin: "、",
      sentenceJoin: "",
      readyHere: "這一頁",
      fallbackNotice: "你要開的頁面不在裝置上，你的語言也還沒有存下離線閱讀頁，所以看到的是另一個語言的版本。連上網路之後，用你的語言打開離線閱讀頁就會存進來。",
      readyHome: "首頁",
      readyAssets: "樣式與程式",
      usageFree: "本站在這台裝置上佔用 {used}，可用空間還有 {free}。",
      autoLabel: "自動存下核心章節與你讀過的頁面",
      autoHint: "關掉之後網站不再自動存任何內容，你讀過的頁面也不會留在裝置上。這一頁本身與它需要的樣式仍會留著（約 1 MB），沒有網路時你才有地方落腳。你自己勾的頁面不受影響。",
      imagesLabel: "連同核心章節的內文圖一起存",
      imagesHint: "網站自動存的那批章節預設只存文字，離線打開會缺圖。打開這個選項會連內文圖一起下載，大約多 7 MB，下次連上網時開始補。你自己勾的頁面本來就會連圖一起存。",
      refresh: "更新已存的內容",
      refreshWithNew: "更新已存的內容，含站上新增的 {n} 頁（{size}）",
      refreshing: "更新中",
      clear: "清除所有離線內容",
      clearConfirm: "確定清除",
      cancel: "取消",
      refreshEmpty: "「更新已存的內容」現在沒有東西可以更新，你還沒有自己選存頁面。網站自動存的那批會在網站有新版本時一起更新。",
      refreshNewHint: "你按過「全部存到裝置」，所以「更新已存的內容」會把站上後來新增的 {n} 頁一起存下來。只想要新的那幾頁的話，按「全部存到裝置」快得多，更新會連你已經存著的頁面一起重抓一遍。",
      failed: "沒有完成。可能是連線中斷，稍後再試一次。",
      clearing: "清除中",
      cleared: "已清除，自動存下內容也一併關掉了，接下來你讀過的頁面不會留在裝置上。下次連上網時會補回這一頁本身與它需要的樣式（約 1 MB），讓你在沒有網路時仍有地方落腳。瀏覽記錄、DNS 快取與你下載過的檔案不在清除範圍內，那些要在瀏覽器或系統裡處理。",
      apply: "套用變更",
      applying: "處理中",
      pending: "待新增 {add} 頁，待移除 {remove} 頁",
      done: "完成。存下 {ok} 頁。",
      doneFailed: "完成。存下 {ok} 頁，{failed} 頁失敗。",
      removed: "已移除 {n} 頁。",
      saveAll: "全部存到裝置（{n} 頁，{size}）",
      saveAllHint: "存的是清單裡還沒存進來的頁面，連同它們的內文圖。網站自動存的核心章節也會存一份，那批跟著網站版本走，網站一換版就被清掉重來，存進來才留得住。",
      saveAllCaution: "這會一併存下記者、行動者、LGBTQ、家暴那幾類場景頁。那些頁面留在裝置上本身可能就是敏感訊號，你的處境需要挑的話，用下面的清單自己勾。",
      saveAllDone: "清單裡的頁面都已經存進這台裝置了。",
      selectAll: "整章勾選",
      pages: "{n} 頁",
      overview: "總覽",
      badgeAuto: "網站已存",
      onlyStored: "只列已經存下來的",
      legend: "淡色的標題還沒存到這台裝置，沒有網路時無法開啟。勾選框是灰的表示那一頁由網站自動存著，那一份跟著網站版本走，網站換版時會被清掉重來，要確保它留在裝置上就按上面的「全部存到裝置」。",
      onlyStoredEmpty: "這個語言目前沒有存下任何頁面。",
      notStored: "還沒存到這台裝置，沒有網路時無法開啟",
      pathSave: "存下「{title}」的路徑（{n} 頁，{size}）",
      pathLabel: "「{title}」的路徑，{n} 頁，{size}",
      pathDone: "「{title}」的路徑已經在裝置上（{n} 頁）",
      pathCaution: "這條路徑含有場景頁，留在裝置上本身可能就是敏感訊號。裝置可能被檢查的話，改到離線閱讀頁只勾你需要的。",
      pathHint: "按下去只做一件事：把該路徑連到的頁面連同內文圖存進裝置，跟你在離線閱讀頁自己勾選的結果相同，網站換版也不會消失。網站不會記住你選了哪一條，也不會記住你按過。",
      pathManage: "裝置上目前存了什麼、想改成自己挑，見{link}。",
      pathManageLink: "離線閱讀",
      pathNone: "索引裡沒有起步路徑，重新整理再試一次。",
      progress: "{done} / {total}",
    },
    zh: {
      loading: "读取中",
      preparing: "离线功能还在准备，设备上的状态稍后才会显示。",
      noSupport:
        "这个浏览器没有提供离线存储，或者停用了 Service Worker（Tor Browser 属于后者，onion 版本也不启用）。这一页其他段落的说明仍然适用。",
      noIndex: "读不到页面清单，可能是当前离线且这份清单还没有被存下来。恢复连接后刷新即可。",
      countLine: "设备上有你自己选存的 {saved} 页、网站自动存的 {auto} 页。",
      usage: "本站在这台设备上占用 {used}。",
      version: "离线内容版本 {version}",
      readyOk: "没有网络时，{items}都可以打开。",
      readyMissing: "没有网络时无法打开：{items}。连上网络后会自动补回来。",
      readyJoin: "、",
      sentenceJoin: "",
      readyHere: "这一页",
      fallbackNotice: "你要开的页面不在设备上，你的语言也还没有存下离线阅读页，所以看到的是另一个语言的版本。连上网络之后，用你的语言打开离线阅读页就会存进来。",
      readyHome: "首页",
      readyAssets: "样式与程序",
      usageFree: "本站在这台设备上占用 {used}，可用空间还有 {free}。",
      autoLabel: "自动存下核心章节与你读过的页面",
      autoHint: "关掉之后网站不再自动存任何内容，你读过的页面也不会留在设备上。这一页本身与它需要的样式仍会留着（约 1 MB），没有网络时你才有地方落脚。你自己勾的页面不受影响。",
      imagesLabel: "连同核心章节的内文图一起存",
      imagesHint: "网站自动存的那批章节预设只存文字，离线打开会缺图。打开这个选项会连内文图一起下载，大约多 7 MB，下次连上网时开始补。你自己勾的页面本来就会连图一起存。",
      refresh: "更新已存的内容",
      refreshWithNew: "更新已存的内容，含站上新增的 {n} 页（{size}）",
      refreshing: "更新中",
      clear: "清除所有离线内容",
      clearConfirm: "确定清除",
      cancel: "取消",
      refreshEmpty: "「更新已存的内容」现在没有东西可以更新，你还没有自己选存页面。网站自动存的那批会在网站有新版本时一起更新。",
      refreshNewHint: "你按过「全部存到设备」，所以「更新已存的内容」会把站上后来新增的 {n} 页一起存下来。只想要新的那几页的话，按「全部存到设备」快得多，更新会连你已经存着的页面一起重抓一遍。",
      failed: "没有完成。可能是连接中断，稍后再试一次。",
      clearing: "清除中",
      cleared: "已清除，自动存下内容也一并关掉了，接下来你读过的页面不会留在设备上。下次连上网时会补回这一页本身与它需要的样式（约 1 MB），让你在没有网络时仍有地方落脚。浏览记录、DNS 缓存与你下载过的文件不在清除范围内，那些要在浏览器或系统里处理。",
      apply: "应用变更",
      applying: "处理中",
      pending: "待新增 {add} 页，待移除 {remove} 页",
      done: "完成。存下 {ok} 页。",
      doneFailed: "完成。存下 {ok} 页，{failed} 页失败。",
      removed: "已移除 {n} 页。",
      saveAll: "全部存到设备（{n} 页，{size}）",
      saveAllHint: "存的是清单里还没有存进来的页面，连同它们的内文图。网站自动存的核心章节也会存一份，那批跟着网站版本走，网站一换版就被清掉重来，存进来才留得住。",
      saveAllCaution: "这会一并存下记者、行动者、LGBTQ、家暴那几类场景页。那些页面留在设备上本身可能就是敏感信号，你的处境需要挑的话，用下面的清单自己勾。",
      saveAllDone: "清单里的页面都已经存进这台设备了。",
      selectAll: "整章勾选",
      pages: "{n} 页",
      overview: "总览",
      badgeAuto: "网站已存",
      onlyStored: "只列已经存下来的",
      legend: "淡色的标题还没存到这台设备，没有网络时无法打开。勾选框是灰的表示那一页由网站自动存着，那一份跟着网站版本走，网站换版时会被清掉重来，要确保它留在设备上就按上面的「全部存到设备」。",
      onlyStoredEmpty: "这个语言目前没有存下任何页面。",
      notStored: "还没存到这台设备，没有网络时无法打开",
      pathSave: "存下「{title}」的路径（{n} 页，{size}）",
      pathLabel: "「{title}」的路径，{n} 页，{size}",
      pathDone: "「{title}」的路径已经在设备上（{n} 页）",
      pathCaution: "这条路径含有场景页，留在设备上本身可能就是敏感信号。设备可能被检查的话，改到离线阅读页只勾你需要的。",
      pathHint: "按下去只做一件事：把该路径连到的页面连同内文图存进设备，跟你在离线阅读页自己勾选的结果相同，网站换版也不会消失。网站不会记住你选了哪一条，也不会记住你按过。",
      pathManage: "设备上目前存了什么、想改成自己挑，见{link}。",
      pathManageLink: "离线阅读",
      pathNone: "索引里没有起步路径，刷新再试一次。",
      progress: "{done} / {total}",
    },
    en: {
      loading: "Loading",
      preparing: "Offline support is still starting up. What is on this device will show shortly.",
      noSupport:
        "This browser has no offline storage available, or Service Workers are disabled (Tor Browser is the latter case, and the onion version does not enable them either). The rest of this page still applies.",
      noIndex: "The page list could not be loaded. You may be offline and it has not been stored yet. Reload once you are back online.",
      countLine: "This device holds {saved} pages you chose to keep and {auto} pages stored automatically.",
      usage: "This site uses {used} on this device.",
      version: "Offline content version {version}",
      readyOk: "Without a network, {items} all open.",
      readyMissing: "Without a network these do not open: {items}. They come back once you are online.",
      readyJoin: ", ",
      sentenceJoin: " ",
      readyHere: "this page",
      fallbackNotice: "The page you opened is not on this device, and this offline reading page is not stored in your language either, so you are seeing another language's version. Open this page in your language once you are online and it will be stored.",
      readyHome: "the home page",
      readyAssets: "styles and scripts",
      usageFree: "This site uses {used} on this device, with {free} still available.",
      autoLabel: "Automatically store the core chapters and the pages you read",
      autoHint: "Turning this off stops the site from storing anything automatically, including the pages you read. This page itself and the styles it needs stay (about 1 MB), so you can still get here without a network. Pages you ticked are unaffected.",
      imagesLabel: "Also store the images in the core chapters",
      imagesHint: "The chapters the site stores automatically are text only, so they lose their images offline. Turning this on downloads those images too, about 7 MB more, starting the next time you are online. Pages you tick already come with their images.",
      refresh: "Update what is stored",
      refreshWithNew: "Update what is stored, plus {n} new pages ({size})",
      refreshing: "Updating",
      clear: "Clear all offline content",
      clearConfirm: "Yes, clear",
      cancel: "Cancel",
      refreshEmpty: "\"Update what is stored\" has nothing to update yet: you have not picked any pages. What the site stores automatically updates when a new version of the site arrives.",
      refreshNewHint: "You used \"Save everything\", so \"Update what is stored\" also saves the {n} pages published since. If you only want those, \"Save everything\" is much quicker: updating re-downloads every page you already keep.",
      failed: "That did not complete. The connection may have dropped. Try again in a moment.",
      clearing: "Clearing",
      cleared: "Cleared, and automatic storage is off, so the pages you read from now on do not stay on this device. Next time you are online, this page itself and the styles it needs come back (about 1 MB) so you can still reach it without a network. Browsing history, DNS cache and files you downloaded are not covered here. Handle those in your browser or system settings.",
      apply: "Apply changes",
      applying: "Working",
      pending: "{add} to add, {remove} to remove",
      done: "Done. {ok} pages stored.",
      doneFailed: "Done. {ok} pages stored, {failed} failed.",
      removed: "{n} pages removed.",
      saveAll: "Save everything ({n} pages, {size})",
      saveAllHint: "This saves every page from the list that is not already stored here, along with its inline images. Core chapters the site keeps for you are stored again on purpose: that copy follows the site version and is cleared on every release, so only a copy saved here survives.",
      saveAllCaution: "This also saves the journalist, activist, LGBTQ and domestic-violence scenario pages. Having those on a device can itself be a signal. If your situation calls for picking, use the list below.",
      saveAllDone: "Every page in the list is already stored here.",
      selectAll: "Select whole section",
      pages: "{n} pages",
      overview: "Overview",
      badgeAuto: "stored by the site",
      onlyStored: "Only show what is stored",
      legend: "Faded titles are not on this device yet and will not open without a network. A greyed-out checkbox means the site keeps that page for you, but that copy follows the site version and is cleared on every release. Use “Save everything” above to keep it for good.",
      onlyStoredEmpty: "Nothing is stored for this language yet.",
      notStored: "Not on this device yet, so it will not open without a network",
      pathSave: "Save the “{title}” path ({n} pages, {size})",
      pathLabel: "“{title}” path, {n} pages, {size}",
      pathDone: "The “{title}” path is already on this device ({n} pages)",
      pathCaution: "This path includes scenario pages. Having them on a device can itself be a sensitive signal. If your device may be inspected, pick only what you need on the offline reading page instead.",
      pathHint: "The button does one thing: it stores the pages this path links to, with their inline images, exactly as if you had ticked them on the offline reading page, and the copy survives site releases. The site does not remember which path you chose, or that you pressed anything.",
      pathManage: "To see what is on this device, or to pick pages yourself, go to {link}.",
      pathManageLink: "offline reading",
      pathNone: "The index has no reading paths. Reload and try again.",
      progress: "{done} / {total}",
    },
  };

  const t = STRINGS[document.documentElement.lang] || STRINGS["zh-TW"];

  // 網址上的語系代號對到這裡的字串組。service worker 把讀者帶到別的語言這一頁時，
  // 會在網址上帶 from，值是他本來要的那個語系（見 sw.js 的 langCodeOf）。
  const LANG_BY_CODE = { "zh-tw": "zh-TW", "zh-cn": "zh", en: "en" };
  const fill = (key, vars) =>
    Object.keys(vars || {}).reduce(
      (text, name) => text.split("{" + name + "}").join(vars[name]),
      t[key]
    );

  const size = (bytes) => {
    if (bytes >= 1024 * 1024 * 1024) return (bytes / 1024 / 1024 / 1024).toFixed(1) + " GB";
    if (bytes >= 1024 * 1024) return (bytes / 1024 / 1024).toFixed(1) + " MB";
    return Math.round(bytes / 1024) + " KB";
  };

  const el = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  };

  function note(message) {
    root.textContent = "";
    root.appendChild(el("p", null, message));
  }

  if (!("serviceWorker" in navigator)) {
    note(t.noSupport);
    return;
  }

  // 等 registration 出現。
  //
  // 不能只等一小段固定時間就下判斷。Chrome 會把 register() 排到頁面 load 之後才真的
  // 跑，而這一頁要載完 material 的 bundle 與字型，正式站實測 getRegistration() 到
  // 十二秒才回得出東西。等太短就會對著一個好好的瀏覽器說「這裡沒有離線儲存」。
  //
  // 反過來，真的不註冊的環境（onion 版、IPFS gateway、停用 Service Worker 的瀏覽器）
  // 由 base.html 把 window.__anoniServiceWorker 設成 false，看到就直接放棄，不用空等。
  // 那支在 body 尾端，比這支晚執行，所以第一輪拿到 undefined 是正常的，繼續等就是。
  function waitForRegistration() {
    const deadline = Date.now() + 30000;
    const attempt = () => {
      if (window.__anoniServiceWorker === false) return Promise.resolve(null);
      return navigator.serviceWorker.getRegistration().then((registration) => {
        if (registration) return registration;
        if (Date.now() > deadline) return null;
        return new Promise((resolve) => setTimeout(resolve, 500)).then(attempt);
      });
    };
    return attempt();
  }

  // service worker 可以收指令了沒。
  //
  // 不能直接用 navigator.serviceWorker.ready：首次造訪時 install 要把整個語系的核心
  // 章節抓完（約十 MB）才會 activate，ready 也才 resolve，行動網路上那是好幾分鐘。
  // 這一頁的清單不需要等那個，所以拆成兩段，索引先畫、狀態晚點補。
  let readyPromise = null;
  function whenReady() {
    if (!readyPromise) {
      readyPromise = waitForRegistration().then((registration) => {
        if (!registration) throw new Error("no-service-worker-registration");
        return navigator.serviceWorker.ready;
      });
    }
    return readyPromise;
  }

  // 多久沒有任何回音就當作失敗。
  //
  // service worker 在工作中途被瀏覽器終止時，port 不會關閉也不會報錯，只是再也沒有
  // 訊息，沒有這一條的話按鈕會一直轉圈。算的是兩則訊息之間的間隔，不是整件工作的
  // 長度：下載類的指令每存一項就回報一次，網路再慢，一分鐘內總該有一項做完。
  const ASK_IDLE_MS = 60000;

  // 一次請求一個 MessageChannel。下載類的指令會在同一個 port 上多次回報進度，
  // 最後一則不是 progress，那時才算結束。
  function ask(message, onProgress) {
    return whenReady().then(
      (registration) =>
        new Promise((resolve, reject) => {
          const worker = registration.active;
          if (!worker) {
            reject(new Error("no-active-service-worker"));
            return;
          }
          const channel = new MessageChannel();
          let timer = null;
          const arm = () => {
            clearTimeout(timer);
            timer = setTimeout(() => {
              channel.port1.onmessage = null;
              reject(new Error("service-worker-silent"));
            }, ASK_IDLE_MS);
          };
          channel.port1.onmessage = (event) => {
            const data = event.data || {};
            if (data.type === "progress") {
              arm();
              if (onProgress) onProgress(data);
              return;
            }
            clearTimeout(timer);
            resolve(data);
          };
          worker.postMessage(message, [channel.port2]);
          arm();
        })
    );
  }

  // 一則 OFFLINE_ADD 最多帶幾項（頁面加資產）。
  //
  // 「全部存到裝置」原本是一則訊息四百多個請求，整批掛在 service worker 同一個事件的
  // waitUntil 上。瀏覽器對單一事件能延長多久有上限（Chrome 是五分鐘，iOS 回收得更
  // 早），慢的網路上做不完就被終止。切成小批之後每一批都是一個短事件，中途斷掉的話
  // 已經存下的那幾批不受影響，讀者再按一次只會補缺的。
  const ADD_BATCH = 40;

  // 分批送 OFFLINE_ADD，進度與結果合起來算，呼叫端看到的跟一次送完一樣。頁面排在
  // 資產前面，跟 service worker 裡的順序一致，中途斷掉時手上是幾頁完整的內容。
  function addInBatches(message, onProgress) {
    const items = message.paths
      .map((path) => ({ page: true, path: path }))
      .concat((message.assets || []).map((path) => ({ page: false, path: path })));
    const batches = [];
    for (let i = 0; i < items.length; i += ADD_BATCH) {
      batches.push(items.slice(i, i + ADD_BATCH));
    }
    let offset = 0;
    let ok = 0;
    let failed = 0;
    return batches
      .reduce(
        (chain, batch, n) =>
          chain.then(() => {
            const part = Object.assign({}, message, {
              paths: batch.filter((item) => item.page).map((item) => item.path),
              assets: batch.filter((item) => !item.page).map((item) => item.path),
            });
            // intent 只跟最後一批走。「全部存到裝置」中途斷掉的話，讀者要的東西還沒
            // 到齊，這時記下「按過全部」會讓下一次更新以為已經做完了
            if (n < batches.length - 1) delete part.intent;
            return ask(part, (data) => {
              if (onProgress) {
                onProgress({ type: "progress", done: offset + data.done, total: items.length });
              }
            }).then((result) => {
              offset += batch.length;
              ok += result.ok || 0;
              failed += result.failed || 0;
            });
          }),
        Promise.resolve()
      )
      .then(() => ({ type: "done", ok: ok, failed: failed }));
  }

  // 這一頁在 /docs/offline/、/docs/en/offline/ 或 /docs/zh-cn/offline/，
  // 索引檔在各自語系的根，所以往上一層就是。
  const indexUrl = new URL("../offline-index.json", location.href).href;

  const state = {
    index: null,
    saved: new Set(),
    precached: new Set(),
    autoPrecache: true,
    precacheImages: false,
    // 這個語系按過「全部存到裝置」沒有。真的話更新的對象從「已存的那些」擴成
    // 「已存的加上索引裡新增的」，讀者按過一次之後站上的新文章就跟著更新下來。
    // 由 service worker 記著，見 sw.js 的 SAVE_ALL_URL。
    saveAll: false,
    // 本站在裝置上佔用多少 byte，由 SW 量自己的快取算出來
    usage: null,
    // 這台裝置上的 service worker 是哪一版。讀者回報離線出問題時，第一個要分辨的
    // 就是他換到新版了沒。
    version: null,
    // 沒有網路時這台裝置上打得開什麼。容量數字回答不了「能不能用」，這裡直接去問
    // 快取。讀者回報離線出問題時，這一行是唯一講得出「缺的是哪一塊」的地方。
    readiness: null,
    // 瀏覽器給的配額，只用來算「還剩多少空間」
    estimate: null,
    // 讀者這一輪勾選的變動，套用之前不動快取
    add: new Set(),
    remove: new Set(),
    // 展開中的章節。勾一個項目就整頁重畫，沒記著的話會全部收合回去
    open: new Set(),
    // 只列已經存下來的頁面。斷網進來時預設打開，見下方 applyOfflineDefault。
    onlyStored: false,
    // 「清除所有離線內容」按過第一次了沒。這個要跨重繪保留，不然按下去整頁一畫
    // 就退回未確認的樣子，讀者會以為沒作用。
    armedClear: false,
    // 正在跑的工作，有的話動作列停用並顯示進度條
    task: null,
    busy: false,
    // service worker 那半回來了沒。沒回來之前清單照樣可以看、可以勾，
    // 只是不知道裝置上已經有哪些。
    swReady: false,
    swMissing: false,
  };

  // 離線內容的操作。你們剛在這一塊投了不少工作，而「預快取預設開著、預算 29.5 MB」
  // 這兩個決定目前沒有任何數據支撐。清除的頻率與自動存被關掉的比例，直接告訴我們
  // 預設值對不對。
  //
  // 只送動作代號，不送勾了哪幾頁。那份清單等於閱讀偏好，是這一頁最不該外流的東西。
  function trackOffline(action) {
    if (window.anoniTrack) window.anoniTrack("offline-action", { action: action });
  }

  // OFFLINE_ADD 做完之後給讀者看的那一句。四個送 OFFLINE_ADD 的地方共用，原本各寫
  // 一份，「更新已存的內容」那一處漏寫，做完畫面上什麼都沒有，失敗幾頁也不說。
  function addedMessage(result) {
    return result.failed
      ? fill("doneFailed", { ok: result.ok, failed: result.failed })
      : fill("done", { ok: result.ok });
  }

  // 沒有網路時這台裝置上打得開什麼。
  //
  // 容量數字回答不了「能不能用」。讀者存了兩百多頁，缺的卻可能是每頁都要的那個
  // 樣式，那時佔用量看起來很健康，而每一頁打開都是空白。這裡直接去問 Cache
  // Storage，缺哪一塊就說哪一塊。
  //
  // 首頁單獨列一項，因為它是 PWA 的 start_url，也是語言導向的落點。讀者的 PWA 從
  // 另一個語系的首頁啟動時，那一跳的目標不在裝置上就會停在空白。
  //
  // 檢查的都是當下這個語系的網址。讀者到哪一個語系的這一頁，看到的就是那個語系的
  // 狀態。管理頁不去猜他平常讀哪一個：那個偏好存在瀏覽器的持久儲存裡，而這支程式
  // 刻意一個字都不碰（見底下那條測試）。
  function readinessTargets() {
    const here = location.href.split("#")[0].split("?")[0];
    const links = document.querySelectorAll
      ? Array.prototype.slice.call(document.querySelectorAll("link[rel=stylesheet]"))
      : [];
    const styles = links
      .map((link) => link.href)
      .filter((href) => href && href.indexOf(location.origin) === 0);
    return [
      { key: "readyHere", hrefs: [here] },
      { key: "readyHome", hrefs: [new URL("../", location.href).href] },
      { key: "readyAssets", hrefs: styles },
    ];
  }

  function checkReadiness() {
    if (!window.caches || !window.caches.match) return Promise.resolve(null);
    // 這一行是額外的資訊，算不出來就不顯示，不能讓它擋住整個狀態列
    const targets = readinessTargets();
    return Promise.all(
      targets.map((target) =>
        Promise.all(target.hrefs.map((href) => caches.match(href))).then((hits) =>
          hits.length && hits.every(Boolean) ? null : target.key
        )
      )
    )
      .then((missing) => ({
        missing: missing.filter(Boolean),
        all: targets.map((target) => target.key),
      }))
      .catch(() => null);
  }

  function refreshStatus() {
    return ask({ type: "OFFLINE_STATUS", url: location.href }).then((data) => {
      if (data.type !== "status") throw new Error("bad-status");
      state.saved = new Set(data.saved || []);
      state.precached = new Set(data.precached || []);
      state.autoPrecache = data.autoPrecache !== false;
      state.precacheImages = data.precacheImages === true;
      // 舊版 service worker 不回這個欄位，收不到就當沒按過，更新照原本的範圍跑
      state.saveAll = data.saveAll === true;
      state.usage = typeof data.usage === "number" ? data.usage : null;
      state.version = typeof data.version === "string" ? data.version : null;
      state.estimate = data.estimate || null;
      state.add.clear();
      state.remove.clear();
    }).then(() =>
      checkReadiness().then((readiness) => {
        state.readiness = readiness;
      })
    );
  }

  // 網站自動存的那批也算在裝置上，勾選框對它們沒有意義，顯示成已存並停用
  const isStored = (path) => state.saved.has(path) || state.precached.has(path);
  const willBeStored = (path) =>
    state.add.has(path) || (isStored(path) && !state.remove.has(path));

  function setWanted(path, wanted) {
    state.add.delete(path);
    state.remove.delete(path);
    if (wanted && !isStored(path)) state.add.add(path);
    if (!wanted && state.saved.has(path)) state.remove.add(path);
  }

  function button(label, className, onClick) {
    const node = el("button", className, label);
    node.type = "button";
    node.addEventListener("click", onClick);
    return node;
  }

  // 跟 button 一樣，但工作正在跑的時候換成轉圈加狀態文字。
  //
  // 底部那條進度條本來就會出現，可是讀者的視線停在剛按下的那顆按鈕上，而網路差
  // 的時候第一筆回報要等好幾秒。按鈕自己沒有變化，人就會以為沒按到而重複按。
  function taskButton(key, label, className, onClick) {
    const running = state.task && state.task.key === key;
    const node = button(running ? "" : label, className, onClick);
    if (!running) return node;
    // 轉圈用全站共用的那顆，樣式定義在 overrides/base.html
    const spin = el("span", "anoni-spinner");
    spin.setAttribute("aria-hidden", "true");
    node.appendChild(spin);
    node.appendChild(document.createTextNode(state.task.label));
    // 轉圈的圖案對讀螢幕的人沒有意義，狀態要用屬性講
    node.setAttribute("aria-busy", "true");
    return node;
  }

  // service worker 把讀者從一個沒存下來的網址帶到這一頁，而他要的語言在這台裝置上
  // 沒有這一頁時，會在網址上帶 from。用他要的那個語言解釋一次，不然畫面上就是莫名
  // 其妙跳出一個看不懂的語言。
  function renderFallbackNotice() {
    const from = new URL(location.href).searchParams.get("from");
    const strings = STRINGS[LANG_BY_CODE[from]];
    // 帶的語系就是這一頁自己的語言時沒什麼要解釋的
    if (!strings || strings === t) return null;
    const notice = el("p", "ol-fallback");
    notice.textContent = strings.fallbackNotice;
    return notice;
  }

  function renderStatus() {
    const status = el("div", "ol-status");
    if (state.swMissing) {
      status.appendChild(el("p", null, t.noSupport));
      return status;
    }
    if (!state.swReady) {
      status.appendChild(el("p", null, t.preparing));
      return status;
    }
    // 這幾句原本擠在同一個 <p> 裡用 <br> 硬斷行。句子本身在窄螢幕會折行，兩種斷點
    // 長得一模一樣，讀者分不出哪裡是一句話的結尾，整塊看起來像被切碎的片段。改成
    // 真的段落，「裝置上存了什麼」與「沒有網路時開得了什麼」各成一段，中間有段距。
    //
    // 頭一句以前是兩個片語用 readyJoin 串起來，英文版會變成
    // 「0 pages you chose to keep、0 pages stored automatically」，改成各語系一句
    // 完整的模板之後，中文用頓號、英文用 and，不必再靠共用的分隔符。
    const stored = [
      fill("countLine", { saved: state.saved.size, auto: state.precached.size }),
    ];
    // 佔用量由 SW 直接量自己的快取，見 sw.js 的 cacheUsage。可用空間仍舊問瀏覽器，
    // 那是整台裝置的配額，本來就不是這個站算得出來的，慢個幾十秒才更新也沒差。
    if (typeof state.usage === "number") {
      const est = state.estimate;
      const free =
        est && est.quota && est.quota > est.usage ? est.quota - est.usage : null;
      stored.push(
        free === null
          ? fill("usage", { used: size(state.usage) })
          : fill("usageFree", { used: size(state.usage), free: size(free) })
      );
    }
    // 同一段裡兩句話中間要不要空一格跟著語系走。中文不空，英文空一格。
    status.appendChild(el("p", null, stored.join(t.sentenceJoin)));
    // 「能不能用」自成一段，缺哪一塊就講哪一塊。跟上面的容量數字擺在一起，讀者會
    // 把它當成同一件事的延伸，而容量健康跟打得開本來就是兩回事。
    if (state.readiness) {
      // 並列的連接符跟著語系走。中文用頓號，英文用逗號加空格。
      const names = (keys) => keys.map((key) => t[key]).join(t.readyJoin);
      status.appendChild(
        el(
          "p",
          null,
          state.readiness.missing.length
            ? fill("readyMissing", { items: names(state.readiness.missing) })
            : fill("readyOk", { items: names(state.readiness.all) })
        )
      );
    }
    // 版本另起一段。讀者回報離線出問題時，這是分辨「換到新版了沒」唯一看得到的地方。
    if (state.version) {
      const line = el("p");
      line.appendChild(
        el("small", "ol-version", fill("version", { version: state.version }))
      );
      status.appendChild(line);
    }
    return status;
  }

  // 索引裡的網址相對於該語系的建置根目錄，管理頁自己在那個根目錄的 offline/ 底下，
  // 所以往上一層。跟 indexUrl 同一個算法。
  const pageHref = (url) => new URL("../" + url, location.href).href;

  // 網址對到索引裡那一筆。勾一次就掃一遍整份索引太浪費，建一次表用到底，
  // 索引重讀時由 setIndex 清掉。
  let pageIndex = null;
  function pageFor(url) {
    if (!pageIndex) {
      pageIndex = new Map();
      for (const section of (state.index && state.index.sections) || []) {
        for (const page of section.pages) pageIndex.set(page.url, page);
      }
    }
    return pageIndex.get(url);
  }

  // 索引裡的每一頁，不分章節。同一頁可能掛在兩個章節底下，用 Set 去重。
  function allPages() {
    const out = new Set();
    for (const section of (state.index && state.index.sections) || []) {
      for (const page of section.pages) out.add(page.url);
    }
    return Array.from(out);
  }

  // 索引裡有、讀者自己那份沒有的頁面。按過「全部存到裝置」之後站上新發布的文章
  // 就落在這裡，更新要把它們一起帶下來。
  //
  // 判準跟「全部存到裝置」那顆一樣看 state.saved，不看網站自動存的那批。那批跟著
  // 網站版本走，換版就被清掉，算進來的話讀者的那一份會缺頁。
  function newPages() {
    return allPages().filter((url) => !state.saved.has(url));
  }

  // 這批頁面需要哪些資產，去重。同一張圖被好幾頁引用時只會出現一次。
  function assetsOf(paths) {
    const out = new Set();
    for (const path of paths) {
      const page = pageFor(path);
      for (const asset of (page && page.assets) || []) out.add(asset);
    }
    return out;
  }

  // 一批頁面連同資產實際要下載多少。資產去重，頁面照 HTML 大小加總。
  function weightOf(paths) {
    let total = 0;
    for (const path of paths) {
      const page = pageFor(path);
      if (page) total += page.bytes || 0;
    }
    for (const asset of assetsOf(paths)) {
      // 索引沒有逐一資產的大小，只有每頁的合計，這裡用該頁的平均值估。
      // 差距只影響顯示，實際下載的是同一批檔案。
      total += assetWeight(asset);
    }
    return total;
  }

  // 資產多大，讀索引給的那張全域表。原本從每頁的合計除以資產數去估，同一張圖被
  // 好幾頁引用時會取到最大的那個估計值，實測差到兩倍以上，畫面上的數字對不起來。
  function assetWeight(asset) {
    const table = (state.index && state.index.assets) || {};
    return table[asset] || 0;
  }

  function renderSection(section, label, pages) {
    const stored = pages.filter((page) => isStored(page.url)).length;
    // 章節大小含資產，資產去重。讀者看到的要是「勾這一章實際會下載多少」。
    const bytes = weightOf(pages.map((page) => page.url));
    const wrapper = el("div", "ol-section");
    const open = state.open.has(section.key);

    const toggle = button("", "ol-toggle", () => {
      if (open) state.open.delete(section.key);
      else state.open.add(section.key);
      render();
    });
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    // 展開指示自己畫。material 的箭頭是 summary::after，這裡沒有 summary 可用，
    // 而 ::before/::after 在 md-typeset 底下容易被 theme 的規則波及。
    toggle.appendChild(el("span", "ol-mark", open ? "▾" : "▸"));
    toggle.appendChild(el("span", "ol-name", label));
    toggle.appendChild(
      el("span", "ol-meta", fill("pages", { n: pages.length }) + "・" + size(bytes))
    );
    toggle.appendChild(el("span", "ol-count", stored + " / " + pages.length));
    wrapper.appendChild(toggle);

    if (!open) return wrapper;

    const body = el("div", "ol-body");
    // 整章都是網站自動存的那批時不畫這顆。那些頁的勾選框本來就停用，按下去什麼
    // 都不會變，只是多一顆按不動的東西。斷網進來時篩選預設打開，看到的多半正好
    // 是這種章節。
    const pickable = pages.some((page) => !state.precached.has(page.url));
    if (!state.swMissing && pickable) {
      body.appendChild(
        button(t.selectAll, null, () => {
          const wanted = pages.some((page) => !willBeStored(page.url));
          for (const page of pages) setWanted(page.url, wanted);
          render();
        })
      );
    }

    const list = el("ul", "ol-pages");
    for (const page of pages) {
      const item = document.createElement("li");

      // 勾選框自己一塊。原本整列是一個 label，點文字就切換勾選，那時候標題還只是
      // 一段文字。標題改成連結之後兩個動作會打架，所以把可點的範圍分開：這一塊
      // 管勾選，標題管開頁。外圍的 padding 是給手指的，勾選框本身在手機上太小。
      const pick = el("label", "ol-pick");
      const box = document.createElement("input");
      box.type = "checkbox";
      box.checked = willBeStored(page.url);
      // 網站自動存的那批由上面的開關統一管，個別勾選沒有意義
      box.disabled = state.swMissing || state.precached.has(page.url);
      box.addEventListener("change", () => {
        setWanted(page.url, box.checked);
        render();
      });
      pick.appendChild(box);
      item.appendChild(pick);

      // 標題是連結。這一頁是斷網時的落腳處，讀者到這裡最想做的就是找一篇現在讀得到
      // 的，而原本整份清單一頁都點不開，只能回首頁自己碰運氣。已存的照一般連結畫，
      // 沒存的淡一階並在 title 上註明，離線時點下去只會被帶回這一頁。
      const inCache = isStored(page.url);
      const title = el("a", inCache ? "ol-title" : "ol-title ol-title--absent", page.title);
      title.href = pageHref(page.url);
      if (!inCache) title.title = t.notStored;
      item.appendChild(title);

      item.appendChild(el("span", "ol-size", size(page.bytes + (page.assetBytes || 0))));
      if (state.precached.has(page.url)) {
        item.appendChild(el("span", "ol-badge", t.badgeAuto));
      }
      list.appendChild(item);
    }
    body.appendChild(list);
    wrapper.appendChild(body);
    return wrapper;
  }

  // 底部那條。套用按鈕、進度條與完成訊息都放這裡，因為它 sticky 在畫面下緣，
  // 一定在視野內。原本進度與訊息畫在頁面頂端，而讀者按下套用時人在清單中段甚至
  // 更下面，按完畫面上什麼都沒發生，只能猜它到底有沒有在跑。
  function renderDock(message) {
    const dock = el("div", "ol-apply");

    if (state.task) {
      dock.appendChild(renderProgress());
    } else if (state.add.size || state.remove.size) {
      dock.appendChild(renderApply());
    }
    if (message) dock.appendChild(el("p", "ol-message", message));
    return dock;
  }

  function renderApply() {
    const bar = el("div", "ol-apply__row");
    const applyButton = taskButton("apply", t.apply, "ol-primary", () => {
        const toAdd = Array.from(state.add);
        const toRemove = Array.from(state.remove);
        // 移掉一頁不代表它的圖可以丟。留著的頁面還用得到的就不動，
        // 不然讀者移掉一篇文章，另一篇引用同一張圖的就變成破圖。
        const staying = new Set(state.saved);
        for (const path of toRemove) staying.delete(path);
        for (const path of toAdd) staying.add(path);
        const keep = assetsOf(Array.from(staying));
        const dropAssets = Array.from(assetsOf(toRemove)).filter((a) => !keep.has(a));
        const addAssets = Array.from(assetsOf(toAdd));
        // 只送有沒有做這個動作，不送勾了幾頁也不送勾了哪些
        if (toAdd.length) trackOffline("add");
        if (toRemove.length) trackOffline("remove");
        runTask("apply", t.applying, toAdd.length + addAssets.length, (report) =>
          Promise.resolve()
            .then(() =>
              toRemove.length
                ? ask({
                    type: "OFFLINE_REMOVE",
                    url: location.href,
                    paths: toRemove,
                    assets: dropAssets,
                  })
                : { removed: 0 }
            )
            .then((removeResult) =>
              (toAdd.length
                ? addInBatches(
                    {
                      type: "OFFLINE_ADD",
                      url: location.href,
                      paths: toAdd,
                      assets: addAssets,
                    },
                    report
                  )
                : Promise.resolve({ ok: 0, failed: 0 })
              ).then((addResult) => ({
                message:
                  addedMessage(addResult) +
                  (removeResult.removed
                    ? " " + fill("removed", { n: removeResult.removed })
                    : ""),
              }))
            )
      );
    });
    applyButton.disabled = state.busy;
    bar.appendChild(applyButton);
    const pending = fill("pending", { add: state.add.size, remove: state.remove.size });
    const weight = weightOf(Array.from(state.add));
    bar.appendChild(
      el("span", "ol-meta", weight ? pending + "・" + size(weight) : pending)
    );
    return bar;
  }

  // === 起步索引頁的路徑下載 ===
  //
  // 同一支程式在 start/index.md 上以 #start-offline 為根節點跑，畫的不是章節清單，
  // 而是每條起步路徑各一顆按鈕。按下去把該路徑連到的頁面連同內文圖送進 LIBRARY，
  // 跟讀者在管理頁勾完再按套用的結果相同。哪條路徑有哪些頁面由 offline-index.json
  // 的 paths 說（hooks/offline_index.py 從起步區自己的連結解析，公民團體、新聞媒體、
  // 獨立記者三條是 start/index.md 的小節，網址寫成 start/#<id>），這裡不另外列。
  //
  // 刻意不記住讀者選了哪一條，也不記住他按過。那是一個身分的自我宣告，而網站除了
  // 閱讀語言之外不存任何描述讀者的東西，威脅模型清單連答案都不留。想再存一條就
  // 再按一次，想改成自己挑就去管理頁。
  //
  // 哪幾條要在按鈕旁掛敏感提醒（記者、媒體、公民團體那幾條含場景頁），由起步區的
  // frontmatter（index.md 的 offline_paths、獨立起步頁的 offline_caution）決定，
  // 經索引的 caution 欄位帶進來。這裡不重複判斷，也不因為有提醒就改變按鈕的行為，
  // 選擇仍然是讀者的。
  function renderPicker(message) {
    root.textContent = "";
    const notice = renderFallbackNotice();
    if (notice) root.appendChild(notice);
    root.appendChild(renderStatus());

    if (!state.index) {
      root.appendChild(el("p", null, t.noIndex));
      return;
    }
    const paths = state.index.paths || [];
    if (!paths.length) {
      root.appendChild(el("p", null, t.pathNone));
      return;
    }

    const list = el("div", "ol-paths");
    for (const entry of paths) {
      const row = el("div", "ol-path");
      const pages = entry.pages || [];
      // 跟「全部存到裝置」同一條判準：只跳過已經在 LIBRARY 的，網站自動存的照樣送。
      // 那批跟著網站版本走，換版就被清掉，而讀者按這顆的意思是「這些要留在裝置上」。
      const missing = pages.filter((url) => !state.saved.has(url));
      if (state.swMissing) {
        row.appendChild(
          el(
            "p",
            "ol-path__label",
            fill("pathLabel", { title: entry.title, n: pages.length, size: size(weightOf(pages)) })
          )
        );
      } else if (!missing.length) {
        row.appendChild(
          el("p", "ol-path__done", fill("pathDone", { title: entry.title, n: pages.length }))
        );
      } else {
        const assets = Array.from(assetsOf(missing));
        const key = "path:" + entry.url;
        const save = taskButton(
          key,
          fill("pathSave", {
            title: entry.title,
            n: missing.length,
            size: size(weightOf(missing)),
          }),
          null,
          () =>
            runTask(key, t.applying, missing.length + assets.length, (report) => {
              // 只送動作代號，不送選了哪一條。那等於身分，是這一頁最不該外流的東西。
              trackOffline("add");
              return addInBatches(
                {
                  type: "OFFLINE_ADD",
                  url: location.href,
                  paths: missing,
                  assets: assets,
                },
                report
              ).then((result) => ({ message: addedMessage(result) }));
            })
        );
        save.disabled = state.busy;
        row.appendChild(save);
      }
      if (entry.caution) row.appendChild(el("p", "ol-hint", t.pathCaution));
      list.appendChild(row);
    }
    root.appendChild(list);

    if (!state.swMissing) root.appendChild(el("p", "ol-hint", t.pathHint));
    // 管理頁的連結。索引裡的網址相對於該語系的建置根目錄，管理頁在 offline/。
    const manage = el("p", "ol-hint");
    const around = t.pathManage.split("{link}");
    manage.appendChild(document.createTextNode(around[0]));
    const link = el("a", null, t.pathManageLink);
    link.href = pageHref("offline/");
    manage.appendChild(link);
    manage.appendChild(document.createTextNode(around[1] || ""));
    root.appendChild(manage);

    if (state.task) root.appendChild(renderProgress());
    if (message) root.appendChild(el("p", "ol-message", message));
  }

  function render(message) {
    if (PICKER) {
      renderPicker(message);
      return;
    }
    root.textContent = "";
    const notice = renderFallbackNotice();
    if (notice) root.appendChild(notice);
    root.appendChild(renderStatus());

    if (state.swMissing) return renderSections();

    const autoLabel = el("label", "ol-auto");
    const autoBox = document.createElement("input");
    autoBox.type = "checkbox";
    autoBox.checked = state.autoPrecache;
    autoBox.addEventListener("change", () => {
      trackOffline(autoBox.checked ? "auto-on" : "auto-off");
      ask({ type: "OFFLINE_AUTO", enabled: autoBox.checked })
        .then(refreshStatus)
        .then(() => render());
    });
    autoLabel.appendChild(autoBox);
    autoLabel.appendChild(document.createTextNode(" " + t.autoLabel));
    root.appendChild(autoLabel);
    root.appendChild(el("p", "ol-hint", t.autoHint));

    // 圖片是另一個開關。預設只存文字，那批圖有七 MB，會讓自動下載的量多六成，
    // 而多數讀者在行動網路上。想要完整離線閱讀的人自己打開。
    const imagesLabel = el("label", "ol-auto");
    const imagesBox = document.createElement("input");
    imagesBox.type = "checkbox";
    imagesBox.checked = state.precacheImages;
    imagesBox.disabled = !state.autoPrecache;
    imagesBox.addEventListener("change", () => {
      trackOffline(imagesBox.checked ? "images-on" : "images-off");
      ask({ type: "OFFLINE_IMAGES", url: location.href, enabled: imagesBox.checked })
        .then(refreshStatus)
        .then(() => render());
    });
    imagesLabel.appendChild(imagesBox);
    imagesLabel.appendChild(document.createTextNode(" " + t.imagesLabel));
    root.appendChild(imagesLabel);
    root.appendChild(el("p", "ol-hint", t.imagesHint));

    root.appendChild(renderActions());

    if (state.index && state.swReady) {
      root.appendChild(renderFilter());
      root.appendChild(el("p", "ol-hint ol-legend", t.legend));
    }
    renderSections();
    if (state.task || message || state.add.size || state.remove.size) {
      root.appendChild(renderDock(message));
    }
  }

  function renderActions() {
    const wrap = el("div");
    const row = el("p", "ol-actions");

    // 一次把清單裡缺的都存下來。
    //
    // 原本只能一章一章展開、一頁一頁勾，再按套用。想在上飛機前或進到收不到訊號的
    // 地方之前存一份的人做不完，而那正是這個功能存在的理由。要下載多少直接寫在按鈕
    // 上，讀者按下去之前就知道，所以不再多一次確認。
    //
    // 網站自動存的那批也要送，只跳過已經在 LIBRARY 裡的。
    //
    // 那批在 PRECACHE，而 PRECACHE 的名字帶著網站版本，換版時 activate 會整個刪掉，
    // 新版的 install 只補得回當下開著的那一個語系。讀者按下這顆的意思是「這些要留在
    // 裝置上」，那就得存進不隨版本走的地方。
    //
    // 2026-08-29 有人上飛機前三個語系各按了一次，飛到一半發現只剩一個語系讀得到。
    // 被跳過的正好是核心章節那四十幾頁，也就是他最想讀的那些。
    const missing = newPages();
    if (!state.swMissing && missing.length) {
      const missingAssets = Array.from(assetsOf(missing));
      const saveAll = taskButton(
        "saveAll",
        fill("saveAll", { n: missing.length, size: size(weightOf(missing)) }),
        "ol-primary",
        () =>
          runTask("saveAll", t.applying, missing.length + missingAssets.length, (report) => {
            trackOffline("add");
            return addInBatches(
              {
                type: "OFFLINE_ADD",
                url: location.href,
                paths: missing,
                assets: missingAssets,
                // 讓 service worker 記住這個語系按過全部下載，之後站上新增的文章
                // 才會被下面那顆更新帶下來，見 sw.js 的 SAVE_ALL_URL
                intent: "all",
              },
              report
            ).then((result) => ({ message: addedMessage(result) }));
          })
      );
      saveAll.disabled = state.busy;
      row.appendChild(saveAll);
    }

    // 更新的對象是讀者自己勾存的那批。網站自動存的那批跟著網站版本走，讀者
    // 按不出新的內容來，所以沒有自選內容時停用並說明，而不是按了沒有反應。
    //
    // 按過「全部存到裝置」的人另算，對象擴成「已存的加上索引裡新增的」。
    //
    // 原本只送 state.saved，而那是 LIBRARY 裡實際躺著的那些頁面。站上之後發布的
    // 文章從來沒被存過，所以不在裡面，更新永遠帶不到新文章。按下全部下載的意思
    // 就是「這個語言的內容我全部都要」，之後多出來的那幾篇也在那個意思裡面。
    //
    // 只勾了幾頁的讀者維持原本的範圍。他挑過，沒挑的那些（含敏感場景頁）不該被
    // 一次更新塞進裝置。
    const fresh = state.saveAll ? newPages() : [];
    const refresh = taskButton(
      "refresh",
      fresh.length
        ? fill("refreshWithNew", { n: fresh.length, size: size(weightOf(fresh)) })
        : t.refresh,
      null,
      () => {
        const paths = Array.from(state.saved).concat(fresh);
        const assets = Array.from(assetsOf(paths));
        return runTask("refresh", t.refreshing, paths.length + assets.length, (report) =>
          addInBatches(
            {
              type: "OFFLINE_ADD",
              url: location.href,
              paths: paths,
              assets: assets,
              refresh: true,
              // 這裡不送 intent。旗標只由「全部存到裝置」那一顆設起來，更新再送一次
              // 是沒有作用的重複，而另一個分頁剛把它取消掉時反而會把取消蓋回去。
            },
            report
          ).then((result) => ({ message: addedMessage(result) }))
        );
      }
    );
    refresh.disabled = state.busy || (state.saved.size === 0 && !fresh.length);
    row.appendChild(refresh);

    if (!state.armedClear) {
      const clear = button(t.clear, null, () => {
        state.armedClear = true;
        render();
      });
      clear.disabled = state.busy;
      row.appendChild(clear);
    } else {
      // 兩段式確認。原本是同一顆按鈕換文字，讀者不見得注意到字變了，
      // 這裡改成兩顆並排，要按的那顆帶危險色。
      const confirm = taskButton("clear", t.clearConfirm, "ol-danger", () =>
        runTask("clear", t.clearing, 0, () =>
          ask({ type: "OFFLINE_CLEAR" }).then(() => {
            trackOffline("clear");
            return { message: t.cleared };
          })
        )
      );
      confirm.disabled = state.busy;
      row.appendChild(confirm);
      const cancel = button(t.cancel, null, () => {
        state.armedClear = false;
        render();
      });
      cancel.disabled = state.busy;
      row.appendChild(cancel);
    }

    wrap.appendChild(row);
    // 索引還沒到的時候兩句都不畫，那時候「都存好了」是假的。
    if (state.index && !state.swMissing) {
      wrap.appendChild(
        el("p", "ol-hint", missing.length ? t.saveAllHint : t.saveAllDone)
      );
      // 敏感場景頁刻意不在預先下載的範圍內，理由見 offline.md。一鍵把全部存下來
      // 等於繞過那個決定，所以按之前要讓讀者看見這件事。
      if (missing.length) wrap.appendChild(el("p", "ol-hint", t.saveAllCaution));
    }
    // 這一句講的是旁邊的「更新已存的內容」，跟上面兩句的主詞不同。三段的樣式一樣、
    // 縮排也一樣，讀下來像同一串說明，所以句子開頭要先點名是哪一顆按鈕。
    if (state.saved.size === 0) wrap.appendChild(el("p", "ol-hint", t.refreshEmpty));
    // 站上有新文章時兩顆按鈕都做得到「把新的存下來」，差別在更新會連已存的那幾百
    // 頁一起重抓。讀者只想要新的那幾篇的話，全部存到裝置那顆便宜得多，這裡講清楚。
    if (fresh.length) {
      wrap.appendChild(
        el("p", "ol-hint", fill("refreshNewHint", { n: fresh.length }))
      );
    }
    return wrap;
  }

  function renderFilter() {
    const label = el("label", "ol-filter");
    const box = document.createElement("input");
    box.type = "checkbox";
    box.checked = state.onlyStored;
    box.addEventListener("change", () => {
      setOnlyStored(box.checked);
      render();
    });
    label.appendChild(box);
    label.appendChild(document.createTextNode(" " + t.onlyStored));
    return label;
  }

  function renderProgress() {
    const wrap = el("div", "ol-progress");
    const track = el("div", "ol-progress__track");
    const fillBar = el("div", "ol-progress__fill");
    const task = state.task;
    // done 還是 0 的時候比例畫出來是一條靜止的空槽，看起來跟沒反應一樣。網路差
    // 的時候第一頁要等好幾秒，而那正是讀者最想知道「到底有沒有按到」的時候，
    // 沒有動靜的話他只會再按一次。先用來回掃動表示在跑，第一筆回報到了才切成
    // 實際比例。清除這種沒有頁數可數的工作也走這一條。
    if (task.total > 0 && task.done > 0) {
      fillBar.style.width = Math.round((task.done / task.total) * 100) + "%";
    } else {
      track.classList.add("ol-progress__track--idle");
    }
    track.appendChild(fillBar);
    wrap.appendChild(track);
    wrap.appendChild(
      el(
        "p",
        "ol-progress__text",
        task.total > 0
          ? task.label + "　" + fill("progress", { done: task.done, total: task.total })
          : task.label
      )
    );
    return wrap;
  }

  function renderSections() {
    if (!state.index) {
      root.appendChild(el("p", null, t.noIndex));
      return;
    }
    // 照 offline-index.json 給的順序，那是 nav 的順序，不另外排。原本按頁數排，
    // 結果是「近期公告」七十篇擺最上面、指南的章節散在中間，跟讀者在側邊欄記得的
    // 位置完全對不上，一打開不知道從何看起。
    //
    // 篩選開著時整章都沒東西的就不畫，連帶頂層標題的計數也要照篩過的算，否則會
    // 留下一個底下什麼都沒有的章節名。
    const sections = state.index.sections
      .map((section) => ({ section: section, pages: visiblePages(section) }))
      .filter((entry) => entry.pages.length);
    if (!sections.length) {
      root.appendChild(el("p", null, state.onlyStored ? t.onlyStoredEmpty : t.noIndex));
      return;
    }
    const perGroup = {};
    for (const entry of sections) {
      const group = entry.section.group || "";
      perGroup[group] = (perGroup[group] || 0) + 1;
    }

    let lastGroup = null;
    let first = true;
    for (const entry of sections) {
      const section = entry.section;
      const group = section.group || "";
      const changed = group !== lastGroup;
      // 一個頂層章節底下只有一組時不另外掛標題，兩行寫同一個名字沒有意義
      const titled = group && perGroup[group] > 1;
      if (titled && changed) root.appendChild(el("p", "ol-group", group));

      // 只有一頁又跟頂層同名的，那是這一節的總覽頁，照原名列會跟頂層標題重複
      const label =
        titled && section.title === group && section.pages.length === 1
          ? t.overview
          : section.title;
      const node = renderSection(section, label, entry.pages);
      // 沒有標題可以分隔時改用留白，不然它會看起來像上一組的最後一項
      if (changed && !titled && !first) node.classList.add("ol-section--gap");
      root.appendChild(node);

      lastGroup = group;
      first = false;
    }
  }

  function visiblePages(section) {
    if (!state.onlyStored) return section.pages;
    return section.pages.filter((page) => isStored(page.url));
  }

  // 切換「只列已存的」。開的時候順手把有東西的章節展開，斷網的讀者要的就是一份
  // 攤開來、現在讀得到的清單，還要一章一章點開找就失去意義了。
  function setOnlyStored(on) {
    state.onlyStored = on;
    state.open.clear();
    if (!on || !state.index) return;
    for (const section of state.index.sections) {
      if (visiblePages(section).length) state.open.add(section.key);
    }
  }

  // 工作跑起來之後停用動作、顯示進度，做完重讀狀態再整頁重畫。
  //
  // 進度顯示在獨立的進度條上，不去改按鈕文字。原本邊跑邊改按鈕文字，按鈕寬度會
  // 跟著跳，而清除那種沒有頁數可數的工作根本沒東西可顯示，按下去看起來就像沒反應。
  function runTask(key, label, total, run) {
    state.busy = true;
    state.task = { key: key, label: label, done: 0, total: total };
    render();

    const report = (data) => {
      state.task.done = data.done;
      state.task.total = data.total;
      // 只動進度條本身，不整頁重畫。逐頁重畫的話勾選與展開狀態都會閃。
      const bar = root.querySelector(".ol-progress__fill");
      if (bar && data.total) {
        bar.style.width = Math.round((data.done / data.total) * 100) + "%";
      }
      // 第一筆回報到了，從來回掃動切成實際比例
      const track = root.querySelector(".ol-progress__track");
      if (track && data.done > 0) track.classList.remove("ol-progress__track--idle");
      const line = root.querySelector(".ol-progress__text");
      if (line) {
        line.textContent =
          label + "　" + fill("progress", { done: data.done, total: data.total });
      }
    };

    return run(report)
      .then((result) => {
        state.busy = false;
        state.task = null;
        state.armedClear = false;
        return refreshStatus().then(() => render(result && result.message));
      })
      .catch(() => {
        state.busy = false;
        state.task = null;
        state.armedClear = false;
        // 分批送的工作中途斷掉時，前面幾批已經在裝置上了。重讀一次狀態，按鈕上的頁數
        // 與大小才會只剩缺的。讀者勾著還沒套用的，扣掉已經做完的留著，再按一次套用
        // 就會接著做。
        const add = Array.from(state.add);
        const remove = Array.from(state.remove);
        return refreshStatus()
          .catch(() => {})
          .then(() => {
            for (const path of add) if (!state.saved.has(path)) state.add.add(path);
            for (const path of remove) if (state.saved.has(path)) state.remove.add(path);
            render(t.failed);
          });
      });
  }

  note(t.loading);

  // 索引不經過 service worker，來了就先把清單畫出來
  fetch(indexUrl, { credentials: "same-origin" })
    .then((response) => (response.ok ? response.json() : null))
    .catch(() => null)
    .then((index) => {
      state.index = index;
      pageIndex = null;
      // 索引跟 service worker 那半是各跑各的，誰先到都有可能。篩選先開起來的話
      // 那時還沒有章節可以展開，索引到了補做一次。
      if (state.onlyStored) setOnlyStored(true);
      render();
    });

  whenReady()
    .then(refreshStatus)
    .then(() => {
      state.swReady = true;
      // 斷網進來的讀者是被 service worker 帶到這一頁的，他要找的是現在還讀得到的
      // 東西。navigator.onLine 回 false 時是可信的（回 true 才不可信），拿來決定
      // 預設值剛好。讀者隨時可以自己關掉。
      if (navigator.onLine === false) setOnlyStored(true);
      render();
    })
    .catch(() => {
      state.swMissing = true;
      render();
    });
})();
