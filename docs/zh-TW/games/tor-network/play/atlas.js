// Tor 網路現況地球儀
// 讀取由 Onionoo 蒸餾出的靜態 snapshot.json，把全網 running 中繼依國別聚成一團一團畫在地球上。
// 顏色分 middle/guard/exit/both，大小依 consensus weight 連續縮放。three.js WebGPURenderer + TSL bloom。
// 底圖用 countries.json（Natural Earth 10m，東亞簡化到相鄰兩點約 2.8 公里）即時畫成貼圖：填海陸、依中繼數把國家調亮。
// 東亞另外畫一張 2048 見方的細部貼圖，那一塊的一個像素是 2.8 公里，全球那張是 19.6 公里。
import * as THREE from 'three';
import { pass, texture, vec2, vec3, dot, oneMinus, saturate, normalWorld, positionWorld, cameraPosition,
         float, mix, hash, uniform, instanceIndex,
         uv, smoothstep, mx_fractal_noise_float, attribute } from 'three/tsl';
import { bloom } from 'three/addons/tsl/display/BloomNode.js';
import { pickLang, t, langLinksHTML, STR } from './i18n.js';
import { dualCells, cellGeometry, cellsNear, localCells, cellLatLon, decodeCC, verifyOrder,
         inRings, judgeIndex, judgeCells } from './hexgrid.js';
import { createTour } from './tour.js';
import { LAYERS, LAYER, METRICS, DEFAULT_METRIC, RO, lift } from './layers.js';

const $ = (id) => document.getElementById(id);
const LANG = pickLang();
const S = (k, v) => t(LANG, k, v);

// 資料欄位拼進 innerHTML 之前先跳脫。
//
// i18n 的字串本來就帶 <b> 與 <a>，那是我們自己寫的，不能跳脫。要跳脫的是從資料檔與
// API 進來的欄位：AS 的註冊名稱是持有人自己申報的自由文字，Onionoo 原樣轉發，即時
// 更新那條路等於把第三方可寫的字串拼進頁面。台灣那幾份雖然是自己產的，但一起跳脫
// 才不用每加一個欄位就重新判斷一次「這個來源可不可信」。
//
// 這頁的威脅模型讓後果比一般網站嚴重：真的做成 XSS，攻擊者就能讓瀏覽器對任意網域
// 發請求，等於繞開 offlineFirst() 擋的那件事。
const esc = (v) => String(v == null ? '' : v)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
// html 的 lang 要跟著換，螢幕閱讀器與瀏覽器的自動翻譯都靠它判斷這頁是什麼語言
document.documentElement.lang = LANG === 'zh-TW' ? 'zh-Hant' : (LANG === 'zh-cn' ? 'zh-Hans' : 'en');

// 把收合鍵的寬度釘住。
//
// 它在展開與收合兩種狀態下的文字不一樣（收合／詳情、Hide／Details），寬度會跟著變，
// 英文實測 35.4 與 49.3，切換狀態時整排會跳一下。取兩者較寬的當 min-width 就不動了。
//
// 收合鍵是 .title-row::after 的偽元素，JS 量不到也設不了它的寬度，所以量一個離屏探針再把
// 結果寫進 CSS 變數。字重用 800，跟偽元素一致。
//
// 即時更新鍵不吃這個值，讓它依自己的內容撐開就好。
function sizeToggle() {
  const title = document.querySelector('.title-row');
  if (!title) return;
  const probe = document.createElement('span');
  probe.style.cssText = 'position:absolute;visibility:hidden;white-space:nowrap;font-size:11px;font-weight:800;';
  title.appendChild(probe);
  let w = 0;
  for (const k of ['toggleOpen', 'toggleClosed']) {
    probe.textContent = S(k);
    w = Math.max(w, probe.getBoundingClientRect().width);
  }
  probe.remove();
  // 左右內距 9px 加各 1px 框線，box-sizing 是 border-box 所以要含進去
  document.documentElement.style.setProperty('--toggle-w', `${Math.ceil(w) + 20}px`);
}

// 把畫面上的靜態文字換成目前語言。HTML 裡留繁中當 fallback，載入前不會空白。
function applyI18n() {
  const lb = $('langs');
  if (lb) lb.innerHTML = langLinksHTML(LANG);
  // 返回列整段換掉，因為連結網址本身各語系不同，指向的是各自語系的文件。
  const bl = $('backlink');
  if (bl) bl.innerHTML = S('backlink');
  document.title = S('pageTitle') + ' · anoni.net';
  const set = (id, key, html) => {
    const el = $(id);
    if (!el) return;
    if (html) el.innerHTML = S(key); else el.textContent = S(key);
  };
  // 換的是標題那一段文字，不是整個 summary。summary 裡還有即時更新的按鈕，
  // 對 #title 下 textContent 會把按鈕一起洗掉。
  set('title-text', 'pageTitle');
  set('unit-relays', 'unitRelays');
  set('snapshot-at', 'snapshotAt');
  set('btn-live', 'btnLive');
  // 停用期間給個 title，滑過去看得出來是還沒好而不是壞了。放行時會清掉。
  const lb0 = $('btn-live');
  if (lb0 && lb0.disabled) lb0.title = S('loading');
  set('lbl-roles', 'lblRoles');
  set('lbl-brightness', 'lblBrightness');
  set('ramp-lo', 'rampLow');
  set('ramp-hi', 'rampHigh');
  set('btn-hex', 'btnHex');
  const hb = $('btn-hex');
  if (hb) hb.title = S('btnHexTip');
  set('lbl-layers', 'lblLayers');
  set('lbl-asn', 'lblAsn');
  set('lbl-asia', 'lblAsia');
  set('tw-title', 'twTitle');
  set('btn-tw', 'btnTw');
  set('use-total', 'useTotal');
  set('use-ind', 'useInd');
  set('note', 'note');
  set('credit-title', 'creditTitle');
  // 各層的側欄小標與來源說明由清單帶。小標節點照慣例是面板節點換掉前綴，
  // 來源那一組沒有慣例可推，id 寫在清單的 creditEl 欄位。
  //
  // 原本這裡是 22 行逐一 set 的名單，加一層要記得回來補一行，忘了的症狀是
  // 換成英文或簡中之後那一區的小標還是繁體，而其餘部分都對。
  for (const l of LAYERS) {
    if (l.panel && l.label) set(l.panel.replace(/^stat-/, 'lbl-'), l.label);
    if (l.creditEl && l.credit) set(l.creditEl, l.credit, true);
  }
  set('cc-close', 'ccClose');
  set('loading', 'loading');
  set('hint-wide', 'hintWide');
  set('hint-narrow', 'hintNarrow');
  set('btn-spin', 'btnSpin');
  set('hint-close', 'hintClose');
  // 工作坊導覽。每一站的標題與內文由 tour.js 自己填，這裡只換固定的那幾顆。
  set('btn-tour', 'btnTourLong');
  set('btn-tour-hint', 'btnTour');
  set('tour-note', 'tourNote');
  set('tour-exit', 'tourExit');
  set('tour-prev', 'tourPrev');
  set('tour-next', 'tourNext');
  set('tour-keys', 'tourKeys');
  set('backend', 'backendDetecting');
  // 收合鈕的文字在 CSS ::after 裡，只能透過自訂屬性換掉
  document.documentElement.style.setProperty('--toggle-open', `'${S('toggleOpen')}'`);
  document.documentElement.style.setProperty('--toggle-closed', `'${S('toggleClosed')}'`);
  sizeToggle();
}
const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;

const COL = {
  bg: 0x04060d,
  // 四色刻意排成一條亮度階梯（暗→亮：middle、guard、exit、both）。
  // 只靠色相的話，第二型色盲下 guard、exit、both 會收斂成同一種黃棕色。
  mid: 0x2a9fe0,   // 中繼（middle）
  guard: 0x4fd58f, // guard
  exit: 0xffb347,  // exit
  both: 0xff9ec7,  // guard+exit
  coast: 0x6fc0ee, // 海岸線
  cable: 0x2f7fa8, // 海底電纜。壓得比海岸線還低，只是讓海面不要一片空白
  blocked: 0xff5a6e, // OONI 觀測到 Tor 連線大量失敗的國家。紅色系跟四個角色色都拉開
  border: 0x4f88b4,  // 國界。壓在海岸線之下一階，讓海陸交界仍然是最清楚的那條線
  // 台灣海纜登陸點。要跟 cable 的鋼藍拉開（那是同一個主題的鄰居圖層），也要避開
  // 四個角色色與 blocked 的紅。留在青綠這一側，亮度夠高，讀得出是資料層。
  landing: 0x63d6c0,
  // 台灣縣市界線。跟 border 的藍同一族但亮一階，讀得出是「更細一級的行政界線」，
  // 又不會跟 landing 的青綠或中繼點的角色色打架。只在貼近地表時才畫。
  twAdmin: 0x7fb8dd,
  // 變電所的負載率色階。紫到洋紅這一段目前沒有別的圖層在用，跟四個角色色、
  // blocked 的警示紅、landing 的青綠都拉得開。刻意不用綠到紅那套交通號誌配色：
  // 紅在這張圖上已經是「OONI 觀測到大量連線失敗」的意思，再用一次會混淆。
  //
  // 低端刻意比背景亮一階。第一版用 0x5f7fd8，亮度 0.23，壓在縣市界的 0.44 之下，
  // 結果整層看起來只有洋紅那幾顆存在，餘裕還夠的那些融進深藍背景裡看不見。
  powLo: 0x7ea8e0,   // 備援餘裕還夠。L=0.38，比海（0.01）與陸地（0.03）亮得多
  powHi: 0xe8559a,   // 尖峰時掉一台主變就撐不住
  // 單一主變沒有 N-1 可言，不屬於上面那條色階，所以跳出冷暖兩端用暖白，
  // 讀起來是「另一類」而不是「更嚴重」或「更輕微」。
  powSolo: 0xd9d3c0,
  // 發電與電網。變電所已經占掉藍到洋紅那一段，登陸點是青綠，所以這一層走暖橙。
  // 跟 exit 中繼的琥珀色相近，但那是點、這是線與較大的點，而且只在貼近台灣時出現，
  // 那個距離下畫面上的中繼點只有個位數，實際不會混淆。
  gridLine: 0xc86a3a, // 345kV 骨幹
  plant: 0xffa050,    // 發電廠
  // 台電自建的再生能源場址。純黃色目前沒有別的圖層在用，跟 exit 的琥珀、
  // guard 的綠都拉得開，而且黃色讀起來就是太陽能與風力那一類。
  renew: 0xf0e050,


};
// 底圖貼圖用色（畫在 canvas 上，走 CSS 色字串）
const MAP = {
  sea: '#06182c',       // 海。深海的底色，等深線讀不到時整片海就是這個顏色
  // 海底地形的五階，由淺到深：大陸棚、200-1000、1000-3000、3000-5000、5000 以下。
  // 最深那階刻意等於 sea，這樣沒有 bathymetry.json 時畫面跟以前一模一樣，
  // 有的時候也只是把靠岸的那一圈提亮，大洋主體不動。
  //
  // 幅度壓得很克制。陸地亮度是資料（中繼數），海底地形是背景，海的階差要是拉得跟
  // 陸地的色階一樣明顯，讀者會以為海面上那幾階也在講什麼數字。
  seaRamp: ['#083350', '#082b44', '#07223a', '#061c31', '#06182c'],
  land: '#16334e',      // 陸地本色，各國一致
  glowLo: '#0d2c46',    // 有中繼，最少
  glowHi: '#3d87bd',    // 有中繼，最多。壓著上限走，底圖只是提示，主角是上面的中繼點
  border: 'rgba(4,16,28,.85)',
  grid: 'rgba(120,190,240,.10)',
  equator: 'rgba(120,190,240,.20)',
};
const ROLE_COL = [COL.mid, COL.guard, COL.exit, COL.both]; // index = roleCode

// 地圖模式：全部，或單看某一種角色。發光層依模式換色階，深淺代表該國的數量。
// lo 是「有一台」的顏色，hi 是「最多的那個國家」，中間走 glowColor 的冪次曲線。
// 只看某一種角色時的色階。這四個是中繼那一層內部的切面，不是獨立的資料，
// 所以留在這裡而不是當成層供應的指標。指標那幾個宣告在 layers.js 的 metrics。
const MODES = {
  guard:  { lo: '#0c2b1e', hi: '#4fd58f' },
  exit:   { lo: '#2b1d09', hi: '#ffb347' },
  both:   { lo: '#2a1220', hi: '#ff9ec7' },
  middle: { lo: '#08262e', hi: '#35c6e8' }, // 青色系，避開陸地本身的藍
};
const CONC_MIN = 10; // 台數太少的國家，集中度沒有意義（一台就是 100%）
const MODE_ROLE = { guard: 1, exit: 2, both: 3, middle: 0 };
const ROLE_NAME = { 0: 'middle', 1: 'guard', 2: 'exit', 3: 'guard＋exit' };
const roleHex = (k) => '#' + ROLE_COL[k].toString(16).padStart(6, '0');
// 個別中繼點。國別資料撐不出空間分布，歐洲十幾國的團怎麼排都會擠在一起，
// 所以預設只畫國家色塊。想把點畫回來就改成 true。
const SHOW_DOTS = true;

// ISO2 → [緯度, 經度] 手調的國家定位。優先於 countries.json 算出來的質心，
// 因為挪威一類的質心會飄到鄰國。新加坡、香港在換到 50m 之後國界裡就有了，手調的仍留著當後備。
const CENTROID = {
  us:[39.8,-98.6], de:[51.2,10.4], nl:[52.2,5.3], se:[62,17.6], fr:[46.6,2.5], at:[47.6,14.1],
  gb:[54,-2.4], ca:[56,-106], ch:[46.8,8.2], fi:[64,26], ro:[45.9,24.9], lu:[49.8,6.1],
  it:[41.9,12.6], es:[40,-3.7], pl:[52,19], no:[61,9], sg:[1.35,103.8], cz:[49.8,15.5],
  hu:[47.2,19.5], jp:[36.2,138.3], ua:[48.4,31.2], au:[-25,134], md:[47.2,28.5], bg:[42.7,25.5],
  ru:[60,90], dk:[56,9.5], is:[64.9,-19], in:[22.6,79.6], za:[-29,24.6], br:[-10,-53],
  be:[50.6,4.6], ie:[53.2,-8], pt:[39.6,-8], gr:[39,22], tr:[39,35], hk:[22.35,114.1],
  tw:[23.7,120.9], kr:[36.4,127.9], cn:[35,104], mx:[23.6,-102.5], ar:[-38,-64], cl:[-35,-71],
  il:[31.4,35], nz:[-41.8,172.9], th:[15.1,101], id:[-2.5,118], my:[4.2,102], ph:[12.9,121.8],
  vn:[16.2,108], ee:[58.6,25], lv:[56.9,24.6], lt:[55.2,24], sk:[48.7,19.7], si:[46.1,14.8],
  hr:[45.1,15.2], rs:[44,20.9], ba:[44,18], mk:[41.6,21.7], ge:[42.3,43.4], am:[40.1,45],
  az:[40.1,47.6], kz:[48,67], by:[53.7,28], ae:[24,54], ma:[31.8,-7], ng:[9.1,8.7],
  cr:[9.7,-84], co:[4.6,-74], pe:[-9.2,-75], uy:[-32.5,-56], ec:[-1.8,-78], cy:[35,33],
  mt:[35.9,14.4], kg:[41.2,74.8], kn:[17.3,-62.7], bz:[17,-88.5], pr:[18.2,-66.5], ao:[-12,18],
  sc:[-4.7,55.5], eu:[50,10], xx:[0,-30], '??':[0,-30],
};
// Onionoo 少數中繼沒有明確國別（eu 泛指歐洲、?? 未知），硬標在某處只會誤導，地球上略過不畫
const NO_PLACE = new Set(['eu', 'xx', '??', '']);
const R = 5;

let renderer, scene, camera, post, globe, sun;

// ── 圖層的物件歸屬與畫的先後 ──────────────────────────────────
//
// renderOrder 相同的時候 three.js 照 children 的順序畫，所以線層疊在誰上面，
// 目前是由「誰先被 add 進去」決定的。註解裡那幾句「先畫電纜，海岸線疊在上面」
// 「國界要在海岸線之前畫」講的就是這個。
//
// 讀者自己開關圖層之後那個先後就不成立了：後來才開的海岸線會排到最後面，
// 蓋掉本來該蓋住它的東西。所以每個物件記一個序號，載入或卸載之後照序號重排。
// 數字本身沒有意義，相對大小才有，維持的是原本那個 add 順序。
const SEQ = {
  sun: -10, hex: 5, earth: 0, cables: 10, trunks: 20, borders: 30, aurora: 40,
  atmosphere: 50, coast: 60, admin1: 65, twAdmin: 70, power: 80, grid: 81, renew: 82,
  landing: 83, relays: 90, circuits: 95, blocked: 100,
};

// 正在建的是哪一層。build 把東西掛進地球時順手記到那一層名下，卸載時照這份
// 清單回收。build 函式本身不必知道自己屬於誰，省掉十幾處各自維護一份物件清單。
let BUILDING = null;
const LAYER_OBJ = new Map();   // 層的 id → 它建出來的物件

function addToGlobe(obj, seq) {
  obj.userData.seq = seq;
  if (BUILDING) {
    obj.userData.layer = BUILDING;
    const arr = LAYER_OBJ.get(BUILDING);
    if (arr) arr.push(obj); else LAYER_OBJ.set(BUILDING, [obj]);
  }
  globe.add(obj);
  return obj;
}

/**
 * 在某一層的名下建東西。這段期間 addToGlobe 進去的物件都記到它名下，卸載時
 * 照那份清單回收。build 函式本身不必知道自己屬於誰。
 */
function inLayer(id, fn) {
  const prev = BUILDING;
  BUILDING = id;
  try { fn(); } finally { BUILDING = prev; }
}

function resortGlobe() {
  // sort 在現代 JS 是穩定的，同序號的維持原本的相對順序
  globe.children.sort((a, b) => (a.userData.seq ?? 0) - (b.userData.seq ?? 0));
}
// zoom 是「相對於剛好完整入鏡的倍率」，不是絕對距離。畫面比例一變（手機轉向、視窗縮放），
// 貼合距離跟著重算，地球就不會被裁掉，使用者原本放大到哪一級也保留得住。
// 開場正對日本，順著自轉往東亞、太平洋、美洲一路帶過去。rx 稍微低頭，讓北半球
// （中繼幾乎都在那）置中。
// ry 跟經度的換算：llToVec 的慣例下，要讓經度 L 面向鏡頭得設 ry = (-L - 90) 度。
// 2.28 rad 約當經度 141，日本本州正對畫面中心。
const view = { zoom: 1, rx: 0.45, ry: 2.28, spin: true };
// zoom 現在是「離地高度」的倍率，不是「離球心距離」的倍率。
//
// 舊的算法是 fitDist * zoom，那個在鏡頭靠近地表時會塌掉：涵蓋的地表角度隨距離
// 漸近趨近零，整個縮放範圍的九成六只涵蓋 180 度到 4 度，剩下四趴要塞 4 度到 0.5 度。
// 想看到縣市層級（一度地表大約 111 公里）相機得壓到離球心 5.1，那時 zoom 只剩
// 0.331 到 0.351 那一小段，滾一格就從整個台灣跳到一個鄉鎮。
//
// 改成 R + (fitDist - R) * zoom 之後 zoom 正比於離地高度，深層變成近乎線性：
// 桌機 zoom 0.0101 對到一度、0.0051 對到半度，乘法式的滾輪與捏合一路都是同樣手感。
// zoom = 1 兩種算法給的距離一樣，進場的視角完全沒變。
//
// ZOOM_MIN 停在 0.004（桌機約 0.4 度、44 公里）。再下去就會看到縣市界線被
// Douglas-Peucker 簡化掉的痕跡，那份資料的容差是 0.0006 度、約 67 公尺，
// 0.3 度視野下剛好是一個像素。工具能給的精度到哪，這裡就停在哪。
// zoom 改成相對於廣角之後，同樣 0.4 度的畫面對到的數字變大約 1.2 倍（桌機），
// 所以下限從 0.004 調成 0.0048，最深能看到的範圍不變。
const ZOOM_MIN = 0.0048, ZOOM_MAX = 1.55;

// 整顆地球完整入鏡所需的距離。直式手機的水平視野比垂直窄很多，固定距離會把地球裁掉大半。
function fitDistAt(fovDeg) {
  const vFov = fovDeg * Math.PI / 180;
  const hFov = 2 * Math.atan(Math.tan(vFov / 2) * camera.aspect);
  return R * 1.18 / Math.sin(Math.min(vFov, hFov) / 2);
}
function fitDist() { return fitDistAt(camera.fov); }

// ---- zoom 是廣角鏡頭下的等效高度 ----
//
// 貼近地表時鏡頭會從 45 度換成 18 度（理由見 FOV_HI_COVER）。原本的 zoom 是「相對於
// 當下那顆鏡頭的完整入鏡距離」，鏡頭一換，同一個 zoom 就代表不同的畫面，所以每次換
// 鏡頭都要把 zoom 補回原本的涵蓋度，而且鏡頭是依「目標」瞬間換掉的，距離卻是慢慢追。
//
// 實測從遠處一格一格滾進去，涵蓋度低於 62 度之後每一格都是同一個模式：視角立刻收窄，
// 相機還停在舊的高度，畫面瞬間多放大一截（53.5 度直接跳到 45.4 度，比一格該有的多一
// 半），接著相機往上退到補償過的新目標，畫面又縮回去（45.4 度回到 48.7 度）。離地高度
// 的讀數一路從 5.4 爬回 7.5。每一格都是「猛然拉近再往回退」，滾起來像有東西頂著。
//
// 改成 zoom 永遠相對於 45 度廣角：zoom 乘上廣角的入鏡高度，就是「用廣角鏡頭要看到
// 同樣這麼多地表時站多高」。這樣 zoom 跟畫面涵蓋度一一對應，跟現在換到哪顆鏡頭無關，
// 不需要補償。每一幀先平滑 zoom 本身，再由它同時推出這一刻的鏡頭與距離（camFor），
// 鏡頭與距離永遠是同一個狀態的兩個面，涵蓋度保證單調。
//
// 換鏡頭的方式也改了。原本是變焦推軌：視角收窄的同時相機往後退，涵蓋度 62 度時站在
// 離地 5.5，到 26 度換完鏡頭時要站在離地 7.0，所以放大的過程中離地高度會一路爬回去，
// 而且透視在那一段持續變形。改成換鏡頭那一段相機停住、只收窄視角，也就是純光學變焦，
// 畫面等於從中心等比例放大。一直收到 18 度鏡頭在同一個位置剛好接上為止（桌機約涵蓋
// 20 度），之後鏡頭固定、相機往下降。離地高度從頭到尾單調，貼近之後用的是同一顆
// 18 度鏡頭、同一個距離，平面地圖的效果跟原本完全一樣。
function fitDistFar() { return fitDistAt(FOV_FAR); }
/** 這個 zoom 對到的畫面短邊涵蓋度 */
function coverOfZoom(z) { return coverDeg(R + (fitDistFar() - R) * z, FOV_FAR); }
/** 站在距離 d 的相機，要讓短邊涵蓋 cover 度需要的垂直視角。
 * 邊緣那一點在球心看過去是 β = cover/2，從相機看過去的半角 θ 滿足
 * tan θ = R·sin β / (d − R·cos β)。短邊是水平的時候（直式手機）再換算回垂直視角。 */
function fovForCoverAt(cover, d) {
  const b = cover * Math.PI / 360;
  const th = Math.atan2(R * Math.sin(b), d - R * Math.cos(b));
  const vHalf = camera.aspect >= 1 ? th : Math.atan(Math.tan(th) / camera.aspect);
  return 2 * vHalf * 180 / Math.PI;
}
/** 用 fovDeg 這顆鏡頭看到短邊涵蓋 cover 度所需的距離。coverDeg 的反函數：
 * 相機、球心、邊緣那一點構成的三角形，正弦定理給 d = R·sin(θ + β) / sin θ */
function distForCover(cover, fovDeg) {
  const v = fovDeg * Math.PI / 180, h = 2 * Math.atan(Math.tan(v / 2) * camera.aspect);
  const th = Math.min(v, h) / 2, b = cover * Math.PI / 360;
  return R * Math.sin(th + b) / Math.sin(th);
}
/** zoom 推出這一刻的鏡頭與相機距離。三段：廣角推近、原地變焦、望遠推近 */
function camFor(z, out = {}) {
  const alt = (fitDistFar() - R) * z;
  const c = coverDeg(R + alt, FOV_FAR);
  if (c >= FOV_HI_COVER) { out.fov = FOV_FAR; out.dist = R + alt; return out; }
  const d0 = distForCover(FOV_HI_COVER, FOV_FAR);        // 開始換鏡頭時站的位置
  if (c > coverDeg(d0, FOV_NEAR)) { out.dist = d0; out.fov = fovForCoverAt(c, d0); return out; }
  out.fov = FOV_NEAR;
  out.dist = distForCover(c, FOV_NEAR);
  return out;
}
function targetDist() { return camFor(view.zoom).dist; }
// 相機目前走到的 zoom。每一幀往 view.zoom 趨近，鏡頭與距離都由它推出來
let zoomCam = 1;
const camNow = {};

// 從「太空視角」過渡到「地圖視角」的程度，0 是太空、1 是貼著地表。
//
// 這底下幾層是為了太空視角存在的，鏡頭壓到地表附近時它們只會擋路：大氣層的殼在
// R*1.045，相機低於那個高度會鑽進殼裡。極光的簾幕頂端到 R*1.172，示意路徑的弧線
// 最高拱到 R*1.2。反過來縣市界線只有貼近了才有意義，遠看是一團糾結的線。
// 兩邊都吃這一個值，一個往下淡出、一個往上淡入。
// 畫面短邊涵蓋多少度地表。所有「現在算遠看還是近看」的判斷都吃這個值。
//
// 原本這幾個轉換是用離地高度判斷的，改掉是因為深處要縮窄視角讓畫面變平，而縮窄
// 視角之後同樣的涵蓋度需要站得更遠。用高度判斷的話會變成：視角一窄、高度就升，
// 判斷就退回遠看，視角又放寬，來回震盪。改用涵蓋度就沒有這個回饋，而且「螢幕上
// 看得到多少地表」本來就比「離地多高」更貼近這幾個轉換真正想表達的事。
function coverDeg(dist, fovDeg) {
  const d = dist === undefined ? camera.position.z : dist;
  const vFov = (fovDeg === undefined ? camera.fov : fovDeg) * Math.PI / 180;
  const hFov = 2 * Math.atan(Math.tan(vFov / 2) * camera.aspect);
  const th = Math.min(vFov, hFov) / 2;
  const disc = d * d * Math.cos(th) ** 2 - d * d + R * R;
  if (disc < 0) return 180;                       // 視線掃出球外，整顆入鏡
  const t = d * Math.cos(th) - Math.sqrt(disc);
  return 2 * Math.asin(Math.min(1, t * Math.sin(th) / R)) * 180 / Math.PI;
}

const DEEP_HI = 14.7;  // 短邊涵蓋大於這麼多度，完全是太空視角
const DEEP_LO = 3.3;   // 小於這麼多度，完全是地圖視角
const deepU = uniform(0);
function deepT() {
  return clamp((DEEP_HI - coverDeg()) / (DEEP_HI - DEEP_LO), 0, 1);
}

// 「關注台灣」的飛行定位。
//
// 目標經緯度是台灣本島的中心。涵蓋度用解的不用寫死 zoom，因為 zoom 是相對於
// fitDist 的倍率，而 fitDist 隨畫面長寬比變動很大（桌機 15.4、手機直式 31.4）。
// 同一個 zoom 在兩種螢幕上看到的地表範圍差好幾倍，寫死的話手機會太遠或桌機會太近。
//
// 5.5 度大約是本島填滿畫面、澎湖還看得到的程度。要連馬祖與金門一起入鏡得拉到 8 度
// 以上，那時本島就變小了，取捨之後選前者。
const TW_LAT = 23.75, TW_LON = 121.0;
// 要框住的地表範圍。本島南北 3.6 度、東西 2.0 度，各留一點邊。
// 東西給到 3.0 度是為了讓澎湖（119.5E，離中心 1.5 度）留在畫面裡。
const TW_SPAN_LAT = 4.6, TW_SPAN_LON = 3.0;

// 網址上的關注區域。#tw 或 #focus=tw 都認得，載入時直接飛過去。分享連結時就能指定
// 對方一開啟先看哪一塊，不必再叫人自己去按按鈕。按下「關注台灣」也會把 #tw 寫回網址，
// 複製網址列就是那條分享連結。
//
// 用 hash 不用 query。hash 改了不會重新載入，按鈕與網址才能雙向同步，語意上它講的
// 也正是「文件裡的哪個位置」，跟 lang、backend 那種設定型參數分得開。
//
// key 是 ISO 3166-1 alpha-2 小寫，跟 ANCHOR 與 countries.json 同一套。未來要加別的
// 國家，在 FOCUS 補一行手調的取景就好。沒補的也已經能用，會照國界自己算。
const FOCUS = new Map([
  ['tw', { lat: TW_LAT, lon: TW_LON, spanLat: TW_SPAN_LAT, spanLon: TW_SPAN_LON }],
]);

// 自動取景的留邊與下限。自動算出來的台灣是 3.54 × 1.96 度，比手調的 4.6 × 3.0 緊，
// 澎湖會被切掉，所以手調的那一份優先。留邊讓國土不要頂到畫面邊緣。
const FOCUS_PAD = 1.25;
// 跨幅下限。再小就會鑽到比縣市界還近的距離，而那一層只有台灣有東西可看。
const FOCUS_MIN = 2.5;

/** 網址上的 key 換成取景參數。認不得的回 null，網址亂打不該讓畫面壞掉。 */
function focusTarget(key) {
  const k = String(key || '').trim().toLowerCase();
  if (!k || NO_PLACE.has(k)) return null;
  if (FOCUS.has(k)) return FOCUS.get(k);
  const a = ANCHOR.get(k);
  if (!a || !a.ll) return null;
  const [lat, lon] = a.ll;
  if (!a.rings) return { lat, lon, spanLat: FOCUS_MIN, spanLon: FOCUS_MIN };
  // 以標籤點為中心量國界，經度差要繞回 [-180, 180]。少了這一步，跨換日線的俄羅斯、
  // 斐濟、南極會量出 360 度，斐濟其實只有五度寬。直接取 bounding box 也踩同一個坑。
  //
  // 只量標籤點所在的那一塊陸地。量遍全部 ring 的話，有海外屬地的國家會被拉到沒有
  // 意義的尺度：法國連著法屬圭亞那量出來是 111 度 × 142 度，等於大半個地球，
  // 進場之後畫面幾乎沒動，說是「飛到法國」名不符實。改成只框主陸塊之後是 11 × 17 度。
  // 美國從 80 × 182 收到 36 × 80，印尼從 25 × 99 收到 15 × 16。
  //
  // 標籤點本來就是各國主要陸塊上的代表點，取外接框含住它的那個 ring 就對了。
  // 幾個 ring 都含住時取面積最大的，那是外圍的主體而不是內部的洞。
  const measure = (rings, need) => {
    let best = null;
    for (const ring of rings) {
      let lo0 = Infinity, lo1 = -Infinity, la0 = Infinity, la1 = -Infinity;
      for (let i = 0; i < ring.length; i += 2) {
        let dl = ring[i] - lon;
        while (dl > 180) dl -= 360;
        while (dl < -180) dl += 360;
        if (dl < lo0) lo0 = dl;
        if (dl > lo1) lo1 = dl;
        const db = ring[i + 1] - lat;
        if (db < la0) la0 = db;
        if (db > la1) la1 = db;
      }
      if (need && (lo0 > 0 || lo1 < 0 || la0 > 0 || la1 < 0)) continue;  // 沒含住標籤點
      const area = (lo1 - lo0) * (la1 - la0);
      if (!best || area > best.area) best = { area, dLat: Math.max(-la0, la1), dLon: Math.max(-lo0, lo1) };
    }
    return best;
  };
  // 實測 175 國都找得到含住標籤點的 ring。退路留著是因為國界資料換版之後不保證還成立，
  // 那時框得太大也好過整個查不到位置。
  const m = measure(a.rings, true) || measure(a.rings, false);
  if (!m) return { lat, lon, spanLat: FOCUS_MIN, spanLon: FOCUS_MIN };
  const dLat = m.dLat, dLon = m.dLon;
  // 上限 180 度。南極環繞極點，量出來是 359 度，再乘留邊就變成繞了一圈半，那是
  // 沒有意義的數字。180 度已經是「整個看得到的半球」，再大也不會框得更廣。
  const span = (d) => clamp(d * 2 * FOCUS_PAD, FOCUS_MIN, 180);
  return { lat, lon, spanLat: span(dLat), spanLon: span(dLon) };
}

/** 從 hash 取出 key。#tw 與 #focus=tw 都認。 */
function focusKey() {
  let h = location.hash || '';
  try { h = decodeURIComponent(h); } catch { /* 壞掉的 escape 就照原樣當 key，反正查不到 */ }
  h = h.replace(/^#/, '');
  return h.startsWith('focus=') ? h.slice(6) : h;
}

/** 照網址上的 key 飛過去。飛了回 true。 */
function applyFocus() {
  const t = focusTarget(focusKey());
  if (!t) return false;
  flyTo(t.lat, t.lon, t.spanLat, t.spanLon);
  return true;
}

/** 按鈕與網址同步。replaceState 不留歷史紀錄，上一頁不會變成在原地跳來跳去。 */
function goFocus(key) {
  const t = focusTarget(key);
  if (!t) return;
  flyTo(t.lat, t.lon, t.spanLat, t.spanLon);
  history.replaceState(null, '', '#' + key);
}

// 使用者自己轉走之後網址就不再代表畫面。留著的話複製出去的連結跟對方看到的對不上。
function clearFocus() {
  if (!location.hash) return;
  history.replaceState(null, '', location.pathname + location.search);
}

/** 讓畫面至少涵蓋 latDeg 的南北與 lonDeg 的東西所需的 zoom。
 *
 * 不能只看短邊。直式手機的短邊是寬度，而台灣是南北狹長的島，照短邊框會把島縮得
 * 很小（實測只佔畫面高度的三成）。反過來只看高度的話，直式手機的水平視野會窄到
 * 把澎湖切掉。所以兩個方向各解一次，取比較遠的那個，兩邊都框得住。
 *
 * 涵蓋度沒有解析反函數，用二分。
 */
function zoomForExtent(latDeg, lonDeg) {
  const cov = (d, halfFov) => {
    const disc = d * d * Math.cos(halfFov) ** 2 - d * d + R * R;
    if (disc < 0) return 999;                      // 視線掃出球外，整顆入鏡
    const t = d * Math.cos(halfFov) - Math.sqrt(disc);
    return 2 * Math.asin(Math.min(1, t * Math.sin(halfFov) / R)) * 180 / Math.PI;
  };
  // 鏡頭隨 zoom 換，所以每個候選的 zoom 都要用它自己那顆鏡頭算兩個方向的涵蓋度
  const fits = (z) => {
    const c = camFor(z);
    const v = c.fov * Math.PI / 180, h = 2 * Math.atan(Math.tan(v / 2) * camera.aspect);
    return cov(c.dist, v / 2) >= latDeg && cov(c.dist, h / 2) >= lonDeg;
  };
  // 兩個方向都要滿足，取滿足的最小 zoom
  let lo = ZOOM_MIN, hi = 1;
  for (let i = 0; i < 60; i++) {
    const mid = (lo + hi) / 2;
    if (fits(mid)) hi = mid; else lo = mid;
  }
  return clamp((lo + hi) / 2, ZOOM_MIN, ZOOM_MAX);
}

// 貼近地表時把鏡頭從廣角換成望遠，畫面就會平掉。
//
// 45 度廣角貼在球面上看，畫面上下緣那條視線打到地表時的入射角是 24.8 度，很斜，
// 讀起來就是一顆球。同樣涵蓋南北 4.6 度，把視角縮到 18 度、相機退到三倍遠之後，
// 入射角剩 11.3 度，接近正射，看起來就是一張平面地圖。
//
// 這是真的把透視改掉，不是視覺上的障眼法。代價是縮放時鏡頭會跟著變焦。鏡頭與距離
// 都由同一個 zoom 推出來（camFor），涵蓋度只看 zoom，換鏡頭不需要另外補償。
const FOV_FAR = 45;    // 太空視角
// 地圖視角。這是整個縮放過程裡唯一會改變透視的東西，也是「滾到某一段覺得不順」
// 最可能的來源：變焦推軌的本質就是中心不動而畫面邊緣脹縮。
//
// ?fov-near=N 可以現場改，45 等於整個關掉變焦，滾起來完全沒有透視變化，代價是
// 貼近地表時畫面仍然是一顆球而不是一張平面地圖。要調手感先拿這個參數兩邊比。
const FOV_NEAR = (() => {
  const v = parseFloat(new URLSearchParams(location.search).get('fov-near'));
  return v >= 10 && v <= 45 ? v : 18;
})();

// 換鏡頭的區間，用畫面短邊的涵蓋度界定。
//
// 這件事本質上是變焦推軌：鏡頭縮窄的同時相機後退，中心的比例不變但畫面邊緣會脹縮。
// 那個扭曲感是這種手法本來就有的，消不掉，只能挑一個不礙事的地方讓它發生。
//
// 第一版跟著 deepU 走，也就是涵蓋度 14.7 度到 3.3 度之間換，那正好是使用者在看
// 縣市界、變電所、電廠的範圍，一邊看一邊扭很不自然。
//
// 改成在遠處就換完：涵蓋度 90 度到 30 度之間完成，那一段是從整顆地球往下衝的過程，
// 畫面本來就變化很快，扭曲被蓋過去。到了 30 度以內鏡頭就固定在 18 度不再動，
// 整個細看的範圍都是同一顆鏡頭。整顆地球入鏡時涵蓋度是飽和的 180 度，維持 45 度廣角，
// 進場的樣子完全沒變。
// 上緣本來是 90 度，那正好落在涵蓋度對距離最敏感的那一段：離地 8.2 個半徑是飽和
// 的 180 度，退到 7.9 就只剩 116 度，一格滾輪的距離只動 3% 卻換來 15 度。換鏡頭
// 再疊上去，實測 zoom 0.66 到 0.60 那一格涵蓋度一口氣掉 30.8 度，畫面像猛然拉近。
// 拆開來量是距離佔 15.0 度、視角佔 18.3 度，兩件事剛好撞在一起。
//
// 改成 62 度才開始換。那時球已經填滿畫面，涵蓋度對距離的敏感度掉下來了，兩個來源
// 不再疊加。
//
// 下緣原本寫死 26 度。換鏡頭改成原地變焦之後（見 camFor 上方的說明），下緣由幾何
// 決定：18 度鏡頭在開始換的那個位置剛好看到多少，就在那裡換完，桌機約 20 度。
const FOV_HI_COVER = 62;

/** 解出短邊涵蓋 deg 度所需的 zoom。涵蓋度只看 zoom，跟現在換到哪顆鏡頭無關 */
function zoomForCover(deg) {
  let lo = ZOOM_MIN, hi = ZOOM_MAX;
  for (let i = 0; i < 50; i++) {
    const mid = (lo + hi) / 2;
    if (coverOfZoom(mid) > deg) hi = mid; else lo = mid;
  }
  return clamp((lo + hi) / 2, ZOOM_MIN, ZOOM_MAX);
}

// 縮放讀數。網址加 ?debug 才出現。
//
// 調鏡頭與縮放手感的時候，光靠「某一段怪怪的」很難定位，有個數字可以指就快得多。
// 顯示的是短邊涵蓋多少度地表（換算公里）、zoom、視角、離地高，以及驅動圖層淡入
// 淡出的那兩個過渡值。
const DBG = new URLSearchParams(location.search).has('debug');
let dbgEl = null, dbgAcc = 0;
// 幀率。拿真實的幀間隔算，不用 animate 的 dt，那個被夾在 50 毫秒以內，掉到二十幀以下
// 就看不出來。最慢那一幀另外記，平均漂亮但偶爾卡一下的情況，要看這個數字才抓得到。
let dbgPrev = 0, dbgFrames = 0, dbgWorst = 0, dbgFps = 0, dbgWorstShown = 0, dbgWin = 0;
function updateDbg(dt) {
  if (!DBG) return;
  if (!dbgEl) { dbgEl = $('dbg'); if (!dbgEl) return; dbgEl.hidden = false; }
  const now = performance.now();
  if (dbgPrev) { dbgFrames++; dbgWorst = Math.max(dbgWorst, now - dbgPrev); } else dbgWin = now;
  dbgPrev = now;
  dbgAcc += dt;
  if (dbgAcc < 0.1) return;          // 每秒更新十次就夠，不必每幀重排文字
  dbgFps = dbgFrames * 1000 / Math.max(1, now - dbgWin); dbgWorstShown = dbgWorst;
  dbgFrames = 0; dbgWorst = 0; dbgWin = now;
  dbgAcc = 0;
  const c = coverDeg();
  const tc = coverOfZoom(view.zoom);
  const km = (x) => (x >= 180 ? '整顆' : `${Math.round(x * 111).toLocaleString()} km`);
  dbgEl.textContent =
    `幀率 ${dbgFps.toFixed(0)} fps  最慢 ${dbgWorstShown.toFixed(0)} ms\n`
    + `涵蓋 ${c >= 180 ? '整顆' : c.toFixed(2) + '°'}  ${km(c)}\n`
    + `目標 ${tc >= 180 ? '整顆' : tc.toFixed(2) + '°'}\n`
    + `zoom ${view.zoom.toFixed(5)}\n`
    + `fov  ${camera.fov.toFixed(1)}°\n`
    + `離地 ${(camera.position.z - R).toFixed(3)}\n`
    + `轉動 ry ${(view.ry * 180 / Math.PI).toFixed(2)}° rx ${(view.rx * 180 / Math.PI).toFixed(2)}°\n`
    + `deep ${deepU.value.toFixed(2)}  swap ${twSwapT().toFixed(2)}`
    + (HEX_ON ? `\nhex  ${HEX ? 'lv' + HEX.level + '  ' + HEX.cells.length + ' 格' : '未建'}`
        + `  want lv${hexPickLevel(c, hexNearLocal(c, hexViewDir()))}  ${HEX ? (HEX_DIAG_DEG[HEX.level] / c * Math.min(innerWidth, innerHeight)).toFixed(0) + ' px' : ''}`
        + `  r${HEX ? HEX.radiusDeg.toFixed(0) : '-'}°  busy ${hexBusy ? 'Y' : 'N'}`
        + (hexFade ? `  淡入 ${(hexFade.t * 100).toFixed(0)}%` : '')
        + `  ${hexWorker ? 'worker' : (hexWorker === false ? '主執行緒' : '未啟')} ${hexLastMs.toFixed(0)}ms`
        + (HEX ? `\n     格心 ${hexLL(HEX.dir)}  現在 ${hexLL(hexViewDir())}` : '') : '');
}

// 飛行中的目標。null 代表沒有在飛。
let fly = null;
function flyTo(lat, lon, spanLat, spanLon) {
  // ry 是繞 Y 軸的角度，正負無界。目標要換算到離現在最近的那一圈，
  // 否則從 ry = 7.5 飛到 -0.6 會沿著長邊繞大半圈。
  const wantRy = -lon * Math.PI / 180 - Math.PI / 2;
  const k = Math.round((view.ry - wantRy) / (Math.PI * 2));
  fly = {
    ry: wantRy + k * Math.PI * 2,
    rx: clamp(lat * Math.PI / 180, -1.2, 1.2),
    zoom: zoomForExtent(spanLat, spanLon),
  };
  setSpin(false);              // 飛過去之後不該又自己轉走
  spin.rx = spin.ry = 0;
  anchor = null;               // 飛行接手，前一次滾輪抓住的點不再成立
  zoomTau = ZOOM_TAU;
  hideCountry();
}

// 台灣那一圈粗輪廓換成縣市界的交接，用自己的一條曲線，比 deepU 早。
//
// 兩件事該分開。deepU 管的是大氣層、極光那些太空視角專屬的層什麼時候退場，那要等到
// 真的很貼近地表。而粗輪廓跟細輪廓的矛盾出現得早得多：台灣高約 3.5 度，畫面涵蓋
// 35 度的時候它就有九十幾個像素高，那個 9 點的八邊形跟實測輪廓錯開多少已經看得出來。
//
// 兩層共用這一條，一個往下淡出一個往上淡入，交接才會是一次乾淨的替換。用同一條
// deepU 的話會出現兩個台灣同時半透明疊著的那一段。
//
// 終點原本是 9.7 度。縣市界改成貼近自動出現之後，實測從遠處一格一格滾進來，要滾
// 十六格才完全出現，日本的都道府縣在 16 度左右就已經完整，台灣反而晚很多。縣市界
// 在 39.8 度就開始下載，慢速網路（延遲 180 ms、5 Mbps）下 610 毫秒抓完，趕在交棒
// 開始之前，所以慢的不是下載，是交棒本身拉太長。收到 18 度，跟日本差不多的尺度就
// 完整出現。變電所、電網、電廠與再生能源那四層也吃這一條，跟著提早，它們是同一組
// 台灣的細節。
const SWAP_HI = 36;    // 短邊涵蓋大於這麼多度，只畫粗輪廓
const SWAP_LO = 18;    // 小於這麼多度，只畫縣市界
function twSwapT() {
  return clamp((SWAP_HI - coverDeg()) / (SWAP_HI - SWAP_LO), 0, 1);
}

// 拖曳的靈敏度。每像素轉多少弧度，正比於相機到球面前緣的距離。
//
// 固定係數的話放大之後會失控：同樣一個弧度，鏡頭近時球面在螢幕上跑的距離大得多。
// 實測桌機從 zoom 1.0 拉到 0.42，同樣的拖曳在螢幕上的位移差了七倍，手指動一點點
// 地球就飛過去。
//
// 螢幕位移正比於 R / (d - R)，其中 d 是相機距離。所以角度要正比於 (d - R) 才會抵銷，
// 拖一個像素、球面就跟著走固定的像素數，不論縮到多近。
//
// 基準取 zoom = 1（fitDist - R），那是進場時的距離，係數維持原本調好的 0.006，
// 預設視角的手感不變，只有放大縮小時才修正。
//
// 用 camera.position.z 而不是 targetDist()，因為 animate 是平滑趨近目標距離的，
// 拖曳當下看到的是相機實際在哪，靈敏度要跟畫面一致而不是跟目標值一致。
//
// 還要乘上視角那一項。距離 d 處螢幕上每一像素對應的世界距離是
// 2 · d · tan(fov/2) / 畫面高，所以同樣一度轉動在螢幕上跑多遠，除了距離還跟視角
// 有關。貼近地表時鏡頭從 45 度收到 18 度，tan 比是 2.62，漏掉這一項的話拖曳就是
// 快了 2.62 倍：手指動一點點地球就甩過去。基準同樣取進場時的 45 度，所以遠看的
// 手感一個字都沒變。
// 兩個旋鈕都可以用網址現場調，手感這種東西只能自己滾過才知道：
//
//   ?drag=0.008      基礎係數。愈大轉得愈多，預設 0.006
//   ?drag-fov=0.6    鏡頭補償的程度。1 是完全補償（同樣一段滑鼠位移，地表在螢幕上
//                    跑的距離不論遠近都一樣），0 是完全不補償（換上望遠鏡頭之後會
//                    快 2.62 倍，那是修掉的舊行為）。中間值介於兩者。
//
// 預設的 1 是物理上一致的那一端：任何距離下拖一百像素，地表在螢幕上就跑一百像素。
// 但一致不等於好用。遠看的時候人想要的是「一把轉到地球另一側」，貼近的時候想要
// 的是「慢慢挪到那個變電所上」，兩者要的本來就不是同一個比例。真的覺得遠看推不
// 動，把 drag-fov 調小一點比調大 drag 好，後者會連帶讓貼近也變快。
const DRAG_K = (() => {
  const v = parseFloat(new URLSearchParams(location.search).get('drag'));
  return v > 0 && v <= 0.05 ? v : 0.006;
})();
const DRAG_FOV_MIX = (() => {
  const v = parseFloat(new URLSearchParams(location.search).get('drag-fov'));
  return v >= 0 && v <= 1 ? v : 1;
})();
// ?grab=0 退回固定比例的近似，也就是球面抓取之前的行為。
//
// 兩者的差別不只是準不準：1:1 抓取算出來的角度只有舊近似的三分之一。舊的那條
// 係數是憑手感調的，調出來的值等於「拖一百像素，地表在螢幕上跑兩百七十像素」，
// 所以換成 1:1 之後一定會覺得變慢，那不是壞掉，是原本就超前地表 2.7 倍。
const DRAG_GRAB = new URLSearchParams(location.search).get('grab') !== '0';
const DRAG_TAN_REF = Math.tan(FOV_FAR * Math.PI / 360);
/**
 * 螢幕座標打到球面上的哪一點，回傳世界座標的單位向量。打不到回 null。
 *
 * 這是「拉多遠就轉多遠」的基礎。dragRate 那一套是固定比例的近似，只有在球面正
 * 中央才準：球是曲面，愈靠近輪廓，同樣一段像素對應的角度愈大，所以往邊緣拖的
 * 時候手指跟地表一定會分家。把滑鼠位置投影回球面上再算兩點之間的角度差就沒有
 * 這個問題，代價是滑鼠拖出球外之後沒有交點可以算。
 */
const dragRay = new THREE.Raycaster();
const dragNdc = new THREE.Vector2();
function sphereAt(sx, sy, out) {
  dragNdc.set(sx / innerWidth * 2 - 1, -(sy / innerHeight * 2 - 1));
  dragRay.setFromCamera(dragNdc, camera);
  const o = dragRay.ray.origin, d = dragRay.ray.direction;
  const b = o.dot(d);
  const c = o.lengthSq() - R * R;
  const disc = b * b - c;
  if (disc < 0) return null;            // 射線沒打到球，拖到背景去了
  return out.copy(d).multiplyScalar(-b - Math.sqrt(disc)).add(o).normalize();
}

function dragRate() {
  const ref = Math.max(1e-3, fitDist() - R);
  const tanNow = Math.tan(camera.fov * Math.PI / 360);
  // mix 是 0 的時候這一項固定為 1，等於完全不補償鏡頭
  const tanFix = Math.pow(tanNow / DRAG_TAN_REF, DRAG_FOV_MIX);
  return DRAG_K * Math.max(0.05, camera.position.z - R) / ref * tanFix;
}

// ---- 抓住地表的一點 ----
//
// Google Maps 與 Apple Maps 順的原因只有一個：手指或游標底下的那一點地表，從按下到
// 放開都留在手指底下。拖曳是這樣，滾輪縮放與雙指捏合也是這樣，縮放的中心是游標，
// 不是畫面中央。
//
// 這裡原本只做到一半。拖曳是拿前後兩個游標位置各自投影回球面，把經緯度差加進
// rx、ry。那個近似在赤道正面是準的，但 rx、ry 是先繞 Y 再繞 X 的兩個角度，視線
// 一離開赤道，「世界座標的經度差」就不等於「ry 要轉多少」，誤差每一步都累積。
// 模擬拖 400 像素的結果：赤道正面偏 11 像素，北緯 35 度偏 77 像素，北緯 57 度偏
// 185 像素。滾輪與捏合則完全沒有錨點，永遠朝畫面中央縮，游標在中心外 335 像素時
// 放大四格，原本在游標底下那一點就跑到 120 像素外。
//
// 改成直接解：按下時記住游標底下那一點在地球本身座標裡的位置，之後每一幀解出
// 「讓被抓住的點落在游標的視線上」的 rx、ry。地球只有這兩個自由度，北方永遠朝上，
// 所以兩個方程兩個未知數，是閉式解，不必迭代。
//
// 繞 Y 轉 ry 不改變 y 分量，繞 X 轉 rx 不改變 x 分量。所以轉完之後的 x 只由 ry
// 決定：p.x·cos ry + p.z·sin ry = w.x，這是一個 ρ·cos(ry − φ) = w.x 的形式，
// 兩個解。ry 定了之後，rx 就是 (y, z) 平面上從 q 轉到 w 的角度。兩組解挑離現在
// 最近、而且 rx 落在可轉範圍內的那一組。
//
// |w.x| > ρ 代表那一點離南北極太近，不論怎麼轉 ry 都送不到那條視線上，這時解不
// 出來，退回舊的比例近似。
const RX_MAX = 1.2;
const anchorP = new THREE.Vector3();   // 被抓住的那一點，地球本身的座標
const anchorW = new THREE.Vector3();
// null 代表沒有抓著任何一點。kind 是誰抓的：drag、pinch、wheel。
// 前兩種放開手指就結束，wheel 等縮放動畫收斂才結束。
let anchor = null;

// 世界座標的方向換成地球本身的座標，也就是 (Rx·Ry)⁻¹ = Ry(−ry)·Rx(−rx)
function toGlobeLocal(w, out) {
  const cx = Math.cos(view.rx), sx = Math.sin(view.rx), cy = Math.cos(view.ry), sy = Math.sin(view.ry);
  const y1 = cx * w.y + sx * w.z, z1 = -sx * w.y + cx * w.z;
  return out.set(cy * w.x - sy * z1, y1, sy * w.x + cy * z1);
}

function solveGrab(p, w, rxNow, ryNow) {
  const rho = Math.hypot(p.x, p.z);
  if (rho < 1e-6 || Math.abs(w.x) > rho) return null;
  const phi = Math.atan2(p.z, p.x);
  const d = Math.acos(clamp(w.x / rho, -1, 1));
  let best = null;
  for (const r0 of [phi + d, phi - d]) {
    const ry = r0 + Math.round((ryNow - r0) / (Math.PI * 2)) * Math.PI * 2;
    const qz = -Math.sin(ry) * p.x + Math.cos(ry) * p.z;
    let rx = Math.atan2(w.z, w.y) - Math.atan2(qz, p.y);
    rx -= Math.round(rx / (Math.PI * 2)) * Math.PI * 2;
    const out = Math.max(0, Math.abs(rx) - RX_MAX);
    const cost = out * 100 + Math.abs(rx - rxNow) + Math.abs(ry - ryNow);
    if (!best || cost < best.cost) best = { rx: clamp(rx, -RX_MAX, RX_MAX), ry, cost };
  }
  return best;
}

/** 抓住螢幕上這個位置底下的地表。打不到球就不抓，回傳 false。 */
function setAnchor(sx, sy, kind) {
  const w = sphereAt(sx, sy, anchorW);
  if (!w) { anchor = null; return false; }
  toGlobeLocal(w, anchorP);
  anchor = { sx, sy, kind };
  return true;
}

/** 轉地球，讓抓住的那一點回到 anchor.sx、anchor.sy 底下。解不出來回傳 false。 */
function holdAnchor() {
  if (!anchor) return false;
  const w = sphereAt(anchor.sx, anchor.sy, anchorW);
  if (!w) return false;
  const r = solveGrab(anchorP, w, view.rx, view.ry);
  if (!r) return false;
  view.rx = r.rx; view.ry = r.ry;
  return true;
}

// ---- 手感的時間常數 ----
//
// 原本的平滑全部是「每幀追多少比例」：相機距離每幀 0.12、飛行每幀 0.09、放開後的
// 滑行每幀乘 0.92。那樣寫的動畫長度跟螢幕更新率綁在一起，120 Hz 的 MacBook 與
// iPhone 快一倍，掉到 30 幀的時候慢一倍。同一個縮放在 30 Hz 要 800 毫秒到位，
// 在 120 Hz 只要 200 毫秒。
//
// 改成以秒為單位的時間常數，每幀用 1 − e^(−dt/τ) 當追的比例，任何幀率下同一個
// 動作花的時間都一樣。τ 取成原本在 60 Hz 下的等效值，手感在 60 Hz 的螢幕上不變。
const ZOOM_TAU = 0.13;        // 滾輪一格的縮放動畫，60 Hz 下等於原本的每幀 0.12
// 捏合與觸控板。輸入本身已經連續，再拖一段只會像橡皮筋。地圖 App 的捏合是鎖在
// 手指上的，0.02 讓手指停下 100 毫秒內追到九成九。不直接設成 0，觸控事件多半是
// 60 Hz，在 120 Hz 的螢幕上直接套用會每兩幀才動一次，留一點平滑剛好把它抹平。
const ZOOM_TAU_FAST = 0.02;
const FLY_TAU = 0.18;         // 飛行定位，60 Hz 下等於原本的每幀 0.09
const ease = (dt, tau) => 1 - Math.exp(-dt / tau);
let zoomTau = ZOOM_TAU;

// ---- 放開後的滑行 ----
//
// 原本記的是「最後一個 pointermove 的位移」，放開後每幀加一次再乘 0.92。三個問題：
//
// 一、那是每個事件的位移，不是速度。滑鼠 60 Hz 與 ProMotion 的 120 Hz，同樣的手速
//     每個事件的位移差一倍，滑行距離也差一倍。
// 二、只看最後一個事件，手指放開前那一下的抖動直接決定滑多遠。
// 三、拖到定點停住再放開，停住的那段時間沒有 pointermove，最後一個位移還留著，
//     放開時照樣滑出去。最後一步 5 像素的話，停了半天放開還會滑 62 像素。
//
// 改成跟地圖 App 一樣：記下最近 100 毫秒的角度，放開時用頭尾算速度。最後一次移動
// 距離放開超過 60 毫秒就當作已經停住，不滑。速度以時間常數衰減，距離是 v·τ。
const FLING_TAU = 0.28;
const FLING_WINDOW = 100;
const FLING_IDLE = 60;
const FLING_MAX = 8;          // 弧度每秒。甩得再快也不要轉到看不清楚
const flingLog = [];          // { t, rx, ry }
const evTime = (e) => (e && e.timeStamp > 0 ? e.timeStamp : performance.now());
function logFling(t) {
  flingLog.push({ t, rx: view.rx, ry: view.ry });
  while (flingLog.length > 2 && t - flingLog[0].t > FLING_WINDOW) flingLog.shift();
}
function startFling(t) {
  spin.rx = spin.ry = 0;
  const n = flingLog.length;
  if (n < 2 || t - flingLog[n - 1].t > FLING_IDLE) { flingLog.length = 0; return; }
  const a = flingLog[0], b = flingLog[n - 1];
  const sec = (b.t - a.t) / 1000;
  flingLog.length = 0;
  if (sec < 0.012) return;
  let vy = (b.ry - a.ry) / sec, vx = (b.rx - a.rx) / sec;
  const v = Math.hypot(vx, vy);
  if (v > FLING_MAX) { vx *= FLING_MAX / v; vy *= FLING_MAX / v; }
  spin.ry = vy; spin.rx = vx; spin.v0 = Math.hypot(vx, vy);
}

// 一格滾輪最多讓涵蓋的地表變動幾成。理由見 wheel 那段。
// 0.16 是試出來的：小於這個滾起來會覺得推不動，大於的話飽和區那一段仍然會跳。
const COVER_STEP_MAX = 0.16;
// 滾輪的縮放係數，單位是每像素的 ln(倍率)。滑鼠一格 deltaY 是 100，
// 乘出來 e^(∓0.0834) 就是原本的一格 8%。
const WHEEL_K = Math.log(1 / 0.92) / 100;
// 觸控板捏合，每像素 1%，跟 Google Maps 同一個量級
const WHEEL_K_PINCH = 0.01;
// 單一事件最多算這麼多像素。有些滑鼠一格就送 300 以上，不擋的話一格跳三級。
// 滾輪維持原本「一個事件最多一格」，捏合的單一事件本來就小，50 是防呆。
const WHEEL_PX_MAX = 100, PINCH_PX_MAX = 50;
const tmp = new THREE.Vector3();
const pointMats = []; // relay 點的材質，載入時淡入
const relayMeshes = []; // 依角色分開的中繼點，切到單一角色時只留那一組
let pointsIn = 0;
// 動效共用的時鐘。TSL 有內建的 time node，但實測它在這個組合下不會前進（畫面完全靜止），
// 改用自己的 uniform 在 animate() 裡推，行為明確可控。呼吸與極光都吃這一個。
const clockT = uniform(0);
// 點的大小補償。放大時鏡頭靠近，同一顆點在螢幕上等比例變大，近看就糊成一片色塊。
// 這裡反向縮小幾何，讓點在螢幕上的大小大致固定，放大的效果落在「點彼此拉開」而不是
// 「每顆點變胖」，這樣才看得到個別的中繼。
//
// 縮放只能重算 instanceMatrix，另外兩條路都試過而且都會讓點整批消失：
//   mesh.scale       在 instanceMatrix 之外，會把 translation 一起縮，點縮進地心
//   mat.positionNode 覆寫掉 NodeMaterial 處理 instancing 的那段，instance 位置整個沒套用
// dotGroups 保存每顆點的原始位置與大小，重算時從這份原始值乘上係數，避免誤差累積。
const dotGroups = [];
// 各層浮在地表上方多少。這些高度是為了避免點穿進球面才留的，數值大約等於那一層
// 最大的那顆點的半徑，所以每一層各有各的值。
//
// 數值宣告在 layers.js。原本 build、rescale 與 pickFeature 各自寫死同一個數字，
// 同一層的高度散在三處，改一處漏兩處的症狀是點畫在一個高度、按得到的位置在另一個
// 高度，而畫面看起來完全正常。
const DOT_LIFT = lift('relays');        // 中繼點
const LANDING_LIFT = lift('tw-landing'); // 海纜登陸點
const SUB_LIFT = lift('tw-power');      // 變電所
const PLANT_LIFT = lift('tw-grid');     // 發電廠
const RENEW_LIFT = lift('tw-energy');   // 再生能源場址
const BLOCK_LIFT = lift('ooni');        // 連線受阻的紅色漸層
const ADMIN_LIFT = lift('tw-admin');    // 縣市界
const ADMIN1_LIFT = lift('admin1');     // 各國一級行政區
const BORDER_LIFT = lift('countries');  // 國界
const COAST_LIFT = lift('continents');  // 海岸線

/**
 * 貼近地表時把浮空高度跟著點的大小一起收。
 *
 * 點的大小本來就有補償（見 DOT_EXP 那一段），貼近時世界尺寸會縮小，浮空高度卻是
 * 寫死的倍率。遠看時 0.06 個世界單位看不出來，貼到縣市尺度時相機離地只剩 0.156，
 * 那個高度就佔了 38%，整片點看起來浮在地面上方一截，跟底下的地面對不起來。
 *
 * 用同一個 k 收，高度與點半徑的比例維持不變，點在任何距離下都像是貼在地表上。
 * 實測 zoom 0.05 時從佔離地高度的 38% 降到 3%。
 */
const liftAt = (h, k) => 1 + (h - 1) * k;

const DOT_EXP = 0.85;   // 1 是完全補償螢幕大小。留點餘裕，放大時仍稍微變大，手感自然些
// 縮放是連續的，變化小於這個比例就不重算 9,889 個矩陣。
//
// 要比的是比例，不是差值。原本寫成 |k − 上次| < 0.02，k 在遠看時是 1 附近，0.02 就是
// 2%，但貼近時 k 只剩 0.02 到 0.04，同一個 0.02 變成五成到一倍：zoom 從 0.05 放到
// 0.02 只重算兩次、一次跳 52%，從 0.02 放到 0.008 整段一次都不重算，點比該有的大
// 118%，停下來的那一刻才猛然縮回去。
const DOT_STEP = 0.02;
let lastDotK = 1;

// 遠看時只畫一部分的點。
//
// 那個距離下歐洲十幾國的點疊在幾十個像素裡，全部畫出來就是一片糊掉的色塊，而且
// 「哪一國多」這件事已經由陸地色階在講了，點在那裡只是質感。放大之後再逐步把其餘的
// 交出來，一顆一顆看得清楚。
//
// 靠 InstancedMesh.count 只畫前幾個 instance，成本是零，不必重建幾何。前提是 list
// 的順序要先打散：relays 是照國別排的，直接取前 N 個會變成「只顯示排在前面的國家」。
const SAMPLE_MIN = 0.2;   // 最遠時畫五分之一
// 比例不是照 lod 線性長，那樣預設距離會落在六成五。1.75 這個指數讓預設剛好是一半，
// 兩端不變（最遠仍是 SAMPLE_MIN，zoom 0.7 以內仍是全部）。改預設比例就調這個數字。
const SAMPLE_EXP = 1.75;
let lastCountF = -1;
const ANCHOR = new Map(); // ISO2 → { ll: [緯度, 經度], jlat, jlon, rings, bb }，沒有國界資料時才用 ll 加 jlat/jlon 抖動

// 太陽直射點。原本的太陽是寫死的固定向量（-8, 1.5, 2.5），純粹為了構圖讓明暗交界
// 落在正面，跟真實時間無關。改成由 UTC 時間算出直射的經緯度，日夜分界線就會跟著
// 真實時間走，四季的晝長差異也會自己對上。
//
// 用的是 NOAA 低精度太陽位置公式，這個尺度下精度遠超過需要。不打任何 API，
// 輸入只有 Date，所以靜態快照與即時模式一樣準，也不會多一個對外連線。
//
// 直射點經度取赤經減格林威治恆星時，比走「時間方程」那條路少一層近似。
// 驗算過：夏至赤緯 +23.44、冬至 -23.43、春分秋分約 0，12:00 UTC 經度 1.6
// （時間方程造成的偏移），06:00 UTC 在東經 91.6（該地正好中午）。
function subsolarPoint(date) {
  const rad = Math.PI / 180;
  const d = date.getTime() / 86400000 + 2440587.5 - 2451545.0; // J2000 起算的天數
  const L = (280.460 + 0.9856474 * d) % 360;         // 平黃經
  const g = ((357.528 + 0.9856003 * d) % 360) * rad; // 平近點角
  const lam = (L + 1.915 * Math.sin(g) + 0.020 * Math.sin(2 * g)) * rad; // 真黃經
  const eps = (23.439 - 0.0000004 * d) * rad;        // 黃赤交角
  const ra = Math.atan2(Math.cos(eps) * Math.sin(lam), Math.cos(lam)) / rad;
  const dec = Math.asin(Math.sin(eps) * Math.sin(lam)) / rad;
  const gmst = 280.46061837 + 360.98564736629 * d;   // 格林威治恆星時
  return { lat: dec, lon: ((ra - gmst) % 360 + 540) % 360 - 180 };
}

const sunVec = new THREE.Vector3();
function updateSun(date) {
  if (!sun) return;
  const p = subsolarPoint(date || new Date());
  llToVec(p.lat, p.lon, 40, sunVec); // 距離只要遠到方向穩定就好，平行光不看距離衰減
  sun.position.copy(sunVec);
}

function llToVec(lat, lon, r, out) {
  const phi = (90 - lat) * Math.PI / 180;
  const theta = (lon + 180) * Math.PI / 180;
  out.set(-r * Math.sin(phi) * Math.cos(theta), r * Math.cos(phi), r * Math.sin(phi) * Math.sin(theta));
  return out;
}

// 出事時要讓人看得到。徽章在面板裡，而手機預設把面板收起來，只寫徽章等於沒說。
function fatal(msg) {
  const box = $('fatal');
  if (box) { box.textContent = msg; box.hidden = false; }
  const badge = $('backend');
  if (badge) { badge.textContent = msg; badge.className = 'err'; }
  // 「載入中…」那一行要一起收掉。留著的話畫面同時寫著載入中與錯誤訊息，讀者
  // 會以為還有救而繼續等。WebGPU 起不來那條路是 return 而不是 throw，走不到
  // main 的 catch，原本只有那裡收得掉。
  const load = $('loading');
  if (load) load.classList.add('done');
}

// fetch 對 404、500 不會 reject，錯誤頁會一路餵進 json() 才炸開，這裡先攔下來
async function getJSON(url, opt) {
  const r = await fetch(url, opt);
  if (!r.ok) throw new Error(`${url} → HTTP ${r.status}`);
  return r.json();
}

// snapshot 與 torusers 由 tools/publish_games_data.sh 在正式機上定期重生，發布到 assets，
// 不隨文件站一起走版。其餘五份變動以季或年計，跟著文件站發布就好，維持相對路徑。
//
// 先打 assets，任何原因失敗就退回站上那一份。assets 掛掉、CORS 沒設好、或使用者的網路
// 擋掉那個網域時，地球儀仍然畫得出來，只是資料是隨站發布的那一版，不會整顆球變空。
//
// 注意 assets.anoni.net 必須回 Access-Control-Allow-Origin，這是跨來源請求，
// 沒有這個 header 瀏覽器會直接擋掉，每次載入都會走到退回那條路。
const ASSETS = 'https://assets.anoni.net/games/';

// 這一份是不是在「不該對 clearnet 打電話回家」的情境下開的。
//
// onion 上打 clearnet 端點會脫離 onion 的保護範圍，而且會把「有人在看這個 onion
// service」跟「有人在存取 assets.anoni.net」在時間上關聯起來。IPFS 版本的定位是
// 離線也能看，對外連線跟那個定位相衝，透過公開閘道開的話那條連線還會直接走使用者
// 自己的網路，真實 IP 就交出去了，那正是選這個版本想避免的事。
//
// 原本只有「即時更新」那顆按鈕看這個判斷，頁面載入時抓 assets 的那三份完全沒看，
// 等於防了使用者主動觸發的那條路，卻放著自動觸發的那三條不管。
function offlineFirst() {
  const h = location.hostname || '';
  if (h.endsWith('.onion')) return true;
  if (/(^|[.-])ipfs[.-]|(^|[.-])ipns[.-]|\.eth\.(link|limo)$/.test(h)) return true;
  if (/^\/(ipfs|ipns)\//.test(location.pathname)) return true;   // 公開閘道的路徑式位址
  return false;
}

async function getJSONAsset(name, opt) {
  // 這幾份站上都有一份，抓 assets 只是為了拿比較新的。換不到新的頂多是舊一點，
  // 拿隱私換那點新鮮度不划算。
  if (offlineFirst()) return getJSON('./' + name, opt);
  try {
    return await getJSON(ASSETS + name, { ...opt, mode: 'cors', credentials: 'omit', referrerPolicy: 'no-referrer' });
  } catch (e) {
    return getJSON('./' + name, opt);
  }
}

/** 一層的資料。from 決定去哪裡拿，fresh 決定要不要每次都向 server 驗新鮮度。 */
function fetchLayer(l) {
  const opt = l.fresh ? { cache: 'no-cache' } : undefined;
  return l.from === 'assets' ? getJSONAsset(l.file, opt) : getJSON('./' + l.file, opt);
}

/**
 * 把清單上每一層的資料取回來，回傳 id 對到資料的物件。
 *
 * required 的兩層（國界與中繼快照）抓不到就讓整個載入失敗，沒有它們畫不出地球。
 * 其餘的失敗收斂成 null，少一層而已，那一層的側欄區塊會自己收掉，畫面跟沒有
 * 這個功能時一模一樣。
 */
async function loadLayers(list = LAYERS) {
  const got = await Promise.all(list.map((l) => {
    const p = fetchLayer(l);
    return l.required ? p : p.catch(() => null);
  }));
  return Object.fromEntries(list.map((l, i) => [l.id, got[i]]));
}

// ── 讀者自己開關圖層 ──────────────────────────────────────────
//
// 每一層被打開與關掉時要做的事。build 把資料接上、建幾何、填面板，掛進地球的
// 物件由 inLayer 記帳，卸載時統一回收，所以 drop 只要把模組層級那幾個材質與
// 網格的參照歸零。
//
// 歸零那一步漏掉的症狀是每幀對著已經 dispose 的材質設透明度。animate 裡那一排
// 判斷寫成 if (mat) 就是為了這個，參照留著的話那個防護等於沒有。
//
// 沒列在這裡的層不能關。countries 是所有東西的底，bathymetry 與 ooni 畫在地球
// 貼圖上，關掉要重畫整張貼圖，那一段另外處理。
const REGISTRY = {
  continents: {
    build: (d) => buildCoastline(d, WORLD),
    drop: () => { coastTwMat = null; },
  },
  cables: {
    build: (d) => buildCables(d),
  },
  torusers: {
    build: (d) => { TORUSERS = d; applyUsers(); fillUsers(SNAP); },
    drop: () => {
      TORUSERS = null; applyUsers();
      // 陸地亮度正停在使用者數的話要換回台數，不然色階會留在一張空的 Map 上，
      // 整顆地球暗掉而圖例還寫著「使用者數」。
      if (MODE === 'users') setMode('all-count');
      fillUsers(SNAP);
    },
  },
  shutdowns: {
    build: (d) => { SHUTDOWNS = d; fillShutdowns(); },
    drop: () => { SHUTDOWNS = null; fillShutdowns(); },
  },
  netusers: {
    // 只出現在國家卡片的一行，沒有幾何也沒有自己的側欄區塊
    build: (d) => { NETUSERS = d; },
    drop: () => { NETUSERS = null; },
  },
  admin1: {
    // 這一層載入的只是索引，各國的界線由 updateAdmin1 等鏡頭貼近那一國才去抓
    build: (d) => { ADMIN1 = { index: (d && d.countries) || [], got: new Map(), pending: new Set() }; },
    drop: () => {
      // 貼近時由這一層打開的圖層（台灣的縣市界）跟著收，讀者關掉「各國行政區」就是全部都不要
      const opened = ADMIN1 ? [...ADMIN1.got.values()].filter((g) => g.layer).map((g) => g.layer) : [];
      ADMIN1 = null;
      for (const id of opened) layerOff(id);
    },
  },
  'tw-admin': {
    build: (d) => { TWADMIN = d; buildTwAdmin(d); },
    drop: () => { TWADMIN = null; twAdminMat = null; },
  },
  'tw-power': {
    build: (d) => { POWER = d; buildPower(); fillPower(); },
    drop: () => { POWER = null; powerMat = null; powerMesh = null; lastPowerK = 1; fillPower(); },
  },
  'tw-grid': {
    build: (d) => { GRID = d; buildGrid(); fillGrid(); },
    drop: () => {
      GRID = null; gridLineMat = null; plantMat = null; plantMesh = null; lastPlantK = 1; fillGrid();
    },
  },
  'tw-energy': {
    build: (d) => { ENERGY = d; buildRenew(); fillEnergy(); },
    drop: () => {
      ENERGY = null; renewMat = null; renewMesh = null; lastRenewK = 1; fillEnergy();
    },
  },
  'tw-landing': {
    build: (d) => { LANDING = d; buildLanding(); fillLanding(); },
    drop: () => { LANDING = null; landingMesh = null; lastLandingK = 1; fillLanding(); },
  },
  seacable: {
    build: (d) => { SEACABLE = d; fillSeacable(); },
    drop: () => { SEACABLE = null; fillSeacable(); },
  },
  // 海底地形畫在地球貼圖上，沒有自己的物件。關掉就是海面換回單色，那本來就是
  // 抓不到這一份時的樣子。
  bathymetry: {
    build: (d) => { BATHY = d; repaintBase(); },
    drop: () => { BATHY = null; repaintBase(); },
  },
  // 連線受阻有兩半，貼圖上那層紅色漸層與國界內縮的那條線。線是獨立物件，
  // 由 inLayer 記帳，漸層要自己重畫。
  ooni: {
    build: (d) => { OONI = d; repaintBlocked(); buildBlocked(WORLD); fillOoni(SNAP); },
    drop: () => { OONI = null; repaintBlocked(); fillOoni(SNAP); },
  },
  relays: {
    build: (d) => {
      SNAP = d;
      const counts = countryCounts(d);
      if (SHOW_DOTS && !CLUSTERED) { relaxClusters(counts); CLUSTERED = true; }
      const drawn = buildRelays(d, counts);
      buildLabels(d);
      if (!REDUCED) buildCircuits(); // 要在 buildRelays 之後，端點是從 dotGroups 挑的
      buildStats(d);
      fillPanel(d, drawn);
      fillMix(d);
      fillAsn(d);
      fillAsia(d);
      // 這兩區把外部資料跟中繼數擺在一起看，中繼回來了要重填一次
      fillUsers(d);
      fillOoni(d);
      setMode(MODE); // 陸地亮度、標籤數字、角色顯示都在這裡一起更新
    },
    drop: () => {
      // 物件本身由 dropLayer 收走了，這裡收的是那幾份索引與畫面上的文字
      relayMeshes.length = 0;
      pointMats.length = 0;
      dotGroups.length = 0;
      circuits.length = 0;
      lastDotK = 1;
      lastCountF = -1;
      const lb = $('labels');
      if (lb) lb.innerHTML = '';
      labels.length = 0;
      CC_STATS = null; SNAP_ASN = null; SNAP_VER = null; SNAP_ASN_TOP = null; SNAP = null;
      // 托管商排行與亞洲對照跟著中繼走，但它們不是中繼層的 panel 欄位。餵 null
      // 讓它們自己走無資料那條路，收起來與放回來才是同一段程式碼在管。
      fillAsn(null);
      fillAsia(null);
      const total = $('stat-total'), pub = $('stat-pub');
      if (total) total.textContent = '–';
      if (pub) pub.textContent = '…';
      fillUsers(null);
      fillOoni(null);
      setMode(MODE); // 陸地亮度跟著暗下去
      hideCountry();
    },
  },
};

/** 使用者數那一份載到了沒有，決定色階用的那張表。按鈕由 buildMetricUI 管。 */
function applyUsers() {
  USERS_MAP = TORUSERS && TORUSERS.users
    ? new Map(Object.entries(TORUSERS.users).map(([cc, v]) => [cc, v[0]]))
    : null;
}

/**
 * 一層的側欄區塊要不要露出來。
 *
 * 節點有四個：內容、小標、附註、資料來源。前三個照 stat-x、lbl-x、x-note 的
 * 慣例推，來源那一個沒有慣例可推，id 寫在清單裡。
 *
 * 原本只有「資料缺就收起來」那一條路，因為載入只會發生一次。讀者能自己開關
 * 之後兩個方向都要走得通，少了回頭那一半的症狀是關掉再打開，區塊不見了。
 */
function layerPanel(id, on) {
  const l = LAYER[id];
  if (!l) return;
  // 資料來源那一段先處理，因為有幾層沒有側欄區塊卻有來源說明（海底電纜、縣市界、
  // 上網人口）。原本跟其他三個節點寫在同一個迴圈裡，而那個迴圈被 !l.panel 擋在
  // 外面，結果是那幾層不管開不開，來源清單上都寫著它們，讀者看到的來源裡有畫面
  // 上根本沒有的資料。
  if (l.creditEl) { const el = $(l.creditEl); if (el) el.hidden = !on; }
  if (!l.panel) return;
  const base = l.panel.replace(/^stat-/, '');
  for (const el of [$(l.panel), $('lbl-' + base), $(base + '-note')]) {
    if (el) el.hidden = !on;
  }
}

/**
 * 回收一層掛在地球上的東西。
 *
 * 材質一定要 dispose。只清 geometry 不夠：renderer 內部是把完整的 GPU 清除掛在
 * material 的 dispose 事件上，geometry 的 dispose 只會清掉快取的 attribute 參照，
 * pipeline 與 bindings 仍留著。讀者每開關一次就累積一份。
 *
 * 同一層的物件常常共用幾何與材質，中繼點那四個角色就是，所以先收進 Set 再各
 * dispose 一次。
 */
function dropLayer(id) {
  const objs = LAYER_OBJ.get(id) || [];
  const geos = new Set(), mats = new Set();
  for (const o of objs) {
    globe.remove(o);
    if (o.geometry) geos.add(o.geometry);
    if (o.material) for (const m of [].concat(o.material)) mats.add(m);
    if (o.isInstancedMesh) o.dispose(); // InstancedMesh 自己的 instanceMatrix 與 instanceColor
  }
  for (const g of geos) g.dispose();
  for (const m of mats) m.dispose();
  LAYER_OBJ.delete(id);
}

// 每一層現在的狀態。data 留著，關掉再打開不必重抓一次。
const STATE = new Map();   // id → { on, data }

function layerIsOn(id) { const st = STATE.get(id); return !!(st && st.on); }
function layerCanToggle(id) { return !!REGISTRY[id]; }

/** 打開一層。第一次打開才會去抓資料，之後都從 STATE 拿。 */
async function layerOn(id) {
  const st = STATE.get(id) || { on: false, data: null };
  STATE.set(id, st);
  if (st.on || !REGISTRY[id]) return st.on;
  if (!st.data) {
    st.data = await fetchLayer(LAYER[id]).catch(() => null);
    // 抓不到就維持關著。這跟「這一層沒有資料」是同一個畫面，側欄那一區照樣收著，
    // 讀者看到的是按了沒動靜，所以呼叫端要自己交代失敗。
    if (!st.data) return false;
  }
  layerPanel(id, true);
  inLayer(id, () => REGISTRY[id].build(st.data));
  st.on = true;
  resortGlobe();
  buildMetricUI(); // 這一層供應的指標要跟著出現在亮度那一排
  return true;
}

/** 關掉一層。資料留在 STATE 裡，再打開不必重抓。 */
function layerOff(id) {
  const st = STATE.get(id);
  if (!st || !st.on || !REGISTRY[id]) return;
  dropLayer(id);
  if (REGISTRY[id].drop) REGISTRY[id].drop();
  const l = LAYER[id];
  if (l && l.panel) { const b = $(l.panel); if (b) b.innerHTML = ''; }
  layerPanel(id, false);
  st.on = false;
  resortGlobe();
  buildMetricUI(); // 停在它供應的指標上的話，這裡會換到還在的那一個
}

// ── 圖層清單 ─────────────────────────────────────────────────
//
// 開場要開哪幾層，網址帶 layers 就照它，否則照清單的預設。網址那一份是給工作坊
// 與分享用的：把網址列複製給別人，對方打開看到的疊法跟你一樣。
//
// 空字串（?layers=）是有意義的，代表除了地球本身什麼都不開。所以判斷用 null
// 而不是 falsy，寫成 q ? ... 的話那個用法會落回預設值。
const WANT = (() => {
  const q = new URLSearchParams(location.search).get('layers');
  if (q === null) return null;
  return new Set(q.split(',').map((x) => x.trim()).filter(Boolean));
})();

function wantOn(id) {
  const l = LAYER[id];
  if (!l) return false;
  if (l.core) return true;          // 沒有國界就沒有地球可看
  // auto 的層由自己的機制打開。舊網址的 ?layers= 裡帶著 tw-admin 也不理它，
  // 貼近台灣時自然會出現
  if (l.auto) return false;
  return WANT ? WANT.has(id) : !!l.on;
}

/** 層的 id 換成它在 i18n 表裡的 key。tw-power 對到 lyTwPower。 */
const lyKey = (id) => 'ly' + id.replace(/(^|-)([a-z])/g, (m, a, b) => b.toUpperCase());

const LY_GROUPS = [['base', 'lyGroupBase'], ['global', 'lyGroupGlobal'], ['tw', 'lyGroupTw']];

function buildLayerUI() {
  const box = $('layer-list');
  if (!box) return;
  box.innerHTML = LY_GROUPS.map(([g, key]) => {
    const items = LAYERS.filter((l) => l.group === g && !l.auto); // auto 的層不給按鈕
    if (!items.length) return '';
    const chips = items.map((l) => {
      const fixed = !layerCanToggle(l.id);
      return `<button type="button" class="ly" data-ly="${l.id}"${fixed ? ' disabled' : ''}`
        + `${fixed ? ` title="${esc(S('lyFixed'))}"` : ''}>${esc(S(lyKey(l.id)))}</button>`;
    }).join('');
    return `<div class="ly-h">${esc(S(key))}</div><div class="ly-g">${chips}</div>`;
  }).join('');
  syncLayerUI();
}

function syncLayerUI() {
  for (const b of document.querySelectorAll('[data-ly]')) {
    const on = layerIsOn(b.dataset.ly);
    b.classList.toggle('on', on);
    // 這幾顆是開關不是選單，aria-pressed 才講得出「現在是開還是關」
    b.setAttribute('aria-pressed', on ? 'true' : 'false');
  }
}

/**
 * 目前的疊法寫回網址。
 *
 * 用 replaceState 跟關注區域與導覽一致，開關圖層不該在上一頁堆出一長串紀錄。
 * core 的層不寫，它本來就一直開著，寫進去只是讓網址變長。
 */
function syncLayerUrl() {
  const on = LAYERS.filter((l) => !l.core && !l.auto && layerCanToggle(l.id) && layerIsOn(l.id)).map((l) => l.id);
  const u = new URL(location.href);
  u.searchParams.set('layers', on.join(','));
  history.replaceState(null, '', u.pathname + u.search + u.hash);
}

function bindLayerUI() {
  const box = $('layer-list');
  if (!box) return;
  box.addEventListener('click', async (e) => {
    const b = e.target.closest('[data-ly]');
    if (!b || b.disabled) return;
    const id = b.dataset.ly;
    if (layerIsOn(id)) {
      layerOff(id);
    } else {
      // 第一次打開要去抓資料，那段期間按鈕停用並淡掉。沒有這個回饋的話讀者
      // 會以為沒反應而連按好幾次，每一次都送出一個請求。
      b.classList.add('busy');
      b.disabled = true;
      const ok = await layerOn(id);
      b.disabled = false;
      b.classList.remove('busy');
      // 失敗要講出來。側欄那一區照樣收著，畫面上跟「按了沒反應」分不出來。
      if (!ok) notify(esc(S('lyFail', { name: S(lyKey(id)) })));
    }
    syncLayerUI();
    syncLayerUrl();
    refreshUIBoxes(); // 側欄長短變了，國家標籤的閃避範圍要重量
  });
}

// 沒走到 WebGPU 時，把卡在哪一關講出來。最常見的是頁面不是 https 或 localhost，
// WebGPU 要求 secure context，WebGL2 不要求，所以會安靜地退回去。
async function webgpuBlocker() {
  if (new URLSearchParams(location.search).get('backend') === 'webgl') return 'blkForced';
  if (!window.isSecureContext) return 'blkInsecure';
  if (!navigator.gpu) return 'blkNoGpu';
  try {
    if (!(await navigator.gpu.requestAdapter())) return 'blkNoAdapter';
  } catch (e) { return 'blkRejected'; }
  return '';
}

async function initRenderer() {
  const forceWebGL = new URLSearchParams(location.search).get('backend') === 'webgl';
  renderer = new THREE.WebGPURenderer({ antialias: true, forceWebGL });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(innerWidth, innerHeight);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  document.body.appendChild(renderer.domElement);
  try { await renderer.init(); } catch (e) { console.error(e); fatal(S('fatalNoGpu')); return false; }
  const isGPU = !!(renderer.backend && renderer.backend.isWebGPUBackend);
  $('backend').className = isGPU ? 'gpu' : 'gl';
  $('backend').textContent = isGPU ? 'WebGPU' : S('backendWebGL');
  if (!isGPU) webgpuBlocker().then((why) => { if (why) $('backend').textContent = `${S('backendWebGL')}${S('backendSep')}${S(why)}`; });

  scene = new THREE.Scene();
  scene.background = new THREE.Color(COL.bg);
  camera = new THREE.PerspectiveCamera(45, innerWidth / innerHeight, 0.1, 200);
  zoomCam = view.zoom;
  camFor(zoomCam, camNow);
  camera.fov = camNow.fov;
  camera.updateProjectionMatrix();
  camera.position.set(0, 0, camNow.dist);
  scene.add(new THREE.HemisphereLight(0x2a466e, 0x05070d, 0.5)); // 夜側留一點底光，國界與陸地仍讀得到
  globe = new THREE.Group();
  scene.add(globe);

  // 太陽掛在 globe 底下，位置每幀由 UTC 時間換算的直射點決定。
  // 掛在 globe 而不是 scene，是因為直射點是地理座標，要跟著地球一起轉，
  // 這樣被照亮的半球才會固定在正確的經度上，而不是跟著鏡頭跑。
  // target 預設在原點，globe 也在原點，所以光的方向就是直射點指向地心。
  sun = new THREE.DirectionalLight(0xcfe6ff, 2.2);
  addToGlobe(sun, SEQ.sun);
  updateSun();
  return true;
}

// ---- 底圖：把國界多邊形畫成等距圓柱投影的貼圖 ----
const TEX_W = 2048, TEX_H = 1024;
const texX = (lon) => (lon + 180) / 360 * TEX_W;
const texY = (lat) => (90 - lat) / 180 * TEX_H;

// 星空。原本背景是一片純色，地球像浮在漆黑裡的一顆球。
//
// 用 canvas 現畫成等距圓柱投影再丟給 scene.background，跟 paintEarth() 同一招，
// 不下載任何星圖。真實星表（HYG 之類）壓到只留亮星也是幾百 KB，而這裡的視角是使用者
// 隨手轉的假想天球，不是地球上某時某地的實際天空，科學準確度在這裡換不到東西。
//
// 亮度刻意壓在 bloom 的門檻（0.72，比的是線性 luminance）以下。最亮的星 alpha 約 0.47，
// 疊在黑底上換算成線性大約 0.27，不會被 bloom 抓出來糊成一片。
// scene.background 不是 mesh，不吃 draw call。
const SKY_STARS = 3200;
function buildSky() {
  const cv = document.createElement('canvas');
  cv.width = TEX_W; cv.height = TEX_H;
  const g = cv.getContext('2d');
  g.fillStyle = '#03050b';
  g.fillRect(0, 0, TEX_W, TEX_H);
  // 銀河帶：隨便挑一個大圓當帶狀中心，離它愈近星愈密。純粹是質感，不對應真實銀河位置。
  const band = new THREE.Vector3(0.3, 0.85, -0.4).normalize();
  const dir = new THREE.Vector3();
  let seed = 20260726;
  const rnd = () => (seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff;
  for (let i = 0; i < SKY_STARS; i++) {
    // 用 acos 取緯度，不然星星會在兩極擠成一團
    const lon = (rnd() - 0.5) * 360;
    const lat = 90 - Math.acos(2 * rnd() - 1) * 180 / Math.PI;
    llToVec(lat, lon, 1, dir);
    const near = Math.exp(-Math.pow(Math.acos(Math.min(1, Math.abs(dir.dot(band)))) * 4, 2));
    if (rnd() > 0.15 + near * 0.5) continue;
    const r = 0.9 + rnd() * (near > 0.3 ? 1.8 : 1.2);
    const a = (0.30 + rnd() * 0.45) * (0.55 + near * 0.55);
    g.fillStyle = rnd() < 0.15 ? `rgba(255,224,190,${a.toFixed(2)})` : `rgba(200,220,255,${a.toFixed(2)})`;
    g.beginPath();
    g.arc(texX(lon), texY(lat), r, 0, Math.PI * 2);
    g.fill();
  }
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.mapping = THREE.EquirectangularReflectionMapping;
  // 關掉 mipmap。星星只有一兩個像素寬，縮圖會把它們直接平均掉，畫面上就是一片黑。
  tex.generateMipmaps = false;
  tex.minFilter = THREE.LinearFilter;
  scene.background = tex;
}

// 色階本身。底圖走 canvas 需要 CSS 字串，六角層走頂點色需要三個分量，
// 所以算的那一段抽出來共用，兩層的顏色才不會各走各的。
const GLOW_EXP = 0.35; // 開根號式色階，少量中繼的國家也拉得開，又不會全部擠在最亮端
function glowMix(n, max, ramp) {
  const t = Math.pow(n / max, GLOW_EXP);
  const a = (ramp && ramp.lo) || MAP.glowLo, b = (ramp && ramp.hi) || MAP.glowHi;
  const mix = (i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t);
  return [mix(1), mix(3), mix(5)];
}
function glowColor(n, max, ramp) {
  const c = glowMix(n, max, ramp);
  return `rgb(${c[0]},${c[1]},${c[2]})`;
}

// 畫兩張貼圖。base 是海陸與國界，吃日夜光照；glow 只放各國中繼數的等值色，走自體發光。
// 分開的原因：陸地亮度若併在 base 裡，會被 dot(N,L) 的明暗蓋過去，色階就讀不出來了。
const COUNTRY_PATH = new Map(); // ISO2 → Path2D（貼圖座標），重畫發光層時直接沿用
let GLOW = null;          // { canvas, tex }：發光層，切換指標時重畫
let EARTH = null;         // 地球那四張貼圖的 canvas 與 texture，單獨重畫某一層時用
let MODE = 'all-count';   // 目前的地圖模式

// 發光層：各國依指標值上色。切換「台數、共識權重」時只重畫這一張。
function paintGlow(values, canvas, ramp) {
  const gg = canvas.getContext('2d');
  gg.fillStyle = '#000';
  gg.fillRect(0, 0, TEX_W, TEX_H);
  let max = 1;
  for (const v of values.values()) if (v > max) max = v;
  for (const [cc, path] of COUNTRY_PATH) {
    const n = values.get(cc) || 0;
    if (!n) continue;
    gg.fillStyle = glowColor(n, max, ramp);
    gg.fill(path);
  }
}

// 受阻國家的內側漸層。單靠邊界紅線的話，一個國家被鄰國的紅線包圍時看不出來是誰被標記，
// 線本身沒有內外之分。往國土內側鋪一層由邊界向中心衰減的紅，方向性就出來了。
//
// 用 canvas 的內發光做：clip 到國土範圍再描邊，shadowBlur 讓描邊往兩側糊開，
// 外側被 clip 切掉，只留內側那一半。分兩道疊，寬的那道給大範圍的暈染，
// 窄的那道把貼著邊界的地方提亮，衰減才有層次。
//
// 貼圖是等距長方投影，blur 半徑固定在貼圖像素上，換算到地表就是高緯度窄、低緯度寬。
// 目前受阻的幾國都落在中低緯（EG 27°N、MM 21°N、PK 30°N、CN 35°N），這個偏差看不出來。
// 哪天清單裡出現高緯度國家，這裡要改成依緯度縮放 blur。
// 內側漸層的深度，單位是貼圖像素。2048 寬在赤道約 19.6 公里/px，26px 約 510 公里。
// 埃及在貼圖上約 57px 寬，所以漸層會吃掉它接近一半，白俄羅斯、亞塞拜然這種小國則整片染紅，
// 大國（RU、CN）就只是一圈內鑲邊。這個差異是想要的：面積小的國家本來就該整塊讀得出來。
const BLOCK_INWARD = 26;
const BLOCK_PEAK = 0.6;  // 貼著邊界那一格的強度，往內線性衰減到 0
// 海的自發光係數。夜側 base 只乘 0.15，海的色階窄，乘完差距不到一階色。
// 這一層只有海，所以係數可以拉高而不影響陸地。0.55 之後陸棚在夜側讀得出來，
// 最深那階仍然接近黑，日夜的分界也還在。
const SEA_EMIT = 0.55;
const BLOCK_EMIT = 0.5;  // emissive 係數。紅色轉線性後 luminance 約 0.30，乘完約 0.15，
                         // 離 bloom 門檻 0.72 還有距離，不會把這幾國暈成白斑
function paintBlocked(canvas) {
  const gb = canvas.getContext('2d');
  gb.fillStyle = '#000';
  gb.fillRect(0, 0, TEX_W, TEX_H);
  const list = (OONI && OONI.blocked) || [];
  if (!list.length) return;
  const red = '#' + COL.blocked.toString(16).padStart(6, '0');
  for (const cc of list) {
    const path = COUNTRY_PATH.get(cc);
    if (!path) continue;
    gb.save();
    gb.clip(path);                            // 描邊有一半落在國土外，clip 把它切掉，只留內側
    gb.globalCompositeOperation = 'lighter';  // 疊加而不是覆蓋，這樣層數才會累積成漸層
    gb.strokeStyle = red;
    gb.lineJoin = 'round';
    gb.globalAlpha = BLOCK_PEAK / BLOCK_INWARD;
    // 描邊以路徑為中心，線寬 w 的那一道往內覆蓋 w/2。從寬畫到窄，每一道都用同樣的淡薄透明度，
    // 距離邊界 d 的地方會被「w/2 > d」的那幾道蓋到，層數隨 d 線性遞減，累加起來就是線性漸層。
    // 先前用 shadowBlur 做內發光，實測衰減只有 6px 就沒了，範圍不受控。
    for (let d = BLOCK_INWARD; d >= 1; d--) {
      gb.lineWidth = d * 2;
      gb.stroke(path);
    }
    gb.restore();
  }
}

// 海底地形。先鋪最淺的那階當底，再由淺到深一階一階疊上去，沒有被任何一階蓋到的
// 就是大陸棚。海纜幾乎都沿著陸棚鋪、避開深海盆，所以陸棚那圈亮起來之後，海纜層
// 的走向就有了解釋。抓不到資料時退回單色，跟以前一樣。
//
// 一階的所有環合成一個 Path2D 一次填。evenodd 是為了讓環裡的洞不被塗成深海，
// 洞代表「這一塊比周圍淺」，中洋脊就是那種形狀而且面積很大。實測大西洋中洋脊在
// 3000 公尺那層的穿越數是 2，巴倫支海在 200 公尺層也是 2，都靠 evenodd 判成外面。
// 同一階的外環之間不會重疊，所以 evenodd 不會誤消掉別的地方。
function paintSeaFloor(ctx) {
  ctx.fillStyle = BATHY && BATHY.levels ? MAP.seaRamp[0] : MAP.sea;
  ctx.fillRect(0, 0, TEX_W, TEX_H);
  if (!BATHY || !BATHY.levels) return;
  BATHY.levels.forEach((lv, i) => {
    const path = new Path2D();
    for (const ring of lv.p) {
      path.moveTo(texX(ring[0]), texY(ring[1]));
      for (let k = 2; k < ring.length; k += 2) path.lineTo(texX(ring[k]), texY(ring[k + 1]));
      path.closePath();
    }
    ctx.fillStyle = MAP.seaRamp[Math.min(i + 1, MAP.seaRamp.length - 1)];
    ctx.fill(path, 'evenodd');
  });
}

// ── 東亞細部貼圖 ───────────────────────────────────────────────────────────
// 全球貼圖是 2048x1024 的等距長方投影，赤道一個像素就是 19.6 公里。香港 1,104 km2
// 在上面只有 3 個像素，填色糊成一團、邊緣跟海岸線差了十幾公里，自己的形狀完全畫不
// 出來，新加坡與澳門同樣。這是 buildBorders 畫的國界線修細之後仍然看得到方塊的原因，
// 線已經準了，底下的填色沒有跟上。
//
// 拉高全球貼圖解不了。要讓香港有 150 個像素得做到 16384x8192，顯存是現在的 64 倍，
// 而多出來的像素有九成九花在沒有人放大去看的海面與極區。改成另外畫一張只涵蓋東亞的
// 貼圖，框跟 tools/gen_world_geo.py 的 EAST_BOX 同一個，2048 見方，一個像素 2.8
// 公里，香港變成 148 個像素。
//
// 兩張就夠，因為陸地在貼圖上只是一個定值色 MAP.land，本身沒有細節要存：
//
//   eastLand  2048  RGB 放各國依指標值的發光色，A 放陸地遮罩。海陸邊界與國界都由
//                   這張決定，是整件事的重點。切換指標時跟全球的發光層一起重畫。
//   eastDeco   512  海底地形與經緯線。兩者都是大尺度的形狀，解析度不必跟著上去。
//
// 合計 17 MB，全球那四張目前是 25 MB。
const EAST_ON = new URLSearchParams(location.search).get('east') !== '0';
const EAST_BOX = [95, 0, 150, 50];
const EAST_TEX = 2048;
const EAST_DECO = 512;
const eastX = (lon) => (lon - EAST_BOX[0]) / (EAST_BOX[2] - EAST_BOX[0]) * EAST_TEX;
const eastY = (lat) => (EAST_BOX[3] - lat) / (EAST_BOX[3] - EAST_BOX[1]) * EAST_TEX;
const EAST_PATH = [];  // { k, path }，k 是 ISO2。沒有國碼的陸地也要進來，不然遮罩會破洞
let EAST = null;       // { canvas, tex }：切換指標時重畫的那張

// 這個環有沒有碰到東亞框。用外接框相交判，逐點判會漏掉「整條邊橫越框、頂點都在框外」
// 的環，中國那幾條長邊就是。
function ringHitsEast(ring) {
  let lo0 = 1e9, lo1 = -1e9, la0 = 1e9, la1 = -1e9;
  for (let i = 0; i < ring.length; i += 2) {
    if (ring[i] < lo0) lo0 = ring[i];
    if (ring[i] > lo1) lo1 = ring[i];
    if (ring[i + 1] < la0) la0 = ring[i + 1];
    if (ring[i + 1] > la1) la1 = ring[i + 1];
  }
  return lo1 >= EAST_BOX[0] && lo0 <= EAST_BOX[2] && la1 >= EAST_BOX[1] && la0 <= EAST_BOX[3];
}

function buildEastPaths(world) {
  EAST_PATH.length = 0;
  for (const c of world.c) {
    const rings = c.p.filter(ringHitsEast);
    if (!rings.length) continue;
    const path = new Path2D();
    for (const ring of rings) {
      path.moveTo(eastX(ring[0]), eastY(ring[1]));
      for (let i = 2; i < ring.length; i += 2) path.lineTo(eastX(ring[i]), eastY(ring[i + 1]));
      path.closePath();
    }
    EAST_PATH.push({ k: c.k, path });
  }
}

// 一道填完。沒有中繼的國家填黑，發光層讀到的就是零，而 alpha 仍然是 1，
// 陸地遮罩不會因為那個國家沒有中繼就破一個洞。
function paintEastLand(values, canvas, ramp) {
  const g = canvas.getContext('2d');
  g.clearRect(0, 0, EAST_TEX, EAST_TEX);
  let max = 1;
  for (const v of values.values()) if (v > max) max = v;
  for (const { k, path } of EAST_PATH) {
    const n = (k && values.get(k)) || 0;
    g.fillStyle = n ? glowColor(n, max, ramp) : '#000';
    g.fill(path);
  }
}

function paintEastDeco(canvas) {
  const g = canvas.getContext('2d');
  const s = EAST_DECO / EAST_TEX;
  g.setTransform(s, 0, 0, s, 0, 0); // 之後都用 EAST_TEX 的座標畫，跟 eastX/eastY 共用
  g.fillStyle = BATHY && BATHY.levels ? MAP.seaRamp[0] : MAP.sea;
  g.fillRect(0, 0, EAST_TEX, EAST_TEX);
  if (BATHY && BATHY.levels) {
    BATHY.levels.forEach((lv, i) => {
      const path = new Path2D();
      for (const ring of lv.p) {
        if (!ringHitsEast(ring)) continue;
        path.moveTo(eastX(ring[0]), eastY(ring[1]));
        for (let k = 2; k < ring.length; k += 2) path.lineTo(eastX(ring[k]), eastY(ring[k + 1]));
        path.closePath();
      }
      g.fillStyle = MAP.seaRamp[Math.min(i + 1, MAP.seaRamp.length - 1)];
      g.fill(path, 'evenodd');
    });
  }
  // 經緯線。框內只有 120 度經線與 30 度緯線兩條，而且是一成不透明度的細線，疊在
  // 陸地上原本就幾乎看不見，所以只畫在這一層。陸地那一段在東亞框內會斷掉。
  g.lineWidth = EAST_TEX / EAST_DECO; // 換算回去正好是一個貼圖像素
  g.strokeStyle = MAP.grid;
  for (let lon = -180; lon <= 180; lon += 30) {
    if (lon <= EAST_BOX[0] || lon >= EAST_BOX[2]) continue;
    g.beginPath(); g.moveTo(eastX(lon), 0); g.lineTo(eastX(lon), EAST_TEX); g.stroke();
  }
  for (let lat = -60; lat <= 60; lat += 30) {
    if (lat <= EAST_BOX[1] || lat >= EAST_BOX[3]) continue;
    g.beginPath(); g.moveTo(0, eastY(lat)); g.lineTo(EAST_TEX, eastY(lat)); g.stroke();
  }
}

/**
 * 海陸與經緯線畫到 base 與 sea 兩張貼圖上。
 *
 * 抽出來是為了能重畫。海底地形那一層讀者可以自己關掉，關掉之後海面要換回單色，
 * 而陸地與經緯線是畫在海上面的，只補海的部分蓋不掉原本的等深線，整張重畫才乾淨。
 *
 * 順手填 COUNTRY_PATH 與 ANCHOR，重跑一次只是把同樣的值再寫一遍。
 */
function paintBase(world, base, sea) {
  const g = base.getContext('2d'), gsea = sea.getContext('2d');
  // setTransform 而不是 scale。scale 是疊上去的，重畫第二次就縮成四分之一，
  // 症狀是夜側的海只剩左上角那一塊有顏色。
  gsea.setTransform(0.5, 0, 0, 0.5, 0, 0); // 之後都用 TEX_W/TEX_H 的座標畫，跟其他幾張共用同一套 texX/texY
  paintSeaFloor(g);
  paintSeaFloor(gsea);

  g.lineJoin = 'round';
  g.strokeStyle = MAP.border;
  g.lineWidth = 1.6;
  g.fillStyle = MAP.land;
  gsea.fillStyle = '#000'; // 夜側那層的陸地
  for (const c of world.c) {
    let lo0 = 999, lo1 = -999, la0 = 999, la1 = -999;
    const path = new Path2D();
    for (const ring of c.p) {
      path.moveTo(texX(ring[0]), texY(ring[1]));
      for (let i = 2; i < ring.length; i += 2) path.lineTo(texX(ring[i]), texY(ring[i + 1]));
      path.closePath();
      for (let i = 0; i < ring.length; i += 2) {
        if (ring[i] < lo0) lo0 = ring[i]; if (ring[i] > lo1) lo1 = ring[i];
        if (ring[i + 1] < la0) la0 = ring[i + 1]; if (ring[i + 1] > la1) la1 = ring[i + 1];
      }
    }
    g.fill(path);
    gsea.fill(path); // 夜側那層把陸地塗黑，讓它只負責海，陸地的明暗仍然只由日照決定
    // 國界不在這裡描了。貼圖只有 2048×1024，放大之後邊界是鋸齒，改用 buildBorders
    // 畫成 3D 線段。這裡若同時描一次，兩條線會因為解析度不同而錯開。
    // 順手把國界留著，切換指標重畫發光層時不必再解析一次多邊形
    if (c.k) COUNTRY_PATH.set(c.k, path);
    if (!c.k) continue;
    if (!ANCHOR.has(c.k)) ANCHOR.set(c.k, { ll: [c.m[1], c.m[0]], jlat: 1, jlon: 1.4 });
    const a = ANCHOR.get(c.k);
    a.rings = c.p;
    a.bb = [lo0, la0, lo1 - lo0, la1 - la0];
  }

  // 經緯線每 30 度，赤道稍亮
  g.lineWidth = 1;
  g.strokeStyle = MAP.grid;
  for (let lon = -180; lon <= 180; lon += 30) { g.beginPath(); g.moveTo(texX(lon), 0); g.lineTo(texX(lon), TEX_H); g.stroke(); }
  for (let lat = -60; lat <= 60; lat += 30) { g.beginPath(); g.moveTo(0, texY(lat)); g.lineTo(TEX_W, texY(lat)); g.stroke(); }
  g.strokeStyle = MAP.equator;
  g.beginPath(); g.moveTo(0, texY(0)); g.lineTo(TEX_W, texY(0)); g.stroke();
}

/**
 * 地球的四張貼圖。
 *
 *   base   海陸與經緯線
 *   sea    夜側專用的海。base 的自發光只有 0.15，海的色階本來就窄，乘完之後差距
 *          不到一階色，實測夜側整片海是 (0,0,3)，等深線等於只在白天看得見。這一層
 *          只放海、陸地塗黑，用高一點的係數疊回去，海就整圈都保得住深淺，陸地的
 *          日夜對比完全不受影響。解析度砍一半就夠，等深線是大尺度的形狀，不像國界
 *          那樣需要銳利的邊，而且再多一張全尺寸貼圖是多 8 MB 的顯存。
 *   glow   陸地亮度。切換指標時由 paintGlow 單獨重畫
 *   block  連線受阻的紅色漸層。OONI 那一層開關時由 paintBlocked 單獨重畫
 *
 * 四張都留著 canvas 的參照，三個來源層各自開關的時候只重畫自己那一張。
 */
function paintEarth(world, counts) {
  const mk = () => { const cv = document.createElement('canvas'); cv.width = TEX_W; cv.height = TEX_H; return cv; };
  const base = mk(), glow = mk(), block = mk();
  const sea = document.createElement('canvas');
  sea.width = TEX_W >> 1; sea.height = TEX_H >> 1;
  paintBase(world, base, sea);
  paintGlow(counts, glow);
  paintBlocked(block); // 要在 paintBase 填完 COUNTRY_PATH 之後才有國土路徑可以 clip
  return { base, glow, block, sea };
}

/** 海底地形開關之後重畫海陸。陸地畫在海上面，只補海的部分蓋不掉等深線。 */
function repaintBase() {
  if (!EARTH || !WORLD) return;
  paintBase(WORLD, EARTH.base, EARTH.sea);
  EARTH.texBase.needsUpdate = true;
  EARTH.texSea.needsUpdate = true;
}

/** 連線受阻那一層開關之後重畫紅色漸層。沒有資料的時候整張是黑的，等於沒有這一層。 */
function repaintBlocked() {
  if (!EARTH) return;
  paintBlocked(EARTH.block);
  EARTH.texBlock.needsUpdate = true;
}

function buildEarth(world, counts) {
  for (const k in CENTROID) ANCHOR.set(k, { ll: CENTROID[k], jlat: 1, jlon: 1.4 });
  const painted = paintEarth(world, counts);
  const toTex = (cv) => {
    const t = new THREE.CanvasTexture(cv);
    t.colorSpace = THREE.SRGBColorSpace;
    t.wrapS = THREE.RepeatWrapping;
    if (renderer.getMaxAnisotropy) t.anisotropy = Math.min(8, renderer.getMaxAnisotropy());
    return t;
  };
  // 面板的漸層圖例直接吃這裡的色值，免得 CSS 與 JS 各留一份色碼、改了色階就對不上
  const ramp = document.querySelector('#ramp i');
  if (ramp) ramp.style.background = `linear-gradient(90deg, ${MAP.land} 0 14%, ${MAP.glowLo} 14%, ${MAP.glowHi})`;
  const baseTex = toTex(painted.base), glowTex = toTex(painted.glow), blockTex = toTex(painted.block);
  const seaTex = toTex(painted.sea);
  GLOW = { canvas: painted.glow, tex: glowTex };
  // 海底地形與連線受阻這兩層畫在貼圖上而不是獨立的物件，讀者開關它們的時候
  // 重畫自己那一張就好，不必重建整顆地球的材質。
  EARTH = { base: painted.base, sea: painted.sea, block: painted.block,
            texBase: baseTex, texSea: seaTex, texBlock: blockTex };
  const mat = new THREE.MeshStandardNodeMaterial({ roughness: 1, metalness: 0 });

  // 底色與發光色。東亞那一塊改由細部貼圖供應，其餘維持全球那張。
  let baseCol = texture(baseTex).rgb;
  let glowCol = texture(glowTex).rgb;
  if (EAST_ON) {
    const eastLand = document.createElement('canvas');
    eastLand.width = eastLand.height = EAST_TEX;
    const eastDeco = document.createElement('canvas');
    eastDeco.width = eastDeco.height = EAST_DECO;
    buildEastPaths(world);
    paintEastLand(counts, eastLand, null);
    paintEastDeco(eastDeco);
    // 不能用 RepeatWrapping。這兩張只涵蓋東亞，重複的話框外會取到框內的內容，
    // 雖然混合權重在框外已經是 0，mipmap 的低階層仍然會把邊緣以外的取樣拉進來。
    const toTexE = (cv) => {
      const t = new THREE.CanvasTexture(cv);
      t.colorSpace = THREE.SRGBColorSpace;
      t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping;
      if (renderer.getMaxAnisotropy) t.anisotropy = Math.min(8, renderer.getMaxAnisotropy());
      return t;
    };
    const eastLandTex = toTexE(eastLand), eastDecoTex = toTexE(eastDeco);
    EAST = { canvas: eastLand, tex: eastLandTex };

    // 東亞框在球面 uv 上的位置。全球貼圖的 texX/texY 是同一組線性關係，
    // SphereGeometry 的 uv 跟著等距長方投影走，所以直接換算就對得上。
    const u0 = (EAST_BOX[0] + 180) / 360, u1 = (EAST_BOX[2] + 180) / 360;
    const v0 = (EAST_BOX[1] + 90) / 180, v1 = (EAST_BOX[3] + 90) / 180;
    const eastUv = vec2(uv().x.sub(u0).div(u1 - u0), uv().y.sub(v0).div(v1 - v0));
    // 框邊硬切會留下一條接縫，往內縮一圈做過渡。0.035 換算成經度約 1.9 度，
    // 過渡帶裡兩張貼圖畫的是同一組國界，只有精度不同，混起來不會出現雙重輪廓。
    const feather = 0.035;
    const inEast = smoothstep(0, feather, eastUv.x)
      .mul(smoothstep(0, feather, eastUv.y))
      .mul(smoothstep(0, feather, oneMinus(eastUv.x)))
      .mul(smoothstep(0, feather, oneMinus(eastUv.y)));
    const eL = texture(eastLandTex, eastUv), eD = texture(eastDecoTex, eastUv);
    // 框內完全由細部貼圖決定海陸，不跟全球那張混。混的話香港會變成一塊清楚的陸地
    // 外面再糊一圈陸地色，比原本更難看。
    //
    // ColorManagement 開著，new THREE.Color 讀進來就已經轉成線性，可以直接跟
    // 貼圖取樣的結果放在一起算。
    const landLin = new THREE.Color(MAP.land);
    const eastBase = mix(eD.rgb, vec3(landLin.r, landLin.g, landLin.b), eL.a);
    baseCol = mix(baseCol, eastBase, inEast);
    glowCol = mix(glowCol, eL.rgb.mul(eL.a), inEast);
  }

  mat.colorNode = baseCol;
  // 底圖留一點自發光，夜側仍看得出海陸；中繼多的國家額外亮起來，轉到背光面也讀得到
  // 受阻漸層另存一層，切換「台數、共識權重」時 paintGlow 只重畫 glow，這一層不受影響
  mat.emissiveNode = baseCol.mul(0.15)
    .add(texture(seaTex).rgb.mul(SEA_EMIT))
    .add(glowCol.mul(0.5))
    .add(texture(blockTex).rgb.mul(BLOCK_EMIT));
  addToGlobe(new THREE.Mesh(new THREE.SphereGeometry(R, 96, 64), mat), SEQ.earth);
}

// 海底電纜。資料是 OpenStreetMap 的 communication=line + submarine=yes，覆蓋並不完整，
// 這一層的定位是海面的背景質感，不是完整的海纜清單。
function buildCables(data) {
  const lines = (data && data.lines) || [];
  if (!lines.length) return;
  const pos = [];
  const v = new THREE.Vector3();
  // 兩點之間畫直線，跨得遠就會從地球內部穿過去，中段被球體擋住看起來就是斷掉。
  // 資料裡最長的一段有 4600 公里，所以超過這個角距離就沿著經緯度補點貼回球面。
  const MAX_STEP_DEG = 1.5;
  for (const ln of lines) {
    for (let i = 0; i + 3 < ln.length; i += 2) {
      const lon1 = ln[i], lat1 = ln[i + 1], lat2 = ln[i + 3];
      let dlon = ln[i + 2] - lon1;
      if (dlon > 180) dlon -= 360; else if (dlon < -180) dlon += 360; // 跨換日線走短的那邊
      const dlat = lat2 - lat1;
      const cos = Math.cos((lat1 + lat2) / 2 * Math.PI / 180);
      const steps = Math.max(1, Math.ceil(Math.hypot(dlat, dlon * cos) / MAX_STEP_DEG));
      let plat = lat1, plon = lon1;
      for (let k = 1; k <= steps; k++) {
        const t = k / steps;
        const lat = lat1 + dlat * t, lon = lon1 + dlon * t;
        llToVec(plat, plon, R * 1.003, v);
        pos.push(v.x, v.y, v.z);
        llToVec(lat, lon, R * 1.003, v);
        pos.push(v.x, v.y, v.z);
        plat = lat; plon = lon;
      }
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(pos), 3));
  // 這一層是背景，主角是中繼點與陸地亮度。北海、地中海一帶疊了幾十條線，透明度再高一點
  // 就會連成一片蓋過等值色，0.3 已經看得出在跟 choropleth 搶注意力。
  const m = new THREE.LineBasicMaterial({ color: COL.cable, transparent: true, opacity: 0.22, depthWrite: false });
  addToGlobe(new THREE.LineSegments(g, m), SEQ.cables);
}

// 主要跨洋走廊的示意線。
//
// OSM 的海纜收錄在太平洋中段、印度洋與南大西洋很稀疏，那幾片海在地球儀上會整片空掉。
// 這一層補的是「這裡有纜經過」的走向，畫法是取兩端登陸地點，中間拉大圓弧。登陸地點
// 與哪些地方之間有纜都是公開的地理常識，弧線是這支程式自己算的，沒有取用任何一家的
// 路徑幾何。相對地，這些線也就只有走向可信，實際路由不是長這樣，畫面文案要照這個
// 口徑寫，不要讓人以為是實測資料。
//
// 座標寫成 [緯度, 經度]，跟 cables.json 的 [lon, lat] 相反。手寫時緯度在前好讀。
//
// 中間那些點是為了繞開陸地。大圓弧會抄近路直接切過大陸，沿岸走廊尤其嚴重，手工挑
// 中繼點挑不完（第一版 24 條有 18 條壓到陸地，非洲東岸那條有 73 個取樣點在內陸）。
// 現在的座標是 tools/fix_trunk_land.mjs 跑出來的：拿 countries.json 對弧線做
// point-in-polygon，壓到陸地就把該段中點往垂直方向推到海上，再遞迴檢查兩個子段。
// 改動端點之後請重跑那支工具，不要手工補點。
const TRUNK = [
  [[35.05,140],[37.61,144.4],[40.51,148.71],[45.76,158.51],[51.77,-176.72],[45.2,-123.97]],  // 千倉 ↔ 美國俄勒岡
  [[34.3,136.8],[34.78,139.88],[36.82,142.09],[39.64,147.41],[44.44,159.37],[48.22,-172.26],[35.12,-120.62]],  // 志摩 ↔ 美國加州
  [[24.86,121.83],[35.05,140]],  // 台灣頭城 ↔ 千倉
  [[13.76,121.05],[12.85,122.67],[12.5,124.5],[12.83,124.83],[12.56,125.22],[12.05,125.73],[12.19,127.04],[12.45,129.58],[12.9,134.64],[13.5,144.8],[21.35,-158.2],[33.86,-118.4]],
  [[22.36,120.63],[16,119.5],[14.71,120.02],[14.02,120.33],[13.61,120.59],[13.76,121.05]],  // 台灣枋山 ↔ 菲律賓
  [[-33.95,151.25],[-36.79,174.77]],  // 雪梨 ↔ 奧克蘭
  [[-33.95,151.25],[-27.35,158.8],[-23.9,162.24],[-22.13,163.9],[-21.2,164.74],[-20.74,164.36],[-20.22,163.9],[-19.91,164.25],[-20.2,164.61],[-20.73,165.5],[-20,165],[21.35,-158.2]],  // 雪梨 ↔ 夏威夷
  [[1.32,103.7],[1.09,104.12],[1.45,104.43],[2.07,104.82],[3.23,105.5],[5.5,106.83],[10,109.5],[22.3,114.27],[22.89,116.54],[24,118.6],[27.2,120.79],[27.87,121.65],[28.89,121.97],[29.91,122.26],[30.9,121.85],[33.5,126],[35.1,129.05],[34.05,130.09],[34.34,131.06],[33.95,129.99],[33.08,129.36],[33.71,129.59],[33.88,130.29],[34.55,131.22],[33.79,130.31],[34.52,131.16],[33.73,130.3],[34.5,131.1],[33.67,130.29],[34.48,131.05],[33.61,130.29],[33.5,131.5],[33.39,132.09],[32.84,132.18],[32.72,133.16],[32.5,135],[35.05,140]],
  [[22.3,114.27],[22.36,120.63]],  // 香港 ↔ 台灣枋山
  [[1.32,103.7],[1.12,103.03],[1.51,102.46],[2.25,101.45],[3.69,99.49],[5.43,97.59],[5.5,95],[13.05,80.28]],  // 新加坡 ↔ 清奈
  [[13.05,80.28],[11.3,80.01],[10.23,80.12],[9.74,79.16],[8.82,79],[8.19,78.31],[7,77],[12.95,74.68],[15.93,73.47],[19.08,72.83]],  // 清奈 ↔ 孟買（繞印度南端）
  [[19.08,72.83],[11.6,43.15]],  // 孟買 ↔ 吉布地
  [[1.32,103.7],[-2,105],[-2.79,106.1],[-4.15,106.15],[-5.41,106.12],[-6.5,105.5],[-7.24,105.38],[-7.83,105.84],[-8.89,106.72],[-10.95,108.46],[-15,112],[-23.55,113.49],[-24.65,113.12],[-25.77,113.4],[-26.92,113.36],[-27.92,113.98],[-30.07,114.59],[-31.95,115.86]],
  [[11.6,43.15],[12.27,43.39],[12.87,43.02],[13.93,42.3],[15.97,40.89],[20,38],[25.15,35.68],[27.73,34.43],[27.48,33.95],[27.83,33.55],[28.47,32.98],[29.97,32.55],[31.68,31.83],[31.73,30.79],[31.72,30.17],[31.2,29.92],[35,18],[37.55,15.46],[38.11,15.59],[38.41,15.04],[38.82,14.09],[39.57,12.27],[43.3,5.37]],
  [[39.6,-74.33],[42.51,-67.38],[45.53,-60.06],[46.56,-55.98],[47.59,-54.16],[46.99,-54.55],[46.45,-54.06],[46.41,-53.28],[46.93,-52.81],[48.03,-51.97],[50.49,-43.32],[50.83,-4.55]],  // 紐澤西 ↔ 英國
  [[39.6,-74.33],[42.51,-67.11],[45.5,-59.48],[46.35,-55.21],[46.24,-54.03],[46.72,-52.99],[47.63,-50.98],[49.67,-41.99],[48.73,-3.46]],  // 紐澤西 ↔ 法國
  [[25.77,-80.19],[24.42,-78.47],[23.84,-78.23],[23.72,-77.59],[23.56,-76.45],[21.79,-72.53],[18,-65],[-3.72,-38.54]],  // 邁阿密 ↔ 福塔萊薩
  [[-3.72,-38.54],[38.44,-9.1]],  // 福塔萊薩 ↔ 葡萄牙
  [[-3.72,-38.54],[-4.52,-36.66],[-4.94,-35.68],[-5.22,-35.13],[-5.83,-35.08],[-8.41,-31.94],[-12.49,-24.86],[-20,-10],[-33.9,18.42]],  // 福塔萊薩 ↔ 開普敦
  [[-3.72,-38.54],[-5.25,-35.28],[-6.99,-34.52],[-8.84,-34.97],[-13.86,-38.68],[-16.53,-38.76],[-19.11,-39.46],[-21.48,-40.84],[-22.28,-40.98],[-22.75,-41.66],[-23.22,-41.86],[-23.17,-42.38],[-23,-43.2],[-29.33,-49.09],[-31.09,-50.44],[-32.4,-52.32],[-33.58,-52.68],[-34.42,-53.65],[-34.96,-54.85],[-34.9,-56.2]],  // 巴西東岸南下
  [[38.44,-9.1],[28.1,-15.4],[14,-19],[8.1,-13.31],[6.57,-11.86],[5.51,-10.04],[4.71,-9.25],[4.43,-8.16],[4.17,-7.07],[4.5,-6],[4.41,-3.57],[4.36,-2.31],[4.9,-1.18],[5.38,1.21],[5.64,2.44],[6.43,3.42]],
  [[6.43,3.42],[-6,11],[-13.22,11.58],[-16.9,11.58],[-18.74,11.9],[-20.37,12.83],[-27.28,15.14],[-33.9,18.42]],  // 拉哥斯 ↔ 開普敦
  [[-33.9,18.42],[-34.44,18.37],[-34.64,18.92],[-34.89,19.85],[-34.69,21.64],[-34.8,25],[-32.84,28.56],[-31.55,30.09],[-29.87,31.05],[-28.96,32.26],[-27.66,32.93],[-25.1,34.17],[-24.2,35.48],[-23.47,35.89],[-22.68,35.65],[-20,36.5],[-17.16,38.86],[-16.73,39.79],[-15.85,40.3],[-14.96,40.78],[-14.42,41.02],[-13.96,40.64],[-10.27,40.55],[-8.43,40.2],[-6.8,39.28],[-4.04,39.66],[2,45.5],[2.75,46.75],[3.94,47.59],[4.94,48.66],[6.28,49.24],[8.77,50.64],[11.5,51.5],[12.03,51.4],[12.13,50.87],[12.21,49.98],[12.32,48.3],[12.5,45],[11.6,43.15]],
  [[-33,-71.6],[-12,-77.1],[-11.07,-78.19],[-9.77,-78.78],[-7.23,-79.91],[-6.33,-81.27],[-4.75,-81.63],[-1.81,-80.99],[9,-79.5]],
];
const TRUNK_OP = 0.20;   // 走廊示意線在太空視角下的不透明度
const BORDER_OP = 0.72;  // 國界
const COAST_OP = 0.17;   // 海岸線
let trunkMat = null;

function buildTrunks() {
  const pos = [];
  const a = new THREE.Vector3(), b = new THREE.Vector3();
  const v = new THREE.Vector3(), prev = new THREE.Vector3();
  const STEP_DEG = 2;
  for (const route of TRUNK) {
    for (let i = 0; i + 1 < route.length; i++) {
      llToVec(route[i][0], route[i][1], 1, a);
      llToVec(route[i + 1][0], route[i + 1][1], 1, b);
      const ang = a.angleTo(b);
      const sin = Math.sin(ang);
      const steps = Math.max(1, Math.ceil(ang * 180 / Math.PI / STEP_DEG));
      for (let k = 0; k <= steps; k++) {
        const t = k / steps;
        // 球面線性插值。直接內插兩個向量再正規化，長弧的中段會被擠得比較密，
        // 這裡照 slerp 的權重算，弧上的點才會等距。
        if (sin < 1e-6) v.copy(a);
        else v.copy(a).multiplyScalar(Math.sin((1 - t) * ang) / sin)
              .addScaledVector(b, Math.sin(t * ang) / sin);
        v.normalize().multiplyScalar(R * 1.003);
        if (k > 0) pos.push(prev.x, prev.y, prev.z, v.x, v.y, v.z);
        prev.copy(v);
      }
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(pos), 3));
  // 這個值跟實測線那層只差 0.02，看起來像可以合併，實際上不行，兩層的密度差很多。
  // 實測線集中在北海、地中海那種疊了幾十條的地方，走廊線在太平洋往往是方圓幾千公里
  // 只有孤零零一條。同樣的 alpha 疊起來的視覺重量差一個量級，稀疏那邊要拉高才看得見。
  // 想調的話兩個數字要分開試，統一成同一個值會有一邊壞掉。
  // 這一層是示意，只有走向可信。地圖視角下線條會變粗變顯眼，看起來像實測路由，
  // 那是誤導，所以貼近地表時淡出。每幀由 animate 寫 opacity。
  const m = new THREE.LineBasicMaterial({ color: COL.cable, transparent: true, opacity: TRUNK_OP, depthWrite: false });
  trunkMat = m;
  addToGlobe(new THREE.LineSegments(g, m), SEQ.trunks);
}

// OONI 觀測到 Tor 連線大量失敗的國家，沿著該國國界描一圈紅線。
//
// 早先的版本是在國家中心套一個固定半徑的圓環，那個做法在大國身上完全不成比例：
// 俄羅斯橫跨九千公里，半徑四百多公里的圓環既框不住也讀不出是哪一國。改描國界之後
// 範圍就是這一國真正的範圍，順帶也不必再挑圓環半徑這種每個國家都會錯的參數。
//
// 描邊不填色，是因為填色會蓋掉底下的陸地亮度（那是中繼數）。這幾國的共同點正好是
// 幾乎沒有中繼（PK、EG、MM 是 0 台，CN 1 台），框起來裡面是暗的，那個對比就是要講的事。
//
// 門檻在 gen_ooni_snapshot.py 決定，這裡不做二次篩選。中段的異常率是雜訊，
// 想放寬門檻請先讀那支程式開頭關於 anomaly 的說明。
//
// 這一層直接吃 countries.json 的國界，等於把那份資料的領土畫法照搬到畫面上。
// 現用的 Natural Earth 50m 把台灣列為獨立單位，cn 的邊界沒有一點落在台灣範圍內，
// 換底圖資料前請重新確認這件事。
// 把國界多邊形轉成貼在球面上的線段。pick 決定要哪些國家，height 是離地高度。
// 國界的相鄰點最遠有 9 度（俄羅斯北岸），直線連過去會從地球內部穿過，中段被球體
// 擋住就是一段一段的斷線，跟海纜那層是同一個坑，所以超過門檻要沿經緯度補點貼回球面。
function ringSegments(world, pick, height) {
  const pos = [];
  const v = new THREE.Vector3(), prev = new THREE.Vector3();
  const MAX_STEP_DEG = 1.5;
  const edge = (lon1, lat1, lon2, lat2) => {
    let dlon = lon2 - lon1;
    if (dlon > 180) dlon -= 360; else if (dlon < -180) dlon += 360;
    const dlat = lat2 - lat1;
    const cos = Math.cos((lat1 + lat2) / 2 * Math.PI / 180);
    const steps = Math.max(1, Math.ceil(Math.hypot(dlat, dlon * cos) / MAX_STEP_DEG));
    let plat = lat1, plon = lon1;
    for (let k = 1; k <= steps; k++) {
      const t = k / steps;
      const lat = lat1 + dlat * t, lon = lon1 + dlon * t;
      llToVec(plat, plon, height, prev);
      pos.push(prev.x, prev.y, prev.z);
      llToVec(lat, lon, height, v);
      pos.push(v.x, v.y, v.z);
      plat = lat; plon = lon;
    }
  };
  for (const c of world.c) {
    if (!pick(c)) continue;
    for (const ring of c.p) {
      if (ring.length < 6) continue;   // 少於三個點圍不成形狀
      for (let i = 0; i + 3 < ring.length; i += 2) edge(ring[i], ring[i + 1], ring[i + 2], ring[i + 3]);
      // 環要自己閉合，資料的最後一點不一定等於第一點
      edge(ring[ring.length - 2], ring[ring.length - 1], ring[0], ring[1]);
    }
  }
  return pos;
}

// 國界。原本只描在 2048×1024 的貼圖上，赤道處一個像素就是二十公里，放大之後邊界糊成
// 一片鋸齒。改成 3D 線段之後是向量的，放多大都還是一條線。
// 代價是 17,000 個線段，比海岸線那層的 5,000 多，但一樣是單一 draw call。
// 台灣的縣市界線。內政部國土測繪中心的資料，簡化到 12,955 點。
//
// 走向量線不是貼圖。底圖是一張 2048x1024 的 canvas，每度只有 5.7 個像素，台灣本島
// 在上面只有 14 像素寬。畫面涵蓋 1 度地表時那 14 像素要撐滿螢幕，放大 158 倍，
// 縣市界線用貼圖畫不出來。線段不論放到多近都是銳利的。
//
// 縣市多邊形的外圍就是海岸線，而且是實測等級的。continents.json 那條海岸線來自
// Natural Earth 50m，亞洲簡化到約 1 公里，在縣市尺度下仍然不夠。所以貼近台灣的時候，
// 實際上是這一層在同時提供縣市界與可用的海岸線。
//
// 遠看時整個台灣只有幾十個像素，二十二個縣市的線會糊成一團亮斑，反而讓台灣變得
// 比周圍國家醒目，那是視覺上的偏袒。所以跟著 deepU 淡入，太空視角下完全不畫。
let twAdminMat = null;
// ── 各國一級行政區 ─────────────────────────────────────────────
//
// 台灣的縣市界是貼近之後才出現的，這一段把同一件事推到其他國家：日本的都道府縣、
// 韓國的道與廣域市、香港的 18 區。資料與取捨寫在 tools/gen_admin1.py 的檔頭。
//
// 各國一份檔案，貼近那一國才去抓。判斷分兩步：
//
//   一、那一國的典型行政區在螢幕上夠不夠大。索引裡的 r 是行政區面積中位數開根號，
//       除以畫面涵蓋度再乘上畫面短邊，就是一個典型的縣在螢幕上佔幾個像素。
//       日本的縣大、香港的區小，同一個縮放下一個看得清楚一個還擠成一團，所以不能
//       用同一個涵蓋度門檻。台灣縣市界那條交接換算過來大約是 10 到 35 像素，這裡
//       照同一個範圍淡入。
//   二、那一國進到畫面中央。畫面中央一半的經緯度範圍跟那一國的外接框有交集才抓。
//       第一版放了涵蓋度四分之三的餘裕，加上東南亞之後一飛到泰國，連日本、韓國、
//       菲律賓都一起抓了。改成整個畫面之後還是不夠：從中國上空飛向日本，涵蓋 35 度
//       那一刻越南北部與菲律賓正好擦過畫面邊緣，省的大小也到了門檻，照樣被抓。只是
//       飛過去時擦到邊的國家不該讓讀者付下載，讀者真的把它拉進畫面中央才抓。
//   三、涵蓋度低於 40 度。印尼的省很大，涵蓋 90 度時一個省在螢幕上已經有 16 像素，
//       只看第一條的話整個半球入鏡時就開始淡入，比台灣縣市界的 36 度早太多。
//       這條讓所有國家的行政區都在同一個尺度以內才出現，40 到 30 度之間淡入。
//
// 抓回來的幾何掛在 admin1 這一層名下，讀者把這一層關掉時跟著回收。資料留在
// ADMIN1_DATA，關掉再打開不必重抓。
let ADMIN1 = null;                 // { index, got: cc → { mat }, pending }
const ADMIN1_DATA = new Map();     // cc → 抓回來的資料
const ADMIN1_PX_LO = 10, ADMIN1_PX_HI = 35;
const ADMIN1_COVER_HI = 40, ADMIN1_COVER_LO = 30;
const ADMIN1_OP = 0.7;

function buildAdmin1(cc, d) {
  const pos = [];
  const v = new THREE.Vector3();
  for (const ln of d.lines || []) {
    for (let i = 0; i + 3 < ln.length; i += 2) {
      llToVec(ln[i + 1], ln[i], R * ADMIN1_LIFT, v); pos.push(v.x, v.y, v.z);
      llToVec(ln[i + 3], ln[i + 2], R * ADMIN1_LIFT, v); pos.push(v.x, v.y, v.z);
    }
  }
  if (!pos.length) return null;
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(pos), 3));
  const mat = new THREE.LineBasicMaterial({ color: COL.twAdmin, transparent: true, opacity: 0, depthWrite: false });
  inLayer('admin1', () => addToGlobe(new THREE.LineSegments(g, mat), SEQ.admin1));
  resortGlobe();
  return { mat };
}

function loadAdmin1(c) {
  const st = ADMIN1;
  if (st.pending.has(c.cc)) return;
  const done = (d) => {
    st.pending.delete(c.cc);
    // 抓回來之前讀者可能已經把這一層關掉，或關掉又打開換了一份新的狀態
    if (ADMIN1 !== st) return;
    // 抓不到也記一筆，免得每一幀重抓。那一國就只是沒有行政區界線
    st.got.set(c.cc, d ? (buildAdmin1(c.cc, d) || { mat: null }) : { mat: null });
  };
  st.pending.add(c.cc);
  const cached = ADMIN1_DATA.get(c.cc);
  if (cached) { done(cached); return; }
  getJSON('./' + c.file).then((d) => { ADMIN1_DATA.set(c.cc, d); done(d); }).catch(() => done(null));
}

function updateAdmin1() {
  if (!ADMIN1) return;
  const cover = coverDeg();
  const px = Math.min(innerWidth, innerHeight);
  // 視野中心的經緯度，llToVec 的反函數
  const dir = hexViewDir();
  const lat = Math.asin(clamp(dir.y, -1, 1)) * 180 / Math.PI;
  let lon = Math.atan2(dir.z, -dir.x) * 180 / Math.PI - 180;
  if (lon < -180) lon += 360;
  // coverDeg 給的是短邊，長邊照長寬比放大。經度再除以緯度的餘弦，高緯度一度經度比較短
  const aspect = innerWidth / innerHeight;
  const mLat = cover / 4 * Math.max(1, 1 / aspect);
  const mLon = cover / 4 * Math.max(1, aspect) / Math.max(0.2, Math.cos(lat * Math.PI / 180));
  const coverFade = clamp((ADMIN1_COVER_HI - cover) / (ADMIN1_COVER_HI - ADMIN1_COVER_LO), 0, 1);
  for (const c of ADMIN1.index) {
    // 指向另一層的那幾筆（台灣的縣市界）。淡入淡出由那一層自己的交接處理，這裡只管
    // 什麼時候打開。不看典型行政區多大：台灣的交接從涵蓋 36 度開始，照大小的條件要到
    // 24 度才會去抓，那時粗輪廓已經淡掉一半，縣市界一出現就是跳一下。
    if (c.layer) {
      if (ADMIN1.got.has(c.cc) || coverFade <= 0) continue;
      const [x0, y0, x1, y1] = c.bbox;
      if (lat < y0 - mLat || lat > y1 + mLat || lon < x0 - mLon || lon > x1 + mLon) continue;
      ADMIN1.got.set(c.cc, { mat: null, layer: c.layer });
      layerOn(c.layer);
      continue;
    }
    const size = c.r / cover * px;
    const got = ADMIN1.got.get(c.cc);
    if (got) {
      if (got.mat) got.mat.opacity = ADMIN1_OP * coverFade * clamp((size - ADMIN1_PX_LO) / (ADMIN1_PX_HI - ADMIN1_PX_LO), 0, 1);
      continue;
    }
    // 開始淡入了才去抓。檔案只有幾 KB，抓回來的時候線還淡，接得上
    if (coverFade <= 0 || size < ADMIN1_PX_LO) continue;
    const [x0, y0, x1, y1] = c.bbox;
    if (lat < y0 - mLat || lat > y1 + mLat || lon < x0 - mLon || lon > x1 + mLon) continue;
    loadAdmin1(c);
  }
}

function buildTwAdmin(admin) {
  if (!admin || !admin.c || !admin.c.length) return;
  // 高度壓在中繼點（1.012）與登陸點（1.011）之下，那兩層是資料，界線是底圖。
  // 但要高過國界（1.0036）與海岸線（1.004），重疊時看到的是比較細的這一條。
  const pos = ringSegments(admin, () => true, R * ADMIN_LIFT);
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(pos), 3));
  twAdminMat = new THREE.LineBasicMaterial({
    color: COL.twAdmin, transparent: true, opacity: 0, depthWrite: false,
  });
  addToGlobe(new THREE.LineSegments(g, twAdminMat), SEQ.twAdmin);
}

// 國界同樣分兩份。台灣那一圈是 9 個點的八邊形，貼近了跟縣市界對不上，要退場。
// 這裡靠 c.k === 'tw' 直接挑，比座標比對更直接。
let borderTwMat = null;
function buildBorders(world) {
  if (!world) return;
  // 高度壓在海岸線（1.004）之下。沿海國家的國界跟海岸線本來就重疊，讓海岸線畫在上面，
  // 重疊處看到的是比較亮的那條，海陸交界仍然是最清楚的線。
  const mk = (pick) => {
    const pos = ringSegments(world, pick, R * BORDER_LIFT);
    if (!pos.length) return null;
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(pos), 3));
    // 試過把線抬到點的上方（1.016）好讓邊界不被遮住，結果是線浮起來跟地形明顯錯開，
    // 掠射角下尤其糟。改成貼著地面走，靠不透明度在點的縫隙間透出來。
    const m = new THREE.LineBasicMaterial({ color: COL.border, transparent: true, opacity: BORDER_OP, depthWrite: false });
    addToGlobe(new THREE.LineSegments(g, m), SEQ.borders);
    return m;
  };
  mk((c) => !!c.k && c.k !== 'tw');
  borderTwMat = mk((c) => c.k === 'tw');
}

function buildBlocked(world) {
  const list = (OONI && OONI.blocked) || [];
  if (!list.length || !world) return;
  const want = new Set(list);
  // 貼著地面走。早先抬到 1.014 是想避開中繼點的遮擋，代價是線浮起來跟地形錯開，
  // 掠射角下會整條跑到地球輪廓外面。而且這幾國本來就幾乎沒有中繼（PK、EG、MM 是 0 台，
  // CN 1 台），沒有需要避開的東西，抬高純粹是白付視差的代價。
  // 比國界那層（1.0036）高一點點，兩條線重疊時紅色蓋在上面。
  const pos = ringSegments(world, (c) => !!c.k && want.has(c.k), R * BLOCK_LIFT);
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(pos), 3));
  const m = new THREE.LineBasicMaterial({ color: COL.blocked, transparent: true, opacity: 0.85, depthWrite: false });
  addToGlobe(new THREE.LineSegments(g, m), SEQ.blocked);
}

// 大氣層邊緣輝光。地球邊緣原本是硬邊直接切到背景色，任何參考級的星球渲染都有這圈散射光。
//
// 用一顆略大的同心殼球，亮度取 Fresnel 項：正對鏡頭處 dot(N,V)≈1、輪廓邊緣 dot(N,V)≈0，
// 取 pow(1-dot, n) 就會只在邊緣亮起來。關鍵是這個衰減是幾何決定的，畫面中心那塊
// 「要讀國家亮度、讀中繼點」的區域拿到的疊加光趨近於零，不是靠調參數壓低。
//
// three/tsl 沒有現成的 fresnel node（翻過 export 列表，一次都沒出現），要自己兜。
//
// 亮度算過：藍色 luminance 約 0.53，乘上 intensity 0.6 約 0.32，低於 bloom 的門檻 0.72
// （bloom 比的是 tonemap 之前的線性 luminance），所以這層不會被 bloom 抓去糊成白斑。
const RIM_POWER = 5.5;   // 衰減要夠陡。3.2 時中心仍有可見疊加，被 bloom 一暈整顆球都蒙上藍霧
const RIM_INTENSITY = 0.32; // additive 是疊在陸地本身的亮度上，兩者相加才是 bloom 看到的值
// === 六角層（原型）===
//
// 把地表切成六角格，當作地圖的最小呈現單位，資料點疊在上面。
//
// 因為是底圖，它在任何縮放下都在。放大之後格子會脹大，處理方式是換更細的一級，
// 讓格子在螢幕上維持三十幾個像素，跟地圖圖磚的做法一樣。四級的格數各差四倍，
// 對角從 277 公里到 35 公里。
//
// 成本控制有兩層。一是幾何在瀏覽器裡現算，資料檔只有國碼，而且用到才載，沒放大
// 到那一級就不會付那筆錢。二是只建看得到的那些格子：相機貼近時畫面上只有球面的
// 一小塊，涵蓋 16 度時 level 8 也只要三千格，幾何從 63 MB 掉到 0.7 MB。
//
// 顏色沿用陸地色塊那一套，同一國的格子一律同色。格子比國家細，一旦讓「這一格亮著」
// 看起來像「這裡有一台中繼」，就是在畫一個資料裡並不存在的精度。Onionoo 只給到
// 國別，所以格子的位置不承載任何意義，只有顏色在講話。
const HEX_ON = new URLSearchParams(location.search).has('hex');
// 由粗到細。格數是 10 * 4^n + 2，中間沒有東西可以調。
const HEX_LEVELS = [5, 6, 7, 8];
// 每一級的格子對角有幾度。地球半徑 6371 公里，一度 111.19 公里。
const HEX_DIAG_DEG = { 5: 2.490, 6: 1.245, 7: 0.623, 8: 0.311, 9: 0.156, 10: 0.078, 11: 0.039, 12: 0.019 };
// 希望格子在螢幕上多大，以及換級前容許漂移到哪裡。
//
// 沒有這個容許範圍的話，每次縮放都可能換級，而換級要重建幾何，畫面會一直閃。
// 目前這一級還落在 14 到 64 px 之間就不動，超出去才挑最接近 30 px 的那一級。
const HEX_TARGET_PX = 30, HEX_MIN_PX = 14, HEX_MAX_PX = 64;
// 視野裁切要收多遠。
//
// coverDeg() 給的是「畫面短邊」涵蓋多少度，而要收的是畫面對角那一圈，兩者差很多：
// 1280×800 的視窗長短邊比 1.6，對角的半徑是短邊半徑的 1.887 倍。第一版直接拿
// 涵蓋度乘 0.75 當半徑，結果是畫面左右兩側整片沒有格子，只有正中間那一塊有。
const HEX_PAD = 1.15;     // 算完對角再留這個比例的餘裕，轉動時邊緣不會馬上開天窗
const HEX_SHRINK = 0.9;   // 格子往中心收多少。1 是完全貼合，收一點才有格縫
// 換級的交叉淡入淡出有多久。
//
// 沒有這一段的話換級就是一幀之內整片格子換一套大小，看起來是硬切。兩層疊著淡是
// 唯一不會在中間露出底圖的做法，代價是那 0.35 秒內畫兩份幾何。
const HEX_FADE_SEC = 0.35;
// 六角層的高度。
//
// 它是底圖，所有線層都要壓在它上面：海纜 1.003、國界 1.0036、OONI 的紅色 1.0045、
// 縣市界 1.005、海纜登陸點 1.007、再生能源 1.009、變電所與電廠 1.011、中繼點 1.012。
// 第一版放在 1.004，結果是貼近台灣時整片格子蓋掉縣市界與設施，畫面只剩蜂巢。
const HEX_LIFT = 1.0015;
// 六角層的色階起點是陸地本色，不是資料色階的低端。
//
// 資料色階的低端（#0d2c46）比陸地本色（#16334e）還暗，畫在底圖上是連續漸層看不
// 出來，但格子是一塊一塊蓋上去的，十幾台的國家會整片變成比周圍更暗的洞。而這一層
// 是底圖，蜂巢的結構要在任何地方都看得見，沒有中繼的國家也一樣。
//
// 所以低端固定用陸地本色，資料只往亮的那一端拉。台灣那 12 格跟隔壁沒有中繼的
// 島是同一個底色，德國那片才亮起來。
const HEX_LAND = [0x16, 0x33, 0x4e];
// 整片的不透明度。格子要讀得出邊界，所以壓得高一點，只留一點讓底下的海岸線透出來。
const HEX_ALPHA = 0.88;

// 局部高解析網格。
//
// 台灣是這個作品唯一做到縣市尺度的地區，六角格在那裡要細到公里級才跟得上已經在
// 圖上的 201 座變電所。全球的 level 11 是 4,190 萬格，瀏覽器算不動也裝不下，所以
// 那一塊改成局部細分：細分的時候就把離台灣太遠的面丟掉，格數降到四萬出頭，
// 實測 115 毫秒。
//
// 國碼也在前端判。國界與縣市界本來就已經載進來了，畫底圖與縣市界用的就是那兩份，
// 拿同樣的多邊形再判一次不必多一個資料檔。這樣等級可以用網址參數隨便調，不必為了
// 每一級各產一份。
//
// 局部那幾級接在全球的 8 後面，格子在螢幕上一樣維持三十幾個像素：
//
//   涵蓋 9 度   level 9   對角 17 公里   一座變電所的供電範圍
//   涵蓋 4 度   level 10  對角 8.7 公里  半個鄉鎮
//   涵蓋 2 度   level 11  對角 4.3 公里  一個行政區或一座科學園區
//
// 中心跟著視野走，不綁在台灣。原本寫死台灣的時候，在別的地方放大到底只剩全球的
// level 8，一格會脹到兩百多個像素。
//
// 半徑也跟著縮放算，不是固定值。這一級用在什麼距離是確定的，所以要收的範圍也是
// 確定的：level 11 落在涵蓋一度上下，對角半徑不到 1.6 度，收那麼大就夠。跟著算
// 反而比原本固定 3.6 度省，格數從四萬掉到八千。
//
// ?hex-fine=N 可以改最細到哪一級，12 是 2.2 公里，大約一個里。
const HEX_LOCAL_LEVELS = (() => {
  const q = new URLSearchParams(location.search);
  const v = parseInt(q.get('hex-fine') || q.get('hex-tw'), 10);
  const max = v >= 9 && v <= 12 ? v : 11;
  const out = [];
  for (let i = 9; i <= max; i++) out.push(i);
  return out;
})();
const HEX_LOCAL_COVER = 9;      // 畫面涵蓋度小於這個才輪到局部那幾級
const HEX_LOCAL_R_MAX = 5;      // 收再大格數會爆，level 11 半徑 5 度就是八萬格
const HEX_LOCAL_R_MIN = 0.6;
const HEX_LOCAL_KEEP = 4;       // 快取幾份。轉來轉去的時候不必每次重算
// key 是「等級加上量化過的中心」，因為中心現在會跟著視野走。
const hexLocalCache = new Map();

// 幾何在背景執行緒算。理由見 hexworker.js 的檔頭：level 8 的全球細分加對偶要
// 357 毫秒，在主執行緒上做就是滾輪滾到那一段畫面整個停住。
//
// worker 起不來（舊瀏覽器、被政策擋掉）就退回主執行緒同步算，會卡一下但畫得出來，
// 少一層的話這個原型就什麼都看不到了。
let hexWorker = null;               // null 還沒試、false 不能用、物件可用
let hexWorkerSeq = 0;
const hexWorkerJobs = new Map();

function hexWorkerGet() {
  if (hexWorker !== null) return hexWorker || null;
  try {
    hexWorker = new Worker(new URL('./hexworker.js', import.meta.url), { type: 'module' });
    hexWorker.onmessage = (e) => {
      const done = hexWorkerJobs.get(e.data && e.data.id);
      if (done) { hexWorkerJobs.delete(e.data.id); done(e.data); }
    };
    hexWorker.onerror = () => {
      console.warn('hexgrid: 背景執行緒起不來，改在主執行緒算，換級時會頓一下');
      hexWorker = false;
      for (const done of hexWorkerJobs.values()) done(null);
      hexWorkerJobs.clear();
    };
  } catch {
    hexWorker = false;
  }
  return hexWorker || null;
}

/** 丟一份工作給背景執行緒。沒有 worker 可用時回 null，呼叫端自己同步算。 */
function hexWorkerAsk(req) {
  const w = hexWorkerGet();
  if (!w) return null;
  return new Promise((resolve) => {
    const id = ++hexWorkerSeq;
    hexWorkerJobs.set(id, resolve);
    w.postMessage({ ...req, id });
  });
}

/** worker 傳回來的 typed array 重組成 dualCells 那個形狀。 */
function hexFromWorker(m) {
  return { centers: m.centers, nc: m.nc, ringOff: m.ringOff, ringIdx: m.ringIdx,
           faceCenters: m.faceCenters, level: m.level, local: m.local };
}
let hexJudgeBoxes = null;            // 各國的外接框，判國碼前先用它篩掉九成九
let HEX = null;                 // 目前畫出來的那一份
const hexCache = new Map();     // level → { dual, cc, codes }，建過就留著
let hexBusy = false;            // 正在載資料或建幾何，別再排一次
const hexCol = new THREE.Color();
const hexDir = new THREE.Vector3();
let hexFade = null;   // 正在淡出的上一份 { mesh, mat, geo, alpha, t }
let hexLastMs = 0;    // 上一次換級在主執行緒上花了多久，debug 面板會顯示

/**
 * 這個涵蓋度下該用哪一級。目前這一級還可以就不換，換級要重建幾何。
 *
 * 視野落在台灣那一塊的時候，候選多出 9 到 11 三級，那幾級是局部細分算出來的。
 */
function hexPickLevel(cover, canLocal) {
  const short = Math.min(innerWidth, innerHeight);
  const px = (lv) => HEX_DIAG_DEG[lv] / cover * short;
  const pool = canLocal ? HEX_LEVELS.concat(HEX_LOCAL_LEVELS) : HEX_LEVELS;
  if (HEX && pool.includes(HEX.level)) {
    const cur = px(HEX.level);
    if (cur >= HEX_MIN_PX && cur <= HEX_MAX_PX) return HEX.level;
  }
  let best = pool[0], bestErr = Infinity;
  for (const lv of pool) {
    const err = Math.abs(Math.log(px(lv) / HEX_TARGET_PX));
    if (err < bestErr) { bestErr = err; best = lv; }
  }
  return best;
}

/** 一個球面方向的經緯度。跟 llToVec 互為反函數。 */
function cellLatLonFromDir(v) {
  return [Math.asin(clamp(v.y, -1, 1)) * 180 / Math.PI,
          Math.atan2(-v.z, v.x) * 180 / Math.PI];
}

/** 除錯用：把一個球面方向印成經緯度。 */
const hexLL = (v) => {
  const lat = Math.asin(Math.max(-1, Math.min(1, v.y))) * 180 / Math.PI;
  const lon = Math.atan2(-v.z, v.x) * 180 / Math.PI;
  return `${lat.toFixed(1)}/${lon.toFixed(1)}`;
};

/** 球面上正對相機的那一點，在 globe 自己的座標系裡。 */
function hexViewDir() {
  hexDir.copy(camera.position);
  globe.updateMatrixWorld();
  globe.worldToLocal(hexDir);
  return hexDir.normalize();
}

/** 判國碼要用的外接框。worker 起不來時才用得到，那條路徑會在主執行緒上判。 */
function hexPrepJudge(world) {
  if (!hexJudgeBoxes) hexJudgeBoxes = judgeIndex(world, TWADMIN);
}

/** 這個涵蓋度下，局部網格要收多遠。判準跟全球那邊的裁切一樣，看畫面對角那一圈。 */
function hexLocalRadius(cover) {
  const aspect = Math.max(innerWidth, innerHeight) / Math.min(innerWidth, innerHeight);
  const r = cover * 0.5 * Math.sqrt(1 + aspect * aspect) * 1.25 + 0.3;
  return Math.max(HEX_LOCAL_R_MIN, Math.min(HEX_LOCAL_R_MAX, r));
}

/** 局部網格的某一份。中心量化過，轉來轉去的時候才不會每動一下就重算。 */
async function hexBuildLocal(level, lat, lon, radius) {
  // 量化到半徑的三分之一。同一塊區域內的微幅移動共用同一份，移出去才換。
  const q = Math.max(0.25, radius / 3);
  const key = `${level}:${Math.round(lat / q)}:${Math.round(lon / q)}:${Math.ceil(radius * 2)}`;
  const hit = hexLocalCache.get(key);
  if (hit) return hit;
  if (!hexJudgeBoxes) return null;
  const got = await (hexWorkerAsk({ kind: 'local', level, lat, lon, radius })
                     || Promise.resolve(null));
  let dual, cc, codes;
  if (got && got.ok) {
    dual = hexFromWorker(got);
    cc = got.cc;
    codes = got.codes;
  } else {
    // worker 不可用的退路。判幾萬格的國碼要幾百毫秒，主執行緒會明顯頓一下，
    // 但總比整層畫不出來好。
    dual = localCells(level, lat, lon, radius);
    if (!dual.nc) return null;
    const j = judgeCells(dual, hexJudgeBoxes);
    cc = j.cc;
    codes = j.codes;
  }
  if (!dual.nc) return null;
  const dir = new THREE.Vector3();
  llToVec(lat, lon, 1, dir);
  const rec = { dual, cc, codes, level, local: true, at: [lat, lon], radius, dir };
  // 留最近幾份就好。Map 的迭代是插入順序，最舊的排在最前面。
  hexLocalCache.set(key, rec);
  while (hexLocalCache.size > HEX_LOCAL_KEEP) {
    hexLocalCache.delete(hexLocalCache.keys().next().value);
  }
  return rec;
}

/** 這個涵蓋度下局部那幾級進不進得了候選。現在不綁位置，夠近就行。 */
function hexNearLocal(cover) {
  return cover <= HEX_LOCAL_COVER && HEX_LOCAL_LEVELS.length > 0;
}

/** 某一級的資料。載過就留著，沒用到的等級完全不會付代價。 */
async function hexLoadLevel(lv) {
  if (hexCache.has(lv)) return hexCache.get(lv);
  const data = await getJSON(`./hexgrid-${lv}.json`).catch(() => null);
  if (!data || !data.cc) return null;
  const got = await (hexWorkerAsk({ kind: 'global', level: lv }) || Promise.resolve(null));
  const dual = got && got.ok ? hexFromWorker(got) : dualCells(lv);
  // 幾何在這邊算，國碼在資料檔裡，兩邊的頂點順序錯開一格，結果就是每一格都有
  // 顏色但顏色屬於別的國家，而畫面看起來完全正常。對不上就整級不用。
  if (!verifyOrder(dual, data.probe)) {
    console.warn(`hexgrid: level ${lv} 的幾何順序與資料檔對不上，這一級不畫`);
    return null;
  }
  const rec = { dual, cc: decodeCC(data.cc), codes: data.codes, level: lv };
  hexCache.set(lv, rec);
  return rec;
}

/** 建一份新的六角層幾何，換掉舊的。 */
function hexBuildMesh(rec, dir, radiusDeg) {
  // 局部與全球同一條路徑。局部那份的格子本來就只有台灣附近那一塊，
  // 裁切半徑開到 180 度也不會多收東西。
  const isLocal = !!rec.local;
  const cells = cellsNear(rec.dual, dir.x, dir.y, dir.z,
                          isLocal ? 180 : radiusDeg, (i) => rec.cc[i] !== 0);
  const old = HEX;
  if (!cells.length) {
    if (old) { globe.remove(old.mesh); old.geo.dispose(); old.mat.dispose(); }
    HEX = null;
    return;
  }
  const t0 = performance.now();
  const g = cellGeometry(rec.dual, cells, R * HEX_LIFT, HEX_SHRINK);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(g.position, 3));
  geo.setAttribute('normal', new THREE.BufferAttribute(g.normal, 3));
  // 頂點色帶 alpha，低值的格子半透明，底下的陸地與 OONI 的紅色漸層仍然讀得到
  const colors = new Float32Array(g.position.length / 3 * 4);
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 4));
  geo.setIndex(new THREE.BufferAttribute(g.index, 1));
  // 用 Standard 不用 Basic，材質跟陸地同一種，日夜分界才會一起走。
  const mat = new THREE.MeshStandardNodeMaterial({ roughness: 1, metalness: 0, transparent: true, depthWrite: false });
  const ca = attribute('color');
  mat.colorNode = ca.xyz;
  // 夜半球留一份自發光。純靠光照的話，背著太陽那一面會沉到全黑，格縫露出來的
  // 陸地貼圖比它亮，整片看起來像挖了一堆洞。
  mat.emissiveNode = ca.xyz.mul(0.3);
  // 每一份有自己的 alpha，換級時兩份各走各的曲線交叉淡入淡出
  const alpha = uniform(hexFadeReady() ? 0 : 1);
  mat.opacityNode = ca.w.mul(alpha);
  const mesh = new THREE.Mesh(geo, mat);
  // 最先畫。高度壓得比所有線層低還不夠，透明物件之間是照 renderOrder 再照距離排的，
  // 排在後面的話它會蓋掉已經畫好的國界與縣市界。負數保證它在那些線之前。
  // 淡出中的那一份再低一階，兩層疊著的時候新的要畫在舊的上面。
  mesh.renderOrder = -1;
  addToGlobe(mesh, SEQ.hex);
  HEX = { mesh, mat, geo, colors, cells, level: rec.level, rec, local: isLocal, alpha,
          cellCC: cells.map((i) => rec.cc[i]), faceCell: g.faceCell,
          vertStart: g.vertStart, vertCount: g.vertCount,
          dir: dir.clone(), radiusDeg };
  hexPaint(MODE);
  hexShowScale(rec.level);
  // 主執行緒在換級上實際花掉的時間。重的那一段（細分與取對偶）在 worker 裡，
  // 這裡剩下的是裁切、建 BufferGeometry 與上色。
  hexLastMs = performance.now() - t0;
  // 舊的接手去淡出，新的從透明淡進來。上一輪還沒淡完的直接收掉，
  // 連續縮放的時候同時最多兩份，不會愈疊愈多。
  if (old) {
    hexDropFade();
    old.mesh.renderOrder = -2;
    hexFade = { mesh: old.mesh, mat: old.mat, geo: old.geo, alpha: old.alpha, t: 0 };
  }
}

/** 有沒有東西可以交叉淡出。第一份是直接出現的，沒有前一份可以接。 */
function hexFadeReady() { return !!HEX; }

/** 收掉正在淡出的那一份。 */
function hexDropFade() {
  if (!hexFade) return;
  globe.remove(hexFade.mesh);
  hexFade.geo.dispose();
  hexFade.mat.dispose();
  hexFade = null;
}

/**
 * 推進交叉淡入淡出。
 *
 * 兩層的 alpha 不能單純一個升一個降，那樣中間會合出比兩端都低的透明度，換級的
 * 瞬間整片格子會先淡一下再回來，看起來像閃了一下。這裡讓舊的照
 * a_old = 1 - (1 - A) / (1 - A * t) 走，合成之後 1 - (1 - a_new)(1 - a_old) 剛好
 * 恆等於 A，全程看不出中間有兩層。
 */
function hexStepFade(dt) {
  if (!hexFade || !HEX) return;
  hexFade.t += dt / HEX_FADE_SEC;
  const t = Math.min(1, hexFade.t);
  HEX.alpha.value = t;
  if (t >= 1) { hexDropFade(); return; }
  const A = HEX_ALPHA;
  hexFade.alpha.value = (1 - (1 - A) / (1 - A * t)) / A;
}

/** 相機動過之後看要不要重建。換級、轉到別的地方、縮放幅度夠大時才重建。 */
async function hexRefresh() {
  if (!HEX_ON || hexBusy) return;
  const cover = coverDeg();
  const dir = hexViewDir();
  const lv = hexPickLevel(cover, hexNearLocal(cover));
  const aspect = Math.max(innerWidth, innerHeight) / Math.min(innerWidth, innerHeight);
  const radius = Math.min(180, cover * 0.5 * Math.sqrt(1 + aspect * aspect) * HEX_PAD + 2);
  // 局部那幾級的中心跟著視野走，所以一樣要看轉了多遠。轉出已收範圍的四成就換一份。
  if (HEX && HEX.level === lv && HEX.local) {
    const moved = Math.acos(clamp(HEX.rec.dir.dot(dir), -1, 1)) * 180 / Math.PI;
    if (moved < HEX.rec.radius * 0.4) return;
  }
  if (HEX && HEX.level === lv && !HEX.local) {
    const moved = Math.acos(clamp(HEX.dir.dot(dir), -1, 1)) * 180 / Math.PI;
    // 轉動不到已收範圍的四分之一、縮放幅度不到三成，就沿用現在這一份
    if (moved < HEX.radiusDeg * 0.25 && Math.abs(Math.log(radius / HEX.radiusDeg)) < 0.3) return;
  }
  hexBusy = true;
  try {
    // 9 以上是台灣那一塊的局部網格，現場細分，不必多一個資料檔
    const ll = cellLatLonFromDir(dir);
    const rec = lv >= 9
      ? await hexBuildLocal(lv, ll[0], ll[1], hexLocalRadius(cover))
      : await hexLoadLevel(lv);
    if (rec) hexBuildMesh(rec, dir, radius);
  } finally {
    hexBusy = false;
  }
}

// 每一級的格子對角有幾公里。地球半徑 6371，一格是正六角形，面積 4πR²/格數。
const HEX_KM = { 5: 277, 6: 139, 7: 69, 8: 35, 9: 17, 10: 8.7, 11: 4.3, 12: 2.2 };

/** 面板上那行「現在一格代表多大」。換級的時候跟著換。 */
function hexShowScale(level) {
  const el = $('hex-scale');
  if (!el) return;
  el.innerHTML = S('hexScale', { name: S(`hexScale${level}`), km: HEX_KM[level] || '?' });
  el.hidden = false;
}

/** 依目前的指標重新上色。色階跟陸地色塊共用 glowMix，兩層不會各走各的。 */
function hexPaint(mode) {
  if (!HEX) return;
  const values = modeValues(mode);
  const ramp = modeRamp(mode);
  let max = 1;
  for (const v of values.values()) if (v > max) max = v;
  const { colors, cellCC, vertStart, vertCount, rec } = HEX;
  // 亮端取這個指標的色階高點，低端一律是陸地本色，中間走跟色塊同一條冪次曲線
  const hi = [parseInt(ramp.hi.slice(1, 3), 16), parseInt(ramp.hi.slice(3, 5), 16), parseInt(ramp.hi.slice(5, 7), 16)];
  for (let ci = 0; ci < cellCC.length; ci++) {
    const n = values.get(rec.codes[cellCC[ci] - 1]) || 0;
    const t = n ? Math.pow(n / max, GLOW_EXP) : 0;
    // 頂點色是線性空間的，底圖那邊由貼圖的 colorSpace 自動處理，這裡要自己轉。
    // 少了這一步整層會亮一階，跟底下的色塊對不起來。
    hexCol.setRGB((HEX_LAND[0] + (hi[0] - HEX_LAND[0]) * t) / 255,
                  (HEX_LAND[1] + (hi[1] - HEX_LAND[1]) * t) / 255,
                  (HEX_LAND[2] + (hi[2] - HEX_LAND[2]) * t) / 255).convertSRGBToLinear();
    const s = vertStart[ci], e = s + vertCount[ci];
    for (let v = s; v < e; v++) {
      colors[v * 4] = hexCol.r; colors[v * 4 + 1] = hexCol.g; colors[v * 4 + 2] = hexCol.b;
      colors[v * 4 + 3] = HEX_ALPHA;
    }
  }
  HEX.geo.attributes.color.needsUpdate = true;
}

// 點到哪一格。回傳國碼，沒中回 null。
//
// 用 raycast 不自己算球面反查：Goldberg 的格子沒有解析的反函數，要自己做就得另外
// 建一張查表。視野裁切之後 mesh 上通常只有幾千到兩萬個三角形，一次點擊幾毫秒。
const hexRay = new THREE.Raycaster();
const hexPt = new THREE.Vector2();
function pickHexCC(sx, sy) {
  if (!HEX || !HEX.mesh.visible || HEX.alpha.value < 0.3) return null;
  hexPt.set(sx / innerWidth * 2 - 1, -(sy / innerHeight * 2 - 1));
  hexRay.setFromCamera(hexPt, camera);
  const hit = hexRay.intersectObject(HEX.mesh, false)[0];
  if (!hit || hit.faceIndex === undefined) return null;
  const ci = HEX.faceCell[hit.faceIndex];
  return HEX.rec.codes[HEX.cellCC[ci] - 1] || null;
}

function buildAtmosphere() {
  const mat = new THREE.MeshBasicNodeMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
  });
  const viewDir = cameraPosition.sub(positionWorld).normalize();
  const rim = oneMinus(saturate(dot(normalWorld, viewDir))).pow(RIM_POWER);
  mat.colorNode = vec3(0x6f / 255, 0xc0 / 255, 0xee / 255); // 沿用海岸線的藍，跟現有冷色系一致
  // 貼近地表時淡出。殼在 R*1.045，相機低於那個高度會鑽進去，從裡面看邊緣輝光
  // 會變成整片糊在鏡頭上的藍霧。真實世界從十公里高空也看不到地球的邊緣輝光。
  mat.opacityNode = rim.mul(RIM_INTENSITY).mul(oneMinus(deepU));
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(R * 1.045, 48, 32), mat);
  // 這幾層透明物件都以地球球心為中心，包圍球中心到相機的距離幾乎打平，
  // 預設排序會不穩定（哪層蓋在哪層可能逐幀跳動），所以明確指定順序。
  mesh.renderOrder = 50;
  addToGlobe(mesh, SEQ.atmosphere);
}

// 極光。兩極各一條環狀簾幕，貼著地表往外飄起。
//
// 緯度挑 68 度是有理由的：中繼最北的幾個國家質心都在這條線以南（挪威 61、芬蘭 64、
// 冰島 64.9），簾幕落在它們北邊，不會蓋到任何國家的陸地亮度。
//
// 條紋用純數學雜訊（mx_fractal_noise_float）算，不吃任何貼圖，飄動靠把時鐘加進取樣
// 座標。刻意不動頂點（沒用 positionNode），一來省成本，二來那條路徑在這個專案沒驗證過。
const AUR_LAT = 68;      // 簾幕所在緯度
const AUR_HEIGHT = 0.16; // 簾幕頂端離地高度，佔地球半徑的比例。真實極光約 2-5%，這裡誇大才看得見
const AUR_INTENSITY = 2.0;
function buildAurora() {
  const segU = 168, segV = 8;
  const pos = [], uvs = [], idx = [];
  const v = new THREE.Vector3();
  const band = (sign) => {
    const base = pos.length / 3;
    for (let iu = 0; iu <= segU; iu++) {
      const lon = -180 + 360 * iu / segU;
      for (let iv = 0; iv <= segV; iv++) {
        const t = iv / segV;                       // 0 貼地、1 頂端
        llToVec(sign * AUR_LAT, lon, R * (1.012 + AUR_HEIGHT * t * t), v);
        pos.push(v.x, v.y, v.z);
        // 南北兩條帶的 u 差一個大位移，雜訊相位才不會左右對稱
        uvs.push(iu / segU + (sign > 0 ? 0 : 37.5), t);
      }
    }
    const stride = segV + 1;
    for (let iu = 0; iu < segU; iu++) {
      for (let iv = 0; iv < segV; iv++) {
        const a = base + iu * stride + iv, b = a + stride;
        idx.push(a, b, a + 1, b, b + 1, a + 1);
      }
    }
  };
  band(1);
  band(-1);
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  g.setIndex(idx);

  const mat = new THREE.MeshBasicNodeMaterial({
    transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending,
  });
  const u = uv().x, vv = uv().y;
  const drift = clockT.mul(0.03);
  // 兩層雜訊：低頻給大塊的明暗起伏，高頻給直條紋理，兩者反向漂移才不像整片在平移
  const n1 = mx_fractal_noise_float(vec3(u.mul(5).add(drift), vv.mul(2), clockT.mul(0.02)), 3, 2.0, 0.55);
  const n2 = mx_fractal_noise_float(vec3(u.mul(17).sub(drift.mul(1.7)), vv.mul(5), 0), 2, 2.0, 0.5);
  const streak = smoothstep(0.18, 0.85, n1.mul(0.7).add(n2.mul(0.3)));
  const footFade = smoothstep(0.0, 0.22, vv);            // 貼地那端漸入，不要憑空冒出來
  const tipFade = oneMinus(smoothstep(0.5, 1.0, vv));    // 頂端散掉
  // 綠佔大部分，紫只在最頂端。從赤道視角看，簾幕底部被地球擋住，線性漸層會讓露出來的
  // 那截幾乎全是紫的，看起來不像極光。用次方讓綠色一路撐到高處。
  mat.colorNode = mix(vec3(0.10, 0.95, 0.55), vec3(0.55, 0.30, 0.95), vv.pow(2.6).clamp(0, 1));
  // 簾幕頂端到 R*1.172，鏡頭壓低之後會橫在畫面上，跟著 deepU 淡出
  mat.opacityNode = streak.mul(footFade).mul(tipFade).mul(AUR_INTENSITY).mul(oneMinus(deepU));
  const mesh = new THREE.Mesh(g, mat);
  mesh.renderOrder = 40; // 這幾層同心透明物件的預設排序不穩定，明確指定
  addToGlobe(mesh, SEQ.aurora);
}

// 畫面右下的訊息串。新的一則從底下進來，把舊的往上頂。
//
// 這是通用的，任何想在畫面上講一句話的功能都可以呼叫，不限三跳路徑。所以這裡不碰
// 任何跟電路有關的東西，只管排版與生命週期。
//
// 上限壓在 FEED_MAX。三跳每一兩秒就生一條，不設限的話高樓會蓋到畫面外。滿了就把最舊
// 的那則（DOM 上的第一個）提前收掉。
const FEED_MAX = 6;      // 安全上限。正常退場靠各自的到期時間，這只是防呆
const FEED_TTL = 25;     // 一則活多久，單位是「動畫秒」不是真實秒，見下方說明
const FEED_OUT = 450;    // 淡出動畫的長度，要跟 CSS 的 transition 對得上

// 到期時間用動畫時鐘算，不用 setTimeout。
//
// 三跳路徑的節奏由 animate 的模擬時間驅動，而 dt 夾在 0.05 秒，幀率低於 20 時模擬時間
// 會落後真實時間。用 setTimeout 的話兩個時鐘會分家：實測 headless 只有 2.5 fps，模擬
// 時間只跑真實時間的 0.13 倍，十秒一條變成七十幾秒一條，而 45 秒的真實時間 ttl 早就
// 到期，畫面上永遠只剩一則。改用同一個時鐘之後，不論裝置快慢，「幾條之內會消失」
// 這件事都成立。
//
// 代價是分頁切到背景時 rAF 停掉、時鐘也跟著停，回來時那幾則還在。那反而是想要的：
// 使用者沒看到的那段時間不該算進壽命裡。
const feedItems = [];

function notify(html, ttl = FEED_TTL) {
  const box = $('feed');
  if (!box) return null;
  const el = document.createElement('div');
  el.className = 'feed-item';
  el.innerHTML = html;
  box.appendChild(el);
  // 先進 DOM 再加 class，讓瀏覽器有一幀的機會套用起始狀態，否則沒有過場直接就位
  requestAnimationFrame(() => el.classList.add('in'));
  const drop = () => {
    if (!el.isConnected) return;
    el.classList.remove('in');
    el.classList.add('out');
    setTimeout(() => el.remove(), FEED_OUT);
  };
  el._drop = drop;
  feedItems.push({ el, dieAt: clockT.value + ttl });
  // 超額的先收。drop 是延遲移除，收的當下 DOM 還在，所以要照索引取而不是反覆讀
  // firstElementChild，否則同一則會被拿到很多次。
  const kids = [...box.children];
  for (let i = 0; i < kids.length - FEED_MAX; i++) {
    if (kids[i]._drop) kids[i]._drop(); else kids[i].remove();
  }
  return el;
}

// 每幀掃一次到期的。由 animate 呼叫，跟 clockT 同步。
function updateFeed() {
  for (let i = feedItems.length - 1; i >= 0; i--) {
    const it = feedItems[i];
    if (!it.el.isConnected) { feedItems.splice(i, 1); continue; }
    if (clockT.value >= it.dieAt) { it.el._drop(); feedItems.splice(i, 1); }
  }
}

// Tor 的三跳路徑。偶爾畫一條從 guard 經 middle 到 exit 的弧線，讓「訊息被轉了三手」
// 這件事看得見。
//
// 端點是真實的中繼位置（直接從 dotGroups 挑），所以哪個國家常被選中會自然反映真實的
// 中繼分布。但三點的組合本身不是真實電路：Tor 選路徑要看子網、家族、頻寬權重，這裡
// 完全沒有模擬，飛行節奏也不對應真實電路約十分鐘的輪替。畫面上必須一直掛著「示意」
// 兩個字，不能只寫在面板裡，因為動畫短暫又吸睛，沒人會在那幾秒去翻長篇說明。
const CIRC_N = 1;          // 同時只畫一條
const CIRC_FLY = 3.4;      // 一條飛完幾秒
const CIRC_FADE = 1.1;     // 飛完之後淡出
// 下一條的間隔，隨機取樣。固定週期會變成節拍器，所以取區間不取定值。
//
// 一條的生命是 FLY + FADE = 4.5 秒，加上這段間隔就是整個週期。取 4 到 7 秒，
// 週期落在 8.5 到 11.5 秒，平均 10 秒一條。
//
// 早先是 N=3、gap[0.9,2.8]，平均同時兩條、空場 0%，畫面上幾乎一直有東西在飛。
// 那個密度會讓弧線變成背景動態，而不是「偶爾轉了三手」的一次示範。改成一次一條、
// 十秒一次之後，每一條都看得完整，中間的空檔也讓中繼點與海面自己被看見。
const CIRC_GAP = [4.0, 7.0];
const CIRC_SEG = 96;       // 每條路徑的取樣點數
// 三跳的角色色各自放大到這個線性亮度。這個值對齊原本那條近白光點的 luminance（0.95），
// 換色之後光點的存在感不變，也還在 bloom 門檻（0.72）之上。
//
// 一開始是把角色色往白色混，那是錯的：ACES tonemap 對高亮度本來就會往白色壓，再混白
// 等於壓兩次。實測混白 0.45 之後三個顏色變成 #d4e6dc、#d1dee7、#ebe1d3，三個淡灰白，
// 畫面上就是一條白線，等於沒上色。改成乘倍率，通道比例不變，色相就留得住。
//
// 逐色正規化而不是一律乘同一個倍率，是因為三個角色色本身的亮度差很多（guard 0.51、
// middle 0.31、exit 0.54）。乘同一個數的話 middle 那一段會明顯比兩端暗，看起來像瑕疵。
const CIRC_LUM = 0.95;
const circuits = [];

// 從某個角色的點裡隨機挑一個。guard 收 role 1 與 3，exit 收 2 與 3，both 兩邊都算。
function pickRelay(roles) {
  const pool = dotGroups.filter((g) => roles.includes(g.mesh.userData.role) && g.list.length);
  if (!pool.length) return null;
  const g = pool[(Math.random() * pool.length) | 0];
  return g.list[(Math.random() * g.list.length) | 0];
}

// 兩點之間的大圓弧，中段往外抬起來，看起來才像飛過去而不是貼著地面爬。
// 抬多高看兩點的角距離，繞半個地球的那種要抬得比鄰國之間的高。
function arcInto(a, b, out, from, count) {
  const va = new THREE.Vector3(a.x, a.y, a.z).normalize();
  const vb = new THREE.Vector3(b.x, b.y, b.z).normalize();
  const ang = Math.max(1e-4, va.angleTo(vb));
  const sin = Math.sin(ang);
  const lift = R * (0.04 + 0.16 * (ang / Math.PI));
  const v = new THREE.Vector3();
  for (let i = 0; i < count; i++) {
    const t = i / (count - 1);
    const w1 = Math.sin((1 - t) * ang) / sin, w2 = Math.sin(t * ang) / sin;
    v.copy(va).multiplyScalar(w1).addScaledVector(vb, w2).normalize()
      .multiplyScalar(R * 1.014 + lift * Math.sin(t * Math.PI));
    out[(from + i) * 3] = v.x;
    out[(from + i) * 3 + 1] = v.y;
    out[(from + i) * 3 + 2] = v.z;
  }
}

function buildCircuits() {
  for (let i = 0; i < CIRC_N; i++) {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(CIRC_SEG * 3), 3));
    const u = new Float32Array(CIRC_SEG);
    for (let k = 0; k < CIRC_SEG; k++) u[k] = k / (CIRC_SEG - 1);
    geo.setAttribute('aU', new THREE.BufferAttribute(u, 1));
    geo.setDrawRange(0, 0); // 閒置時不畫

    // 這是全新材質，opacityNode 沒有跟任何既有邏輯衝突（中繼點那邊不能碰是因為
    // animate() 每幀在寫 .opacity，這裡沒有那回事）。
    const mat = new THREE.LineBasicNodeMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    });
    const uHead = uniform(0), uAlpha = uniform(0);
    const au = attribute('aU', 'float');
    const TRAIL = 0.18;
    // d 是「頭部已經走過這一點多遠」。負的代表還沒掃到，要完全不畫。
    // 早先寫成 clamp(0,1) 是錯的：負值被夾成 0，反而算出最亮，整條弧會一起亮起來，
    // 看起來像一條靜態的線而不是跑動的光點。
    const d = uHead.sub(au);
    const head = smoothstep(-0.012, 0.0, d);              // 頭部前方乾淨切掉
    const tail = oneMinus(d.div(TRAIL).clamp(0, 1));      // 往後線性衰減
    const bright = head.mul(tail).pow(1.6);
    // 沿著弧線把三跳的角色色接起來：起點 guard、中點 middle、終點 exit，跟右下角
    // 訊息串那三個國碼用同一組色。同一條電路在畫面上與文字上講的是同一件事。
    //
    // 這裡原本刻意避開四個角色色（怕跟中繼點混淆），現在反過來用是因為訊息串已經先用
    // 這組色標了三跳，兩邊不一致才是真的會搞混。弧線是會動的線、中繼點是靜止的點，
    // 形態本來就分得開。警示紅仍然不碰。
    //
    // 純角色色轉線性之後 luminance 只有 0.31 到 0.54，低於 bloom 的 0.72 門檻，直接用
    // 會讓光點失去現在的亮度。往白色靠一點把亮度拉回門檻附近，色相仍然讀得出來。
    // THREE.Color 會把 sRGB 的色碼轉成線性工作空間，這裡的 r/g/b 已經是線性值
    const hop = (hex) => {
      const c = new THREE.Color(hex);
      const l = 0.2126 * c.r + 0.7152 * c.g + 0.0722 * c.b;
      const k = CIRC_LUM / Math.max(l, 1e-4);
      return vec3(c.r * k, c.g * k, c.b * k);
    };
    // au 是 0 到 1 的弧長比例，0.5 正好是中點那一跳（arcInto 前後各鋪一半）
    mat.colorNode = mix(
      mix(hop(COL.guard), hop(COL.mid), au.mul(2).clamp(0, 1)),
      hop(COL.exit), au.sub(0.5).mul(2).clamp(0, 1));
    // 弧線最高拱到 R*1.2，地圖視角下只會從頭頂掃過去擋畫面，一起淡出
    mat.opacityNode = bright.mul(uAlpha).mul(oneMinus(deepU));

    const line = new THREE.Line(geo, mat);
    line.frustumCulled = false;
    line.renderOrder = 45;
    addToGlobe(line, SEQ.circuits);
    circuits.push({
      line, geo, uHead, uAlpha,
      state: 'wait', t: 0,
      // 開場錯開，免得三條同時起跑看起來像同一個動作。間隔縮短後這個錯開也要跟著縮，
      // 不然第三條要等太久才第一次出現。
      wait: CIRC_GAP[0] + Math.random() * (CIRC_GAP[1] - CIRC_GAP[0]) + i * 1.2,
    });
  }
}

// 挑三個端點，把兩段弧接成一條連續的線。挑不到就這輪跳過。
// 三跳的國碼依角色上色，沿用中繼點那組色。這樣一行字同時講了走哪三國與誰是哪一跳，
// 不必再多寫一行解釋。「示意」兩個字要留著，這條路徑不是真實電路。
function hopsHTML(g, m, e) {
  const cell = (n, col) => `<span class="hop" style="color:${roleHex(col)}">${(n.cc || '??').toUpperCase()}</span>`;
  const sep = '<span class="sep">→</span>';
  return `${S('circTag')}　${cell(g, 1)}${sep}${cell(m, 0)}${sep}${cell(e, 2)}`;
}

function spawnCircuit(c) {
  const g = pickRelay([1, 3]);   // guard
  const m = pickRelay([0]);      // middle
  const e = pickRelay([2, 3]);   // exit
  if (!g || !m || !e) return false;
  // 訊息刻意活得比弧線久。一次只畫一條的話，訊息跟著弧線收掉就永遠只有一則，
  // 右下角那疊「蓋高樓」的效果會整個消失。這一區的定位是最近幾條路徑的紀錄，
  // 不是當下狀態的鏡子。
  //
  // 用預設的 FEED_TTL（38 動畫秒）。十秒一條的節奏下畫面上會維持三到四則，
  // 每一則都是自己到期淡出，不是被新的擠掉。
  notify(hopsHTML(g, m, e));
  const pos = c.geo.attributes.position.array;
  const half = CIRC_SEG >> 1;
  arcInto(g, m, pos, 0, half);
  arcInto(m, e, pos, half, CIRC_SEG - half);
  c.geo.attributes.position.needsUpdate = true;
  c.geo.setDrawRange(0, CIRC_SEG);
  return true;
}

function updateCircuits(dt) {
  if (!circuits.length) return;
  for (const c of circuits) {
    c.t += dt;
    if (c.state === 'wait') {
      if (c.t >= c.wait) {
        c.t = 0;
        c.state = spawnCircuit(c) ? 'fly' : 'wait';
        if (c.state === 'wait') c.wait = 2;
      }
    } else if (c.state === 'fly') {
      const p = c.t / CIRC_FLY;
      c.uHead.value = p;
      c.uAlpha.value = Math.min(1, c.t / 0.35); // 起手淡入，不要憑空出現
      if (p >= 1) { c.state = 'fade'; c.t = 0; }
    } else {
      // 淡出時讓頭部繼續往前跑一小段，尾巴才會自己收掉，不是整條一起消失
      c.uHead.value = 1 + c.t / CIRC_FADE * 0.2;
      c.uAlpha.value = Math.max(0, 1 - c.t / CIRC_FADE);
      if (c.t >= CIRC_FADE) {
        c.state = 'wait'; c.t = 0;
        c.uAlpha.value = 0;
        c.geo.setDrawRange(0, 0);
        c.wait = CIRC_GAP[0] + Math.random() * (CIRC_GAP[1] - CIRC_GAP[0]);
      }
    }
  }
}

// 連到台灣的海纜障礙。跟 OONI 與斷網事件並列，都是「網路怎麼壞掉」的不同面向，
// 差別在這一份是實體基礎建設而不是政策或封鎖。
//
// 沒有畫在地球上，只在面板裡列。公告給的位置是「距某地約 N 公里」，有距離沒有方位，
// 真正的斷點在那個地點周圍的一圈上而不是一個點。畫成點會讓人以為我們知道得比實際多，
// 畫成圈又會蓋掉一大片海面，而且 0.6 公里那筆畫出來根本看不到。
//
// 資料檔沒有的時候連標題一起收掉，跟 fillShutdowns 同一個做法。
function fillSeacable() {
  const box = $('stat-seacable');
  const lbl = $('lbl-seacable');
  const note = $('seacable-note');
  const cr = $('credit-seacable');
  const list = SEACABLE && SEACABLE.faults;
  if (!box || !list || !list.length) {
    if (lbl) lbl.hidden = true;
    if (note) note.hidden = true;
    // 來源聲明也要收。留著會變成一段說「資料來自數位發展部」卻沒有那份資料的敘述。
    if (cr) cr.hidden = true;
    return;
  }
  box.innerHTML = list.map((f) => {
    const where = f.where
      ? S('scFrom', { from: f.where.from, km: f.where.km })
      : S('scNoWhere');
    const sub = [
      f.fix ? S('scFix', { d: f.fix }) : '',
      // 優先用英文簡稱。中文全名在簡中與英文版會夾一段繁體，對照表對不到才退回原名。
      (() => { const a = (f.altAbbr && f.altAbbr.length ? f.altAbbr : f.alt) || [];
        return a.length ? S('scAlt', { list: a.join(S('listSep')) }) : ''; })(),
    ].filter(Boolean).join('　');
    return `<div class="sc-row"><div class="sc-top">`
      + `<span class="sc-ab">${esc(f.abbr || f.name)}</span>`
      + `<span class="sc-loc">${where}</span>`
      + `<span class="sc-st">${f.start ? S('scStart', { d: f.start }) : ''}</span></div>`
      + (sub ? `<div class="sc-sub">${sub}</div>` : '') + `</div>`;
  }).join('');
  if (note) note.innerHTML = S('noteSeacable');
}

// 台灣那幾層的疊放順序明確指定，不要靠 three.js 的內部排序。
//
// 這幾個都是 InstancedMesh，位置寫在 instanceMatrix 裡，mesh 本身留在原點。透明物件
// 排序看的是 geometry 的 bounding sphere 中心，於是四層算出來的深度全都一樣，只好
// 退回比較物件 id，也就是「誰先建出來誰先畫」。那不是我們想表達的關係。
//
// 由下而上：變電所、再生能源場址、電廠、登陸點。跟各層的離地半徑同序。電廠要壓在
// 場址之上，因為有幾座太陽能就座落在大電廠的廠區裡，大的畫在上面比較讀得出來。
// 都排在極光（40）與電路（45）之下，那兩層是全球尺度的效果，不該被台灣的點蓋掉。
//
// 實際的數字宣告在 layers.js，跟各層的離地半徑放在一起。兩者要同序，分開寫的話
// 改了一邊忘了另一邊，症狀是某一層莫名其妙被蓋住，而畫面看起來完全正常。
const RO_SUB = RO.sub, RO_RENEW = RO.renew, RO_PLANT = RO.plant, RO_LANDING = RO.landing;

// 台灣的海纜登陸點。跟其他圖層不同，這一份是自建的，資料來源逐筆記在
// tools/data/tw_landing.toml，產生器是 tools/gen_tw_landing.py。
//
// 精度差很多，而且那個差別本身就是資訊。頭城與枋山是 OSM 明確標註的海纜站建物，
// 而且有海纜線段端點在數十公尺內佐證。東引、南竿只查得到鄉鎮級地名，座標是取
// 鄉鎮中心。畫成一模一樣的點會讓人以為我們對每一筆的把握都相同，所以標記大小
// 與亮度都照精度分級，面板上也直接把精度標出來。
//
// 資料檔沒有的時候整段收掉，跟 fillSeacable 同一個做法。
let landingMesh = null, lastLandingK = 1;
const LP_PREC = {
  '站址':   { key: 'lpAt',       size: 0.018, alpha: 1.00 },
  '設施':   { key: 'lpFacility', size: 0.022, alpha: 0.72 },
  '端點':   { key: 'lpEnd',      size: 0.022, alpha: 0.72 },
  '里':     { key: 'lpVillage',  size: 0.028, alpha: 0.52 },
  '鄉鎮':   { key: 'lpTown',     size: 0.034, alpha: 0.42 },
};

function fillLanding() {
  const box = $('stat-landing');
  const lbl = $('lbl-landing');
  const note = $('landing-note');
  const cr = $('credit-landing');
  const list = LANDING && LANDING.points;
  if (!box || !list || !list.length) {
    if (lbl) lbl.hidden = true;
    if (note) note.hidden = true;
    if (cr) cr.hidden = true;
    return;
  }
  // 精度高的排前面，讀者先看到最可靠的那幾筆
  const order = Object.keys(LP_PREC);
  const rows = list.slice().sort((a, b) => order.indexOf(a.precision) - order.indexOf(b.precision));
  box.innerHTML = rows.map((p) => {
    const meta = LP_PREC[p.precision];
    const prec = meta ? S(meta.key) : p.precision;
    // LANG 的三個值是 zh-TW、zh-cn、en，簡中那個是小寫，別寫成 zh-CN。
    // 三語形式都在資料裡，這份是自建的，沒有理由讓英文版夾一段繁體。
    const nm = LANG === 'en' ? p.en : (LANG === 'zh-cn' ? p.zhCn : p.zh);
    const ad = LANG === 'en' ? p.adminEn : (LANG === 'zh-cn' ? p.adminZhCn : p.admin);
    const cb = p.cables && p.cables.length
      ? `<span class="lp-cb">${esc(p.cables.join(S('listSep')))}</span>`
      : `<span class="lp-cb none">${S('lpNoCable')}</span>`;
    return `<div class="lp-row"><div class="lp-top">`
      + `<span class="lp-nm">${esc(nm)}</span>`
      + `<span class="lp-ad">${esc(ad)}</span>`
      + `<span class="lp-pr" data-p="${esc(p.precision)}">${esc(prec)}</span></div>`
      + `<div class="lp-sub">${cb}</div></div>`;
  }).join('');
  if (note) note.innerHTML = S('noteLanding');
}

// 標記畫成一顆顆小球，半徑照精度放大。精度低的畫得大而暗，看起來就像一片模糊的
// 範圍而不是一個確定的點，這是刻意的。台灣在全球尺度下很小，這一層要放大到台灣
// 附近才看得見，平常只是海岸邊幾點微光。
//
// 不要用 AdditiveBlending。這 14 個點全擠在台灣周邊幾度之內，淡水、八里、草漯在
// 放大到台灣的視角下只差幾個像素，馬祖三個點也是，additive 會把重疊處一路疊到爆白，
// 精度分級就整個讀不出來了（實測過）。一般混色不會疊，維持得住分級。
//
// 顏色走 instanceColor 而不是 colorNode。NodeMaterial 的 colorNode 跟 instanceColor
// 是相乘的，設了 colorNode 之後 instanceColor 仍然有效，但這裡不需要，直接把
// 「顏色乘上精度亮度」算好寫進 instanceColor 就好。
function buildLanding() {
  const list = LANDING && LANDING.points;
  if (!list || !list.length) return;
  const geo = new THREE.OctahedronGeometry(1, 2); // 細分兩階，貼近看才不會露出多邊形的邊
  const mat = new THREE.MeshBasicNodeMaterial({ transparent: true, depthWrite: false });
  mat.opacity = 0.85;
  const mesh = new THREE.InstancedMesh(geo, mat, list.length);
  mesh.frustumCulled = false;
  const m = new THREE.Matrix4();
  const v = new THREE.Vector3();
  const base = new THREE.Color(COL.landing);
  const col = new THREE.Color();
  for (let i = 0; i < list.length; i++) {
    const p = list[i];
    const meta = LP_PREC[p.precision] || LP_PREC['鄉鎮'];
    llToVec(p.lat, p.lon, R * LANDING_LIFT, v);
    m.makeScale(meta.size, meta.size, meta.size);
    m.setPosition(v);
    mesh.setMatrixAt(i, m);
    col.copy(base).multiplyScalar(meta.alpha);
    mesh.setColorAt(i, col);
  }
  mesh.instanceMatrix.needsUpdate = true;
  if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  mesh.renderOrder = RO_LANDING;
  addToGlobe(mesh, SEQ.landing);
  landingMesh = mesh;
}

// 登陸點標記要跟中繼點一樣做螢幕尺寸補償。
//
// 標記的世界尺寸 0.018 到 0.034，換算到地表是半徑 23 到 43 公里。太空視角下那是
// 幾個像素的小點，但畫面涵蓋 2 度（222 公里）的時候，一個鄉鎮級的標記會脹成螢幕
// 的五分之一，一整片綠色蓋掉底下的縣市界。實測看到的就是這個。
//
// 精度分級的意思是「我們對這一筆的把握有多少」，用螢幕上的大小表達就夠了，
// 不需要讓它在地表上真的占那麼大一塊。
function rescaleLanding(k) {
  const list = LANDING && LANDING.points;
  if (!landingMesh || !list) return;
  if (Math.abs(k / lastLandingK - 1) < DOT_STEP) return;
  lastLandingK = k;
  const m = new THREE.Matrix4();
  const v = new THREE.Vector3();
  for (let i = 0; i < list.length; i++) {
    const p = list[i];
    const meta = LP_PREC[p.precision] || LP_PREC['鄉鎮'];
    const sz = meta.size * k;
    llToVec(p.lat, p.lon, R * liftAt(LANDING_LIFT, k), v);
    m.makeScale(sz, sz, sz);
    m.setPosition(v);
    landingMesh.setMatrixAt(i, m);
  }
  landingMesh.instanceMatrix.needsUpdate = true;
}

// 台灣那一圈粗輪廓的頂點。countries.json 裡的台灣只有 9 個點，continents.json 在
// 那一帶的 8 條海岸線線段用的是同一組點，兩者畫出來是同一個歪掉的八邊形。
//
// 用頂點比對而不是畫一個框，因為框會誤傷。那一帶 117E 到 124E 之間還有三條線段是
// 福建的海岸，框到就會把中國的海岸線一起弄不見，而那邊我們沒有更好的資料可以接手。
// 比對頂點是精確的：這幾條線段本來就是同一份資料的同一組座標。
function twOutlineKeys(world) {
  const tw = world && world.c && world.c.find((c) => c.k === 'tw');
  const set = new Set();
  if (!tw) return set;
  for (const ring of tw.p) {
    for (let i = 0; i + 1 < ring.length; i += 2) set.add(`${ring[i]},${ring[i + 1]}`);
  }
  return set;
}

// 海岸線分兩份幾何：台灣那一段跟其他地方。
//
// 貼近台灣的時候，那 8 條線段畫出來的八邊形會橫跨整座島，跟縣市界那份 12,955 點的
// 實測輪廓完全對不上，看起來像兩個台灣疊在一起。所以台灣那一段跟著 deepU 淡出，
// 由縣市界接手，其他地方的海岸線一律不動。
let coastTwMat = null;
// 台灣的變電所。台灣電力公司的二次變電所清單（政府資料開放授權條款-第1版）
// 加上 OpenStreetMap 的座標（ODbL），產生器是 tools/gen_tw_power.py。
//
// === 負載率的口徑，改文案前先讀 ===
//
// 「可靠容量」是 N-1 容量：最大的那台主變壓器故障時，剩下的還能供多少。所以
// 「最大負載 ÷ 可靠容量」超過 100% 的意思是「尖峰時如果掉一台主變，剩下的撐不住」，
// 不是「現在就過載」。280 座裡有 64 座是這樣。這兩件事差很多，畫面上不能寫成
// 「過載」或「超載」，那是把備援餘裕講成當下的故障。
//
// 另外 17 座的可靠容量是 0，那是只有一台主變的站，沒有 N-1 可言。它們不是負載率
// 無限大，是本來就沒有備援，所以另外給一個顏色，不排進負載率的名次裡。
//
// 280 座裡只有 201 座畫得出來，OSM 沒收錄的那 79 座沒有座標。面板的統計用全部
// 280 座，地圖上少掉的那些要在說明裡講清楚，不能讓人以為地圖上就是全部。
// 比中繼點大一些。這一層要讀的是顏色（負載率），太小就只剩下「有一個點」，
// 分不出藍紫還是洋紅。實測 0.012 到 0.026 在貼近台灣時只有兩三個像素，看不出色差。
const POW_SIZE_MIN = 0.019;   // 25 MVA 的小站
const POW_SIZE_SPAN = 0.020;  // 加上去的部分，175 MVA 吃滿
const POW_SIZE_REF = 175;
const POW_R_LO = 0.5;         // 負載率色階的兩端，低於這個一律最冷
const POW_R_HI = 1.4;         // 高於這個一律最熱
let powerMat = null, powerMesh = null, lastPowerK = 1;

// 縣市名的語系對照。tw-admin.json 本來就帶了三語，台電那份只有繁中，
// 直接印出去的話英文版與簡中版都會夾一段繁體，跟先前登陸點踩過的是同一個坑。
// 台電混用「台」與「臺」，兩邊都正規化成「臺」再對。
function countyName(zh) {
  const key = (zh || '').replace(/台/g, '臺');
  const list = TWADMIN && TWADMIN.c;
  const hit = list && list.find((c) => c.zh.replace(/台/g, '臺') === key);
  if (!hit) return zh;
  return LANG === 'en' ? hit.en : (LANG === 'zh-cn' ? hit.zhCn : hit.zh);
}

function powerPoints() {
  const list = POWER && POWER.subs;
  return list ? list.filter((s) => s.lat !== null && s.lon !== null) : [];
}

// 色階的兩端拉成一樣亮，讓色相帶訊息而不是亮度。
//
// 沒有正規化的話洋紅（L=0.26）對深藍海面（L=0.01）的對比遠高於淡藍那端，畫面上
// 洋紅整個蓋過去，看起來像大多數變電所都沒有備援餘裕。實際上 263 座可算的裡面
// 只有 64 座是那樣，四分之一不到。亮度差造成的視覺誇大要在色階這一層解掉。
// 示意路徑的三跳角色色也是同一個做法。
const POW_LUM = 0.40;
const lumOf = (c) => 0.2126 * c.r + 0.7152 * c.g + 0.0722 * c.b;
function evenLum(hex) {
  const c = new THREE.Color(hex);
  return c.multiplyScalar(POW_LUM / Math.max(lumOf(c), 1e-4));
}
const POW_C_LO = evenLum(COL.powLo);
const POW_C_HI = evenLum(COL.powHi);
const POW_C_SOLO = evenLum(COL.powSolo);

function powerColor(s, out) {
  if (s.solo) return out.copy(POW_C_SOLO);
  const t = clamp(((s.ratio || 0) - POW_R_LO) / (POW_R_HI - POW_R_LO), 0, 1);
  return out.copy(POW_C_LO).lerp(POW_C_HI, t);
}

function powerSize(s) {
  const t = Math.min(1, (s.cap || 0) / POW_SIZE_REF);
  return POW_SIZE_MIN + POW_SIZE_SPAN * t;
}

function buildPower() {
  const list = powerPoints();
  if (!list.length) return;
  const geo = new THREE.OctahedronGeometry(1, 2);
  powerMat = new THREE.MeshBasicNodeMaterial({ transparent: true, depthWrite: false });
  powerMat.opacity = 0; // 由 animate 跟著 twSwapT 淡入
  powerMesh = new THREE.InstancedMesh(geo, powerMat, list.length);
  powerMesh.frustumCulled = false;
  const m = new THREE.Matrix4();
  const v = new THREE.Vector3();
  const c = new THREE.Color();
  for (let i = 0; i < list.length; i++) {
    const s = list[i];
    // 壓在中繼點（1.012）與登陸點（1.011）之下、縣市界（1.005）之上。
    // 電力是這一層要講的主題，但中繼點仍然是這張圖的主角。
    llToVec(s.lat, s.lon, R * SUB_LIFT, v);
    const sz = powerSize(s);
    m.makeScale(sz, sz, sz);
    m.setPosition(v);
    powerMesh.setMatrixAt(i, m);
    powerMesh.setColorAt(i, powerColor(s, c));
  }
  powerMesh.instanceMatrix.needsUpdate = true;
  if (powerMesh.instanceColor) powerMesh.instanceColor.needsUpdate = true;
  powerMesh.renderOrder = RO_SUB;
  addToGlobe(powerMesh, SEQ.power);
}

// 跟中繼點與登陸點吃同一個補償係數，三層的相對大小才不會隨縮放亂跑
function rescalePower(k) {
  const list = powerPoints();
  if (!powerMesh || !list.length) return;
  if (Math.abs(k / lastPowerK - 1) < DOT_STEP) return;
  lastPowerK = k;
  const m = new THREE.Matrix4();
  const v = new THREE.Vector3();
  for (let i = 0; i < list.length; i++) {
    const s = list[i];
    const sz = powerSize(s) * k;
    llToVec(s.lat, s.lon, R * liftAt(SUB_LIFT, k), v);
    m.makeScale(sz, sz, sz);
    m.setPosition(v);
    powerMesh.setMatrixAt(i, m);
  }
  powerMesh.instanceMatrix.needsUpdate = true;
}

function fillPower() {
  const box = $('stat-power');
  const lbl = $('lbl-power');
  const note = $('power-note');
  const cr = $('credit-power');
  if (!box || !POWER || !POWER.counties || !POWER.counties.length) {
    if (lbl) lbl.hidden = true;
    if (note) note.hidden = true;
    if (cr) cr.hidden = true;
    return;
  }
  const t = POWER.total;
  // 縣市照最大負載排。條長度用負載率，超過 100% 的那一段特別標出來。
  const rows = POWER.counties.slice(0, 10).map((c) => {
    const r = c.ratio || 0;
    const pct = Math.min(100, r * 100 / POW_R_HI); // 滿格用跟地圖色階同一個上限
    const over = r > 1;
    return `<div class="pw-row"><b>${countyName(c.county)}</b>`
      + `<i><s style="width:${Math.min(100, pct)}%" class="${over ? 'over' : ''}"></s></i>`
      + `<em>${Math.round(r * 100)}%</em>`
      + `<u>${c.n} ${S('pwUnit')}</u></div>`;
  }).join('');
  box.innerHTML = rows;
  if (note) {
    note.innerHTML = S('notePower', {
      n: t.n, located: t.located, tight: t.tight, ratable: t.ratable, solo: t.solo,
      cap: Math.round(t.cap).toLocaleString(),
      load: Math.round(t.load).toLocaleString(),
    });
  }
}

// 發電廠與 345kV 電網骨幹。台電的即時發電資訊（政府資料開放授權條款-第1版）
// 加上 OpenStreetMap 的位置與線路幾何（ODbL），產生器是 tools/gen_tw_grid.py。
//
// === 只有骨幹，不是完整電網 ===
//
// 畫的是 345kV 這一層。不限電壓抓 OSM 的輸電線，一度見方的格子在 Overpass 主站與
// 鏡像都會超時，抓不動。而 345kV 剛好就是台灣電網的骨幹，南電北送走的是這一層。
// 161kV 以下的配電網完全沒有畫，面板說明要講清楚，不要讓人以為看到的是全部。
//
// === 發電廠只有一部分畫得出來 ===
//
// 台電那份沒有座標，靠名稱跟 OSM 對。82 座裡只有 17 座對得到，但那 17 座佔了
// 全部裝置容量的七成一，因為大型電廠 OSM 都有收，對不到的多半是離岸風場、
// 小水力，還有「電池」「汽電共生」這種本來就不是單一廠址的分類。
//
// 另外還有一塊完全沒有位置可言：「其它購電太陽能」一列就 15,175 MW，那是全台
// 分散式光電的總和。它不在地圖上，但量比任何一座電廠都大，面板要單獨列出來，
// 否則讀者會以為地圖上的點加起來就是台灣的發電量。
const PLANT_SIZE_MIN = 0.016;
const PLANT_SIZE_SPAN = 0.030;
const PLANT_CAP_REF = 7000;   // 大潭 7,544 MW，到這裡吃滿
let gridLineMat = null, plantMat = null, plantMesh = null, lastPlantK = 1;

function gridPlants() {
  const list = GRID && GRID.plants;
  return list ? list.filter((p) => p.lat !== null && p.lon !== null) : [];
}

function plantSize(p) {
  // 容量差三個數量級（0.5 MW 到 7,544 MW），開根號壓一下，小廠才不會變成看不見的點
  const t = Math.min(1, Math.sqrt(Math.max(0, p.cap) / PLANT_CAP_REF));
  return PLANT_SIZE_MIN + PLANT_SIZE_SPAN * t;
}

function buildGrid() {
  if (!GRID) return;
  // 345kV 線。壓在變電所（1.009）之下、縣市界（1.005）之上，它是背景不是主角。
  const lines = GRID.lines || [];
  if (lines.length) {
    const pos = [];
    const v = new THREE.Vector3(), prev = new THREE.Vector3();
    for (const ln of lines) {
      const p = ln.p;
      for (let i = 0; i + 3 < p.length; i += 2) {
        llToVec(p[i + 1], p[i], R * 1.007, prev);
        pos.push(prev.x, prev.y, prev.z);
        llToVec(p[i + 3], p[i + 2], R * 1.007, v);
        pos.push(v.x, v.y, v.z);
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(pos), 3));
    gridLineMat = new THREE.LineBasicMaterial({
      color: COL.gridLine, transparent: true, opacity: 0, depthWrite: false,
    });
    addToGlobe(new THREE.LineSegments(g, gridLineMat), SEQ.grid);
  }
  // 發電廠
  const list = gridPlants();
  if (!list.length) return;
  plantMat = new THREE.MeshBasicNodeMaterial({ transparent: true, depthWrite: false });
  plantMat.opacity = 0;
  plantMesh = new THREE.InstancedMesh(new THREE.OctahedronGeometry(1, 2), plantMat, list.length);
  plantMesh.frustumCulled = false;
  const m = new THREE.Matrix4();
  const v = new THREE.Vector3();
  const base = new THREE.Color(COL.plant);
  const c = new THREE.Color();
  for (let i = 0; i < list.length; i++) {
    const p = list[i];
    // 抬到變電所之上。發電廠比變電所少得多也大得多，疊在一起時它該在上面。
    llToVec(p.lat, p.lon, R * PLANT_LIFT, v);
    const sz = plantSize(p);
    m.makeScale(sz, sz, sz);
    m.setPosition(v);
    plantMesh.setMatrixAt(i, m);
    // 亮度帶當下的出力比例，暗的是停機或低載。色相不變，避免再開一組語意。
    const duty = p.cap > 0 ? clamp(p.out / p.cap, 0, 1) : 0;
    plantMesh.setColorAt(i, c.copy(base).multiplyScalar(0.45 + 0.55 * duty));
  }
  plantMesh.instanceMatrix.needsUpdate = true;
  if (plantMesh.instanceColor) plantMesh.instanceColor.needsUpdate = true;
  plantMesh.renderOrder = RO_PLANT;
  addToGlobe(plantMesh, SEQ.grid);
}

function rescalePlants(k) {
  const list = gridPlants();
  if (!plantMesh || !list.length) return;
  if (Math.abs(k / lastPlantK - 1) < DOT_STEP) return;
  lastPlantK = k;
  const m = new THREE.Matrix4();
  const v = new THREE.Vector3();
  for (let i = 0; i < list.length; i++) {
    const p = list[i];
    const sz = plantSize(p) * k;
    llToVec(p.lat, p.lon, R * liftAt(PLANT_LIFT, k), v);
    m.makeScale(sz, sz, sz);
    m.setPosition(v);
    plantMesh.setMatrixAt(i, m);
  }
  plantMesh.instanceMatrix.needsUpdate = true;
}

function fillGrid() {
  const box = $('stat-grid');
  const lbl = $('lbl-grid');
  const note = $('grid-note');
  const cr = $('credit-grid');
  if (!box || !GRID || !GRID.byType || !GRID.byType.length) {
    if (lbl) lbl.hidden = true;
    if (note) note.hidden = true;
    if (cr) cr.hidden = true;
    return;
  }
  const t = GRID.total;
  const max = Math.max(...GRID.byType.map((x) => x.cap), t.distCap);
  const row = (label, cap, cls) =>
    `<div class="pw-row"><b>${label}</b>`
    + `<i><s style="width:${Math.round(cap / max * 100)}%" class="${cls || ''}"></s></i>`
    + `<em>${Math.round(cap).toLocaleString()}</em><u>MW</u></div>`;
  // 分散式那一塊沒有位置，但量比任何一座電廠都大，放在同一張圖裡才不會被忽略
  // 發電類型走 i18n 的對照表，對不到就原樣輸出
  // t() 是做字串代換的，取不了物件，所以這裡直接讀 STR
  const table = (STR[LANG] || STR['zh-TW']).genTypes || {};
  const tyName = (k) => table[k] || k;
  const rows = GRID.byType.slice(0, 7).map((x) => row(tyName(x.type), x.cap)).join('')
    + row(S('gridDist'), t.distCap, 'dist');
  box.innerHTML = rows;
  if (note) {
    note.innerHTML = S('noteGrid', {
      plants: t.plants, located: t.located, lines: t.lines,
      cap: Math.round(t.cap).toLocaleString(),
      out: Math.round(t.out).toLocaleString(),
      distCap: Math.round(t.distCap).toLocaleString(),
      commissioning: t.commissioning || 0,
      stamp: (GRID.stamp || '').replace('T', ' '),
    });
  }
}

// 台電自建的再生能源場址。跟上面那批電廠分開一層，因為位置的來源不一樣：
// 電廠是靠名稱對 OpenStreetMap，這一批是把台電給的地址拿去地理編碼。
//
// 精度差很多而且逐筆不同，93 處裡面門牌級 22、里級 56、鄉鎮級 14。點的大小照容量走，
// 不要另外用大小表達精度，那會跟電廠那層的尺寸語意打架。精度寫在卡片上。
//
// 離岸一期的地址是「彰化縣芳苑鄉外海7.2-8.7公里處」，那不是地址，產生器直接留 null
// 而不是退到芳苑鄉的陸地上。畫面上就會少那一個點，說明文字有交代。
const RENEW_SIZE_MIN = 0.010;
const RENEW_SIZE_SPAN = 0.016;
const RENEW_CAP_REF = 120;   // 陸域風力最大的場址約 110 MW
let renewMat = null, renewMesh = null, lastRenewK = 1;

function renewSites() {
  const list = ENERGY && ENERGY.sites;
  return list ? list.filter((s) => s.lat !== null && s.lon !== null) : [];
}

function renewSize(s) {
  const t = Math.min(1, Math.sqrt(Math.max(0, s.cap) / RENEW_CAP_REF));
  return RENEW_SIZE_MIN + RENEW_SIZE_SPAN * t;
}

function buildRenew() {
  const list = renewSites();
  if (!list.length) return;
  renewMat = new THREE.MeshBasicNodeMaterial({ transparent: true, depthWrite: false });
  renewMat.opacity = 0;
  renewMesh = new THREE.InstancedMesh(new THREE.OctahedronGeometry(1, 2), renewMat, list.length);
  renewMesh.frustumCulled = false;
  const m = new THREE.Matrix4();
  const v = new THREE.Vector3();
  const c = new THREE.Color(COL.renew);
  for (let i = 0; i < list.length; i++) {
    const s = list[i];
    // 壓在電廠（1.010）之下、變電所（1.009）之上。這些場址多半很小，
    // 有幾座太陽能就蓋在大電廠的廠區裡，讓大的畫在上面比較好讀。
    llToVec(s.lat, s.lon, R * RENEW_LIFT, v);
    const sz = renewSize(s);
    m.makeScale(sz, sz, sz);
    m.setPosition(v);
    renewMesh.setMatrixAt(i, m);
    renewMesh.setColorAt(i, c);
  }
  renewMesh.instanceMatrix.needsUpdate = true;
  if (renewMesh.instanceColor) renewMesh.instanceColor.needsUpdate = true;
  renewMesh.renderOrder = RO_RENEW;
  addToGlobe(renewMesh, SEQ.renew);
}

function rescaleRenew(k) {
  const list = renewSites();
  if (!renewMesh || !list.length) return;
  if (Math.abs(k / lastRenewK - 1) < DOT_STEP) return;
  lastRenewK = k;
  const m = new THREE.Matrix4();
  const v = new THREE.Vector3();
  for (let i = 0; i < list.length; i++) {
    const s = list[i];
    const sz = renewSize(s) * k;
    llToVec(s.lat, s.lon, R * liftAt(RENEW_LIFT, k), v);
    m.makeScale(sz, sz, sz);
    m.setPosition(v);
    renewMesh.setMatrixAt(i, m);
  }
  renewMesh.instanceMatrix.needsUpdate = true;
}

// 用電量與備轉容量率。前者是需求面，跟變電所那一段的供給面配成一對，
// 後者是「電網每天離極限多近」，台電自己的橙燈門檻是 10%。
let USE_MODE = 'total';
function fillEnergy() {
  const box = $('stat-energy');
  const lbl = $('lbl-energy');
  const note = $('energy-note');
  const cr = $('credit-energy');
  if (!box || !ENERGY || !ENERGY.demand || !ENERGY.demand.counties.length) {
    if (lbl) lbl.hidden = true;
    if (note) note.hidden = true;
    if (cr) cr.hidden = true;
    return;
  }
  const d = ENERGY.demand;
  // 兩種看法。看售電量六都在前面，看工業用電佔比新竹會跳到第一，那才是科學園區
  // 在這份資料裡真正的樣子。新竹縣與新竹市在行政上是分開的兩列，看總量的時候
  // 園區的用電會被切成兩半，看佔比就不受影響。
  const indPct = (c) => (c.total ? (c.sectors['工業'] || 0) / c.total * 100 : 0);
  const byInd = USE_MODE === 'ind';
  const list = (byInd ? d.counties.slice().sort((a, b) => indPct(b) - indPct(a)) : d.counties)
    .slice(0, 8);
  const max = byInd ? 100 : (d.counties[0].total || 1);
  // 度換算成該語系的單位。中文是億度，英文是 TWh，倍率跟單位一起放在 i18n。
  const scale = parseFloat(S('unitYiScale')) || 1;
  const rows = list.map((c) => {
    const v = byInd ? indPct(c) : c.total / 1e8 * scale;
    const w = byInd ? indPct(c) : c.total / max * 100;
    return `<div class="pw-row"><b>${countyName(c.county)}</b>`
      + `<i><s style="width:${Math.round(w)}%" class="${byInd ? 'ind' : 'use'}"></s></i>`
      + `<em>${byInd ? v.toFixed(1) : v.toFixed(v < 10 ? 2 : 1)}</em>`
      + `<u>${byInd ? '%' : S('unitYi')}</u></div>`;
  }).join('');
  // 備轉容量率的走勢。一天一根細條，低於 10% 的換色，看得出吃緊集中在哪幾段。
  const rv = ENERGY.reserve;
  // 資料的日期是 YYYYMMDD。來源每年換成新的年度，期間照資料寫，文字不會過時
  const ymd = (s) => `${s.slice(0, 4)}/${s.slice(4, 6)}/${s.slice(6, 8)}`;
  const spark = rv && rv.days.length
    ? `<div class="rv-spark" role="img" aria-label="${S('rvAria', { n: rv.days.length })}">`
      + rv.days.map(([, p]) =>
        `<s style="height:${Math.round(clamp(p / 40, 0.05, 1) * 100)}%" class="${p < 10 ? 'tight' : ''}"></s>`).join('')
      + '</div>'
    : '';
  box.innerHTML = rows + spark;
  if (note) {
    note.innerHTML = S(byInd ? 'noteEnergyInd' : 'noteEnergy', {
      label: d.label, months: d.months,
      sites: (ENERGY.siteTotal || {}).n || 0,
      located: (ENERGY.siteTotal || {}).located || 0,
      siteCap: Math.round((ENERGY.siteTotal || {}).cap || 0).toLocaleString(),
      min: rv ? rv.min : '–', median: rv ? rv.median : '–', tight: rv ? rv.tight : 0,
      days: rv ? rv.days.length : 0,
      from: rv ? ymd(rv.from) : '–', to: rv ? ymd(rv.to) : '–',
    });
  }
}

function buildCoastline(coast, world) {
  // 資料是一條條連續的折線，相鄰段共用端點，存起來比獨立線段省將近一半。
  // 畫的時候還是展開成 LineSegments，那一層沒有改。
  const lines = coast.lines || [];
  const keys = twOutlineKeys(world);
  const v = new THREE.Vector3();
  const main = [], twPart = [];
  for (const ln of lines) {
    for (let i = 0; i + 3 < ln.length; i += 2) {
      const x0 = ln[i], y0 = ln[i + 1], x1 = ln[i + 2], y1 = ln[i + 3];
      // 兩端都落在台灣那一圈的頂點上，才算是那個粗輪廓的一部分
      const isTw = keys.has(`${x0},${y0}`) && keys.has(`${x1},${y1}`);
      const out = isTw ? twPart : main;
      llToVec(y0, x0, R * COAST_LIFT, v); out.push(v.x, v.y, v.z);
      llToVec(y1, x1, R * COAST_LIFT, v); out.push(v.x, v.y, v.z);
    }
  }
  const mk = (arr, opacity) => {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(arr), 3));
    const m = new THREE.LineBasicMaterial({
      color: COL.coast, transparent: true, opacity,
      blending: THREE.AdditiveBlending, depthWrite: false,
    });
    addToGlobe(new THREE.LineSegments(g, m), SEQ.coast);
    return m;
  };
  if (main.length) mk(main, COAST_OP);
  if (twPart.length) coastTwMat = mk(twPart, COAST_OP);
}

// 射線法：點是否落在該國的任一個外環內

// 散布半徑由中繼數決定，不再由國土面積決定。
// 原本在國界內隨機取樣，結果是加拿大 203 台灑滿整片國土（連北極圈都有點），瑞典 513 台
// 被細長國土拉成稀疏一條，看起來比只多 2.3 倍的荷蘭還少。點的疏密其實只是「面積 ÷ 台數」，
// 跟地理毫無關係，Onionoo 也只給到國別。改成一國一團，團的大小才對得起數量。
const CLUSTER_MIN_DEG = 0.26;  // 只有一台的國家也要看得到
const CLUSTER_K = 0.032;       // 乘上 sqrt(台數)：面積正比於數量，團內密度各國一致。
// 這組數字驗算過全部 2850 組國家對，只有荷比與德荷兩組會碰到（各超 0.5° 與 0.3°），
// 一般混色下就是邊緣暈染，看得出是兩團，不會糊成一片。
function clusterRadiusDeg(n) { return CLUSTER_MIN_DEG + CLUSTER_K * Math.sqrt(n); }

// 荷比盧德這種鄰國，團心本來就只隔 1.6 度，團會直接疊在一起。用排斥迭代把碰到的
// 輕輕推開，位移都在幾十公里等級。位置本來就只代表國別，推開不會失去任何資訊。
function relaxClusters(counts) {
  const items = [];
  for (const [cc, n] of counts) {
    const a = ANCHOR.get(cc);
    if (!a || NO_PLACE.has(cc)) continue;
    a.cl = [a.ll[0], a.ll[1]];
    items.push({ a, r: clusterRadiusDeg(n) });
  }
  const GAP = 0.42; // 團之間至少留這麼多度，光看得出是分開的兩團
  for (let iter = 0; iter < 120; iter++) {
    let moved = false;
    for (let i = 0; i < items.length; i++) {
      for (let j = i + 1; j < items.length; j++) {
        const A = items[i].a.cl, B = items[j].a.cl;
        const cl = Math.max(0.15, Math.cos((A[0] + B[0]) / 2 * Math.PI / 180));
        const dy = B[0] - A[0], dx = (B[1] - A[1]) * cl;
        const d = Math.hypot(dx, dy) || 1e-6;
        const need = items[i].r + items[j].r + GAP;
        if (d >= need) continue;
        moved = true;
        const push = (need - d) * 0.25;
        const wa = items[j].r / (items[i].r + items[j].r), wb = 1 - wa; // 大團少讓，小團多讓
        A[0] -= dy / d * push * wa; A[1] -= dx / d * push * wa / cl;
        B[0] += dy / d * push * wb; B[1] += dx / d * push * wb / cl;
      }
    }
    if (!moved) break;
  }
}

// 在國土內隨機取一點。Natural Earth 沒有的小地方（新加坡、香港）退回錨點加小抖動。
// 色塊已經把「多少台」講清楚了，點在這裡負責的是質感與存在感，散在國土上比擠成一團自然。
// 點位取樣用的亂數。刻意不是 Math.random：每次重新整理都換一組位置的話，同一個國家的
// 點會整片跳動，而且畫面完全無法比對（先前想量呼吸效果時，同一時間截兩次就有三成像素
// 不同，全是這裡造成的）。固定種子之後每次載入都畫在一樣的位置。
// 推開團只做一次。那是依台數推開國家中心的位置，一次資料更新或開關一次中繼層
// 推不動它，重跑只是白花時間。
let CLUSTERED = false;
let dotSeed = 20260726;
const dotRnd = () => (dotSeed = (dotSeed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff;

function sampleIn(a, out) {
  if (a.rings) {
    for (let t = 0; t < 24; t++) {
      const lon = a.bb[0] + dotRnd() * a.bb[2];
      const lat = a.bb[1] + dotRnd() * a.bb[3];
      if (inRings(a.rings, lon, lat)) { out[0] = lat; out[1] = lon; return out; }
    }
  }
  out[0] = a.ll[0] + (dotRnd() + dotRnd() - 1) * (a.jlat || 1);
  out[1] = a.ll[1] + (dotRnd() + dotRnd() - 1) * (a.jlon || 1.4);
  return out;
}

// 群聚版留著備用：把散布半徑改成照台數算，一國一團。
function sampleCluster(a, n, out) {
  const c = a.cl || a.ll;
  const rad = clusterRadiusDeg(n);
  const ang = dotRnd() * Math.PI * 2;
  const rr = Math.sqrt(dotRnd()) * rad; // 開根號才會在圓內均勻分布，不會往中心擠
  const lonScale = 1 / Math.max(0.15, Math.cos(c[0] * Math.PI / 180)); // 高緯度的經度要放大補償
  out[0] = c[0] + rr * Math.sin(ang);
  out[1] = c[1] + rr * Math.cos(ang) * lonScale;
  return out;
}

// 每台中繼一個 instance。原本用 Points 分三桶，但這版 three.js 的 WebGL2 backend
// 會忽略 PointsNodeMaterial 的 size：實測把 size 從 0.045 一路開到 14 都沒有任何差別，
// 所有點一律畫成 1px，等於「大小分權重」這個編碼在 fallback 路徑上完全不存在。
// 改用 InstancedMesh 逐台縮放，尺寸就真的照 consensus weight 走，也不必再分桶。
// 螢幕直徑 ≈ s * 141（畫面高 900、fov 45、距離約 15.4 時）
const SIZE_MIN = 0.015;   // 約 2.1 px：權重最低的中繼
const SIZE_SPAN = 0.042;  // 加上去的部分，滿格約 8 px
const SIZE_REF = 80000;   // 到這個權重就吃滿，再高不再變大（前 3% 左右）
function relaySize(w) {
  const t = Math.min(1, Math.pow(Math.max(0, w) / SIZE_REF, 0.8)); // 0.8 次方讓大點集中在真正高權重的那些
  return SIZE_MIN + SIZE_SPAN * t;
}

function buildRelays(snap, counts) {
  if (!SHOW_DOTS) {
    let n = 0;
    for (const [cc] of snap.relays) if (ANCHOR.has(cc) && !NO_PLACE.has(cc)) n++;
    return n;
  }
  const groups = [[], [], [], []]; // 依角色分開，切到單一角色時只留那一組
  const ll = [0, 0];
  let total = 0;
  for (let i = 0; i < snap.relays.length; i++) {
    const [country, role, w] = snap.relays[i];
    const a = ANCHOR.get(country);
    if (!a || NO_PLACE.has(country)) continue;
    sampleIn(a, ll);
    llToVec(ll[0], ll[1], R * DOT_LIFT, tmp);
    // cc 帶著走，訊息串要拿它顯示三跳落在哪幾國
    groups[role].push({ x: tmp.x, y: tmp.y, z: tmp.z, s: relaySize(w), cc: country });
    total++;
  }
  if (!total) return 0;
  // 打散每一組的順序。遠看時只畫前面一段，順序照國別排的話會變成整個國家消失，
  // 打散之後前面一段就是全球各地的均勻抽樣。用固定種子，每次載入的樣本一致。
  for (const list of groups) {
    for (let i = list.length - 1; i > 0; i--) {
      const j = (dotRnd() * (i + 1)) | 0;
      const t = list[i]; list[i] = list[j]; list[j] = t;
    }
  }

  // 8 面的八面體在遠看時還過得去，放大之後就是一顆一顆的菱形方塊，稜線清清楚楚。
  // 細分一階變 32 面，配上光暈看起來就是圓的了。9,889 個 instance 共用一份幾何，
  // 面數從 8 變 32 是 30 萬個三角形，仍在單一 draw call 裡，代價可以接受。
  const geo = new THREE.OctahedronGeometry(1, 1);
  const mat = new THREE.MeshBasicNodeMaterial({ transparent: true, depthWrite: true });
  mat.opacity = REDUCED ? 1 : 0; // 載入時從 0 淡入
  // 每顆點以自己的節奏緩慢明暗，像遠處的城市燈火，不是整批一起閃。
  //
  // 走 colorNode 是刻意的：NodeMaterial 的 colorNode 跟 instanceColor 是相乘，角色色相
  // 不受影響。反過來 opacityNode 會整個蓋掉 .opacity（是互斥的 if/else 不是相乘），
  // 而 animate() 每幀都在寫 m.opacity 做淡入與 LOD，碰了那個屬性這兩件事會靜靜失效。
  //
  // 振幅只往暗處走，上限就是今天的基準值。這樣單顆點的峰值亮度不會超過已經調過、
  // 已知不過曝的水準，等於用數學把 bloom 過曝的風險直接排除，不必賭實測。
  if (!REDUCED) {
    const seed = hash(instanceIndex);
    // rate 是角速度不是頻率，週期等於 2π/rate。第一版寫 0.10 以為是 0.1 Hz，
    // 實際上是 63 秒才一個循環，看起來就是完全不動。0.6 到 1.1 對應 6 到 10 秒。
    const rate = float(0.6).add(seed.mul(0.5));
    const wave = clockT.mul(rate).add(seed.mul(6.283)).sin().mul(0.5).add(0.5);
    // 振幅開到 0.3。點只有幾個像素寬、相位又各自不同，振幅小於一半在畫面上等於沒做
    // （第一版 0.78 到 1.0 完全看不出來）。上限仍鎖在 1.0，不會比現在更亮。
    const amt = mix(float(0.3), float(1.0), wave);
    mat.colorNode = vec3(amt, amt, amt);
  }
  pointMats.push(mat);
  const m4 = new THREE.Matrix4();
  const c = new THREE.Color();
  for (let role = 0; role < 4; role++) {
    const list = groups[role];
    if (!list.length) continue;
    const mesh = new THREE.InstancedMesh(geo, mat, list.length);
    mesh.frustumCulled = false;
    mesh.userData.role = role;
    for (let i = 0; i < list.length; i++) {
      const n = list[i];
      m4.makeScale(n.s, n.s, n.s);
      m4.setPosition(n.x, n.y, n.z);
      mesh.setMatrixAt(i, m4);
      c.set(ROLE_COL[role]).multiplyScalar(1.15);
      mesh.setColorAt(i, c);
    }
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    addToGlobe(mesh, SEQ.relays);
    relayMeshes.push(mesh);
    dotGroups.push({ mesh, list });
  }
  return total;
}

// 依鏡頭距離重算每顆點的大小。位置照原樣寫回去，只有 scale 跟著係數變。
function rescaleDots(k) {
  if (!dotGroups.length || Math.abs(k / lastDotK - 1) < DOT_STEP) return;
  lastDotK = k;
  const m4 = new THREE.Matrix4();
  for (const g of dotGroups) {
    for (let i = 0; i < g.list.length; i++) {
      const n = g.list[i];
      const s = n.s * k;
      m4.makeScale(s, s, s);
      // 存的是建好時的位置（半徑 R * DOT_LIFT），照同一個比例收回地表
      const ls = liftAt(DOT_LIFT, k) / DOT_LIFT;
      m4.setPosition(n.x * ls, n.y * ls, n.z * ls);
      g.mesh.setMatrixAt(i, m4);
    }
    g.mesh.instanceMatrix.needsUpdate = true;
  }
}

// 依鏡頭距離決定畫幾個點。f 是比例，1 代表全部畫出來。
function setDotCount(f) {
  if (!dotGroups.length || Math.abs(f - lastCountF) < 0.01) return;
  lastCountF = f;
  for (const g of dotGroups) {
    // 至少留一個，不然只有一兩台中繼的國家會在遠看時整個不見
    g.mesh.count = Math.max(Math.min(g.list.length, 1), Math.ceil(g.list.length * f));
  }
}

// ---- 國家標籤：每個有中繼的國家都給一個，轉到背面淡出。
// 位置擠不下時讓中繼多的優先，放大地球後小國的標籤就會浮出來。
const labels = [];
// 這個站的讀者主要在台灣，「台灣有幾台」大概是最常被問的一題，但 TW 只有 12 台、
// 排名第 47，在重疊避讓裡優先權最低，畫面沒轉到剛好角度就看不到。給它插隊。
const LABEL_ALWAYS = ['tw'];

function buildLabels(snap) {
  const box = $('labels');
  if (!box) return;
  const relayList = snap.countries || snap.topCountries || [];
  // 有中繼的排前面（照台數），後面接上「沒有中繼但別的資料裡有」的那些。
  //
  // 只用中繼決定標籤的話，這個站真正在講的那幾個地方會整批消失：實測 OONI 有觀測
  // 但沒有中繼的 95 國、有斷網紀錄但沒有中繼的 35 國，伊朗、緬甸、敘利亞都在裡面。
  // 點不到國碼就看不到那些資訊，等於資料在檔案裡但使用者拿不到。
  //
  // 後面那批照使用者數排，人多的先卡位。標籤本來就有碰撞閃避與距離分級，
  // 多出來的候選只是「放大之後才浮出來」，遠看的畫面不會變擠。
  const seen = new Set(relayList.map(([cc]) => cc));
  const extra = [];
  for (const cc of ANCHOR.keys()) {
    if (seen.has(cc) || NO_PLACE.has(cc) || !hasCountryData(cc)) continue;
    extra.push([cc, 0]);
  }
  const users = (c) => (USERS_MAP && USERS_MAP.get(c)) || 0;
  extra.sort((a, b) => users(b[0]) - users(a[0]));
  const list = relayList.concat(extra);
  list.forEach(([cc, n], rank) => {
    const a = ANCHOR.get(cc);
    if (!a || NO_PLACE.has(cc)) return;
    const el = document.createElement('div');
    el.className = rank < 10 || LABEL_ALWAYS.includes(cc) ? 'lb' : 'lb sm'; // 前段用亮字，長尾壓暗
    // 沒有中繼就只留國碼。掛一個「0」會讓人以為那是量測到的數字，
    // 實際上是「這裡沒有中繼」，而卡片裡才有它真正的內容。
    el.innerHTML = cc.toUpperCase() + (n ? `<i>${n.toLocaleString()}</i>` : '');
    el.dataset.cc = cc;
    box.appendChild(el);
    const c = a.cl || a.ll;
    labels.push({ cc, el, v: llToVec(c[0], c[1], R * 1.03, new THREE.Vector3()), w: 44, h: 15, on: false });
  });
  // 排在前面的先卡位，白名單移到最前面才不會被大國擠掉
  labels.sort((x, y) => (LABEL_ALWAYS.includes(y.cc) ? 1 : 0) - (LABEL_ALWAYS.includes(x.cc) ? 1 : 0));
  measureLabels();
}

// 標籤尺寸要在字型載入完、以及字級隨畫面寬度改變後重量，否則邊界判斷會用到過時的寬度
function measureLabels() {
  requestAnimationFrame(() => { for (const l of labels) { l.w = l.el.offsetWidth; l.h = l.el.offsetHeight; } });
}
if (document.fonts && document.fonts.ready) document.fonts.ready.then(measureLabels);

// 左上面板與底部那幾條會蓋住標籤，壓在它們上面的國家就不標。
// 導覽列比提示條高得多，漏掉它的話導覽期間國家標籤會壓在說明文字上。
let uiBoxes = [];
function refreshUIBoxes() {
  uiBoxes = [];
  for (const id of ['top', 'hint', 'tour']) {
    const el = $(id);
    if (!el) continue;
    const r = el.getBoundingClientRect(); // 面板是 fixed，offsetParent 一律為 null，改看實際尺寸判斷有沒有顯示
    if (r.width && r.height) uiBoxes.push({ x0: r.left - 4, y0: r.top - 4, x1: r.right + 4, y1: r.bottom + 4 });
  }
}

const placed = [];
const proj = new THREE.Vector3();
function updateLabels() {
  if (!labels.length) return;
  globe.updateMatrixWorld();
  camera.updateMatrixWorld();
  placed.length = 0;
  const nearZ = R * R / camera.position.z; // 球面上朝向鏡頭那半邊的 z 門檻
  for (const l of labels) {
    proj.copy(l.v).applyMatrix4(globe.matrixWorld);
    let show = proj.z > nearZ + 0.06;
    if (show) {
      proj.project(camera);
      const x = (proj.x * 0.5 + 0.5) * innerWidth, y = (-proj.y * 0.5 + 0.5) * innerHeight;
      // 貼著畫面邊緣的標籤會被切一半，讀不出來就不如不標
      if (x - l.w / 2 < 4 || x + l.w / 2 > innerWidth - 4 || y - l.h / 2 < 4 || y + l.h / 2 > innerHeight - 4) show = false;
      for (const b of show ? uiBoxes : []) {
        if (x + l.w / 2 > b.x0 && x - l.w / 2 < b.x1 && y + l.h / 2 > b.y0 && y - l.h / 2 < b.y1) { show = false; break; }
      }
      for (const q of show ? placed : []) {
        if (Math.abs(x - q.x) < (l.w + q.w) / 2 + 7 && Math.abs(y - q.y) < (l.h + q.h) / 2 + 3) { show = false; break; }
      }
      if (show) {
        placed.push({ x, y, w: l.w, h: l.h });
        l.el.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translate(-50%,-50%)`;
      }
    }
    if (show !== l.on) { l.on = show; l.el.style.opacity = show ? 1 : 0; l.el.classList.toggle('on', show); }
  }
}

// 各國角色組成。球面上四色點混在一起看不出「這個國家偏 guard 還是偏 exit」，
// 並排的長條才比得動。exit 段固定放最左邊，橫向掃一眼就能比長度。
const MIX_MIN = 30; // 台數太少的國家，一台 exit 就是 100%，比例沒有意義
function roleBreakdown(snap) {
  const m = new Map();
  for (const [cc, role] of snap.relays) {
    if (NO_PLACE.has(cc)) continue;
    if (!m.has(cc)) m.set(cc, [0, 0, 0, 0]);
    m.get(cc)[role]++;
  }
  return m;
}

function fillMix(snap) {
  const box = $('stat-mix');
  if (!box) return;
  const rows = [...roleBreakdown(snap).entries()]
    .map(([cc, r]) => ({ cc, r, t: r[0] + r[1] + r[2] + r[3] }))
    .filter((x) => x.t >= MIX_MIN);
  if (!rows.length) return;
  const hex = (v) => '#' + v.toString(16).padStart(6, '0');
  const exitPct = (x) => Math.round((x.r[2] + x.r[3]) / x.t * 100); // exit 與 guard+exit 都會跑出口流量
  box.innerHTML = [...rows].sort((a, b) => b.t - a.t).slice(0, 10).map(({ cc, r, t }) => {
    const seg = (i) => (r[i] ? `<span style="width:${(r[i] / t * 100).toFixed(1)}%;background:${hex(ROLE_COL[i])}"></span>` : '');
    return `<div class="mix-row"><span class="cc">${cc.toUpperCase()}</span>`
      + `<span class="tot">${t.toLocaleString()}</span>`
      + `<span class="mix-bar">${[2, 3, 1, 0].map(seg).join('')}</span>`
      + `<span class="n">${S('rowExit', { pct: exitPct({ r, t }) })}</span></div>`;
  }).join('');
  const byExit = [...rows].sort((a, b) => exitPct(b) - exitPct(a));
  const fmt = (x) => `${x.cc.toUpperCase()} ${exitPct(x)}%`;
  const note = $('mix-note');
  if (note) {
    note.textContent = S('noteMix', {
      hi: byExit.slice(0, 3).map(fmt).join(S('listSep')),
      lo: byExit.slice(-3).reverse().map(fmt).join(S('listSep')),
    });
  }
}

// ---- 點國家看細節 ----
// 球面上讀得到的只有國碼與台數，排名、權重佔比、角色組成這些都得點一下才給。
let CC_STATS = null;
let SNAP_ASN = null, SNAP_VER = null, SNAP_ASN_TOP = null;
// OONI 的觀測。這份資料的授權跟 Onionoo 那份不同（CC BY-NC-SA 4.0），所以分開存也分開讀，
// 畫面上的 credit 要各自標註。細節看 tools/gen_ooni_snapshot.py。
let OONI = null;
// Tor Metrics 的使用者面（CC0）與 Access Now 的斷網事件（CC BY 4.0）。
// 三份外部資料三種授權，所以三個檔案分開讀，credit 也各自標。
let TORUSERS = null, SHUTDOWNS = null, NETUSERS = null, BATHY = null, SEACABLE = null, LANDING = null, POWER = null, TWADMIN = null, GRID = null, ENERGY = null;
// 國界與中繼快照留一份在手上。讀者後來才打開的層有幾支要拿它們重算，海岸線要
// 國界判台灣那一圈，使用者數那一份要快照裡的台數才填得出排行。
let WORLD = null, SNAP = null;
let USERS_MAP = null; // ISO2 → 使用者數，給 users 模式的色階用，載入時建一次
function buildStats(snap) {
  SNAP_ASN = snap.asn || null;
  SNAP_VER = snap.version || null;
  SNAP_ASN_TOP = snap.asnTop || null;
  const mix = roleBreakdown(snap);
  const w = new Map();
  for (const [cc, , wt] of snap.relays) {
    if (NO_PLACE.has(cc)) continue;
    w.set(cc, (w.get(cc) || 0) + wt);
  }
  const totalN = [...mix.values()].reduce((a, r) => a + r[0] + r[1] + r[2] + r[3], 0);
  const totalW = [...w.values()].reduce((a, x) => a + x, 0);
  const byN = [...mix.entries()].map(([cc, r]) => [cc, r[0] + r[1] + r[2] + r[3]]).sort((a, b) => b[1] - a[1]);
  const byW = [...w.entries()].sort((a, b) => b[1] - a[1]);
  const rankN = new Map(byN.map(([cc], i) => [cc, i + 1]));
  const rankW = new Map(byW.map(([cc], i) => [cc, i + 1]));
  // 全網整體的出口比例：總出口台數 ÷ 總台數。不是各國比例的平均（那是 19%，
  // 因為小國拉低了），拿來跟單一國家對照時要講清楚是哪一種。
  // 各國最大托管商的佔比。這是比例不是台數，所以另外算一份。
  const conc = new Map(), asn = SNAP_ASN || {};
  const cntByCC = new Map(byN);
  for (const cc in asn) {
    const t = cntByCC.get(cc) || 0;
    const topN = (asn[cc].t && asn[cc].t[0] && asn[cc].t[0][2]) || 0;
    if (t >= CONC_MIN && topN) conc.set(cc, topN / t * 100);
  }
  let exitAll = 0;
  for (const r of mix.values()) exitAll += r[2] + r[3];
  CC_STATS = { mix, w, totalN, totalW, rankN, rankW, conc, cnt: cntByCC, exitShare: exitAll / totalN };
}

// 工作坊導覽要插進文案的數字。每次換站都重取一次，按過即時更新之後跟著變。
//
// 百分比的格式跟國家標籤那邊同一套：小數點後一位，低於 0.05 收成 <0.1。少了這條，
// 台灣那一筆 0.007% 會被四捨五入成 0.0%，讀起來像一台都沒有。
function tourStats() {
  const s = CC_STATS;
  if (!s) return {};
  const n = (cc) => (s.cnt.get(cc) || 0);
  const pct = (cc) => {
    const v = (s.w.get(cc) || 0) / (s.totalW || 1) * 100;
    return v < 0.05 ? '<0.1' : v.toFixed(1);
  };
  return {
    total: s.totalN.toLocaleString(),
    countries: s.cnt.size,
    usN: n('us').toLocaleString(), usPct: pct('us'),
    deN: n('de').toLocaleString(), dePct: pct('de'),
    twN: n('tw'), twRank: s.rankN.get('tw') || '—', twPct: pct('tw'),
    blockedN: (OONI && OONI.blocked && OONI.blocked.length) || 0,
  };
}

// 哪幾站的資料真的載到了。
//
// 使用者估計那一站要有 torusers.json，台灣那兩站要有縣市界加上電力那幾份之一。
// 抓不到就把整站抽掉，站數跟著少一站。留一站空畫面的話，講者得在台前臨時解釋
// 為什麼什麼都沒有，那比少講一站糟得多。
function tourAvailable() {
  return {
    users: !!USERS_MAP,
    tw: !!(TWADMIN && (POWER || GRID)),
  };
}

// 這個國家在中繼以外的資料裡有沒有東西。
//
// 中繼分布是這張圖的主軸，但不是唯一的內容。這個站真正在講的那些地方，
// 伊朗、緬甸、敘利亞、北韓，全都沒有中繼，卻有 OONI 的連線受阻觀測與斷網紀錄。
// 只用中繼決定「哪些國家點得到」，等於把最相關的那批國家鎖在畫面外。
function hasCountryData(cc) {
  if (OONI && OONI.cc && OONI.cc[cc] && OONI.cc[cc][0]) return true;
  if (SHUTDOWNS && SHUTDOWNS.cc && SHUTDOWNS.cc[cc]) return true;
  if (TORUSERS && TORUSERS.bridge && (TORUSERS.bridge[cc] || []).length) return true;
  return false;
}

function showCountry(cc) {
  const card = $('cc-card');
  if (!card || !CC_STATS) return;
  const r = CC_STATS.mix.get(cc);
  // 沒有中繼也要開得起來，只要別的資料裡有它。全部都沒有才不開。
  if (!r && !hasCountryData(cc)) return;
  const t = r ? r[0] + r[1] + r[2] + r[3] : 0;
  $('cc-code').textContent = cc.toUpperCase();
  $('cc-sub').textContent = r
    ? S('cardSub', { n: t.toLocaleString(), rank: CC_STATS.rankN.get(cc) })
    : S('cardNoRelay');
  // 角色比例條沒有中繼就沒有東西可畫，整條收掉而不是留一截空軌
  $('cc-bar').hidden = !r;
  if (r) {
    $('cc-bar').innerHTML = [2, 3, 1, 0]
      .map((i) => (r[i] ? `<span style="width:${(r[i] / t * 100).toFixed(1)}%;background:${roleHex(i)}"></span>` : ''))
      .join('');
  }
  const pct = (x) => (x < 1 ? x.toFixed(2) : x.toFixed(1));
  // 中繼相關的那幾段沒有中繼就整批跳過，其餘（使用者、OONI、橋接、斷網）照樣接上
  const relayPart = r
    ? S('cardShare', {
      share: pct(t / CC_STATS.totalN * 100),
      w: pct((CC_STATS.w.get(cc) || 0) / CC_STATS.totalW * 100),
      wrank: CC_STATS.rankW.get(cc),
      exit: Math.round((r[2] + r[3]) / t * 100), all: Math.round(CC_STATS.exitShare * 100),
    })
    + versionPart(cc)
    + `<div class="cc-roles">`
    + [1, 3, 2, 0].map((k) => `<span class="chip" style="--c:${roleHex(k)}">${ROLE_NAME[k]} ${r[k].toLocaleString()}</span>`).join('')
    + `</div>`
    : '';
  $('cc-body').innerHTML =
    // 卡片會長到十幾行，能併一行的就別換行。三段各自很短，接起來還在一行內
    relayPart
    + usersLine(cc, t)
    + hostingLine(cc, t)
    + ooniLine(cc)
    + bridgeLine(cc)
    + shutdownLine(cc)
    + radarLine(cc)
    + cardNote(cc);
  card.hidden = false;
  stopSpin();
}

// 托管商：這一國的中繼實際上放在誰的機房。國界分散不等於機房分散。
function hostingLine(cc, total) {
  const a = SNAP_ASN && SNAP_ASN[cc];
  if (!a || !a.t || !a.t.length) return '';
  const [, name, n] = a.t[0];
  const pct = Math.round(n / total * 100);
  // 次要業者接在同一句裡。手機沒有 hover，藏進 title 等於藏起來
  const rest = a.t.slice(1).map(([id, nm, k]) => `${nm || id} ${k}`).join(S('listSep'));
  return `<div class="cc-sub2">` + S('cardHosting', { name: name || a.t[0][0], n, pct })
    + (rest ? S('cardHostingRest', { rest }) : '') + S('cardHostingAll', { n: a.n }) + `</div>`;
}

// 跑官方建議版本的台數。這是維運品質，跟佔比、權重同屬「這一國中繼的數字」，
// 短短一句自己佔一行太浪費，接在第一行結尾。
// 分數要附百分比，3037/3252 這種數字沒人心算得出來。
function versionPart(cc) {
  const v = SNAP_VER && SNAP_VER[cc];
  if (!v || !v[0]) return '';
  return S('cardVersion', { ok: v[1], tot: v[0], pct: Math.round(v[1] / v[0] * 100) });
}
// OONI 對這一國的觀測。措辭刻意停在「沒有照預期完成」，不寫成封鎖率。
// anomaly 的成因包含審查、網路不穩與 ISP 故障，單看比率沒辦法分辨是哪一種，
// 只有高到極端才敢指名（那幾國在 blocked 清單裡，另外給一句話）。
function ooniLine(cc) {
  if (!OONI || !OONI.cc) return '';
  const o = OONI.cc[cc];
  if (!o || !o[0]) return '';
  const [m, a] = o;
  const pct = a / m * 100;
  const blocked = (OONI.blocked || []).includes(cc);
  const val = pct < 10 ? pct.toFixed(1) : Math.round(pct);
  // 成因的免責統一收在卡片末尾那行，不逐項重複
  return `<div class="cc-sub2${blocked ? ' warn' : ' dim'}">`
    + S('cardOoni', { days: OONI.days, n: m.toLocaleString(), pct: val })
    + (blocked ? S('cardOoniBlocked') : '') + `</div>`;
}

// 這一國有多少人在用。中繼數是供給端，這是需求端，兩個數字擺在一起才看得出落差。
// 這一國有多少人上網。用途是給上面那個 Tor 使用者數當脈絡：兩國的 Tor 人數差很多時，
// 先看得出來是不是單純因為一邊上網的人本來就少。
//
// 刻意只呈現比例，不換算成「每十萬上網人口有幾人用 Tor」。Tor 的人數本身是估計值，
// 信心區間寬到上下差好幾倍，除以人口之後不確定性一點都沒少，卻會長得像一個精確的比值。
// 分子分母各自呈現，讓讀的人自己拿捏，比端出一個假精確的數字誠實。
//
// 回傳 [片語, 是否來自替代來源]。台灣走的是 alt 那條，World Bank 沒有收錄台灣。
function netPctLine(cc) {
  if (!NETUSERS) return null;
  const main = NETUSERS.pct && NETUSERS.pct[cc];
  if (main) return [S('cardNetPct', { pct: main[0], year: main[1] }), false];
  const alt = NETUSERS.alt && NETUSERS.alt.pct && NETUSERS.alt.pct[cc];
  // 機關名走 i18n，不要直接內插 NETUSERS.alt.source。那個欄位是資料檔裡寫死的繁中，
  // 內插進去英文版會變成一句英文中間夾一段繁體中文的機關名。
  if (alt) return [S('cardNetPctAlt', { pct: alt[0], year: alt[1], src: S('netAltSource') }), true];
  return null;
}

// 措辭要留住「估計」兩個字，Tor Metrics 是用中繼收到的目錄請求反推的，信心區間很寬
// （台灣 10,585 人的區間是 3,722 到 21,578），寫成確定數字是騙人的。
function usersLine(cc, relays) {
  if (!TORUSERS || !TORUSERS.users) return '';
  const u = TORUSERS.users[cc];
  if (!u) return '';
  const [cur, avg] = u;
  // 每台中繼「服務」多少使用者。這不是真的負載，只是兩個數字的比值，用來凸顯落差。
  const per = relays ? Math.round(cur / relays) : 0;
  const net = netPctLine(cc);
  return `<div class="cc-sub2">`
    + S('cardUsers', { n: cur.toLocaleString(), days: TORUSERS.days, avg: avg.toLocaleString() })
    + (per ? S('cardUsersPer', { n: per.toLocaleString() }) : '')
    + (net ? net[0] : '') + `</div>`;
}

// 這一國的人用什麼方式繞過封鎖。跟 ooni.json 那層是一組的：OONI 說連不上，這裡說改用什麼。
const PT_NAME = { '<OR>': null, obfs4: 'obfs4', obfs3: 'obfs3', snowflake: 'snowflake', webtunnel: 'webtunnel', meek: 'meek', conjure: 'conjure' };
function bridgeLine(cc) {
  if (!TORUSERS || !TORUSERS.bridge) return '';
  const b = TORUSERS.bridge[cc];
  if (!b || !b.length) return '';
  const list = b.map(([t, n]) =>
    `<span class="chip2">${(t === '<OR>' ? S('ptPlain') : (PT_NAME[t] || t))} ${n.toLocaleString()}</span>`).join('');
  return `<div class="cc-sub2 bridges">${S('cardBridge')}${list}</div>`;
}

// 這一國被整個關掉過幾次，以及理由。
// Conflict 與 Communal violence 未必是政府主動決策（可能是戰事打壞基礎設施），
// 資料裡分開算過，這裡只把「資訊管制類」的件數單獨講出來，不把全部件數講成政府封鎖。
// 成因的中譯。值是 i18n 的 key，實際字串由語言表決定。
const CAUSE_KEY = {
  'Conflict': 'causeConflict', 'Protests': 'causeProtests', 'Information control': 'causeInfo',
  'Communal violence': 'causeCommunal', 'Exam cheating': 'causeExam',
  'Visits by government officials': 'causeVisit', 'Elections': 'causeElection',
  'Other': 'causeOther', 'Unknown': 'causeUnknown',
};
function shutdownLine(cc) {
  if (!SHUTDOWNS || !SHUTDOWNS.cc) return '';
  const s = SHUTDOWNS.cc[cc];
  if (!s) return '';
  const [n, ctl, year, causes] = s;
  const top = Object.entries(causes || {}).slice(0, 3)
    .map(([k, v]) => `${(CAUSE_KEY[k] ? S(CAUSE_KEY[k]) : k)} ${v}`).join(S('listSep'));
  const [y0] = SHUTDOWNS.years || [];
  return `<div class="cc-sub2 warn">`
    + (y0 ? S('cardShutdownHead', { y0 }) : '') + `<b>${n}</b>` + S('cardShutdownN')
    + (year ? S('cardShutdownYear', { y: year }) : '')
    + (ctl ? S('cardShutdownCtl', { n: ctl }) : '')
    + (top ? S('cardShutdownTop', { top }) : '') + `</div>`;
}

// 三份資料各自的但書收成一行。逐項標註會讓每一類都多佔一行，卡片就是這樣長起來的。
// 這些話不能省：人數是估計值、OONI 的異常不等於審查、武裝衝突類的關閉未必是政府下令。
function cardNote(cc) {
  const bits = [];
  if (TORUSERS && TORUSERS.users && TORUSERS.users[cc]) bits.push(S('cardNoteUsers'));
  // 上網比例走替代來源的那幾筆（目前只有台灣）要講一句，方法論跟其他國家不同。
  const net = netPctLine(cc);
  if (net && net[1] && TORUSERS && TORUSERS.users && TORUSERS.users[cc]) bits.push(S('cardNoteNetAlt'));
  if (OONI && OONI.cc && OONI.cc[cc]) bits.push(S('cardNoteOoni'));
  if (SHUTDOWNS && SHUTDOWNS.cc && SHUTDOWNS.cc[cc]) bits.push(S('cardNoteShutdown'));
  return bits.length ? `<div class="cc-sub2 tiny dim">${bits.join('。')}。</div>` : '';
}

// 往外連到 Cloudflare Radar。只給連結，不取它的資料：Radar 的 API 要 Cloudflare 帳號的
// token，靜態站得把金鑰帶進產快照的流程，而連結不構成任何重製，也就沒有授權要處理。
//
// URL 格式是 radar.cloudflare.com/{國碼} 與 /as{編號}。開發環境的 DNS 擋掉了這個網域，
// 沒辦法在這裡自動驗證，格式集中在這兩個函式，真的變了就改這裡。
//
// 這是講隱私的站，點出去等於告訴 Cloudflare 有人在看哪一國、哪一家業者，所以連結
// 一律帶 noreferrer，也不自動預先載入。
const RADAR = 'https://radar.cloudflare.com/';
const extLink = (href, text, title) =>
  `<a href="${href}" target="_blank" rel="noopener noreferrer external"${title ? ` title="${title}"` : ''}>${text} ↗</a>`;

function radarLine(cc) {
  const asn = SNAP_ASN && SNAP_ASN[cc];
  const top = asn && asn.t && asn.t[0];
  // Onionoo 給的是 AS12345，Radar 的網址要小寫的 as12345
  const asLink = top && /^AS\d+$/i.test(top[0])
    ? extLink(RADAR + top[0].toLowerCase(), top[1] || top[0], S('cardRadarTipAs'))
    : '';
  return `<div class="cc-sub2 dim ext">${S('cardRadar')}<span class="tiny">${S('cardRadarOff')}</span>${S('backendSep')}`
    + extLink(RADAR + cc, cc.toUpperCase(), S('cardRadarTipCc'))
    + (asLink ? `、${asLink}` : '') + `</div>`;
}

function hideCountry() { const c = $('cc-card'); if (c) c.hidden = true; }

// ── 點台灣的設施看細節 ────────────────────────────────────────────
//
// 電廠、變電所、海纜登陸點都是 InstancedMesh 上的小點，畫在螢幕上只有幾個像素。
// 用 Raycaster 對那些八面體做精確命中，實際上很難點得到，會變成一直點不中的挫折。
//
// 改成螢幕空間的最近命中：把候選點投影到畫面座標，取離游標最近且在門檻內的那一個。
// 命中範圍固定是像素，不隨縮放變化，手感一致。判正反面沿用 updateLabels 那套
// nearZ 門檻，背面的點不該被點到。
//
// 輸電線是線段不是點，用 Raycaster 配 Line.threshold，那個本來就是為線設計的。
// 線的優先序放最後，點壓在線上的時候應該選點。
const PICK_PX = 16;        // 點的命中半徑（像素）
const PICK_LINE = 0.035;   // 線的命中門檻（世界單位）
const pickRay = new THREE.Raycaster();
const pickV = new THREE.Vector3();
const pickNdc = new THREE.Vector2();

function projectPoint(lat, lon, r, nearZ) {
  llToVec(lat, lon, r, pickV);
  pickV.applyMatrix4(globe.matrixWorld);
  if (pickV.z <= nearZ) return null;          // 在地球背面
  pickV.project(camera);
  return { x: (pickV.x * 0.5 + 0.5) * innerWidth, y: (-pickV.y * 0.5 + 0.5) * innerHeight };
}

/** 回傳 {kind, data} 或 null。kind 是 plant / sub / landing / line。 */
function pickFeature(sx, sy) {
  // 還沒淡入的層不該點得到，但登陸點不在那批裡。它的材質 opacity 寫死 0.85，
  // 從太空視角就一直看得見（那是刻意的，海岸邊幾點微光）。一律擋掉的話會變成
  // 螢幕上明明有一個亮點，點下去卻毫無反應，而且沒有任何提示說明為什麼。
  const deep = twSwapT() > 0.05;
  globe.updateMatrixWorld();
  camera.updateMatrixWorld();
  const nearZ = R * R / camera.position.z;
  let best = null;
  const consider = (kind, data, lat, lon, r) => {
    const p = projectPoint(lat, lon, r, nearZ);
    if (!p) return;
    const d = Math.hypot(p.x - sx, p.y - sy);
    if (d > PICK_PX) return;
    // 同樣距離時照 kind 的順序決定，電廠優先於變電所優先於登陸點
    if (!best || d < best.d) best = { kind, data, d };
  };
  if (deep) {
    for (const p of gridPlants()) consider('plant', p, p.lat, p.lon, R * PLANT_LIFT);
    for (const s of powerPoints()) consider('sub', s, s.lat, s.lon, R * SUB_LIFT);
    for (const r of renewSites()) consider('renew', r, r.lat, r.lon, R * RENEW_LIFT);
  }
  for (const l of (LANDING && LANDING.points) || []) consider('landing', l, l.lat, l.lon, R * LANDING_LIFT);
  if (best) return best;

  // 沒點到點才輪到線
  if (!deep) return null;
  if (!gridLineMat || !GRID || !GRID.lines || !GRID.lines.length) return null;
  pickNdc.set((sx / innerWidth) * 2 - 1, -(sy / innerHeight) * 2 + 1);
  pickRay.setFromCamera(pickNdc, camera);
  pickRay.params.Line = { threshold: PICK_LINE };
  const seg = globe.children.find((o) => o.isLineSegments && o.material === gridLineMat);
  if (!seg) return null;
  const hit = pickRay.intersectObject(seg, false)[0];
  if (!hit) return null;
  // Raycaster 給的是第幾個頂點，換算回是第幾條線再查名稱
  let idx = (hit.index !== undefined ? hit.index : 0), acc = 0;
  for (const ln of GRID.lines) {
    const verts = (ln.p.length / 2 - 1) * 2;   // 每段兩個頂點
    if (idx < acc + verts) return { kind: 'line', data: ln, d: 0 };
    acc += verts;
  }
  return { kind: 'line', data: GRID.lines[0], d: 0 };
}

// 變電所卡片上的容量計。裝置容量、可靠容量、尖峰負載三個數字都是 MVA，擺在同一條
// 軸上，N-1 的定義就變成看得到的幾何：可靠容量那道刻度到裝置容量之間的斜紋帶，
// 寬度正好是最大那一台主變壓器，故障時消失的就是那一段。負載填色越過刻度，
// 意思是尖峰時掉一台會撐不住。
//
// 軸長取 max(裝置容量, 尖峰負載)。全台只有光洲一座的尖峰負載超過裝置容量，多 4.4%，
// 軸長若固定在裝置容量，那一座的填色會直接撞頂看不出溢出。所以軸長跟著放大，
// 裝置容量改用刻度標出來，其餘 262 座的裝置容量刻度就落在軌道尾端。
function subGauge(d) {
  const one = (x) => Math.round(x * 10) / 10;
  const hex = (n) => '#' + n.toString(16).padStart(6, '0');
  const scale = Math.max(d.cap, d.load) || 1;
  const pct = (v) => (v / scale * 100).toFixed(2);
  const over = !d.solo && d.load > d.rel;
  // 裝置容量的刻度貼在尾端時不必畫，軌道邊界本身就是它
  const capInside = d.cap / scale < 0.985;
  // 可靠容量與裝置容量太靠近時只留一個標籤，兩個疊在一起誰都讀不到。台電那份有
  // 七座把可靠容量填得跟裝置容量一樣，那幾座的斜紋帶是零寬。
  const relLabel = (d.cap - d.rel) / scale > 0.09;

  const seg = [];
  // 刻度貼在尾端時改成靠右對齊。left:100% 的那 2px 會整條被軌道的 overflow:hidden
  // 切掉，可靠容量等於裝置容量的那七座就看不到刻度，文字卻說刻度落在尾端。
  const tick = (v) => `<span class="tk" style="${v / scale > 0.995 ? 'right:0' : `left:${pct(v)}%`}"></span>`;
  // 標籤貼著軸上的位置走。置中在兩端會溢出卡片，所以靠邊時改成貼邊對齊，
  // 標籤的邊界就落在刻度上，指向關係不會跑掉。
  const anchor = (v) => {
    const t = v / scale;
    if (t < 0.12) return 'left:0';
    if (t > 0.88) return `right:${(100 - t * 100).toFixed(2)}%`;
    return `left:${pct(v)}%;transform:translateX(-50%)`;
  };
  const lab = [];
  if (d.solo) {
    // 只有一台主變的站，沒有 N-1 可言，只畫負載對裝置容量。顏色沿用地圖上給
    // 這類站的灰，一眼就知道它不在負載率的色階裡。
    seg.push(`<span style="left:0;width:${pct(d.load)}%;background:${hex(COL.powSolo)}"></span>`);
    lab.push(`<span style="left:0">${S('gLoad', { v: one(d.load) })}</span>`);
  } else {
    seg.push(`<span style="left:0;width:${pct(Math.min(d.load, d.rel))}%;background:${hex(COL.powLo)}"></span>`);
    if (over) seg.push(`<span style="left:${pct(d.rel)}%;width:${pct(d.load - d.rel)}%;background:${hex(COL.powHi)}"></span>`);
    seg.push(`<span class="n1" style="left:${pct(d.rel)}%;width:${pct(d.cap - d.rel)}%"></span>`);
    seg.push(tick(d.rel));
    lab.push(`<span style="left:0${over ? `;color:${hex(COL.powHi)}` : ''}">${S('gLoad', { v: one(d.load) })}</span>`);
    if (relLabel) lab.push(`<span style="${anchor(d.rel)}">${S('gRel', { v: one(d.rel) })}</span>`);
  }
  if (capInside) seg.push(tick(d.cap));
  lab.push(`<span style="${capInside ? anchor(d.cap) : 'right:0'}">${S('gCap', { v: one(d.cap) })}</span>`);

  return `<div class="tr">${seg.join('')}</div><div class="sc">${lab.join('')}</div>`;
}

// 刻度標籤會不會擠在一起，跟語言與字型都有關，用字數估不準。實測 rel/cap 為 0.75
// 的那 29 座只在英文版擠到，0.8333 的那一座三種語言都擠。所以渲染完直接量 bounding
// box，真的疊到才把裝置容量挪到第二行，橫向位置保持不動，指向的刻度才不會跑掉。
// 卡片要先顯示出來才量得到，隱藏中的元素 getBoundingClientRect 全是零。
function fitGaugeScale(bar) {
  if (!bar || !bar.classList.contains('gauge')) return;
  bar.classList.remove('two');
  const ls = [...bar.querySelectorAll('.sc > span')];
  for (let i = 1; i < ls.length; i++) {
    const a = ls[i - 1].getBoundingClientRect(), b = ls[i].getBoundingClientRect();
    if (b.left < a.right + 6) { bar.classList.add('two'); return; }
  }
}

function showFeature(hit) {
  const card = $('cc-card');
  if (!card) return;
  const d = hit.data;
  const zh = LANG !== 'en';
  const num = (x) => (x === null || x === undefined ? '–' : Math.round(x * 10) / 10);
  let code = '', sub = '', body = '';
  if (hit.kind === 'plant') {
    const table = (STR[LANG] || STR['zh-TW']).genTypes || {};
    code = d.name;
    sub = table[d.type] || d.type;
    const duty = d.cap > 0 ? (d.out / d.cap * 100).toFixed(0) : null;
    body = S('pkPlant', {
      units: d.units, cap: num(d.cap).toLocaleString(), out: num(d.out).toLocaleString(),
      duty: duty === null ? '–' : duty,
    });
  } else if (hit.kind === 'sub') {
    code = d.name;
    sub = countyName(d.county);
    // 三個數字都在圖上的標籤裡了，文字只講怎麼讀那張圖。
    // 可靠容量等於裝置容量的那七座沒有餘裕帶可指，換一段說明。
    const ratio = d.ratio === null ? '–' : Math.round(d.ratio * 100);
    body = (d.solo ? S('pkSubSolo', { cap: num(d.cap), load: num(d.load) })
      : S(d.cap - d.rel < 1e-9 ? 'pkSubFlat' : 'pkSub', { ratio }))
      + (d.area ? '<br>' + S('pkSubArea', { area: esc(d.area) }) : '');
  } else if (hit.kind === 'renew') {
    const table = (STR[LANG] || STR['zh-TW']).genTypes || {};
    code = d.name;
    sub = table[d.type] || d.type;
    body = S('pkRenew', {
      cap: num(d.cap).toLocaleString(),
      model: esc(d.model) || '–',
      units: d.units || '–',
      addr: esc(d.addr),
      prec: d.precision,
    });
  } else if (hit.kind === 'landing') {
    code = LANG === 'en' ? d.en : (LANG === 'zh-cn' ? d.zhCn : d.zh);
    sub = LANG === 'en' ? d.adminEn : (LANG === 'zh-cn' ? d.adminZhCn : d.admin);
    const meta = LP_PREC[d.precision];
    body = S('pkLanding', {
      prec: meta ? S(meta.key) : d.precision,
      cables: d.cables && d.cables.length ? d.cables.join(S('listSep')) : S('lpNoCable'),
    });
  } else {
    code = d.name || S('pkLineNoName');
    sub = `${(parseInt(d.volt, 10) || 0) / 1000} kV`;
    body = S('pkLine', { circuits: d.circuits || '–' });
  }
  $('cc-code').textContent = code;
  $('cc-sub').textContent = sub;
  // 那條比例條要嘛有內容要嘛整條收掉。留一條空的會變成一截灰軌，看起來像壞掉的
  // 進度條，實際上是上一張國家卡片留下的空殼。
  const bar = $('cc-bar');
  const hex = (n) => '#' + n.toString(16).padStart(6, '0');
  if (bar) {
    let html = '', gauge = false;
    if (hit.kind === 'sub' && d.cap > 0 && (d.solo || d.ratio !== null)) {
      html = subGauge(d);
      gauge = true;
    } else if (hit.kind === 'plant' && d.cap > 0) {
      // 當下出力佔裝置容量多少
      const w = clamp(d.out / d.cap, 0, 1) * 100;
      html = `<span style="width:${w.toFixed(1)}%;background:${hex(COL.plant)}"></span>`;
    }
    bar.classList.toggle('gauge', gauge);
    bar.innerHTML = html;
    bar.hidden = !html;
  }
  $('cc-body').innerHTML = body;
  card.hidden = false;
  fitGaugeScale(bar);
}

// 地圖模式：看全部，或單看某一種角色。陸地深淺就是該國在這個模式下的數量。
// 角色分布那四個 chip 直接當按鈕用，點下去地球就換成那個角色的色調。
/** 這個模式的色階。指標由層供應，角色是中繼那一層內部的切面。 */
function modeRamp(mode) { return METRICS[mode] || MODES[mode] || METRICS[DEFAULT_METRIC]; }

/**
 * 每個指標怎麼換算成一張「國碼對數值」的表。
 *
 * 宣告在 layers.js，算法在這裡，兩邊用 id 連起來，跟 REGISTRY 同一套分工。
 * 那邊是純資料要給 node 的檢查腳本讀，這邊要讀模組裡的統計。
 *
 * 供應它的那一層關掉時這裡拿不到東西，回空表，陸地就整片暗下去。
 */
const METRIC_VALUES = {
  'all-count': () => roleMap(undefined),
  'all-weight': () => (CC_STATS ? CC_STATS.w : new Map()),
  'conc': () => (CC_STATS ? CC_STATS.conc : new Map()),
  'users': () => USERS_MAP || new Map(),
  // 上網人口比例。World Bank 那份沒有收台灣，另一個來源補在 alt 裡，兩邊的方法論
  // 不同，國家卡片上會標出來，色階這一層只取數值。
  'netpct': () => {
    const m = new Map();
    if (!NETUSERS) return m;
    for (const [cc, v] of Object.entries(NETUSERS.pct || {})) if (v && v[0]) m.set(cc, v[0]);
    const alt = (NETUSERS.alt && NETUSERS.alt.pct) || {};
    for (const [cc, v] of Object.entries(alt)) if (v && v[0] && !m.has(cc)) m.set(cc, v[0]);
    return m;
  },
};

/** 某一種角色的台數。role 省略代表四種加起來。 */
function roleMap(role) {
  const m = new Map();
  if (!CC_STATS) return m;
  for (const [cc, r] of CC_STATS.mix) {
    const v = role === undefined ? r[0] + r[1] + r[2] + r[3] : r[role];
    if (v) m.set(cc, v);
  }
  return m;
}

function modeValues(mode) {
  const f = METRIC_VALUES[mode];
  if (f) return f();
  return roleMap(MODE_ROLE[mode]);
}

// 中繼點的顯示條件只有角色篩選。六角層是底圖，資料點疊在它上面，兩者不互斥。
function applyRoleVisibility() {
  const role = MODE_ROLE[MODE];
  for (const m of relayMeshes) m.visible = role === undefined || m.userData.role === role;
}

function setMode(mode) {
  // CC_STATS 是中繼快照算出來的。那一層被關掉之後它是 null，這裡照樣要走完，
  // 陸地亮度才會跟著暗下去。擋在門口的話關掉中繼，陸地還亮著上一次的台數。
  if (!GLOW || !(METRICS[mode] || MODES[mode])) return;
  MODE = mode;
  const values = modeValues(mode);
  paintGlow(values, GLOW.canvas, modeRamp(mode));
  GLOW.tex.needsUpdate = true;
  if (EAST) {
    paintEastLand(values, EAST.canvas, modeRamp(mode));
    EAST.tex.needsUpdate = true;
  }
  hexPaint(mode);
  const totalW = (CC_STATS && CC_STATS.totalW) || 1;
  // 國家標籤上那個數字怎麼寫，由指標自己宣告。角色那四個走預設的原值。
  const fmt = (METRICS[mode] && METRICS[mode].fmt) || 'count';
  for (const l of labels) {
    const v = values.get(l.cc) || 0;
    const pct = v / totalW * 100;
    const txt = fmt === 'share'
      ? (pct < 0.05 ? '<0.1%' : pct.toFixed(1) + '%')
      : fmt === 'pct' ? Math.round(v) + '%'
      : v.toLocaleString();
    l.el.innerHTML = `${l.cc.toUpperCase()}<i>${txt}</i>`;
    l.el.dataset.off = v ? '' : '1'; // 這個模式下沒有的國家就不標
  }
  measureLabels();
  applyRoleVisibility();
  const r = modeRamp(mode);
  const ramp = document.querySelector('#ramp i');
  if (ramp) ramp.style.background = `linear-gradient(90deg, ${MAP.land} 0 14%, ${r.lo} 14%, ${r.hi})`;
  syncMetricUI();
}

/**
 * 陸地亮度可以換哪幾個指標，由現在開著的層決定。
 *
 * 原本四顆寫死在 index.html 裡，使用者數那顆靠 hidden 控制。層能自己開關之後那個
 * 做法不夠用：供應指標的層一關，按鈕要跟著消失，不然按下去是一片全暗的陸地而
 * 圖例還寫著那個指標的名字。
 */
function buildMetricUI() {
  const box = $('metric-sw');
  if (!box) return;
  const list = LAYERS.flatMap((l) => (layerIsOn(l.id) ? (l.metrics || []) : []));
  box.innerHTML = list.map((m) =>
    `<button type="button" data-mode="${m.id}"${m.tip ? ` title="${esc(S(m.tip))}"` : ''}>${esc(S(m.label))}</button>`
  ).join('');
  box.hidden = !list.length;
  const lbl = $('lbl-brightness');
  if (lbl) lbl.hidden = !list.length;
  const ramp = $('ramp');
  if (ramp) ramp.hidden = !list.length;
  // 停在上面的那個指標被關掉了就換一個。留在原地的話陸地全暗，而圖例還寫著它。
  const has = (id) => list.some((m) => m.id === id);
  if (!has(MODE) && MODE_ROLE[MODE] === undefined && list.length) {
    setMode(has(DEFAULT_METRIC) ? DEFAULT_METRIC : list[0].id);
    return; // setMode 會自己回頭同步樣式
  }
  syncMetricUI();
}

function syncMetricUI() {
  for (const el of document.querySelectorAll('[data-mode]')) {
    const on = el.dataset.mode === MODE;
    el.classList.toggle('on', on);
    el.setAttribute('aria-pressed', on ? 'true' : 'false');
    if (MODE_ROLE[el.dataset.mode] !== undefined) el.title = on ? S('roleTipAll') : S('roleTipOne');
  }
}

// 托管商排行與亞洲對照。國界分散不代表機房分散，這兩塊把另一半講出來。
const ASIA = ['sg', 'jp', 'hk', 'kr', 'tw'];

/** 托管商排行與亞洲對照跟著中繼那一層走，兩邊都要自己管收放，不然關掉再打開會
 *  變成一塊沒有標題的排行榜，而內容是對的。 */
function sideBlock(box, lbl, note, on) {
  for (const el of [box, lbl, note]) if (el) el.hidden = !on;
  if (!on && box) box.innerHTML = '';
}

function fillAsn(snap) {
  const box = $('stat-asn');
  if (!snap || !snap.asnTop || !snap.asnTop.length) {
    sideBlock(box, $('lbl-asn'), $('asn-note'), false);
    return;
  }
  sideBlock(box, $('lbl-asn'), $('asn-note'), true);
  if (!box) return;
  const tot = snap.sampled || snap.total || 1;
  const max = snap.asnTop[0][2] || 1;
  box.innerHTML = snap.asnTop.slice(0, 8).map(([id, nm, n]) =>
    `<div class="mix-row"><span class="as-nm" title="${esc(id)}">${esc(nm || id)}</span>`
    + `<span class="tot">${n.toLocaleString()}</span>`
    + `<span class="mix-bar"><span style="width:${(n / max * 100).toFixed(1)}%;background:#c47ad8"></span></span>`
    + `<span class="n">${(n / tot * 100).toFixed(1)}%</span></div>`).join('');
  const note = $('asn-note');
  const v = snap.versionAll;
  if (note) {
    const top3 = snap.asnTop.slice(0, 3).reduce((a, x) => a + x[2], 0);
    note.innerHTML = S('noteAsn', { n: snap.asnCount || '?', pct: (top3 / tot * 100).toFixed(1) })
      + (v && v[0] ? S('noteAsnVer', { pct: Math.round(v[1] / v[0] * 100) }) : '');
  }
}

function fillAsia(snap) {
  const box = $('stat-asia');
  const cnt = new Map((snap && snap.countries) || []);
  const rows = ASIA.filter((cc) => cnt.has(cc)).sort((a, b) => cnt.get(b) - cnt.get(a));
  if (!rows.length) {
    sideBlock(box, $('lbl-asia'), null, false);
    return;
  }
  sideBlock(box, $('lbl-asia'), null, true);
  if (!box) return;
  const max = cnt.get(rows[0]) || 1;
  box.innerHTML = rows.map((cc) => {
    const n = cnt.get(cc);
    const a = snap.asn && snap.asn[cc];
    const conc = a && a.t && a.t[0] ? Math.round(a.t[0][2] / n * 100) : null;
    const hi = cc === 'tw' ? ' hi' : '';
    return `<div class="mix-row${hi}"><span class="cc">${cc.toUpperCase()}</span>`
      + `<span class="tot">${n.toLocaleString()}</span>`
      + `<span class="mix-bar"><span style="width:${(n / max * 100).toFixed(1)}%;background:#4fd58f"></span></span>`
      + `<span class="n">${a ? S('rowProviders', { n: a.n }) : ''}${conc !== null ? S('rowTopShare', { pct: conc }) : ''}</span></div>`;
  }).join('');
}

// OONI 觀測到 Tor 連線大量失敗的國家，一併把該國的中繼數擺出來。
// 這一塊的重點是兩個獨立來源撞在一起的那個結果：連不上 Tor 的地方，也幾乎沒有人在那裡跑中繼。
// 條的長度用異常率，數字給中繼數，讓「條很長、數字是 0」自己說話。
function fillOoni(snap) {
  const box = $('stat-ooni');
  // snap 是中繼快照。這一區列的是受阻的國家各有多少台中繼，中繼那一層關著就
  // 沒有對照可寫，整區收掉。
  if (!box || !snap || !OONI || !OONI.blocked || !OONI.blocked.length) {
    const t = $('lbl-ooni');
    if (t) t.hidden = true;   // 資料缺就連標題一起收掉，不要留空區塊
    return;
  }
  const cnt = new Map(snap.countries || []);
  box.innerHTML = OONI.blocked.map((cc) => {
    const o = OONI.cc[cc];
    const pct = o[1] / o[0] * 100;
    const n = cnt.get(cc) || 0;
    return `<div class="mix-row"><span class="cc">${cc.toUpperCase()}</span>`
      + `<span class="tot">${Math.round(pct)}%</span>`
      + `<span class="mix-bar"><span style="width:${pct.toFixed(1)}%;background:${'#' + COL.blocked.toString(16)}"></span></span>`
      + `<span class="n">${S('rowRelays', { n: n.toLocaleString() })}</span></div>`;
  }).join('');
  const note = $('ooni-note');
  if (!note) return;
  const all = OONI.all || [0, 0];
  // 措辭要停在「沒有照預期完成」。這個比率沒辦法區分審查、網路不穩與 ISP 故障，
  // 寫成封鎖率就是拿雜訊指控特定國家。
  // 門檻寫死在文案裡，改了 gen_ooni_snapshot.py 的 BLOCK_PCT 就會對不上，所以讀資料裡的值
  note.innerHTML = S('noteOoni', {
    days: OONI.days, thr: OONI.blockPct, avg: (all[1] / all[0] * 100).toFixed(0),
  });
}

// 使用者最多的國家，對照該國的中繼數。跟 fillOoni 那塊相反：那邊講「連不上的地方」，
// 這邊講「用的人最多的地方」，兩塊合起來才是完整的需求面。
function fillUsers(snap) {
  const box = $('stat-users');
  // 同 fillOoni，這一區把使用者數跟中繼數擺在一起看，少了任何一邊都不成立
  if (!box || !snap || !TORUSERS || !TORUSERS.users) {
    const t = $('lbl-users');
    if (t) t.hidden = true;   // 資料缺就連標題一起收掉，不要留空區塊
    return;
  }
  const cnt = new Map(snap.countries || []);
  const rows = Object.entries(TORUSERS.users).sort((a, b) => b[1][0] - a[1][0]).slice(0, 8);
  if (!rows.length) return;
  const max = rows[0][1][0];
  box.innerHTML = rows.map(([cc, [cur]]) => {
    const hi = cc === 'tw' ? ' hi' : '';
    return `<div class="mix-row${hi}"><span class="cc">${cc.toUpperCase()}</span>`
      + `<span class="tot">${cur.toLocaleString()}</span>`
      + `<span class="mix-bar"><span style="width:${(cur / max * 100).toFixed(1)}%;background:${METRICS.users.hi}"></span></span>`
      + `<span class="n">${S('rowRelays', { n: (cnt.get(cc) || 0).toLocaleString() })}</span></div>`;
  }).join('');
  const note = $('users-note');
  if (!note) return;
  const tw = TORUSERS.users.tw;
  // 中文用「萬」、英文用 million，兩個單位都傳進去讓各語言的句型自己挑。
  // 早先只傳一個 wan 而且多除了一次 100，畫面上把 308 萬寫成 3.08 萬，差一百倍。
  note.innerHTML = S('noteUsers', {
    wan: Math.round(TORUSERS.usersAll / 10000),
    mil: (TORUSERS.usersAll / 1e6).toFixed(1),
    date: TORUSERS.date,
  })
    + (tw ? S('noteUsersTw', { n: tw[0].toLocaleString(), relays: cnt.get('tw') || 0 }) : '')
    + S('noteUsersTail');
}

// 被整個關掉過的地方。這份資料的成因是人工查證後標註的，比測量類的異常率乾淨，
// 所以敢直接講「發生過什麼」。但件數多寡也反映了有沒有人在盯，沒人盯的地方不代表沒發生。
function fillShutdowns() {
  const box = $('stat-shutdown');
  if (!box || !SHUTDOWNS || !SHUTDOWNS.cc) {
    const t = $('lbl-shutdown');
    if (t) t.hidden = true;   // 資料缺就連標題一起收掉，不要留空區塊
    return;
  }
  const rows = Object.entries(SHUTDOWNS.cc).sort((a, b) => b[1][0] - a[1][0]).slice(0, 7);
  if (!rows.length) return;
  const max = rows[0][1][0];
  box.innerHTML = rows.map(([cc, [n, , year]]) => {
    return `<div class="mix-row"><span class="cc">${cc.toUpperCase()}</span>`
      + `<span class="tot">${S('rowTimes', { n })}</span>`
      + `<span class="mix-bar"><span style="width:${(n / max * 100).toFixed(1)}%;background:#e0663a"></span></span>`
      + `<span class="n">${S('rowLatest', { y: year || '—' })}</span></div>`;
  }).join('');
  const note = $('shutdown-note');
  if (!note) return;
  const [y0, y1] = SHUTDOWNS.years || [];
  const c = SHUTDOWNS.causesAll || {};
  const pick = (k) => c[k] || 0;
  note.innerHTML = S('noteShutdown', {
    y0, y1, total: SHUTDOWNS.total,
    conflict: pick('Conflict'), protest: pick('Protests'), info: pick('Information control'),
    exam: pick('Exam cheating'), visit: pick('Visits by government officials'),
  });
}

// snapshot 的 countries 是伺服器端聚合的準確值；舊快照沒這欄位就退回逐台樣本統計
function countryCounts(snap) {
  const m = new Map();
  for (const [cc, n] of snap.countries || snap.topCountries || []) m.set(cc, n);
  if (!m.size) for (const [cc] of snap.relays) m.set(cc, (m.get(cc) || 0) + 1);
  return m;
}

function fillPanel(snap, drawn) {
  $('stat-total').textContent = snap.total.toLocaleString();
  $('stat-pub').textContent = (snap.published || '').replace(' ', ' · ') + ' UTC'
    + (snap.live ? S('liveTag') : '');
  const br = snap.byRole || {};
  const modeOf = { 0: 'middle', 1: 'guard', 2: 'exit', 3: 'both' };
  $('stat-role').innerHTML = [1, 3, 2, 0].map((k) =>
    `<span class="chip act" role="button" tabindex="0" data-mode="${modeOf[k]}" style="--c:${roleHex(k)}">${ROLE_NAME[k]} ${(br[k] || 0).toLocaleString()}</span>`
  ).join('');
  // 地球上畫出來的台數少於總數時要講清楚，別讓人以為每一台都在畫面上
  const miss = snap.total - drawn;
  if (drawn && miss > 0) {
    $('gap').textContent = miss <= (snap.noPlace || 0) + 5
      ? S('gapNoPlace', { n: miss })
      : S('gapPartial', { drawn: drawn.toLocaleString(), miss: miss.toLocaleString() });
  }
}

// ---- 即時更新 ----
//
// 預設讀站上的靜態快照，完全不對外連線。這個功能要使用者自己按下去才會動，因為按下去
// 等於把他的 IP 送到 onionoo.anoni.net，在一個講隱私的站上，這件事要他自己決定，
// 按鈕旁邊也直接寫明會連到哪裡。
//
// 只做中繼這一份。海纜、國界是幾乎不動的資料，OONI 是 30 天滾動視窗、使用者估計是
// 每日更新，即時抓都沒有意義，而且 api.ooni.org 沒有回 Access-Control-Allow-Origin，
// 前端本來就打不到。
const LIVE_API = 'https://onionoo.anoni.net/v1/details';
const LIVE_FIELDS = 'country,flags,consensus_weight,as,as_name,recommended_version';
// 這三個要跟 tools/gen_tor_snapshot.py 的同名常數一致，不然即時跟靜態兩份會長得不一樣
const AS_TOP_PER_COUNTRY = 3, AS_TOP_GLOBAL = 15, AS_NAME_MAX = 26;

// .onion 與 IPFS 版本不給這個按鈕。onion 上打 clearnet 端點會脫離 onion 的保護範圍，
// IPFS 版本的定位是離線也能看，對外連線跟那個定位相衝。
function liveAllowed() {
  return !offlineFirst();
}

// AS 的註冊名稱不一定是公司。個人申請的 AS 登記的就是持有人本名，把它印在畫面上等於
// 公告「這個人在這個國家跑中繼」。判斷刻意設成「預設當個人」：找不到機構線索又長得像
// 人名就不用名稱，退回顯示 AS 號碼。這份規則要跟 tools/gen_tor_snapshot.py 保持一致，
// 那邊是靜態快照的入口，這邊是「即時更新」的入口，漏掉任何一邊名字都會回到畫面上。
const ORG_HINT = /(\b(gmbh|ltd|llc|inc|corp|co|company|limited|holding|group|ag|a\/s|as|ab|oy|oyj|ehf|b\.?v|n\.?v|s\.?a|s\.?r\.?l|s\.?r\.?o|sas|sarl|sia|ou|kft|zrt|spa|srl|se|plc|lp|llp|pty|pte|sdn|bhd|pt|kk|gk|shpk|d\.?o\.?o|tic|san|doo|aps)\b|network|net|hosting|host|server|cloud|data|internet|telecom|telekom|comm|system|solution|technolog|service|digital|media|computer|broadband|cyber|online|infra|colo|datacenter|carrier|isp|exchange|vpn|proxy|web|domain|register|telefon|mobile|wireless|fiber|fibre|satellite|transit|peering|telephone|distance|global|connectivity|bilisim|servicos|platform|foundation|forening|stiftung|association|society|club|universit|institut|research|academ|school|college|library|museum|church|ministry|government|council|agency|bureau|authority|federation|union|alliance|coalition|cooperative|collective|project|initiative|lab|team|community|nonprofit|ngo|trust|fund|amendment|liberty|freedom|privacy|rights|frihet|digitala|\d)/i;
function isPersonName(name) {
  const s = (name || '').trim();
  if (!s) return false;
  if (s.toLowerCase().includes('trading as')) return true;
  if (ORG_HINT.test(s)) return false;
  // 不設詞數上限，理由同 gen_tor_snapshot.py：人名長度沒有上限
  const w = s.split(/\s+/);
  return w.length > 1 && w.every((x) => x && x[0] === x[0].toUpperCase());
}

// 把逐台資料聚合成跟 snapshot.json 同構的物件。欄位定義照 tools/gen_tor_snapshot.py，
// 那支腳本改了輸出格式，這裡要跟著改。
function aggregateLive(relays, published) {
  const out = [], rc = {};
  const cnt = new Map(), asByCC = new Map(), asGlobal = new Map();
  const asNames = new Map(), verByCC = new Map();
  for (const r of relays) {
    const cc = (r.country || '??').toLowerCase();
    cnt.set(cc, (cnt.get(cc) || 0) + 1);
    if (NO_PLACE.has(cc)) continue;   // 地球上沒有位置可放
    const fl = r.flags || [];
    const role = (fl.indexOf('Exit') >= 0 ? 2 : 0) + (fl.indexOf('Guard') >= 0 ? 1 : 0);
    out.push([cc, role, r.consensus_weight | 0]);
    rc[role] = (rc[role] || 0) + 1;
    const asn = r.as;
    if (asn) {
      let m = asByCC.get(cc);
      if (!m) asByCC.set(cc, m = new Map());
      m.set(asn, (m.get(asn) || 0) + 1);
      asGlobal.set(asn, (asGlobal.get(asn) || 0) + 1);
      if (r.as_name && !asNames.has(asn) && !isPersonName(r.as_name)) asNames.set(asn, String(r.as_name).slice(0, AS_NAME_MAX));
    }
    let v = verByCC.get(cc);
    if (!v) verByCC.set(cc, v = [0, 0]);
    v[0]++;
    if (r.recommended_version) v[1]++;
  }
  const top = (m, n) => [...m.entries()].sort((a, b) => b[1] - a[1]).slice(0, n);
  const asn = {};
  for (const [cc, m] of asByCC) {
    asn[cc] = { t: top(m, AS_TOP_PER_COUNTRY).map(([a, n]) => [a, asNames.get(a) || '', n]), n: m.size };
  }
  const version = {};
  let vTotal = 0, vRec = 0;
  for (const [cc, v] of verByCC) { version[cc] = v; vTotal += v[0]; vRec += v[1]; }
  const countries = [...cnt.entries()].sort((a, b) => b[1] - a[1]);
  let noPlace = 0;
  for (const [cc, n] of countries) if (NO_PLACE.has(cc)) noPlace += n;
  return {
    published, source: 'onionoo.anoni.net', live: true,
    total: relays.length, sampled: out.length, noPlace,
    byRole: rc, topCountries: countries.slice(0, 20), countries,
    asn, asnTop: top(asGlobal, AS_TOP_GLOBAL).map(([a, n]) => [a, asNames.get(a) || '', n]),
    asnCount: asGlobal.size, version, versionAll: [vTotal, vRec], relays: out,
  };
}

// 用新的快照重畫。舊的中繼點與標籤要先清乾淨，不然會疊在上面愈積愈多。
/**
 * 換一份新的中繼快照。
 *
 * 走跟開關那一層同一條路：dropLayer 收乾淨，再用新資料重建一次。自己 remove 物件
 * 的話記帳表跟不上，舊的點留在 LAYER_OBJ 裡、新的點沒被記到，於是按過即時更新
 * 之後關掉這一層，畫面上的點不會消失而按鈕顯示關著。
 *
 * ANCHOR 與 relaxClusters 不重跑，那是依台數推開團的位置，一次更新的台數變化
 * 推不動它，CLUSTERED 那個旗標擋著。
 */
function applySnapshot(snap) {
  const st = STATE.get('relays');
  if (st) st.data = snap;   // 關掉再打開要拿到新的這一份，不是開場那一份
  dropLayer('relays');
  REGISTRY.relays.drop();
  inLayer('relays', () => REGISTRY.relays.build(snap));
  for (const m of pointMats) m.opacity = 1; // 更新是使用者按出來的，不需要再淡入一次
  resortGlobe();
}

async function fetchLive(btn) {
  const status = $('live-status');
  // live-box 只裝狀態文字，沒東西時不要先佔一段空白，第一次有狀態才露出來
  const say = (t, cls) => {
    if (!status) return;
    status.textContent = t;
    status.className = cls || '';
    const box = $('live-box');
    if (box) box.hidden = false;
  };
  btn.disabled = true;
  say(S('liveConnecting'));
  try {
    const url = `${LIVE_API}?running=true&limit=20000&fields=${encodeURIComponent(LIVE_FIELDS)}`;
    // 不送 cookie 也不送 referrer，這個請求只需要拿公開資料，沒有理由多給對方任何東西
    const r = await fetch(url, { mode: 'cors', credentials: 'omit', referrerPolicy: 'no-referrer' });
    if (!r.ok) throw new Error(S('liveHttp', { code: r.status }));
    const d = await r.json();
    const relays = d.relays || [];
    if (!relays.length) throw new Error(S('liveNoData'));
    applySnapshot(aggregateLive(relays, d.relays_published));
    say(S('liveOk', { n: relays.length.toLocaleString() }), 'ok');
  } catch (e) {
    console.error(e);
    // 被跨來源擋下時 fetch 丟的是 TypeError，訊息只有含糊的 Failed to fetch，
    // 直接把它翻成看得懂的說法，不要讓使用者對著一句英文乾瞪眼。
    const msg = /Failed to fetch|NetworkError|Load failed/i.test(e.message)
      ? S('liveFailNet') : e.message;
    say(S('liveFail', { msg }), 'err');
  } finally {
    btn.disabled = false;
  }
}

// ---- 控制：拖曳旋轉、滾輪縮放、閒置自轉 ----
const pointers = new Map();
const spin = { rx: 0, ry: 0, v0: 0 }; // 放開拖曳後的滑行速度，弧度每秒
let last = null, pinchStart = 0, zoomStart = 1;
const dragA = new THREE.Vector3(), dragB = new THREE.Vector3();
let dragFrom = null;   // 這一次按下的起點，判斷拖得夠不夠遠用
const DRAG_DEAD_PX = 6; // 跟挑選設施那條死區同一個值
// 地球的操作全部掛在 window，不是掛在畫布上。
//
// 畫布上面浮著一層 HTML：國家標籤。可見的那些是 .lb.on，設了 pointer-events: auto
// 才點得開國家卡片，代價是它們會把滑鼠事件整個吃掉。事件掛在畫布上的話，游標只要
// 壓在任何一個標籤上，滾輪就縮放不了、按下去也拖不動地球，而畫面上隨時有幾十個
// 標籤，等於地球上有幾十塊區域是死的。
//
// 掛在 window 就沒有這個問題，代價是要自己排除真正的 UI。那幾塊面板需要自己的
// 捲動與點擊，列在這裡。
const UI_SEL = '#top, #cc-card, #hint, #tour';
const onUI = (e) => !!(e && e.target && e.target.closest && e.target.closest(UI_SEL));

function bindControls(dom) {
  addEventListener('pointerdown', (e) => {
    if (onUI(e)) return;
    // 這裡不捕捉，拖過死區才捕捉，在 pointermove 裡。
    //
    // 按下當下就捕捉到畫布的話，放開之後的 click 會送到畫布而不是國家標籤，
    // 點標籤開卡片整個失效。拖曳照常，所以看起來只是「點了沒反應」。
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    stopSpin(); spin.rx = spin.ry = 0; last = { x: e.clientX, y: e.clientY };
    dragFrom = { x: e.clientX, y: e.clientY };
    fly = null;            // 抓住地表就是使用者接手，飛到一半也要停
    flingLog.length = 0;
    if (pointers.size === 2) {
      const p = [...pointers.values()];
      pinchStart = Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y); zoomStart = view.zoom;
      // 捏合抓的是兩指中點底下那一點。中點一移動地球就跟著平移，
      // 張開收合就繞著那一點縮放，跟地圖 App 一樣是同一個手勢。
      setAnchor((p[0].x + p[1].x) / 2, (p[0].y + p[1].y) / 2, 'pinch');
      zoomTau = ZOOM_TAU_FAST;
    } else if (pointers.size === 1) {
      setAnchor(e.clientX, e.clientY, 'drag');
    }
  });
  addEventListener('pointermove', (e) => {
    if (!pointers.has(e.pointerId)) return;
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.size === 2) {
      const p = [...pointers.values()];
      const d = Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y);
      if (pinchStart > 0) { view.zoom = clamp(zoomStart * pinchStart / d, ZOOM_MIN, ZOOM_MAX); clearFocus(); }
      if (anchor && anchor.kind === 'pinch') {
        anchor.sx = (p[0].x + p[1].x) / 2; anchor.sy = (p[0].y + p[1].y) / 2;
        holdAnchor();
      }
      return;
    }
    if (!last) return;
    // 讓一開始抓住的那一點留在游標底下，解法見 solveGrab。
    //
    // 抓不到（按下時在球外、拖出球外、或那一點太靠近南北極解不出來）就退回固定比例的
    // 近似，至少還推得動。退回之後在新位置重新抓一次，回到球面上就恢復精確。
    let held = false;
    if (DRAG_GRAB && anchor && anchor.kind === 'drag') {
      anchor.sx = e.clientX; anchor.sy = e.clientY;
      held = holdAnchor();
    }
    if (!held) {
      const k = dragRate();
      view.ry += (e.clientX - last.x) * k;
      view.rx = clamp(view.rx + (e.clientY - last.y) * k, -RX_MAX, RX_MAX);
      if (DRAG_GRAB) setAnchor(e.clientX, e.clientY, 'drag');
    }
    // 視角真的動了才清網址上的關注區域，而且要動得夠多。掛在 pointerdown 的話，
    // 點一下開變電所卡片也會清掉，可是那時畫面根本沒動，網址反而變得比原本更不準。
    //
    // 光是「有 pointermove」還不夠。觸控面板即使只是點一下，回報的座標也常有一兩個
    // 像素的晃動，那會發出 pointermove，網址就悄悄被清掉，畫面卻看不出變化。使用者
    // 這時複製網址分享出去，對方開起來不會落在原本那一塊。門檻沿用挑選設施那條
    // 6 像素死區，同一個問題同一個尺度，而且要從按下的那一刻起算，不是跟上一個 move 比。
    //
    // 同一道門檻也決定什麼時候捕捉到畫布。確定是拖曳之後，後續的 move 與 up
    // 就算游標跑到面板上或視窗外也還是送得到這裡。而且放開時的 click 會落在畫布，
    // 從標籤上拖過去再放開，不會因為標籤跟著地表移到手指底下就開出卡片。
    if (dragFrom && Math.hypot(e.clientX - dragFrom.x, e.clientY - dragFrom.y) > DRAG_DEAD_PX) {
      clearFocus();
      try {
        if (!dom.hasPointerCapture(e.pointerId)) dom.setPointerCapture(e.pointerId);
      } catch { /* 捕捉不到就算了，事件照樣冒泡 */ }
    }
    logFling(evTime(e)); // 放開時用最近一段的角度變化算滑行速度
    last = { x: e.clientX, y: e.clientY };
  });
  // 放開手指時要把拖曳的基準點重新對齊到還按著的那一根。
  //
  // 捏合期間 pointermove 走的是 size === 2 提早 return 那條路，last 從第二根手指
  // 按下之後就沒有再更新過。少了這個重新對齊，放開一根之後剩下那根只要動一下，
  // dry 算的就是「這根的現在位置」減「另一根當初按下的位置」，也就是捏合張開的
  // 那段距離，幾百像素，地球會瞬間彈到別的地方。而且同一個值會寫進 spin 當成
  // 滑行速度，以 0.92 每幀衰減，放開後還會繼續飛四十幾幀才停。
  const up = (e) => {
    // 沒記過的那一根不算數。pointerdown 落在面板上時上面那個處理器直接 return，
    // 那一根從來沒被 set 進 pointers，而這裡照樣 delete 再看 size 的話，
    // 「點了一下面板」會被當成「放開最後一根手指」，於是點側欄上任何一顆按鈕都
    // 順手把自轉停掉。收合鍵、圖層格子、指標按鈕、角色 chip 全中。
    if (!pointers.has(e.pointerId)) return;
    pointers.delete(e.pointerId);
    const n = pointers.size;
    if (n === 0) {
      const wasDrag = anchor ? anchor.kind === 'drag' : !!last;
      last = null; anchor = null; pauseSpin();
      if (wasDrag && !REDUCED) startFling(evTime(e)); else { spin.rx = spin.ry = 0; flingLog.length = 0; }
      zoomTau = ZOOM_TAU;
      return;
    }
    const p = [...pointers.values()];
    if (n === 1) {
      pinchStart = 0;
      last = { x: p[0].x, y: p[0].y }; // 對齊到剩下的那一根，位移從這裡重新起算
      spin.rx = spin.ry = 0;           // 捏合不該留下滑行速度
      flingLog.length = 0;
      setAnchor(p[0].x, p[0].y, 'drag'); // 改抓剩下那一根底下的地表
      return;
    }
    // 三指收到剩兩指，捏合的基準距離也要重取，否則縮放會跟著跳
    if (n === 2) {
      pinchStart = Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y); zoomStart = view.zoom;
      setAnchor((p[0].x + p[1].x) / 2, (p[0].y + p[1].y) / 2, 'pinch');
    }
  };
  addEventListener('pointerup', up); addEventListener('pointercancel', up);
  // Safari 的捏合走的是 WebKit 專屬的 gesture 事件，touch-action 擋不到它，
  // 而 iOS Safari 從 10 開始也忽略 viewport 的 user-scalable=no。所以整頁鎖縮放
  // 這件事在 Safari 上只能靠攔這三個事件，跟 index.html 的 viewport 是一組的，
  // 兩個都要有，各瀏覽器的行為才一致。
  //
  // 掛在 document 而不是畫布上。只擋畫布的話 Safari 在面板上仍然縮得動，
  // 那會變成同一個手勢在螢幕不同位置有不同結果，比全鎖更難預期。
  for (const g of ['gesturestart', 'gesturechange', 'gestureend']) {
    document.addEventListener(g, (e) => e.preventDefault(), { passive: false });
  }
  for (const el of document.querySelectorAll('[data-use]')) {
    el.addEventListener('click', () => {
      USE_MODE = el.dataset.use;
      for (const o of document.querySelectorAll('[data-use]')) o.classList.toggle('on', o === el);
      fillEnergy();
    });
  }

  const twBtn = $('btn-tw');
  if (twBtn) twBtn.addEventListener('click', () => goFocus('tw'));

  // 六角層的開關。按鈕要等第一次建起來才會露出來，沒開參數的人看不到它。
  const hexBtn = $('btn-hex');
  if (hexBtn) hexBtn.addEventListener('click', () => {
    if (!HEX) return;
    HEX.mesh.visible = !HEX.mesh.visible;
    if (hexFade) hexFade.mesh.visible = HEX.mesh.visible;
    hexBtn.classList.toggle('on', HEX.mesh.visible);
    const sc = $('hex-scale');
    if (sc) sc.hidden = !HEX.mesh.visible;
  });

  const spinBtn = $('btn-spin');
  if (spinBtn) {
    spinBtn.addEventListener('click', () => {
      setSpin(true);
      spin.rx = spin.ry = 0; // 別讓上一次拖曳殘留的滑行速度疊在自轉上
      clearFocus();          // 轉起來之後就不是網址指的那一塊了
    });
  }

  // 畫布上的雙指與雙擊都由這支自己處理，交給瀏覽器就會變成縮放或選字。
  //
  // dblclick 那一行擋不住 iOS Safari 的點兩下放大，因為 dblclick 是在瀏覽器已經
  // 決定要縮放之後才發出來的。真正管用的是在第二次 touchend 上 preventDefault，
  // 那是 iOS 上唯一攔得到的時機。CSS 那邊的 touch-action: manipulation 是主要手段，
  // 這裡是保險，兩個都留著才在各版本 Safari 上一致。
  //
  // 只掛在畫布上不掛 document。preventDefault 會連帶取消那一次的相容滑鼠事件，
  // 掛太廣會讓面板上的按鈕連按兩下時第二下沒反應。畫布上的互動全走 pointer 事件，
  // 取消相容事件沒有影響。
  let lastTapT = 0;
  addEventListener('touchend', (e) => {
    if (onUI(e)) return;
    const now = performance.now();
    if (now - lastTapT < 350 && e.touches.length === 0) e.preventDefault();
    lastTapT = now;
  }, { passive: false });
  addEventListener('dblclick', (e) => { if (!onUI(e)) e.preventDefault(); });
  addEventListener('wheel', (e) => {
    if (onUI(e)) return;   // 面板要留給它自己捲動
    e.preventDefault();
    // 依 deltaY 的量值縮放。只看正負號的話，觸控板的連續小事件每次都吃滿一格，會暴衝。
    //
    // 用指數而不是 1 + step。原本一格放大乘 0.92、縮小乘 1.08，兩者不互為倒數，
    // 放大十格再縮小十格停在 0.938，回不到原本的位置。e^(±k) 放大縮小剛好抵銷。
    //
    // Mac 觸控板的雙指捏合送的是帶 ctrlKey 的 wheel，每個事件 deltaY 只有 2 到 10。
    // 跟滑鼠共用同一個係數的話，一次捏合只縮 0.2% 到 0.8%，比地圖 App 慢十二倍，
    // 捏了半天才動一點。這一種另外給一個係數，跟 Google Maps 的量級相同。
    const px = e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? innerHeight : 1);
    const pinch = e.ctrlKey;
    const k = pinch ? WHEEL_K_PINCH : WHEEL_K;
    const cap = pinch ? PINCH_PX_MAX : WHEEL_PX_MAX;
    const step = clamp(px, -cap, cap) * k;
    // 觸控板的事件本身就是連續的，再用滾輪那條 130 毫秒的動畫去追，畫面會像被橡皮筋
    // 拖著走。滑鼠一格一格跳才需要那條動畫。量值小於 40 像素的當成觸控板。
    zoomTau = pinch || Math.abs(px) < 40 ? ZOOM_TAU_FAST : ZOOM_TAU;
    let next = clamp(view.zoom * Math.exp(step), ZOOM_MIN, ZOOM_MAX);
    // 一格滾輪最多讓畫面涵蓋的地表變動這麼多。
    //
    // zoom 是相對於 fitDist 的倍率，而涵蓋度跟它高度非線性：球快填滿畫面的那一段，
    // 離地 8.2 個半徑是飽和的 180 度，退到 7.9 就只剩 116 度，距離只動 3% 卻換來
    // 15 度。固定比例的 zoom 步進在那裡就是一格滾輪畫面猛然拉近一大截，實測掉 26 度，
    // 而同樣一格在別的距離只掉 1 到 5 度。
    //
    // 所以改成先算這一格會讓涵蓋度變多少，超過上限就回頭解出剛好走到上限的 zoom。
    // 飽和區（180 度）沒有比例可言，那一段維持原本的 zoom 步進。
    const before = coverOfZoom(view.zoom);
    if (before < 179 && step !== 0) {
      const after = coverOfZoom(next);
      const limit = before * (step < 0 ? 1 - COVER_STEP_MAX : 1 + COVER_STEP_MAX);
      if ((step < 0 && after < limit) || (step > 0 && after > limit)) {
        next = zoomForCover(Math.min(limit, 179));
      }
    }
    view.zoom = next;
    fly = null;
    clearFocus();
    pauseSpin(); // 滾輪也要打斷自轉，否則對準的國家會一直跑掉
    spin.rx = spin.ry = 0;
    // 以游標為中心縮放。抓住游標底下那一點，縮放動畫的每一幀都把它留在原位，
    // 解法跟拖曳同一支。游標在球外就沒有東西可抓，照舊朝畫面中央縮。
    //
    // 拖曳或捏合進行中不換錨點，那時抓著的是手指底下那一點。
    if (!pointers.size) setAnchor(e.clientX, e.clientY, 'wheel');
  }, { passive: false });
}
function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }

// 自轉的開關。
//
// 原本是放開之後三秒半自己轉回來。那個在使用者只是想看一眼的時候還行，但要對著
// 台灣看縣市或變電所的時候很煩：手一離開就開始飄，得一直重新對位。
//
// 改成一動就停，而且停住不自己恢復，改用一顆按鈕明講。停的時候按鈕出現，
// 按下去恢復自轉、按鈕收起來。
//
// REDUCED（prefers-reduced-motion）下本來就不自轉，那顆按鈕也不該出現，
// 否則按了什麼都不會動。
function setSpin(on) {
  view.spin = on && !REDUCED;
  const b = $('btn-spin');
  if (b) b.hidden = view.spin || REDUCED;
}
function stopSpin() { setSpin(false); }
// 名字保留。呼叫端的語意是「使用者動了，別再自己轉」，跟 stopSpin 一樣，
// 但保留兩個名字讓呼叫處讀得出當初的意圖（按下去 vs 放開）。
function pauseSpin() { setSpin(false); }

// 六角層的重建節流。每 0.25 秒看一次要不要換，換級與轉動的判斷在 hexRefresh 裡。
let hexTick = 0;
let prevNow = performance.now();
async function animate() {
  const now = performance.now();
  const dt = Math.min(0.05, (now - prevNow) / 1000); prevNow = now;
  // 飛行定位。三個量一起用同一個時間常數趨近，到位就把 fly 清掉交還給使用者。
  // FLY_TAU 比相機距離的 ZOOM_TAU 慢一點，轉動與縮放同時發生時看起來比較穩。
  // REDUCED 下直接跳過去，那個模式的使用者不想看到大幅度的動畫。
  //
  // zoom 在對數上趨近。zoom 正比於離地高度，從整顆地球飛到台灣是兩百倍的落差，
  // 線性趨近會把前半段一口氣衝完、後半段在最後幾公里慢慢磨。對數上每一幀縮放的
  // 倍率固定，看起來是等速往下降，跟地圖 App 的飛行一樣。
  if (fly) {
    if (REDUCED) {
      view.ry = fly.ry; view.rx = fly.rx; view.zoom = fly.zoom; fly = null;
    } else {
      const a = ease(dt, FLY_TAU);
      view.ry += (fly.ry - view.ry) * a;
      view.rx += (fly.rx - view.rx) * a;
      view.zoom *= Math.pow(fly.zoom / view.zoom, a);
      if (Math.abs(fly.ry - view.ry) < 1e-3 && Math.abs(fly.rx - view.rx) < 1e-3
          && Math.abs(Math.log(fly.zoom / view.zoom)) < 1e-3) {
        view.ry = fly.ry; view.rx = fly.rx; view.zoom = fly.zoom; fly = null;
      }
    }
  }
  if (view.spin && !REDUCED) view.ry += dt * 0.06;
  else if (!REDUCED && pointers.size === 0 && (spin.ry || spin.rx)) {
    // 放開後的滑行。速度是弧度每秒，以 FLING_TAU 衰減，理由見 startFling。
    view.ry += spin.ry * dt;
    view.rx = clamp(view.rx + spin.rx * dt, -RX_MAX, RX_MAX);
    const k = Math.exp(-dt / FLING_TAU);
    spin.ry *= k; spin.rx *= k;
    if (Math.hypot(spin.rx, spin.ry) < (spin.v0 || 0) * 0.01) spin.rx = spin.ry = 0;
  }
  updateSun(); // 直射點每小時移 15 度，每幀重算的成本是幾個三角函數，不值得另外做節流
  // 相機在對數上趨近目標 zoom，再由走到的 zoom 同時推出鏡頭與距離。
  //
  // 對數：原本是距離的線性趨近，放大與縮小不對稱，快速滾十格時縮小的第一幀畫面先
  // 猛彈一下。對 zoom 取對數再趨近，兩個方向每一幀的倍率一樣。
  //
  // 鏡頭與距離一起推：原本鏡頭依目標瞬間換、距離慢慢追，兩者不同步就是 62 度以內
  // 每滾一格都「拉近再退回」的原因，見 camFor 上方的說明。
  {
    zoomCam *= Math.pow(view.zoom / zoomCam, ease(dt, zoomTau));
    camFor(zoomCam, camNow);
    camera.position.z = camNow.dist;
    if (camera.fov !== camNow.fov) { camera.fov = camNow.fov; camera.updateProjectionMatrix(); }
  }
  // 近裁面要跟著高度縮。原本寫死 0.1，而 ZOOM_MIN 對到的相機離地表只有 0.042，
  // 整顆地球會被切在裁面外面直接消失。取離地高度的十分之一，留一個下限避免
  // near 太小把深度精度吃光。
  const near = Math.max(0.002, (camera.position.z - R) * 0.1);
  if (Math.abs(camera.near - near) > near * 0.05) {
    camera.near = near;
    camera.updateProjectionMatrix();
  }
  camera.lookAt(0, 0, 0);
  deepU.value = deepT(); // 太空視角與地圖視角的過渡，幾個圖層都吃這一個值
  // 相機這一幀的位置與鏡頭都定了，才把抓住的那一點轉回游標底下。
  // 縮放動畫還在跑的時候，每一幀的距離都不一樣，錨點要每一幀重解，不能只在事件裡解。
  if (anchor) {
    // 上面的 camera.lookAt 已經順手更新過矩陣，這一行是保險：哪天鏡頭改成不必
    // lookAt，sphereAt 讀到的就會是上一幀的相機，錨點每一幀慢一拍。
    camera.updateMatrixWorld();
    const ok = holdAnchor();
    if (anchor.kind === 'wheel') {
      // 門檻要夠緊。1e-3 時放開得太早，剩下那 0.1% 的距離沒有錨點，游標離中心
      // 三百多像素的話那一點最後還會滑 0.3 像素，看得出來。
      const settled = Math.abs(Math.log(zoomCam / view.zoom)) < 1e-4;
      // 縮小到游標已經在球外，或動畫停了，這次滾輪就結束
      if (!ok || settled) anchor = null;
    }
  }
  globe.rotation.y = view.ry;
  globe.rotation.x = view.rx;
  updateDbg(dt);         // ?debug 時右上角的縮放讀數
  // 台灣的粗輪廓與縣市界是一次交接，共用 twSwapT()，不吃 deepU。
  // LineBasicMaterial 不吃 node，這三層的透明度直接寫 opacity。
  const swap = twSwapT();
  // 粗輪廓只有在縣市界真的在的時候才交棒淡出。
  //
  // 縣市界從 #568 起是讀者自己開的層，預設關著。交接原本只看涵蓋度，於是預設狀態下
  // 貼近台灣，粗輪廓照樣在交棒區間裡淡掉，沒有東西接手，整個台灣的海岸線
  // 與國界一起不見。twAdminMat 在那一層關掉時會歸零（見 REGISTRY），拿它判斷就好。
  const swapTw = twAdminMat ? swap : 0;
  if (twAdminMat) twAdminMat.opacity = swap * 0.85;
  if (powerMat) powerMat.opacity = swap * 0.9;
  if (gridLineMat) gridLineMat.opacity = swap * 0.55;
  if (plantMat) plantMat.opacity = swap * 0.95;
  if (renewMat) renewMat.opacity = swap * 0.9;
  if (borderTwMat) borderTwMat.opacity = BORDER_OP * (1 - swapTw);
  // 六角層是底圖，任何縮放下都在，所以這裡不做進退場，只管「該不該換一份」。
  //
  // 重建要掃全域的格心再建一份 BufferGeometry，不能每幀來一次，所以隔一段時間才
  // 問一次，真正要不要換由 hexRefresh 依移動量與縮放幅度決定。
  //
  // 飛行途中照樣更新。第一版加了「fly 為 null 才更新」，結果是按下關注某國之後
  // 整趟飛行都停在出發時那一級，落地才換。而 flyTo 是指數趨近，低幀率的裝置上
  // 那個收斂要幾十秒，等於幾乎不更新。
  if (HEX_ON) {
    hexStepFade(dt);
    hexTick += dt;
    // 上一份還在淡出就先別排下一次，否則快速縮放會一直把沒淡完的收掉，等於沒有過場
    if (!hexFade && hexTick > (fly ? 0.4 : 0.2)) { hexTick = 0; hexRefresh(); }
  }
  if (coastTwMat) coastTwMat.opacity = COAST_OP * (1 - swapTw);
  if (trunkMat) trunkMat.opacity = TRUNK_OP * (1 - deepU.value);
  if (pointsIn < 1) pointsIn = Math.min(1, pointsIn + dt / 1.2); // 點層淡入
  // 遠看時歐洲十幾個國家團擠在很小的螢幕範圍內，怎麼排都糊。讓點隨距離退成底噪，
  // 陸地色階與國家標籤接手講「集中在哪」，放大之後再把個別中繼交出來。
  // 只動透明度。instance 的位置烘在矩陣裡，改 mesh.scale 會把位置一起縮，點會縮進地球中心不見。
  const lod = clamp((ZOOM_MAX - view.zoom) / (ZOOM_MAX - 0.7), 0, 1);
  const wantOp = pointsIn * (0.5 + 0.5 * lod);
  for (const m of pointMats) m.opacity = wantOp;
  const dotK = Math.pow(view.zoom, DOT_EXP); // zoom 是相對於完整入鏡的倍率，愈小代表鏡頭愈近
  rescaleDots(dotK);
  rescaleLanding(dotK); // 登陸點跟中繼點用同一個補償，兩層的相對大小才不會隨縮放亂跑
  rescalePower(dotK);
  rescalePlants(dotK);
  rescaleRenew(dotK);
  clockT.value += dt; // 呼吸與極光共用。REDUCED 時兩者都沒掛上去，推了也沒作用
  updateCircuits(dt);
  updateFeed();
  setDotCount(SAMPLE_MIN + (1 - SAMPLE_MIN) * Math.pow(lod, SAMPLE_EXP)); // 遠看抽樣，放大逐步補齊
  updateAdmin1();       // 各國行政區界線：貼近哪一國才抓，典型行政區夠大才淡入
  updateLabels();
  try {
    await post.renderAsync();
  } catch (e) {
    console.error(e); fatal(S('fatalRender')); renderer.setAnimationLoop(null);
  }
}

async function main() {
  applyI18n();
  const ok = await initRenderer();
  if (!ok) return;
  // 每一層的來源、失敗時的退路與新鮮度策略宣告在 layers.js，這裡只負責取回來。
  // 十四份同時發出，最慢的那一份決定開場時間。第二期會把非必要的那幾層挪到
  // 讀者自己開啟的時候才載，在那之前先把「有哪些層」這件事收斂成一份清單。
  // 只抓這一輪要開的那幾層。其餘等讀者在側欄按下去才去抓，沒按過的完全不付代價。
  const D = await loadLayers(LAYERS.filter((l) => wantOn(l.id)));
  const snap = D.relays, world = D.countries, coast = D.continents, cables = D.cables;
  // 接資料這件事交給各層自己的 build，開場建起來跟讀者後來打開走的是同一條路，
  // 兩邊不會分歧。這裡只先放好 buildEarth 需要的兩份。
  WORLD = world;
  BATHY = D.bathymetry;   // 要在 buildEarth 之前設好，貼圖是那時候畫的
  // 開場就建起來的層記成開著的，資料也留著。讀者關掉再打開不必重抓一次。
  for (const l of LAYERS) STATE.set(l.id, { on: !!D[l.id], data: D[l.id] || null });
  // 中繼那一層不見得開著。網址帶 layers 而沒有列到它的時候這裡是 undefined，
  // 陸地亮度就全暗，那是「沒有中繼可畫」該有的樣子。
  const counts = snap ? countryCounts(snap) : new Map();
  // 建的順序照舊。inLayer 只是把這一段建出來的東西記到那一層名下，讀者關掉它的
  // 時候才知道要收回哪些。非資料層的三樣（星空、走廊示意線、極光與大氣輝光）
  // 不歸任何一層，它們沒有來源資料可以關。
  // 不歸任何一層的三樣。它們沒有來源資料可以關，也就不出現在圖層清單裡。
  buildSky();                      // 星空要先鋪，後面的東西才像在太空裡
  buildTrunks();                   // 走廊示意線，補 OSM 在大洋中段的空白
  if (!REDUCED) buildAurora();     // 極光是純動態效果，靜止的簾幕沒有意義，REDUCED 時整個不建
  buildAtmosphere();               // 邊緣輝光。畫在最外層，renderOrder 已指定
  // 地球本體與國界。海底地形已經在 paintEarth 裡畫進貼圖了，所以它不走下面那個迴圈。
  inLayer('countries', () => { buildEarth(world, counts); buildBorders(world); });
  // 其餘每一層照清單順序建。誰疊在誰上面由 SEQ 決定，不再靠這裡的先後，
  // 讀者後來才打開的層也才排得回正確的位置。
  for (const l of LAYERS) {
    if (!REGISTRY[l.id] || l.id === 'bathymetry') continue;
    const d = D[l.id];
    if (d) inLayer(l.id, () => REGISTRY[l.id].build(d));
    else layerPanel(l.id, false); // 抓不到的層把側欄那一區收起來
  }
  resortGlobe();
  // 局部網格要拿國界與縣市界判國碼，那兩份剛好都在手上，建一次外接框留著
  hexPrepJudge(world);
  // 六角層是原型，預設不載。放在 buildStats 之後是因為上色要讀 CC_STATS，
  // 而且它自己 catch 掉所有失敗，資料抓不到就是少一層，不影響其他東西。
  await hexRefresh();
  const hb = $('btn-hex');
  if (HEX_ON && hb) { hb.hidden = false; hb.classList.add('on'); }
  post = new THREE.PostProcessing(renderer);
  const sp = pass(scene, camera);
  const c = sp.getTextureNode('output');
  post.outputNode = c.add(bloom(c, 0.5, 0.5, 0.72)); // threshold 拉高，密集區才不會一路暈成白斑
  addEventListener('resize', () => {
    camera.aspect = innerWidth / innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(innerWidth, innerHeight);
    refreshUIBoxes(); // 距離由 targetDist() 依新的畫面比例自動貼合，這裡不用另外算
    measureLabels();
    // 卡片寬度是 min(94vw, 470px)，轉向或改視窗大小都會變。容量計的刻度標籤擠不擠
    // 得下跟寬度直接相關，窄螢幕上原本放得下的會擠在一起，要重新量一次。
    fitGaugeScale($('cc-bar'));
  });
  buildLayerUI();
  bindLayerUI();
  buildMetricUI();
  bindControls(renderer.domElement);
  // 即時更新的按鈕從一開始就在位子上，只是停用著，等這裡才放行。
  // 版面不會在載入完成的瞬間跳一下，使用者也一開始就知道有這個功能。
  // onion 與 IPFS 版本整顆收掉，那兩種情境下連出去會把 IP 交出去，違背使用者選它的理由。
  // 按鈕在 summary 裡跟收合鈕並排，狀態文字與隱私說明留在面板內文。
  const liveBtn = $('btn-live');
  if (liveBtn && liveAllowed()) {
    liveBtn.disabled = false;
    liveBtn.removeAttribute('title');
    liveBtn.addEventListener('click', (e) => {
      // summary 底下的點擊預設會開合 details，按這顆鍵不應該連帶把面板收起來
      e.preventDefault();
      e.stopPropagation();
      // 狀態文字（連線中、已更新、失敗原因）在面板內文裡，收合時看不到，
      // 按了會像沒反應。先展開再取資料。
      // 這裡不必自己叫 refreshUIBoxes，設 open 會觸發 toggle，那邊已經掛了。
      const info = $('info');
      if (info && !info.open) info.open = true;
      fetchLive(liveBtn);
    });
  } else if (liveBtn) {
    liveBtn.hidden = true;
  }
  $('labels').addEventListener('click', (e) => {
    const el = e.target.closest('.lb');
    if (el && el.dataset.cc) showCountry(el.dataset.cc);
  });
  $('labels').addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const el = e.target.closest('.lb');
    if (el && el.dataset.cc) { e.preventDefault(); showCountry(el.dataset.cc); }
  });
  // 指標與角色兩種 chip 都用委派。兩邊的節點都會被重新產生，指標跟著層開關，
  // 角色跟著 fillMix，各自綁在節點上的話重建一次就失效，而畫面看起來完全正常，
  // 只是點下去沒反應。
  const goMode = (el) => {
    const m = el.dataset.mode;
    // 角色 chip 再點一次就取消，回到看全部。沒有這個的話進得去出不來。
    const isRole = MODE_ROLE[m] !== undefined;
    setMode(isRole && m === MODE ? DEFAULT_METRIC : m);
  };
  document.addEventListener('click', (e) => {
    const el = e.target.closest && e.target.closest('[data-mode]');
    if (el) goMode(el);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const el = e.target.closest && e.target.closest('[data-mode]');
    if (el) { e.preventDefault(); goMode(el); }
  });
  $('cc-close') && $('cc-close').addEventListener('click', hideCountry);
  addEventListener('keydown', (e) => { if (e.key === 'Escape') hideCountry(); });
  // 點地球上的設施看細節。
  //
  // 按下去先把卡片收掉（轉動地球本來就該收），放開時如果幾乎沒有移動才當成點擊。
  //
  // 只看位移不看時間。第一版還加了「按住不超過 600 毫秒」，實測會擋掉正常的點擊：
  // 慢慢按下再放開很容易超過，卡片就不出來，而且失敗得很安靜。拖曳本來就會產生位移，
  // 位移那一關擋得住，時間那一關只是多一個會誤傷的條件。
  let pressAt = null;
  renderer.domElement.addEventListener('pointerdown', (e) => {
    hideCountry();
    fly = null;   // 使用者接手，飛行中途也要能打斷
    pressAt = { x: e.clientX, y: e.clientY };
  });
  renderer.domElement.addEventListener('pointerup', (e) => {
    if (!pressAt) return;
    const moved = Math.hypot(e.clientX - pressAt.x, e.clientY - pressAt.y);
    pressAt = null;
    // 要問的是「還有沒有別根手指按著」，這一根自己要扣掉。清 pointers 的那支掛在
    // window，冒泡時排在畫布後面，跑到這裡的時候這一根還在裡面。直接看
    // pointers.size > 0 的話永遠成立，每一次點擊都在這裡被擋掉。
    const others = pointers.size - (pointers.has(e.pointerId) ? 1 : 0);
    if (moved > 6 || others > 0) return;
    const hit = pickFeature(e.clientX, e.clientY);
    if (hit) { showFeature(hit); return; }
    // 設施沒中就問六角層。格子是國家層級的東西，點下去開國家卡，跟點國家標籤同一個結果。
    // 這是格子比隨機點好的地方之一：整片國土都是命中區，手機上不必對準那幾個點。
    const hcc = pickHexCC(e.clientX, e.clientY);
    if (hcc) showCountry(hcc);
  });
  refreshUIBoxes();
  $('info') && $('info').addEventListener('toggle', refreshUIBoxes);
  $('hint-close') && $('hint-close').addEventListener('click', () => { $('hint').classList.add('hidden'); refreshUIBoxes(); });
  const load = $('loading');
  if (load) load.classList.add('done');
  // 網址帶著 #tw 之類的關注區域就直接飛過去。要等 ANCHOR 建好、相機的長寬比也定了
  // 才算得出取景，所以擺在這裡而不是更早。
  applyFocus();
  addEventListener('hashchange', applyFocus);
  // 工作坊導覽。擺在這裡是因為第一站要報中繼台數，CC_STATS 要先建好。
  //
  // 兩顆入口鍵在 HTML 裡是停用的，到這裡才放行，讀者不會在資料還沒齊的時候按到
  // 一趟數字全空的導覽。
  const tour = createTour({
    $, S, flyTo, setMode, hideCountry,
    stats: tourStats,
    available: tourAvailable,
    onLayout: refreshUIBoxes,
    // 網址跟著動，複製網址列就是一條「開啟後直接進導覽」的連結，工作坊把它貼進
    // 投影機那台瀏覽器就能開講。用 replaceState 跟 goFocus 一致，不留歷史紀錄。
    onStart: () => history.replaceState(null, '', '#tour'),
    // 導覽要用的層先補齊。開場只載地理底圖與中繼，直接開講的話第三站起會整站
    // 被抽掉。工作坊的場合網路通常很差，所以是按下去才補，不是開場全載。
    prepare: async (stops) => {
      const need = new Set();
      for (const s of stops) for (const id of s.layers || []) need.add(id);
      for (const id of need) if (!layerIsOn(id)) await layerOn(id);
      syncLayerUI();
    },
    onStop: clearFocus,
  });
  for (const id of ['btn-tour', 'btn-tour-hint']) {
    const b = $(id);
    if (b) b.disabled = false;
  }
  // #tour 進場就直接開講。focusTarget 認不得 tour 這個 key，所以上面那行 applyFocus
  // 不會把它誤判成國碼，兩者不衝突。
  if (focusKey().toLowerCase() === 'tour') tour.start();
  // ?debug 時把圖層開關掛出來。headless 的回歸檢查靠它把每一層開關一輪，
  // 現場除錯也用得到。正常模式不掛，頁面不該對外多開一個能改內部狀態的入口。
  if (DBG) {
    window.__atlas = {
      on: layerOn, off: layerOff, isOn: layerIsOn,
      objCount: () => globe.children.length,
      layerObjs: (id) => (LAYER_OBJ.get(id) || []).length,
      // 台灣粗輪廓與縣市界的交接。swap 是涵蓋度推出來的進度，其餘是三層的透明度，
      // 那一層沒載就是 null
      twOutline: () => ({
        swap: twSwapT(),
        border: borderTwMat ? borderTwMat.opacity : null,
        coast: coastTwMat ? coastTwMat.opacity : null,
        admin: twAdminMat ? twAdminMat.opacity : null,
      }),
      // 各國行政區抓了哪幾國、各自現在的透明度。還沒抓的不在裡面
      admin1: () => (ADMIN1 ? Object.fromEntries([...ADMIN1.got].map(([k, g]) => [k, g.mat ? g.mat.opacity : null])) : null),
      fly: (lat, lon, span) => flyTo(lat, lon, span, span),
      info: () => JSON.parse(JSON.stringify(renderer.info)),
      // 即時更新那條路。外網連不上的機器測不到按鈕，餵一份假快照進來一樣走得完
      apply: applySnapshot,
      snap: () => JSON.parse(JSON.stringify(SNAP)),
      // 手感的端對端檢查用。grab 取螢幕位置底下那一點地表（地球本身的座標），
      // where 把那一點照現在的相機投影回螢幕。拖曳、滾輪、捏合之後兩者對得上，
      // 就是抓住的那一點留在手指底下。
      grab: (sx, sy) => {
        camera.updateMatrixWorld();
        const w = sphereAt(sx, sy, new THREE.Vector3());
        if (!w) return null;
        const q = toGlobeLocal(w, new THREE.Vector3());
        return { x: q.x, y: q.y, z: q.z };
      },
      where: (q) => {
        globe.updateMatrixWorld(); camera.updateMatrixWorld();
        const v = new THREE.Vector3(q.x * R, q.y * R, q.z * R).applyMatrix4(globe.matrixWorld).project(camera);
        return { x: (v.x + 1) / 2 * innerWidth, y: (1 - v.y) / 2 * innerHeight };
      },
      view: () => ({ zoom: view.zoom, rx: view.rx, ry: view.ry, fov: camera.fov, spin: [spin.rx, spin.ry],
        alt: camera.position.z - R, altT: targetDist() - R, cover: coverDeg(), coverT: coverOfZoom(view.zoom) }),
    };
  }
  renderer.setAnimationLoop(animate);
}
main().catch((e) => { const l = $('loading'); if (l) l.classList.add('done'); console.error(e); fatal(S('fatalLoad')); });
