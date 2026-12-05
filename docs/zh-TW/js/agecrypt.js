/*
 * 本機檔案加密（utils/age.md）。
 *
 * 選一個檔案、輸入密語，在瀏覽器裡加密成 age 格式下載，或把 age 檔解回來。檔案與
 * 密語都不離開裝置。為什麼是 age 而非 PGP、格式長什麼樣，寫在 tools/what-is-age.md，
 * 這一頁只放操作。
 *
 * === 程式從哪裡來 ===
 *
 * 加解密交給 typage（age 作者維護的 TypeScript 實作），連同它相依的 noble 與 scure
 * 函式庫一起原封不動放在 utils/vendor/age/ 底下，每一個檔案都能跟 npm 上的版本逐位元組
 * 比對。它們是 ES module，頁面用 import map 把 "age-encryption" 與 "@noble/..." 這些名稱
 * 接到 vendor 路徑，這一支再用 import() 動態載入。第一次載入需要網路，之後 service
 * worker 與離線閱讀頁的清單（offline_assets 逐一列了那 38 個檔案）會留住它們。
 *
 * === 幾個決定 ===
 *
 * 兩種鑰匙：密語，或 passkey。passkey 模式走 typage 的 webauthn 模組（PRF 派生金鑰），
 * 共用的建立與偵測邏輯在 passkey.js（window.anoniPasskey），頁面要先載入它。passkey 模式
 * 可以另外加一把備援收件人：passkey 丟了資料還有路。預設加著，讀者自己知道處境，
 * 取消勾選之後那個後果直接寫在畫面上。「產生備援金鑰」給後量子混合金鑰（age1pq1），
 * passkey 段落是 PRF 衍生的對稱金鑰，配後量子備援整份檔案才有後量子的保護。之前產生的
 * X25519 備援（age1）照樣收，讀者已經存起來了，但檔案金鑰也包給了 X25519，保護只到
 * X25519，欄位底下註明並建議換一把，舊檔案仍用舊的備援私鑰解。passkey 模式不做加密後解回比對，那要再按一次指紋，
 * 改成檢查檔頭的收件人跟讀者選的一致。解密時看檔頭的段落類型
 * 決定要問密語、passkey 還是備援金鑰，用 age 命令列加密給 age1 公鑰的檔案也能用備援金鑰解。
 * 公鑰模式（#421）：收件人一行一個、允許多個，age1 與 age1pq1（後量子混合）都收，但同一份
 * 檔案只能是同一種。檔案金鑰包給每一位收件人，混進一把 X25519 的話，能破解 X25519 的人
 * 拆那一段就拿到檔案金鑰，後量子的保護等於沒有，age 命令列 1.3.0 也拒絕這種組合。輸入時
 * 就把錯誤顯示出來並停用加密鈕，加密流程與加密後的檔頭檢查各再擋一次。
 * 「產生金鑰」預設給一把後量子混合金鑰（generateHybridIdentity），勾選才給 X25519
 * （generateX25519Identity，不用 generateIdentity，typage 註明那支之後可能改傳後量子），
 * 給需要相容 age 1.3.0 以前版本或其他工具的人。公鑰可以複製，私鑰只能下載成 key.txt，
 * 這一頁不留。加密後
 * 檢查檔頭的段落數跟收件人數一致，剛產生的那把在收件人裡時順便解回來比對。解密貼私鑰或
 * 選 key.txt（拖進來也認得），檔頭只有 X25519 或 mlkem768x25519 段落就走這條。
 *
 * 收件人簿：常用的 age1 公鑰（自己的備援、夥伴的）取個名字存在 passkey 加密的暫存區裡
 * （vault.js，跟我的準備清單同一份密文），選一個就填進備援金鑰欄位。只動密文裡的
 * recipients 欄位，存與刪都是讀者按的，沒有自動寫入。#421 的多收件人做了之後同一本簿子
 * 直接餵給它。暫存區本身建立時填的備援公鑰也列在簿子最前面，那一筆不能刪。
 *
 * 模式由檔案內容決定：開頭是 age 的版本行就解密，其餘一律加密。少一個要讀者選的開關。
 *
 * 加密完先用同一組密語解回來比對，一致才給下載。跟 metadata 清除器同一個原則：
 * 工具要是把檔案弄壞了，這一步會攔下來，讀者不會拿著一份解不開的備份離開。
 *
 * scrypt 的工作因數用 age 命令列的預設值 2^18。手機上要幾秒，按鈕會轉圈。
 * 不偷降：降了檔案照樣能被別的實作解開，但猜密語也變快。
 *
 * scrypt 不在主執行緒上算。2026-09-03 在 GrapheneOS 的 IronFox 上發現工具像當掉：
 * IronFox 預設關閉 JavaScript 的 JIT（Tor Browser 的「較安全」等級也關），純 JS 的 scrypt
 * 慢五十倍以上，桌機實測一次 2^18 從 0.9 秒變 50 秒，而 typage 內建的同步 scrypt 把主執行緒
 * 整段占住，轉圈不會動、點什麼都沒反應。noble 的 scryptAsync 也救不了，它只用 microtask
 * 讓步，畫面一樣進不來，headless Firefox 關 JIT 實測往返 48 秒。所以這裡照 typage 的
 * ScryptRecipient 與 ScryptIdentity 重做一份收件人與身分物件，格式一個位元組都不差，
 * 只把 scrypt 換成送進 agecrypt-worker.js 算，主執行緒只等訊息與進度。typage 允許自訂
 * 這兩種物件，vendor 不用動。worker 起不來就退回主執行緒的 scryptAsync，慢但能用。
 *
 * 第一次按下時先量一次 2^12 推算整趟要多久，超過二十秒就先把預估時間與原因顯示出來，
 * 讓讀者決定要不要等。決定要等的話省略解回比對那一趟，時間減半。快的環境維持比對。
 *
 * 貼進來的文字也能處理，密文可以輸出成 ASCII armor 的文字。這是 #425 討論的 A′：讀者把密文
 * 跟密語一起存進自己的密碼管理器，另一台裝置貼回來解開，跨裝置由他們信任的管理器負責，
 * 站上維持什麼都不存。age 命令列也直接認 armor，貼出去的文字存成檔案照樣能用 age -d 解。
 *
 * 密語不存、不送、不記。重新整理就沒了。「抽一組密語」用的是 Asian Diceware 的詞表，
 * 跟密語產生器同一份，取樣方式也相同（拒絕重抽，理由見 passphrase.js）。
 *
 * 三個語系共用這一份，docs/en/js/ 與 docs/zh-CN/js/ 底下是指向這裡的 symlink。
 * 純邏輯由 tools/test_agecrypt.mjs 原地抽出來測，那支另外用 Node 內建的 crypto 獨立
 * 實作了 age 的密語模式，把 typage 的輸出解回來、也讓 typage 解它的輸出，兩邊互驗。
 */
(function () {
  "use strict";

  // worker 的網址從這一支自己的網址推，三個語系的 js/ 都是 symlink 指向同一份
  const scriptUrl = (document.currentScript && document.currentScript.src) || new URL("../../js/agecrypt.js", location.href).href;

  // --- 純邏輯（tools/test_agecrypt.mjs 從這裡原地抽出來測）---

  const AGE_HEADER = "age-encryption.org/v1";
  const AGE_ARMOR = "-----BEGIN AGE ENCRYPTED FILE-----";
  const AGE_ARMOR_END = "-----END AGE ENCRYPTED FILE-----";

  // 檔案要輸出成文字時的大小上限。armor 膨脹三分之一，密碼管理器的筆記欄位多半只收幾萬字。
  const ARMOR_MAX_BYTES = 64 * 1024;

  // 貼進來的文字當成檔案處理時的名字
  const TEXT_NAME = "note.txt";

  // 整份檔案在記憶體裡處理：讀進來、加密、再解回來比對，等於同時存三份。
  // 超過這個大小在手機上會直接失敗，先擋下來說清楚。
  const MAX_BYTES = 200 * 1024 * 1024;

  // age 命令列的預設值。2^18 在桌機約半秒，手機約兩到五秒。
  const SCRYPT_LOG2_N = 18;

  // 密語的詞數建議。六個詞是 77 bits，理由寫在 asian-diceware.md。
  const WORDS_SUGGESTED = 6;

  // scrypt 段落的規格，跟 typage 的 ScryptRecipient 與 ScryptIdentity 逐項對齊
  const SCRYPT_LABEL = "age-encryption.org/v1/scrypt";
  const SCRYPT_MAX_LOG2_N = 20;

  // 校準用的工作因數，成本是 2^18 的 1/64。有 JIT 十幾毫秒，沒有 JIT 接近一秒。
  const CALIBRATE_LOG2_N = 12;

  // 整趟預估超過這個毫秒數就先問過讀者。有 JIT 的手機兩趟加起來十秒內，碰不到。
  const SLOW_MS = 20000;

  function asciiPrefix(bytes, length) {
    let text = "";
    for (let i = 0; i < length && i < bytes.length; i += 1) {
      text += String.fromCharCode(bytes[i]);
    }
    return text;
  }

  // 開頭是版本行的就是 age 檔，ASCII armor 那種也算
  function isAgeFile(bytes) {
    const head = asciiPrefix(bytes, AGE_ARMOR.length);
    return head.indexOf(AGE_HEADER) === 0 || head.indexOf(AGE_ARMOR) === 0;
  }

  // 段落類型，對應 age 檔頭每一行 "-> 類型 ..." 的第一個參數
  const STANZA_SCRYPT = "scrypt";
  const STANZA_X25519 = "X25519";
  const STANZA_PASSKEY = "age-encryption.org/fido2prf";
  const STANZA_PQ = "mlkem768x25519";
  const BECH32_LOWER = "[02-9ac-hj-np-z]";
  const BECH32_UPPER = "[02-9AC-HJ-NP-Z]";

  // 讀檔頭到 --- 那一行為止，回每個段落的類型。不驗任何東西，只用來決定要問哪種鑰匙。
  function stanzaTypes(bytes) {
    const head = asciiPrefix(bytes, Math.min(bytes.length, 8192));
    if (head.indexOf(AGE_HEADER) !== 0) return [];
    const types = [];
    const lines = head.split("\n");
    for (let i = 1; i < lines.length; i += 1) {
      if (lines[i].indexOf("---") === 0) break;
      if (lines[i].indexOf("-> ") === 0) types.push(lines[i].slice(3).split(" ")[0]);
    }
    return types;
  }

  // armor 文字轉回位元組，只給判斷段落類型用，寬鬆版。真正解密走 typage 的嚴格版。
  function armorToBytes(text) {
    const lines = String(text).trim().replace(/\r\n/g, "\n").split("\n");
    if (lines[0] !== AGE_ARMOR || lines[lines.length - 1] !== AGE_ARMOR_END) return null;
    try {
      const bin = atob(lines.slice(1, -1).join(""));
      const out = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i += 1) out[i] = bin.charCodeAt(i);
      return out;
    } catch (err) {
      return null;
    }
  }

  // 解密要用哪種鑰匙：scrypt 段落問密語，passkey、X25519 或後量子混合段落走 passkey 那條
  // （有 passkey 段落就能用 passkey，其餘貼私鑰），別的類型這一頁不會處理
  function keyModeFor(types) {
    if (types.indexOf(STANZA_SCRYPT) >= 0) return "passphrase";
    if (types.indexOf(STANZA_PASSKEY) >= 0 || types.indexOf(STANZA_X25519) >= 0 || types.indexOf(STANZA_PQ) >= 0) return "passkey";
    return types.length ? "unsupported" : "unknown";
  }

  // passkey 模式加密完的檔頭檢查。備援金鑰是讀者自己決定要不要加的，加了就該有 passkey
  // 一段，加上 X25519 或後量子混合一段，剛好兩段；沒加就只有 passkey 那一段。backup 是
  // 備援段落應有的類型（backupStanzaFor 算的），給 true 表示兩種都可以。跟預期不符就不給
  // 下載，讀者不會拿著一份解不開的東西離開。
  function passkeyHeaderOk(types, backup) {
    if (types.indexOf(STANZA_PASSKEY) < 0) return false;
    if (!backup) return types.length === 1;
    if (types.length !== 2) return false;
    const other = types.filter((type) => type !== STANZA_PASSKEY);
    if (other.length !== 1) return false;
    return backup === true ? other[0] === STANZA_X25519 || other[0] === STANZA_PQ : other[0] === backup;
  }
  // 備援公鑰加密完會留下哪種段落：age1pq1 是後量子混合，其餘（age1）是 X25519
  function backupStanzaFor(recipient) {
    return looksLikePqRecipient(recipient) ? STANZA_PQ : STANZA_X25519;
  }

  // 收件人簿從密文讀回來的清單只認格式對的 age1 公鑰，同一把只留第一筆，名字截在 40 字。
  // looksLike 由 passkey.js 提供，這裡不自己判斷格式。
  function sanitizeRecipients(list, looksLike) {
    const out = [];
    const seen = {};
    for (const item of Array.isArray(list) ? list : []) {
      if (!item || typeof item.recipient !== "string") continue;
      const recipient = item.recipient.trim();
      if (!looksLike(recipient) || seen[recipient]) continue;
      seen[recipient] = true;
      out.push({
        name: String(item.name || "").trim().slice(0, 40),
        recipient: recipient,
        addedAt: typeof item.addedAt === "string" ? item.addedAt : "",
      });
    }
    return out;
  }

  // 公鑰模式。age1 是 X25519，age1pq1 是後量子混合（mlkem768x25519），兩種都收。
  // X25519 那兩種格式由 passkey.js 判斷，這裡只補後量子的。
  function looksLikePqRecipient(text) {
    return new RegExp("^age1pq1" + BECH32_LOWER + "{100,}$").test(String(text || "").trim());
  }
  // 後量子私鑰是 32 位元組的種子，bech32 之後跟 X25519 私鑰一樣是 58 個字元。公鑰是
  // ML-KEM-768 加 X25519 的 1216 位元組，1952 個字元，整串約 1960 字。
  function looksLikePqIdentity(text) {
    return new RegExp("^AGE-SECRET-KEY-PQ-1" + BECH32_UPPER + "{58}$").test(String(text || "").trim());
  }
  // 收件人一行一個。空行略過，重複只留一筆，格式不對的另外列出來給讀者看。
  function parseRecipients(text, looksLikeX25519) {
    const list = [];
    const bad = [];
    const seen = {};
    for (const raw of String(text || "").split(/\r?\n/)) {
      const line = raw.trim();
      if (!line) continue;
      if (!(looksLikeX25519(line) || looksLikePqRecipient(line))) {
        bad.push(line);
        continue;
      }
      if (seen[line]) continue;
      seen[line] = true;
      list.push(line);
    }
    return { list: list, bad: bad };
  }
  // 後量子與 X25519 收件人混在一起。list 是 parseRecipients 篩過的，每一行不是 age1 就是
  // age1pq1，所以只要數後量子那幾把：有，但不是全部，就是混用。
  function recipientsMixed(list) {
    const pq = list.filter((line) => looksLikePqRecipient(line)).length;
    return pq > 0 && pq < list.length;
  }
  // 公鑰模式加密完的檔頭：只能有 X25519 與後量子混合段落，數量跟收件人一樣，而且只能是同一種
  function recipientsHeaderOk(types, count) {
    if (!count || types.length !== count) return false;
    if (!types.every((type) => type === STANZA_X25519 || type === STANZA_PQ)) return false;
    const pq = types.filter((type) => type === STANZA_PQ).length;
    return pq === 0 || pq === types.length;
  }
  // key.txt 的格式跟 age-keygen 一樣：# 開頭是註解，第一個非註解行就得是私鑰
  function parseIdentityText(text, looksLikeX25519Identity) {
    for (const raw of String(text || "").split(/\r?\n/)) {
      const line = raw.trim();
      if (!line || line.indexOf("#") === 0) continue;
      return looksLikeX25519Identity(line) || looksLikePqIdentity(line) ? line : null;
    }
    return null;
  }
  function keyFileText(secret, recipient, createdIso) {
    return "# created: " + createdIso + "\n# public key: " + recipient + "\n" + secret + "\n";
  }

  // 開頭是 armor 的頭行就是文字形式的 age 檔
  function isArmored(bytes) {
    return asciiPrefix(bytes, AGE_ARMOR.length) === AGE_ARMOR;
  }

  // 貼進來的文字：開頭是 armor 就當 age 密文解，其餘原樣當明文加密
  function classifyText(text) {
    const trimmed = text.trim();
    if (trimmed.indexOf(AGE_ARMOR) === 0) {
      return { mode: "decrypt", bytes: new TextEncoder().encode(trimmed), armored: true };
    }
    return { mode: "encrypt", bytes: new TextEncoder().encode(text), armored: false };
  }

  // 解出來的東西能不能直接顯示成文字：UTF-8 解得開、沒有控制字元、不超過上限
  function decodeUtf8Text(bytes, maxBytes) {
    if (bytes.length > maxBytes) return null;
    let text;
    try {
      text = new TextDecoder("utf-8", { fatal: true }).decode(bytes);
    } catch (err) {
      return null;
    }
    if (/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/.test(text)) return null;
    return text;
  }

  // 輸出檔名。加密加上 .age，解密去掉 .age，沒有 .age 的解密輸出加 .decrypted，
  // 兩份放在同一個資料夾不會互相蓋掉。
  function outputName(name, mode) {
    const base = String(name || "file");
    if (mode === "encrypt") return base + ".age";
    if (/\.age$/i.test(base)) return base.slice(0, -4);
    return base + ".decrypted";
  }

  // 直接對 32 位元隨機數取模會有偏差，超過最後一個完整區間的值丟掉重抽。
  function randomBelow(limit, randomUint32) {
    const span = Math.floor(4294967296 / limit) * limit;
    for (;;) {
      const value = randomUint32();
      if (value < span) return value % limit;
    }
  }

  function pickWords(words, count, randomUint32) {
    const out = [];
    for (let i = 0; i < count; i += 1) {
      out.push(words[randomBelow(words.length, randomUint32)]);
    }
    return out;
  }

  // scrypt 的鹽是固定標籤接上段落裡那 16 位元組
  function scryptSalt(salt) {
    const label = new TextEncoder().encode(SCRYPT_LABEL);
    const out = new Uint8Array(label.length + salt.length);
    out.set(label);
    out.set(salt, label.length);
    return out;
  }

  // 量過一個小的工作因數，推算大的。scrypt 的時間跟 N 成正比。
  function estimateMs(sampleMs, sampleLog2N, targetLog2N) {
    return sampleMs * Math.pow(2, targetLog2N - sampleLog2N);
  }

  // 整趟要幾次 scrypt：加密一次，解回比對再一次，解密一次
  function plannedMs(perScryptMs, mode, verify) {
    return perScryptMs * (mode === "encrypt" && verify ? 2 : 1);
  }

  function scryptParams(logN, onProgress) {
    const params = { N: Math.pow(2, logN), r: 8, p: 1, dkLen: 32 };
    if (onProgress) params.onProgress = onProgress;
    return params;
  }

  // typage 的 Encrypter.addRecipient 接受自訂物件，這裡照它的 ScryptRecipient 重做一份，
  // 輸出的段落逐位元組相同，差別只在 scrypt 用非同步版本。deps 由介面從 vendor 載入後傳進來。
  function scryptRecipient(deps, passphrase, logN, onProgress) {
    return {
      async wrapFileKey(fileKey) {
        const salt = crypto.getRandomValues(new Uint8Array(16));
        const key = await deps.scryptAsync(passphrase, scryptSalt(salt), scryptParams(logN, onProgress));
        const body = deps.chacha20poly1305(key, new Uint8Array(12)).encrypt(fileKey);
        return [new deps.Stanza(["scrypt", deps.base64nopad.encode(salt), String(logN)], body)];
      },
    };
  }

  // 對應 Decrypter.addIdentity。檢查條件跟 typage 的 ScryptIdentity 一樣：scrypt 段落
  // 必須是唯一的段落，鹽 16 位元組，工作因數不超過上限，密語不對就回 null。
  function scryptIdentity(deps, passphrase, onProgress) {
    return {
      async unwrapFileKey(stanzas) {
        for (let i = 0; i < stanzas.length; i += 1) {
          const s = stanzas[i];
          if (s.args.length < 1 || s.args[0] !== "scrypt") continue;
          if (stanzas.length !== 1) throw new Error("scrypt recipient is not the only one in the header");
          if (s.args.length !== 3 || !/^[1-9][0-9]*$/.test(s.args[2])) throw new Error("invalid scrypt stanza");
          const salt = deps.base64nopad.decode(s.args[1]);
          if (salt.length !== 16) throw new Error("invalid scrypt stanza");
          const logN = Number(s.args[2]);
          if (logN > SCRYPT_MAX_LOG2_N) throw new Error("scrypt work factor is too high");
          if (s.body.length !== 32) throw new Error("invalid stanza");
          const key = await deps.scryptAsync(passphrase, scryptSalt(salt), scryptParams(logN, onProgress));
          try {
            return deps.chacha20poly1305(key, new Uint8Array(12)).decrypt(s.body);
          } catch (err) {
            return null;
          }
        }
        return null;
      },
    };
  }

  // --- 介面 ---

  const root = document.getElementById("age-tool");
  if (!root) return;

  const CSS = `
    #age-tool { margin: 1em 0; }
    #age-tool .ag-drop {
      border: .1rem dashed var(--md-default-fg-color--lighter);
      border-radius: .2rem; padding: 1.6rem 1rem; text-align: center;
      font-size: .78rem; line-height: 1.8; cursor: pointer;
    }
    #age-tool .ag-drop--over { border-color: var(--md-accent-fg-color); color: var(--md-accent-fg-color); }
    #age-tool input[type="file"] { display: none; }
    #age-tool .ag-file {
      border: .05rem solid var(--md-default-fg-color--lighter); border-radius: .2rem;
      padding: .8rem; margin: .8rem 0 0; font-size: .74rem; line-height: 1.7;
    }
    #age-tool .ag-file--decrypt { border-left: .15rem solid var(--md-primary-fg-color); }
    #age-tool .ag-name { font-family: var(--md-code-font-family, monospace); word-break: break-all; margin: 0 0 .4rem; }
    #age-tool label.ag-label { display: block; font-size: .74rem; margin: .8rem 0 .2rem; }
    #age-tool .ag-row { display: flex; flex-wrap: wrap; gap: .4rem; align-items: center; }
    #age-tool input[type="password"], #age-tool input[type="text"] {
      /* iOS Safari 在輸入框字級小於 16px 時一聚焦就放大整頁，處理同 qrcode.js */
      font: inherit; font-size: max(16px, .8rem); flex: 1; min-width: 12rem;
      padding: .4rem .6rem; border: .05rem solid var(--md-default-fg-color--lighter);
      border-radius: .1rem; background: var(--md-default-bg-color); color: inherit;
    }
    #age-tool .ag-drawn {
      font-family: var(--md-code-font-family, monospace); font-size: .8rem;
      background: var(--md-code-bg-color); padding: .5rem .7rem; border-radius: .1rem;
      margin: .4rem 0; user-select: all; word-break: break-word;
    }
    #age-tool button, #age-tool a.ag-dl {
      font: inherit; font-size: .74rem; color: inherit; cursor: pointer; background: none;
      border: .05rem solid var(--md-default-fg-color--lighter); border-radius: .1rem;
      padding: .3rem .7rem; display: inline-block; text-decoration: none;
    }
    #age-tool button:hover:not(:disabled):not(.ag-primary), #age-tool a.ag-dl:hover {
      border-color: var(--md-accent-fg-color); color: var(--md-accent-fg-color);
    }
    #age-tool .ag-primary {
      background: var(--md-primary-fg-color); color: var(--md-primary-bg-color);
      border-color: var(--md-primary-fg-color);
    }
    #age-tool .ag-primary:hover:not(:disabled) { filter: brightness(1.1); }
    #age-tool button:disabled { opacity: .5; cursor: default; }
    #age-tool .ag-actions { margin: .8rem 0 0; }
    #age-tool .ag-result {
      border-left: .15rem solid #2e7d32; padding: .1rem 0 .1rem .6rem;
      margin: .8rem 0; font-size: .74rem; line-height: 1.7;
    }
    #age-tool .ag-error {
      border-left: .15rem solid #c62828; padding: .1rem 0 .1rem .6rem;
      margin: .8rem 0; font-size: .74rem; line-height: 1.7;
    }
    #age-tool textarea.ag-paste, #age-tool textarea.ag-out {
      /* iOS Safari 在輸入框字級小於 16px 時一聚焦就放大整頁，處理同 qrcode.js */
      width: 100%; box-sizing: border-box; font-size: max(16px, .74rem); line-height: 1.6;
      font-family: var(--md-code-font-family, monospace); padding: .5rem .6rem;
      border: .05rem solid var(--md-default-fg-color--lighter); border-radius: .1rem;
      background: var(--md-code-bg-color); color: inherit; resize: vertical;
    }
    #age-tool .ag-or { font-size: .74rem; margin: .8rem 0 .2rem; }
    #age-tool .ag-modes { display: flex; gap: 1rem; font-size: .74rem; margin: .8rem 0 0; flex-wrap: wrap; }
    #age-tool .ag-recipients { min-height: 4.5rem; }
    #age-tool .ag-keyfile { font-size: .72rem; }
    #age-tool .ag-book {
      border: .05rem dashed var(--md-default-fg-color--lighter);
      border-radius: .2rem; padding: .6rem .8rem; margin: .8rem 0;
    }
    #age-tool .ag-book-row {
      display: flex; gap: .5rem; align-items: center; flex-wrap: wrap;
      padding: .35rem 0; border-top: .05rem solid var(--md-default-fg-color--lightest);
    }
    #age-tool .ag-book-name { font-weight: 600; font-size: .76rem; }
    #age-tool .ag-book-key { font-family: var(--md-code-font-family, monospace); font-size: .7rem; opacity: .8; flex: 1 1 auto; }
    #age-tool button[aria-busy="true"] { opacity: .7; }
    #age-tool .ag-modes label { display: flex; gap: .3rem; align-items: center; cursor: pointer; }
    #age-tool .ag-secret {
      font-family: var(--md-code-font-family, monospace); font-size: .72rem; background: var(--md-code-bg-color);
      border-left: .15rem solid #ef6c00; padding: .5rem .7rem; border-radius: .1rem; margin: .4rem 0; user-select: all; word-break: break-all;
    }
    #age-tool .ag-check { display: flex; gap: .4rem; align-items: flex-start; font-size: .74rem; margin: .6rem 0 0; cursor: pointer; }
    #age-tool .ag-check input { margin-top: .25rem; }
    #age-tool .ag-row .ag-check { margin: 0; }
    #age-tool .ag-slow {
      border-left: .15rem solid #ef6c00; padding: .1rem 0 .1rem .6rem;
      margin: .8rem 0; font-size: .74rem; line-height: 1.7;
    }
    #age-tool .ag-progress { font-variant-numeric: tabular-nums; }
    #age-tool .ag-hint { font-size: .7rem; opacity: .75; line-height: 1.7; margin: .3rem 0 0; }
    #age-tool .ag-note { font-size: .7rem; opacity: .75; line-height: 1.7; margin: .8rem 0 0; }
    @media (pointer: coarse) { #age-tool button, #age-tool a.ag-dl { min-height: 2.2rem; } }
  `;
  const style = document.createElement("style");
  style.textContent = CSS;
  document.head.appendChild(style);

  const STRINGS = {
    "zh-TW": {
      drop: "把要加密的檔案拖進來，或點一下選檔案。拖進來的是 age 檔就會改成解密。",
      dropOver: "放開就載入",
      encryptMode: "要加密：{name}（{size}）",
      decryptMode: "這是 age 檔，要解密：{name}（{size}）",
      pasteLabel: "或貼一段文字",
      pastePlaceholder: "貼明文就加密。貼 age 的文字密文（-----BEGIN AGE ENCRYPTED FILE----- 開頭）就解密。",
      useText: "用這段文字",
      textEncryptMode: "要加密：貼進來的文字（{size}）",
      textDecryptMode: "貼進來的是 age 文字密文，要解密（{size}）",
      armorOut: "輸出成文字，方便貼進密碼管理器的筆記。大小會多三分之一。",
      outputText: "輸出",
      copy: "複製",
      copied: "已複製",
      crossDevice: "把密文與密語一起存進你的密碼管理器，另一台裝置打開這一頁貼回來就能解開。密文由你信任的管理器同步，站上什麼都不存。",
      keyMode: "用什麼當鑰匙",
      modePassphrase: "密語",
      modePasskey: "passkey",
      passkeyUnavailable: "這個瀏覽器用不了 passkey，只能用密語。",
      backupRecipient: "備援金鑰（公鑰，age1pq1 或 age1 開頭）",
      backupPlaceholder: "age1pq1…",
      useBackup: "另外加一把備援金鑰",
      noBackupHint: "沒有備援金鑰，passkey 丟了、密碼管理器的帳號沒了，或換到不支援的環境，這個檔案就永遠打不開，沒有人救得回來。",
      backupHint: "這一欄是你自己的備援公鑰，要加密給別人把鑰匙切到「公鑰」。passkey 丟了只剩它能開。還沒有的話到 passkey 鑰匙頁產生，或按右邊的按鈕，私鑰只顯示一次。",
      genBackup: "產生備援金鑰",
      weakBackupHint: "填的是 X25519 備援金鑰（age1 開頭），照樣能加密，但檔案的保護只到 X25519。建議按「產生備援金鑰」換一把後量子的，舊檔案仍用舊的備援私鑰解。",
      backupSecretShown: "備援私鑰（後量子，AGE-SECRET-KEY-PQ-1 開頭），只顯示這一次。存進密碼管理器，放在跟密文不同的地方。公鑰已填入上面的欄位。",
      encryptPasskey: "用 passkey 加密並下載",
      encryptedPasskey: "加密完成，檔頭確認有 passkey 與備援兩個收件人。passkey 模式沒有解回比對，那要再按一次指紋。",
      encryptedPasskeyOnly: "加密完成，檔頭確認只有 passkey 一個收件人。passkey 模式沒有解回比對，那要再按一次指紋。",
      decryptPasskey: "用 passkey 解開",
      decryptChoice: "這個檔案加密給 passkey 與備援金鑰。用 passkey 解，或貼備援私鑰。",
      decryptPasskeyOnly: "這個檔案只加密給 passkey，用 passkey 解。",
      decryptBackupOnly: "這個檔案加密給公鑰（age1 或 age1pq1 開頭），貼對應的私鑰解開。",
      backupIdentity: "備援私鑰（AGE-SECRET-KEY-PQ-1 或 AGE-SECRET-KEY-1 開頭）",
      identityPlaceholder: "AGE-SECRET-KEY-…",
      decryptBackup: "用備援私鑰解開",
      passkeyPrompt: "等你在瀏覽器的提示裡完成",
      passphrase: "密語",
      show: "顯示",
      hide: "隱藏",
      draw: "抽一組密語",
      drawing: "詞表載入中",
      drawn: "抽好了，抄下來。關掉頁面就沒了，忘了密語沒有任何人能救。",
      short: "少於 {n} 個詞的密語擋不了認真猜的人，用「抽一組密語」或自己組長一點。",
      encrypt: "加密並下載",
      decrypt: "解密並下載",
      working: "處理中，密語要先經過 scrypt 拉長運算，手機上要幾秒",
      encrypted: "加密完成，已用同一組密語解回來比對，跟原檔一致。",
      encryptedNoVerify: "加密完成。這個環境慢，省略了解回比對那一趟。",
      decrypted: "解開了。",
      slow: "這個瀏覽器算 scrypt 很慢，預估要 {time}。多半是關掉了 JavaScript 的 JIT：IronFox 預設關閉，可在設定的 Security 開啟。Tor Browser 的「較安全」等級也會關。繼續的話加密會省略解回比對那一趟，期間頁面照常能操作。",
      slowGo: "還是繼續，約 {time}",
      progress: "scrypt 第 {pass}/{passes} 趟，{percent}%",
      seconds: "{n} 秒",
      minutes: "{n} 分鐘",
      download: "下載 {name}",
      sizeLine: "原始 {a}，輸出 {b}",
      another: "換一個檔案",
      modeRecipients: "公鑰",
      recipientsLabel: "收件人（一行一個，age1 或 age1pq1 開頭）",
      recipientsPlaceholder: "age1…",
      recipientsHint: "加密給這些公鑰，每一位都能用自己的私鑰解開。要自己也能解就把自己的公鑰放一行。",
      genKey: "產生金鑰",
      genKeyX25519: "改產生 X25519 金鑰",
      genKeyTypeHint: "預設產生後量子金鑰（age1pq1 開頭），公鑰約兩千個字元，對方要用 age 1.3.0 以上才能解開。對方用更舊的 age 或其他工具時，勾選改產生 X25519 金鑰（age1 開頭）。",
      genKeyHint: "產生了一把後量子金鑰。公鑰已加進收件人，私鑰只在下載的 key.txt 裡，這一頁不留，關掉就沒了。",
      genKeyReplaced: "換了金鑰種類，上一把剛產生的公鑰已從收件人移除，兩種不能混用。那一把的 key.txt 已經下載的話，仍可以解開之前加密給它的檔案。",
      genKeyHintX25519: "產生了一把 X25519 金鑰。公鑰已加進收件人，私鑰只在下載的 key.txt 裡，這一頁不留，關掉就沒了。",
      publicKey: "公鑰",
      downloadKey: "下載 key.txt",
      encryptRecipients: "加密並下載",
      workingKeys: "處理中",
      encryptedRecipients: "加密完成，檔頭確認有 {n} 位收件人。這裡沒有私鑰，沒有解回比對。",
      encryptedRecipientsVerified: "加密完成，檔頭確認有 {n} 位收件人，並用剛產生的私鑰解回來比對，跟原檔一致。",
      identityLabel: "私鑰（AGE-SECRET-KEY-PQ-1 或 AGE-SECRET-KEY-1 開頭）",
      identityFile: "或選 key.txt",
      identityLoaded: "讀進 {name} 裡的私鑰了。",
      decryptIdentity: "用私鑰解開",
      book: {
        title: "收件人簿",
        hint: "常用的公鑰取個名字存進你 passkey 加密的暫存區，跟準備清單同一份密文，下次選一個就填進上面的欄位。",
        lastLine: "公鑰模式存的是收件人的最後一行，填入會加成新的一行。",
        open: "用 passkey 打開收件人簿",
        noVault: "這台裝置還沒有暫存區。已經在鑰匙頁建過 anoni.net 的 passkey 就用它開，還沒有的話建一把新的。",
        openExisting: "用我已有的鑰匙開",
        createNew: "建一把新的鑰匙",
        waiting: "等你在瀏覽器的提示裡完成",
        empty: "收件人簿還是空的。上面的欄位填好公鑰，取個名字存進去。",
        vaultBackup: "暫存區的備援公鑰",
        unnamed: "（沒有名字）",
        nameLabel: "名字",
        namePlaceholder: "例如 我的備援、阿明",
        save: "存進收件人簿",
        saved: "存好了。",
        exists: "這把公鑰已經在收件人簿裡。",
        use: "填入",
        remove: "刪",
        lock: "鎖上",
        errors: {
          cancelled: "你取消了，或瀏覽器沒有完成。再按一次。",
          unsupported: "這個環境不允許用 passkey。要在正式站、https 網址，瀏覽器也沒有把功能關掉。",
          failed: "沒有成功。換一個瀏覽器或密碼管理器試試。",
        },
      },
      errors: {
        empty: "先輸入密語。",
        tooLarge: "檔案超過 {limit}，整份要在記憶體裡處理，太大會失敗。先切小，或用命令列工具。",
        wrongPassphrase: "密語不對，或者這個 age 檔不是用密語加密的。用金鑰加密的檔案這一頁解不了。",
        broken: "不是完整的 age 檔，或已經損壞。",
        verify: "加密完解回來比對不一致，那是工具的問題。原始檔沒有被動到，請不要用輸出的那一份，並回報。",
        libMissing: "加密用的程式還沒載入。第一次使用需要連上網，之後會留在裝置上。",
        words: "詞表載不進來，自己輸入一組密語，或到密語產生器抽一組。",
        cancelled: "你取消了，或瀏覽器沒有完成。再按一次即可。",
        noPrf: "這把 passkey 算不出加密金鑰。到 passkey 鑰匙頁看說明。選單裡有不只一把 anoni.net 的話，先換另一把試。",
        badRecipients: "有 {n} 行不是 age1 或 age1pq1 開頭的公鑰。",
        noRecipients: "先填至少一位收件人。",
        mixedRecipients: "後量子金鑰（age1pq1）不能跟 X25519 金鑰（age1）放在同一份檔案。混在一起的話，能破解 X25519 的人就能解開整份檔案，後量子的保護會失效。收件人改成全部後量子，或全部 X25519。",
        badKeyFile: "這個檔案裡沒有 AGE-SECRET-KEY-PQ-1 或 AGE-SECRET-KEY-1 開頭的私鑰。",
        badRecipient: "備援金鑰的格式不對，應該是 age1pq1 開頭的後量子公鑰（約兩千個字元），或 age1 開頭的 62 個字元。",
        badIdentity: "私鑰的格式不對，應該是 AGE-SECRET-KEY-PQ-1 開頭的 77 個字元，或 AGE-SECRET-KEY-1 開頭的 74 個字元。",
        wrongKey: "這把 passkey 或私鑰對不上檔案裡的收件人。",
        unsupportedFile: "這個檔案的收件人類型這一頁不支援，用命令列工具解。",
        header: "加密完檔頭裡的收件人跟你選的不一樣，那是工具的問題。請不要用輸出的那一份，並回報。",
      },
      note: "檔案與密語都在你的瀏覽器裡處理，沒有送到任何地方。密語不會被記住，重新整理就沒了。",
    },
    zh: {
      drop: "把要加密的文件拖进来，或点一下选文件。拖进来的是 age 文件就会改成解密。",
      dropOver: "松开就加载",
      encryptMode: "要加密：{name}（{size}）",
      decryptMode: "这是 age 文件，要解密：{name}（{size}）",
      pasteLabel: "或贴一段文字",
      pastePlaceholder: "贴明文就加密。贴 age 的文字密文（-----BEGIN AGE ENCRYPTED FILE----- 开头）就解密。",
      useText: "用这段文字",
      textEncryptMode: "要加密：贴进来的文字（{size}）",
      textDecryptMode: "贴进来的是 age 文字密文，要解密（{size}）",
      armorOut: "输出成文字，方便贴进密码管理器的笔记。大小会多三分之一。",
      outputText: "输出",
      copy: "复制",
      copied: "已复制",
      crossDevice: "把密文与密语一起存进你的密码管理器，另一台设备打开这一页贴回来就能解开。密文由你信任的管理器同步，站上什么都不存。",
      keyMode: "用什么当钥匙",
      modePassphrase: "密语",
      modePasskey: "passkey",
      passkeyUnavailable: "这个浏览器用不了 passkey，只能用密语。",
      backupRecipient: "备援密钥（公钥，age1pq1 或 age1 开头）",
      backupPlaceholder: "age1pq1…",
      useBackup: "另外加一把备援密钥",
      noBackupHint: "没有备援密钥，passkey 丢了、密码管理器的账号没了，或换到不支持的环境，这个文件就永远打不开，没有人救得回来。",
      backupHint: "这一栏是你自己的备援公钥，要加密给别人把钥匙切到「公钥」。passkey 丢了只剩它能开。还没有的话到 passkey 钥匙页生成，或按右边的按钮，私钥只显示一次。",
      genBackup: "生成备援密钥",
      weakBackupHint: "填的是 X25519 备援密钥（age1 开头），照样能加密，但文件的保护只到 X25519。建议按「生成备援密钥」换一把后量子的，旧文件仍用旧的备援私钥解。",
      backupSecretShown: "备援私钥（后量子，AGE-SECRET-KEY-PQ-1 开头），只显示这一次。存进密码管理器，放在跟密文不同的地方。公钥已填入上面的栏位。",
      encryptPasskey: "用 passkey 加密并下载",
      encryptedPasskey: "加密完成，文件头确认有 passkey 与备援两个收件人。passkey 模式没有解回比对，那要再按一次指纹。",
      encryptedPasskeyOnly: "加密完成，文件头确认只有 passkey 一个收件人。passkey 模式没有解回比对，那要再按一次指纹。",
      decryptPasskey: "用 passkey 解开",
      decryptChoice: "这个文件加密给 passkey 与备援密钥。用 passkey 解，或贴备援私钥。",
      decryptPasskeyOnly: "这个文件只加密给 passkey，用 passkey 解。",
      decryptBackupOnly: "这个文件加密给公钥（age1 或 age1pq1 开头），贴对应的私钥解开。",
      backupIdentity: "备援私钥（AGE-SECRET-KEY-PQ-1 或 AGE-SECRET-KEY-1 开头）",
      identityPlaceholder: "AGE-SECRET-KEY-…",
      decryptBackup: "用备援私钥解开",
      passkeyPrompt: "等你在浏览器的提示里完成",
      passphrase: "密语",
      show: "显示",
      hide: "隐藏",
      draw: "抽一组密语",
      drawing: "词表加载中",
      drawn: "抽好了，抄下来。关掉页面就没了，忘了密语没有任何人能救。",
      short: "少于 {n} 个词的密语挡不了认真猜的人，用「抽一组密语」或自己组长一点。",
      encrypt: "加密并下载",
      decrypt: "解密并下载",
      working: "处理中，密语要先经过 scrypt 拉长运算，手机上要几秒",
      encrypted: "加密完成，已用同一组密语解回来比对，跟原文件一致。",
      encryptedNoVerify: "加密完成。这个环境慢，省略了解回比对那一趟。",
      decrypted: "解开了。",
      slow: "这个浏览器算 scrypt 很慢，预估要 {time}。多半是关掉了 JavaScript 的 JIT：IronFox 默认关闭，可在设置的 Security 开启。Tor Browser 的「较安全」等级也会关。继续的话加密会省略解回比对那一趟，期间页面照常能操作。",
      slowGo: "还是继续，约 {time}",
      progress: "scrypt 第 {pass}/{passes} 趟，{percent}%",
      seconds: "{n} 秒",
      minutes: "{n} 分钟",
      download: "下载 {name}",
      sizeLine: "原始 {a}，输出 {b}",
      another: "换一个文件",
      modeRecipients: "公钥",
      recipientsLabel: "收件人（一行一个，age1 或 age1pq1 开头）",
      recipientsPlaceholder: "age1…",
      recipientsHint: "加密给这些公钥，每一位都能用自己的私钥解开。要自己也能解就把自己的公钥放一行。",
      genKey: "生成密钥",
      genKeyX25519: "改为生成 X25519 密钥",
      genKeyTypeHint: "默认生成后量子密钥（age1pq1 开头），公钥约两千个字符，对方要用 age 1.3.0 以上才能解开。对方用更旧的 age 或其他工具时，勾选改为生成 X25519 密钥（age1 开头）。",
      genKeyHint: "生成了一把后量子密钥。公钥已加进收件人，私钥只在下载的 key.txt 里，这一页不留，关掉就没了。",
      genKeyReplaced: "换了密钥种类，上一把刚生成的公钥已从收件人移除，两种不能混用。那一把的 key.txt 已经下载的话，仍可以解开之前加密给它的文件。",
      genKeyHintX25519: "生成了一把 X25519 密钥。公钥已加进收件人，私钥只在下载的 key.txt 里，这一页不留，关掉就没了。",
      publicKey: "公钥",
      downloadKey: "下载 key.txt",
      encryptRecipients: "加密并下载",
      workingKeys: "处理中",
      encryptedRecipients: "加密完成，文件头确认有 {n} 位收件人。这里没有私钥，没有解回比对。",
      encryptedRecipientsVerified: "加密完成，文件头确认有 {n} 位收件人，并用刚生成的私钥解回来比对，跟原文件一致。",
      identityLabel: "私钥（AGE-SECRET-KEY-PQ-1 或 AGE-SECRET-KEY-1 开头）",
      identityFile: "或选 key.txt",
      identityLoaded: "读进 {name} 里的私钥了。",
      decryptIdentity: "用私钥解开",
      book: {
        title: "收件人簿",
        hint: "常用的公钥取个名字存进你 passkey 加密的暂存区，跟准备清单同一份密文，下次选一个就填进上面的栏位。",
        lastLine: "公钥模式存的是收件人的最后一行，填入会加成新的一行。",
        open: "用 passkey 打开收件人簿",
        noVault: "这台设备还没有暂存区。已经在钥匙页创建过 anoni.net 的 passkey 就用它开，还没有的话创建一把新的。",
        openExisting: "用我已有的钥匙开",
        createNew: "创建一把新的钥匙",
        waiting: "等你在浏览器的提示里完成",
        empty: "收件人簿还是空的。上面的栏位填好公钥，取个名字存进去。",
        vaultBackup: "暂存区的备援公钥",
        unnamed: "（没有名字）",
        nameLabel: "名字",
        namePlaceholder: "例如 我的备援、阿明",
        save: "存进收件人簿",
        saved: "存好了。",
        exists: "这把公钥已经在收件人簿里。",
        use: "填入",
        remove: "删",
        lock: "锁上",
        errors: {
          cancelled: "你取消了，或浏览器没有完成。再按一次。",
          unsupported: "这个环境不允许用 passkey。要在正式站、https 网址，浏览器也没有把功能关掉。",
          failed: "没有成功。换一个浏览器或密码管理器试试。",
        },
      },
      errors: {
        empty: "先输入密语。",
        tooLarge: "文件超过 {limit}，整份要在内存里处理，太大会失败。先切小，或用命令行工具。",
        wrongPassphrase: "密语不对，或者这个 age 文件不是用密语加密的。用密钥加密的文件这一页解不了。",
        broken: "不是完整的 age 文件，或已经损坏。",
        verify: "加密完解回来比对不一致，那是工具的问题。原始文件没有被动到，请不要用输出的那一份，并回报。",
        libMissing: "加密用的程序还没加载。第一次使用需要联网，之后会留在设备上。",
        words: "词表加载不进来，自己输入一组密语，或到密语生成器抽一组。",
        cancelled: "你取消了，或浏览器没有完成。再按一次即可。",
        noPrf: "这把 passkey 算不出加密密钥。到 passkey 钥匙页看说明。选单里有不只一把 anoni.net 的话，先换另一把试。",
        badRecipients: "有 {n} 行不是 age1 或 age1pq1 开头的公钥。",
        noRecipients: "先填至少一位收件人。",
        mixedRecipients: "后量子密钥（age1pq1）不能跟 X25519 密钥（age1）放在同一个文件。混在一起的话，能破解 X25519 的人就能解开整个文件，后量子的保护会失效。收件人改成全部后量子，或全部 X25519。",
        badKeyFile: "这个文件里没有 AGE-SECRET-KEY-PQ-1 或 AGE-SECRET-KEY-1 开头的私钥。",
        badRecipient: "备援密钥的格式不对，应该是 age1pq1 开头的后量子公钥（约两千个字符），或 age1 开头的 62 个字符。",
        badIdentity: "私钥的格式不对，应该是 AGE-SECRET-KEY-PQ-1 开头的 77 个字符，或 AGE-SECRET-KEY-1 开头的 74 个字符。",
        wrongKey: "这把 passkey 或私钥对不上文件里的收件人。",
        unsupportedFile: "这个文件的收件人类型这一页不支持，用命令行工具解。",
        header: "加密完文件头里的收件人跟你选的不一样，那是工具的问题。请不要用输出的那一份，并回报。",
      },
      note: "文件与密语都在你的浏览器里处理，没有送到任何地方。密语不会被记住，刷新就没了。",
    },
    en: {
      drop: "Drop the file to encrypt here, or click to choose one. Drop an age file and it switches to decrypting.",
      dropOver: "Release to load",
      encryptMode: "To encrypt: {name} ({size})",
      decryptMode: "This is an age file, to decrypt: {name} ({size})",
      pasteLabel: "Or paste some text",
      pastePlaceholder: "Paste plain text to encrypt it. Paste an age text file (starting with -----BEGIN AGE ENCRYPTED FILE-----) to decrypt it.",
      useText: "Use this text",
      textEncryptMode: "To encrypt: pasted text ({size})",
      textDecryptMode: "The pasted text is an age file, to decrypt ({size})",
      armorOut: "Output as text, easy to paste into a password manager note. About a third larger.",
      outputText: "Output",
      copy: "Copy",
      copied: "Copied",
      crossDevice: "Store the ciphertext and the passphrase together in your password manager. Open this page on another device, paste it back, and decrypt. Your manager does the syncing. This site stores nothing.",
      keyMode: "What to use as the key",
      modePassphrase: "Passphrase",
      modePasskey: "Passkey",
      passkeyUnavailable: "Passkeys are unavailable in this browser. Only the passphrase works.",
      backupRecipient: "Backup key (public, starts with age1pq1 or age1)",
      backupPlaceholder: "age1pq1…",
      useBackup: "Also add a backup key",
      noBackupHint: "Without a backup key, losing the passkey, losing the password manager account, or moving to an environment without support means this file can never be opened again, by anyone.",
      backupHint: "This field is your own backup public key; to encrypt to someone else, switch the key to Public keys. If the passkey is lost, this is the only way in. Generate one on the passkey page, or with the button to the right. The secret is shown once.",
      genBackup: "Generate a backup key",
      weakBackupHint: "This is an X25519 backup key (starting with age1). Encryption still works, but the file is only as strong as X25519. Press Generate a backup key to replace it with a post-quantum one; older files still open with the old backup secret key.",
      backupSecretShown: "Backup secret key (post-quantum, starts with AGE-SECRET-KEY-PQ-1), shown only once. Store it in your password manager, apart from the ciphertexts. The public key has been filled in above.",
      encryptPasskey: "Encrypt with the passkey and download",
      encryptedPasskey: "Encrypted. The header has both the passkey and the backup recipient. Passkey mode skips the decrypt-and-compare pass, which would need another fingerprint.",
      encryptedPasskeyOnly: "Encrypted. The header has the passkey as the only recipient. Passkey mode skips the decrypt-and-compare pass, which would need another fingerprint.",
      decryptPasskey: "Decrypt with the passkey",
      decryptChoice: "This file is encrypted to a passkey and a backup key. Decrypt with the passkey, or paste the backup secret.",
      decryptPasskeyOnly: "This file is encrypted to a passkey only. Decrypt with the passkey.",
      decryptBackupOnly: "This file is encrypted to a public key (age1 or age1pq1). Paste the matching secret key.",
      backupIdentity: "Backup secret key (starts with AGE-SECRET-KEY-PQ-1 or AGE-SECRET-KEY-1)",
      identityPlaceholder: "AGE-SECRET-KEY-…",
      decryptBackup: "Decrypt with the backup secret",
      passkeyPrompt: "Finish in the browser prompt",
      passphrase: "Passphrase",
      show: "Show",
      hide: "Hide",
      draw: "Draw a passphrase",
      drawing: "Loading the word list",
      drawn: "Drawn. Write it down. It is gone when you close the page, and nobody can recover a forgotten passphrase.",
      short: "Fewer than {n} words will not hold against a determined guess. Use “Draw a passphrase” or make your own longer.",
      encrypt: "Encrypt and download",
      decrypt: "Decrypt and download",
      working: "Working. The passphrase goes through scrypt first, which takes a few seconds on a phone",
      encrypted: "Encrypted, and decrypted again with the same passphrase to check: it matches the original.",
      encryptedNoVerify: "Encrypted. This environment is slow, so the decrypt-and-compare pass was skipped.",
      decrypted: "Decrypted.",
      slow: "scrypt is slow in this browser: about {time} expected. Usually the JavaScript JIT is off. IronFox turns it off by default (Settings, Security), and Tor Browser's Safer level does too. If you go on, encryption skips the decrypt-and-compare pass. The page stays usable meanwhile.",
      slowGo: "Go on anyway, about {time}",
      progress: "scrypt pass {pass}/{passes}, {percent}%",
      seconds: "{n} s",
      minutes: "{n} min",
      download: "Download {name}",
      sizeLine: "Original {a}, output {b}",
      another: "Another file",
      modeRecipients: "Public keys",
      recipientsLabel: "Recipients (one per line, starting with age1 or age1pq1)",
      recipientsPlaceholder: "age1…",
      recipientsHint: "Encrypts to these public keys; each recipient opens it with their own secret key. Add your own public key as a line if you want to open it too.",
      genKey: "Generate a key",
      genKeyX25519: "Generate an X25519 key instead",
      genKeyTypeHint: "By default this generates a post-quantum key (starting with age1pq1). Its public key is about two thousand characters long, and the recipient needs age 1.3.0 or later to decrypt. If they use an older age or another tool, tick the box to generate an X25519 key (starting with age1) instead.",
      genKeyHint: "A post-quantum key was generated. The public key has been added to the recipients. The secret key exists only in the downloaded key.txt; this page keeps nothing, and closing it loses it.",
      genKeyReplaced: "You switched key types, so the public key generated just before was removed from the recipients, since the two kinds cannot be mixed. If you downloaded its key.txt, it still opens files you encrypted to it.",
      genKeyHintX25519: "An X25519 key was generated. The public key has been added to the recipients. The secret key exists only in the downloaded key.txt; this page keeps nothing, and closing it loses it.",
      publicKey: "Public key",
      downloadKey: "Download key.txt",
      encryptRecipients: "Encrypt and download",
      workingKeys: "Working",
      encryptedRecipients: "Encrypted. The header has {n} recipients. There is no secret key here, so no decrypt-and-compare pass.",
      encryptedRecipientsVerified: "Encrypted. The header has {n} recipients, and the output was decrypted with the key just generated and matches the original.",
      identityLabel: "Secret key (starts with AGE-SECRET-KEY-PQ-1 or AGE-SECRET-KEY-1)",
      identityFile: "or pick key.txt",
      identityLoaded: "Loaded the secret key from {name}.",
      decryptIdentity: "Decrypt with the secret key",
      book: {
        title: "Address book",
        hint: "Give a public key you use often a name and it is kept in your passkey-encrypted stash, the same ciphertext as the checklist. Next time, pick one and it fills the field above.",
        lastLine: "In public-key mode the last recipient line is what gets saved, and Use appends a new line.",
        open: "Open the address book with passkey",
        noVault: "There is no stash on this device yet. If you already created an anoni.net passkey on the key page, open with it; otherwise create a new one.",
        openExisting: "Open with my existing key",
        createNew: "Create a new key",
        waiting: "Finish the prompt in your browser",
        empty: "The address book is empty. Fill in a public key above, give it a name and save it.",
        vaultBackup: "The stash's own backup key",
        unnamed: "(no name)",
        nameLabel: "Name",
        namePlaceholder: "e.g. my backup, Ming",
        save: "Save to the address book",
        saved: "Saved.",
        exists: "That public key is already in the address book.",
        use: "Use",
        remove: "Delete",
        lock: "Lock",
        errors: {
          cancelled: "You cancelled, or the browser did not finish. Press again.",
          unsupported: "This environment does not allow passkeys. It needs the production site, an https address, and a browser that has not turned the feature off.",
          failed: "It did not work. Try another browser or password manager.",
        },
      },
      errors: {
        empty: "Enter a passphrase first.",
        tooLarge: "The file is over {limit}. It is processed whole in memory, and a file this large would fail. Split it, or use the command-line tool.",
        wrongPassphrase: "Wrong passphrase, or this age file was not encrypted with a passphrase. Files encrypted to a key cannot be opened here.",
        broken: "Not a complete age file, or damaged.",
        verify: "Decrypting the output did not match the original. That is a bug in this tool. Your original is untouched. Do not use the output, and please report it.",
        libMissing: "The encryption code has not loaded. The first use needs a connection; after that it stays on the device.",
        words: "The word list could not be loaded. Type a passphrase yourself, or draw one on the passphrase generator page.",
        cancelled: "You cancelled, or the browser did not finish. Press again.",
        noPrf: "This passkey cannot derive an encryption key. See the passkey page. If the picker lists more than one anoni.net passkey, try the other one first.",
        badRecipients: "{n} line(s) are not public keys starting with age1 or age1pq1.",
        noRecipients: "Add at least one recipient first.",
        mixedRecipients: "Post-quantum keys (age1pq1) cannot be mixed with X25519 keys (age1) in one file. Mixed together, anyone who can break X25519 can open the whole file, and the post-quantum protection is lost. Make the recipients all post-quantum, or all X25519.",
        badKeyFile: "That file has no secret key starting with AGE-SECRET-KEY-PQ-1 or AGE-SECRET-KEY-1.",
        badRecipient: "The backup key is malformed. It should be a post-quantum public key starting with age1pq1 (about two thousand characters), or 62 characters starting with age1.",
        badIdentity: "The secret key is malformed. It should be 77 characters starting with AGE-SECRET-KEY-PQ-1, or 74 characters starting with AGE-SECRET-KEY-1.",
        wrongKey: "This passkey or secret does not match any recipient in the file.",
        unsupportedFile: "This page cannot handle the recipient types in this file. Use the command-line tool.",
        header: "After encrypting, the recipients in the header did not match what you chose. That is a bug in this tool. Do not use the output, and please report it.",
      },
      note: "The file and the passphrase are handled in your browser and sent nowhere. The passphrase is not remembered. Reload and it is gone.",
    },
  };
  const t = STRINGS[document.documentElement.lang] || STRINGS["zh-TW"];
  const fill = (text, vars) =>
    Object.keys(vars || {}).reduce((out, name) => out.split("{" + name + "}").join(vars[name]), text);

  const el = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  };

  function humanSize(bytes) {
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
    return (bytes / 1024 / 1024).toFixed(1) + " MB";
  }

  const state = {
    file: null,      // { name, size, bytes, mode, source: "file" | "text", armored }
    passphrase: "",
    show: false,
    working: false,
    armorOut: false, // 檔案輸入時勾「輸出成文字」
    keyMode: "passphrase",   // 加密時讀者選的鑰匙
    // 備援金鑰預設加著。它是「passkey 丟了還有路」的唯一一條，所以預設保守。讀者自己
    // 知道處境，取消勾選之後那個後果直接寫在畫面上。
    useBackup: true,
    backupRecipient: "",     // passkey 模式的備援公鑰
    backupSecret: "",        // 解密時貼的私鑰（備援私鑰或公鑰模式的私鑰）
    keyFileName: null,       // 私鑰是從哪個 key.txt 讀進來的
    recipients: "",          // 公鑰模式的收件人，一行一個
    recipientCount: 0,       // 上一次加密給了幾位，結果那行要用
    errorCount: 0,           // badRecipients 那則訊息要用的行數
    generated: null,         // 剛產生的金鑰 { secret, recipient, created, url, pq }，私鑰只在 key.txt 裡
    genX25519: false,        // 「產生金鑰」改給 X25519，預設是後量子
    book: { support: null, exists: false, unlocked: false, busy: null, choosing: false, entries: [], name: "", error: null, message: "" },
    shownSecret: null,       // 剛產生的備援私鑰，只顯示這一次
    passkeyOk: null,         // null 還在查，之後 true/false
    result: null,    // { url, name, size, verified, text, armored }
    error: null,
    drawn: null,
    words: null,     // null 還沒抓、false 抓失敗、陣列抓到了
    drawing: false,
    perScryptMs: null,   // 校準結果：一次 2^18 預估幾毫秒，整頁只量一次
    slow: null,          // 等讀者決定時放預估毫秒數，其餘時候 null
    slowAccepted: false, // 讀者答應等過一次，之後不再問，也不再解回比對
  };

  function humanTime(ms) {
    const seconds = Math.ceil(ms / 1000);
    if (seconds < 90) return fill(t.seconds, { n: seconds });
    return fill(t.minutes, { n: Math.ceil(seconds / 60) });
  }

  function releaseResult() {
    if (state.result && state.result.url) URL.revokeObjectURL(state.result.url);
    state.result = null;
  }

  // typage 與它相依的 noble、scure 經由頁面的 import map 載入，路徑在 vendor/age/ 底下。
  // scrypt 收件人自己組，所以除了入口還要拿非同步 scrypt、ChaCha20-Poly1305 與 base64。
  let libPromise = null;
  function lib() {
    if (!libPromise) {
      libPromise = Promise.all([
        import("age-encryption"),
        import("@noble/hashes/scrypt.js"),
        import("@noble/ciphers/chacha.js"),
        import("@scure/base"),
      ]).then(([age, scryptMod, chachaMod, baseMod]) => ({
        age: age,
        deps: {
          Stanza: age.Stanza,
          scryptAsync: makeScrypt(scryptMod.scryptAsync),
          chacha20poly1305: chachaMod.chacha20poly1305,
          base64nopad: baseMod.base64nopad,
        },
      })).catch((err) => {
        libPromise = null;
        throw err;
      });
    }
    return libPromise;
  }

  // scrypt 送進 worker 算，主執行緒只等訊息，轉圈與進度才畫得出來。worker 起不來
  // （舊瀏覽器、被擋）就退回主執行緒的 scryptAsync，慢但至少能用。
  let worker = null;
  let workerBroken = false;
  let workerSeq = 0;
  const workerJobs = new Map();

  function failWorkerJobs() {
    workerJobs.forEach((job) => job.reject(new Error("worker")));
    workerJobs.clear();
    worker = null;
    workerBroken = true;
  }

  function workerScrypt(passphrase, salt, params) {
    return new Promise((resolve, reject) => {
      if (!worker) {
        try {
          worker = new Worker(new URL("agecrypt-worker.js", scriptUrl), { type: "module" });
        } catch (err) {
          workerBroken = true;
          reject(new Error("worker"));
          return;
        }
        worker.addEventListener("message", (event) => {
          const job = workerJobs.get(event.data.id);
          if (!job) return;
          if (event.data.progress !== undefined) {
            if (job.onProgress) job.onProgress(event.data.progress);
            return;
          }
          workerJobs.delete(event.data.id);
          if (event.data.error) job.reject(new Error(event.data.error));
          else job.resolve(event.data.key);
        });
        worker.addEventListener("error", failWorkerJobs);
      }
      const id = ++workerSeq;
      workerJobs.set(id, { resolve: resolve, reject: reject, onProgress: params.onProgress });
      worker.postMessage({ id: id, passphrase: passphrase, salt: salt, N: params.N, r: params.r, p: params.p, dkLen: params.dkLen });
    });
  }

  // 收件人與身分物件拿到的 scryptAsync 就是這一個：先試 worker，不行才在主執行緒算
  function makeScrypt(scryptAsync) {
    return (passphrase, salt, params) => {
      if (workerBroken || typeof Worker === "undefined") return scryptAsync(passphrase, salt, params);
      return workerScrypt(passphrase, salt, params).catch((err) => {
        if (err && err.message === "worker") return scryptAsync(passphrase, salt, params);
        throw err;
      });
    };
  }

  // 第一次按下時量一次 2^12 推算 2^18。JIT 關掉的瀏覽器在這一步就看得出來，
  // 不必讓讀者卡五十秒才知道。
  async function calibrate(deps) {
    if (state.perScryptMs === null) {
      const t0 = performance.now();
      await deps.scryptAsync("calibrate", scryptSalt(new Uint8Array(16)), scryptParams(CALIBRATE_LOG2_N, null));
      state.perScryptMs = estimateMs(performance.now() - t0, CALIBRATE_LOG2_N, SCRYPT_LOG2_N);
    }
    return state.perScryptMs;
  }

  // noble 每千分之一就回報一次，只在百分比變了才動 DOM
  function reportProgress(pass, passes) {
    let shown = -1;
    return (ratio) => {
      const percent = Math.floor(ratio * 100);
      if (percent === shown) return;
      shown = percent;
      const node = root.querySelector(".ag-progress");
      if (node) node.textContent = fill(t.progress, { pass: pass, passes: passes, percent: percent });
    };
  }

  const randomUint32 = () => {
    const buf = new Uint32Array(1);
    crypto.getRandomValues(buf);
    return buf[0];
  };

  function loadWords() {
    if (state.words !== null || state.drawing) return Promise.resolve(state.words);
    state.drawing = true;
    render();
    // 詞表放在 utils/ 底下，這一頁是 utils/age/，所以往上一層。跟密語產生器同一份。
    return fetch(new URL("../asian-diceware-7776.txt", location.href).href, { credentials: "same-origin" })
      .then((response) => (response.ok ? response.text() : null))
      .then((text) => {
        const words = text ? text.split("\n").map((w) => w.trim()).filter(Boolean) : null;
        state.words = words && words.length > 1 ? words : false;
      })
      .catch(() => {
        state.words = false;
      })
      .then(() => {
        state.drawing = false;
        return state.words;
      });
  }

  async function load(file) {
    if (!file) return;
    releaseResult();
    state.error = null;
    state.drawn = null;
    if (file.size > MAX_BYTES) {
      state.file = null;
      state.error = "tooLarge";
      render();
      return;
    }
    if (state.file && state.file.mode === "decrypt" && file.size <= KEY_FILE_MAX && parseIdentityText(await file.text(), looksLikeX25519Identity)) {
      // 已經在解密，丟進來的是 key.txt：拿私鑰，不換掉要解的檔案
      await loadKeyFile(file);
      return;
    }
    const bytes = new Uint8Array(await file.arrayBuffer());
    const armored = isArmored(bytes);
    state.file = {
      name: file.name, size: file.size, bytes: bytes,
      mode: isAgeFile(bytes) ? "decrypt" : "encrypt",
      source: "file", armored: armored,
      types: typesOf(bytes, armored),
    };
    render();
  }

  // 解密要問哪種鑰匙，看檔頭的段落類型。armor 先寬鬆解回位元組。
  function typesOf(bytes, armored) {
    if (!armored) return stanzaTypes(bytes);
    const raw = armorToBytes(new TextDecoder().decode(bytes));
    return raw ? stanzaTypes(raw) : [];
  }

  function loadText(text) {
    if (!text || !text.trim()) return;
    releaseResult();
    state.error = null;
    state.drawn = null;
    const parsed = classifyText(text);
    if (parsed.bytes.length > MAX_BYTES) {
      state.file = null;
      state.error = "tooLarge";
      render();
      return;
    }
    state.file = {
      name: TEXT_NAME, size: parsed.bytes.length, bytes: parsed.bytes,
      mode: parsed.mode, source: "text", armored: parsed.armored,
      types: parsed.mode === "decrypt" ? typesOf(parsed.bytes, parsed.armored) : [],
    };
    render();
  }

  async function sha256(bytes) {
    return new Uint8Array(await crypto.subtle.digest("SHA-256", bytes));
  }

  function sameBytes(a, b) {
    if (a.length !== b.length) return false;
    for (let i = 0; i < a.length; i += 1) if (a[i] !== b[i]) return false;
    return true;
  }

  // 讀者要走哪條路：加密看選的模式，解密看檔頭
  function activeKeyMode() {
    if (!state.file) return "passphrase";
    if (state.file.mode === "encrypt") return state.keyMode;
    return keyModeFor(state.file.types || []);
  }

  // 解出來的東西轉成結果：armor 文字或位元組，檔名，顯示用的文字
  function finish(output, mode, wantArmor, verified, age) {
    let resultText = null;
    if (mode === "encrypt" && wantArmor) {
      resultText = age.armor.encode(output);
      output = new TextEncoder().encode(resultText);
    }
    if (mode === "decrypt" && state.file.source === "text") resultText = decodeUtf8Text(output, ARMOR_MAX_BYTES);
    const blob = new Blob([output], { type: resultText !== null ? "text/plain;charset=utf-8" : "application/octet-stream" });
    let name = outputName(state.file.name, mode);
    if (state.file.source === "text") name = mode === "encrypt" ? TEXT_NAME + ".age" : TEXT_NAME;
    state.result = {
      url: URL.createObjectURL(blob),
      name: name,
      size: blob.size,
      verified: verified,
      text: resultText,
      armored: mode === "encrypt" && wantArmor,
    };
  }

  // 解密的輸入：armor 先解回位元組
  function decryptInput(age) {
    let input = state.file.bytes;
    if (state.file.armored) {
      try {
        input = age.armor.decode(new TextDecoder().decode(input));
      } catch (err) {
        throw new Error("broken");
      }
    }
    return input;
  }

  // --- 公鑰模式 ---
  const KEY_FILE_MAX = 16 * 1024;
  const looksLikeX25519Recipient = (value) => !!(window.anoniPasskey && window.anoniPasskey.looksLikeRecipient(value));
  const looksLikeX25519Identity = (value) => !!(window.anoniPasskey && window.anoniPasskey.looksLikeIdentity(value));
  const looksLikeAnyIdentity = (value) => looksLikeX25519Identity(value) || looksLikePqIdentity(value);
  const parsedRecipients = () => parseRecipients(state.recipients, looksLikeX25519Recipient);
  // 加密鈕能不能按：至少一位收件人，而且沒有混用。格式不對的行照舊留到按下去才說。
  function recipientsReady() {
    const parsed = parsedRecipients();
    return !state.working && parsed.list.length > 0 && !recipientsMixed(parsed.list);
  }

  // 收件人一行一個。剛產生的那把在收件人裡時，用它解回來比對；其餘只能檢查檔頭。
  async function runRecipients() {
    if (!state.file || state.working || state.file.mode !== "encrypt") return;
    const parsed = parsedRecipients();
    if (parsed.bad.length) {
      state.error = "badRecipients";
      state.errorCount = parsed.bad.length;
      render();
      return;
    }
    if (!parsed.list.length) {
      state.error = "noRecipients";
      render();
      return;
    }
    if (recipientsMixed(parsed.list)) {
      state.error = "mixedRecipients";
      render();
      return;
    }
    releaseResult();
    state.error = null;
    state.working = true;
    render();
    await new Promise((next) => setTimeout(next, 0));
    let loaded;
    try {
      loaded = await lib();
    } catch (err) {
      state.working = false;
      state.error = "libMissing";
      render();
      return;
    }
    const age = loaded.age;
    const wantArmor = state.file.source === "text" || state.armorOut;
    try {
      // 輸入時已經擋過，這裡再擋一次：typage 的 encrypt() 不檢查混用
      if (recipientsMixed(parsed.list)) throw new Error("mixedRecipients");
      const encrypter = new age.Encrypter();
      for (const recipient of parsed.list) {
        try {
          encrypter.addRecipient(recipient);
        } catch (err) {
          throw new Error("badRecipients");
        }
      }
      const output = await encrypter.encrypt(state.file.bytes);
      if (!recipientsHeaderOk(stanzaTypes(output), parsed.list.length)) throw new Error("header");
      let verified = false;
      if (state.generated && parsed.list.indexOf(state.generated.recipient) >= 0) {
        const decrypter = new age.Decrypter();
        decrypter.addIdentity(state.generated.secret);
        const back = await decrypter.decrypt(output, "uint8array");
        if (!sameBytes(await sha256(back), await sha256(state.file.bytes))) throw new Error("verify");
        verified = true;
      }
      state.recipientCount = parsed.list.length;
      finish(output, "encrypt", wantArmor, verified, age);
    } catch (err) {
      const reason = err && err.message;
      state.error = ["badRecipients", "mixedRecipients", "header", "verify"].indexOf(reason) >= 0 ? reason : "broken";
      if (reason === "badRecipients") state.errorCount = parsed.list.length; // 正則放行、typage 拒絕：整批列為可疑
    }
    state.working = false;
    render();
  }

  // 產生一把金鑰，預設後量子，勾選才給 X25519。私鑰只進 key.txt 的下載連結，畫面上只放公鑰。
  function generateKey() {
    const pq = !state.genX25519;
    lib()
      .then((loaded) => {
        const age = loaded.age;
        const make = pq ? age.generateHybridIdentity : age.generateX25519Identity;
        return make().then((secret) => age.identityToRecipient(secret).then((recipient) => ({ secret: secret, recipient: recipient })));
      })
      .then((key) => {
        const previous = state.generated;
        if (previous && previous.url) URL.revokeObjectURL(previous.url);
        const created = new Date().toISOString();
        const text = keyFileText(key.secret, key.recipient, created);
        const url = URL.createObjectURL(new Blob([text], { type: "text/plain;charset=utf-8" }));
        state.generated = { secret: key.secret, recipient: key.recipient, created: created, url: url, pq: pq, replaced: false };
        // 換了種類重新產生，上一把剛產生的就從收件人拿掉，不然兩種混在一起直接擋下。
        // 拿掉了就在畫面上說一聲，讀者才不會以為那把還在收件人裡
        if (previous && previous.pq !== pq) {
          const before = state.recipients.split(/\r?\n/);
          const kept = before.filter((line) => line.trim() !== previous.recipient);
          state.recipients = kept.join("\n");
          state.generated.replaced = kept.length < before.length;
        }
        const lines = state.recipients.split(/\r?\n/).map((line) => line.trim());
        if (lines.indexOf(key.recipient) < 0) {
          state.recipients = (state.recipients.trim() ? state.recipients.replace(/\s+$/, "") + "\n" : "") + key.recipient + "\n";
        }
        state.error = null;
        render();
      }, () => {
        state.error = "libMissing";
        render();
      });
  }

  // key.txt：小的文字檔，# 開頭是註解，第一個非註解行是私鑰
  async function loadKeyFile(file) {
    if (!file) return;
    const text = file.size <= KEY_FILE_MAX ? await file.text() : "";
    const identity = parseIdentityText(text, looksLikeX25519Identity);
    if (!identity) {
      state.error = "badKeyFile";
      render();
      return;
    }
    state.backupSecret = identity;
    state.keyFileName = file.name;
    state.error = null;
    render();
  }

  function renderRecipientsBox(box, file) {
    const label = el("label", "ag-label", t.recipientsLabel);
    const area = textField("textarea", state.recipients, t.recipientsPlaceholder, (value) => {
      state.recipients = value;
      const primary = root.querySelector(".ag-primary");
      if (primary) primary.disabled = !recipientsReady();
      const warn = root.querySelector(".ag-mixed");
      if (warn) warn.hidden = !recipientsMixed(parsedRecipients().list);
      syncBookSave();
    });
    area.className = "ag-paste ag-recipients";
    area.rows = 3;
    label.appendChild(area);
    box.appendChild(label);
    // 混用在打字時就顯示，跟密語太短的提醒一樣只切 hidden，不整頁重畫
    const mixed = el("p", "ag-error ag-mixed", t.errors.mixedRecipients);
    mixed.hidden = !recipientsMixed(parsedRecipients().list);
    box.appendChild(mixed);
    box.appendChild(el("p", "ag-hint", t.recipientsHint));
    const genRow = el("div", "ag-row");
    const gen = button(t.genKey, null, generateKey);
    gen.disabled = state.working;
    genRow.appendChild(gen);
    const typeBox = el("label", "ag-check");
    const typeCb = document.createElement("input");
    typeCb.type = "checkbox";
    typeCb.checked = state.genX25519;
    typeCb.disabled = state.working;
    typeCb.addEventListener("change", () => { state.genX25519 = typeCb.checked; });
    typeBox.appendChild(typeCb);
    typeBox.appendChild(document.createTextNode(t.genKeyX25519));
    genRow.appendChild(typeBox);
    box.appendChild(genRow);
    box.appendChild(el("p", "ag-hint", t.genKeyTypeHint));
    if (state.generated) {
      const pubLabel = el("label", "ag-label", t.publicKey);
      const pub = document.createElement("textarea");
      pub.className = "ag-out";
      // 後量子公鑰約 1960 個字元，給多一點高度，其餘照樣能捲動
      pub.rows = state.generated.pq ? 8 : 2;
      pub.readOnly = true;
      pub.spellcheck = false;
      pub.value = state.generated.recipient;
      pubLabel.appendChild(pub);
      box.appendChild(pubLabel);
      const keyRow = el("div", "ag-row");
      keyRow.appendChild(copyButton(() => state.generated.recipient, pub));
      const dl = el("a", "ag-dl", t.downloadKey);
      dl.href = state.generated.url;
      dl.download = "key.txt";
      keyRow.appendChild(dl);
      box.appendChild(keyRow);
      box.appendChild(el("p", "ag-hint", state.generated.pq ? t.genKeyHint : t.genKeyHintX25519));
      if (state.generated.replaced) box.appendChild(el("p", "ag-hint ag-replaced", t.genKeyReplaced));
    }
    renderBook(box);
    if (file.source === "file" && file.size <= ARMOR_MAX_BYTES) {
      const check = el("label", "ag-check");
      const cb = document.createElement("input");
      cb.type = "checkbox";
      cb.checked = state.armorOut;
      cb.disabled = state.working;
      cb.addEventListener("change", () => { state.armorOut = cb.checked; });
      check.appendChild(cb);
      check.appendChild(document.createTextNode(t.armorOut));
      box.appendChild(check);
    }
    const actions = el("div", "ag-actions ag-row");
    const primary = button(state.working ? "" : t.encryptRecipients, "ag-primary", runRecipients);
    if (state.working) {
      const spin = el("span", "anoni-spinner");
      spin.setAttribute("aria-hidden", "true");
      primary.appendChild(spin);
      primary.appendChild(document.createTextNode(t.workingKeys));
      primary.setAttribute("aria-busy", "true");
    }
    primary.disabled = !recipientsReady();
    actions.appendChild(primary);
    const another = button(t.another, null, resetFile);
    another.disabled = state.working;
    actions.appendChild(another);
    box.appendChild(actions);
    appendResult(box, file);
  }

  // passkey 路徑。which 是 "passkey" 或 "backup"（解密時貼私鑰）。
  async function runPasskey(which) {
    if (!state.file || state.working) return;
    const mode = state.file.mode;
    const pk = window.anoniPasskey;
    if (mode === "encrypt") {
      if (!pk || (state.useBackup && !pk.looksLikeBackupRecipient(state.backupRecipient))) {
        state.error = "badRecipient";
        render();
        return;
      }
    } else if (which === "backup" && !looksLikeAnyIdentity(state.backupSecret)) {
      state.error = "badIdentity";
      render();
      return;
    }
    releaseResult();
    state.error = null;
    state.working = true;
    state.prompting = true;
    render();
    let loaded;
    try {
      loaded = await lib();
    } catch (err) {
      state.working = false;
      state.prompting = false;
      state.error = "libMissing";
      render();
      return;
    }
    const age = loaded.age;
    const wantArmor = mode === "encrypt" && (state.file.source === "text" || state.armorOut);
    try {
      let output;
      if (mode === "encrypt") {
        const encrypter = new age.Encrypter();
        encrypter.addRecipient(await pk.recipient());
        if (state.useBackup) encrypter.addRecipient(state.backupRecipient.trim());
        output = await encrypter.encrypt(state.file.bytes);
        // 沒有解回比對（要再按一次指紋），改成確認檔頭的收件人跟讀者選的一致
        const backupType = state.useBackup ? backupStanzaFor(state.backupRecipient) : null;
        if (!passkeyHeaderOk(stanzaTypes(output), backupType)) throw new Error("header");
      } else {
        const input = decryptInput(age);
        const decrypter = new age.Decrypter();
        if (which === "backup") decrypter.addIdentity(state.backupSecret.trim());
        else decrypter.addIdentity(await pk.identity());
        try {
          output = await decrypter.decrypt(input, "uint8array");
        } catch (err) {
          if (err && (err.name === "NotAllowedError" || err.name === "AbortError")) throw new Error("cancelled");
          if (/PRF/i.test(String(err && err.message))) throw new Error("noPrf");
          throw new Error(/no identity matched|identit|recipient/i.test(String(err && err.message)) ? "wrongKey" : "broken");
        }
      }
      finish(output, mode, wantArmor, false, age);
    } catch (err) {
      const known = ["cancelled", "noPrf", "wrongKey", "broken", "header", "badRecipient", "badIdentity"];
      let reason = err && err.message;
      if (known.indexOf(reason) < 0 && pk) reason = pk.classifyError(err);
      state.error = known.indexOf(reason) >= 0 || reason === "unsupported" || reason === "failed" ? (reason === "unsupported" || reason === "failed" ? "broken" : reason) : "broken";
    }
    state.working = false;
    state.prompting = false;
    render();
  }

  async function run() {
    if (!state.file || state.working) return;
    if (!state.passphrase) {
      state.error = "empty";
      render();
      return;
    }
    releaseResult();
    state.error = null;
    state.working = true;
    render();
    await new Promise((next) => setTimeout(next, 0));
    let loaded;
    try {
      loaded = await lib();
    } catch (err) {
      state.working = false;
      state.error = "libMissing";
      render();
      return;
    }
    const age = loaded.age;
    const deps = loaded.deps;
    const passphrase = state.passphrase;
    const mode = state.file.mode;
    const perScrypt = await calibrate(deps);
    // 慢的環境先問過再開始。答應過一次就不再問，並省略解回比對那一趟。
    if (!state.slowAccepted && plannedMs(perScrypt, mode, true) > SLOW_MS) {
      state.working = false;
      state.slow = plannedMs(perScrypt, mode, false);
      render();
      return;
    }
    const verify = mode === "encrypt" && !state.slowAccepted;
    const passes = verify ? 2 : 1;
    // 文字輸入的輸出一律是文字，檔案輸入看讀者有沒有勾
    const wantArmor = mode === "encrypt" && (state.file.source === "text" || state.armorOut);
    try {
      let output;
      if (mode === "encrypt") {
        const encrypter = new age.Encrypter();
        encrypter.addRecipient(scryptRecipient(deps, passphrase, SCRYPT_LOG2_N, reportProgress(1, passes)));
        output = await encrypter.encrypt(state.file.bytes);
        if (verify) {
          // 交出去之前自己解回來比對。比對的是雜湊，兩份一起留在記憶體裡太占。
          const decrypter = new age.Decrypter();
          decrypter.addIdentity(scryptIdentity(deps, passphrase, reportProgress(2, passes)));
          const back = await decrypter.decrypt(output, "uint8array");
          if (!sameBytes(await sha256(back), await sha256(state.file.bytes))) {
            throw new Error("verify");
          }
        }
      } else {
        // armor 的文字形式先解回位元組，typage 的 Decrypter 只認位元組
        const input = decryptInput(age);
        const decrypter = new age.Decrypter();
        decrypter.addIdentity(scryptIdentity(deps, passphrase, reportProgress(1, 1)));
        try {
          output = await decrypter.decrypt(input, "uint8array");
        } catch (err) {
          throw new Error(/passphrase|identit|scrypt|MAC|no recipient|incorrect/i.test(String(err && err.message)) ? "wrongPassphrase" : "broken");
        }
      }
      finish(output, mode, wantArmor, verify, age);
    } catch (err) {
      const reason = err && err.message;
      state.error = ["verify", "wrongPassphrase", "broken"].indexOf(reason) >= 0 ? reason : "broken";
    }
    state.working = false;
    render();
  }

  function button(label, className, onClick) {
    const node = el("button", className, label);
    node.type = "button";
    node.addEventListener("click", onClick);
    return node;
  }

  function renderPicker() {
    const picker = document.createElement("input");
    picker.type = "file";
    picker.addEventListener("change", () => load(picker.files && picker.files[0]));
    const drop = el("div", "ag-drop", t.drop);
    drop.addEventListener("click", () => picker.click());
    drop.addEventListener("dragover", (event) => {
      event.preventDefault();
      drop.classList.add("ag-drop--over");
      drop.textContent = t.dropOver;
    });
    drop.addEventListener("dragleave", () => {
      drop.classList.remove("ag-drop--over");
      drop.textContent = t.drop;
    });
    drop.addEventListener("drop", (event) => {
      event.preventDefault();
      drop.classList.remove("ag-drop--over");
      const files = event.dataTransfer && event.dataTransfer.files;
      load(files && files[0]);
    });
    root.appendChild(picker);
    root.appendChild(drop);

    const orLabel = el("label", "ag-or", t.pasteLabel);
    const paste = document.createElement("textarea");
    paste.className = "ag-paste";
    paste.rows = 4;
    paste.placeholder = t.pastePlaceholder;
    paste.spellcheck = false;
    paste.setAttribute("autocomplete", "off");
    orLabel.appendChild(paste);
    root.appendChild(orLabel);
    const useRow = el("div", "ag-row");
    useRow.appendChild(button(t.useText, null, () => loadText(paste.value)));
    root.appendChild(useRow);
  }

  // 複製到剪貼簿，按鈕文字短暫改成「已複製」。沒有 clipboard API 的環境就全選讓讀者自己複製。
  function copyButton(getText, textarea) {
    const node = button(t.copy, null, () => {
      const done = () => {
        node.textContent = t.copied;
        setTimeout(() => { node.textContent = t.copy; }, 1500);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(getText()).then(done, () => textarea.select());
      } else {
        textarea.select();
      }
    });
    return node;
  }

  function resetFile() {
    releaseResult();
    state.file = null;
    state.passphrase = "";
    state.drawn = null;
    state.error = null;
    state.slow = null;
    state.armorOut = false;
    state.backupSecret = "";
    state.keyFileName = null;
    state.shownSecret = null;
    if (state.generated && state.generated.url) URL.revokeObjectURL(state.generated.url);
    state.generated = null;
    render();
  }

  function textField(type, value, placeholder, onInput) {
    const input = document.createElement(type === "textarea" ? "textarea" : "input");
    if (type !== "textarea") input.type = type;
    input.autocomplete = "off";
    input.spellcheck = false;
    input.value = value;
    input.placeholder = placeholder;
    input.addEventListener("input", () => onInput(input.value));
    return input;
  }

  function appendResult(box, file) {
    if (state.error) {
      box.appendChild(el("p", "ag-error", fill(t.errors[state.error] || t.errors.broken, { limit: humanSize(MAX_BYTES), n: state.errorCount })));
    }
    if (!state.result) return;
    const result = el("div", "ag-result");
    let line = t.decrypted;
    if (file.mode === "encrypt") {
      const keyMode = activeKeyMode();
      if (keyMode === "recipients") {
        line = fill(state.result.verified ? t.encryptedRecipientsVerified : t.encryptedRecipients, { n: state.recipientCount });
      } else if (keyMode === "passkey") {
        line = state.useBackup ? t.encryptedPasskey : t.encryptedPasskeyOnly;
      } else {
        line = state.result.verified ? t.encrypted : t.encryptedNoVerify;
      }
    }
    result.appendChild(el("p", null, line));
    result.appendChild(el("p", null, fill(t.sizeLine, { a: humanSize(file.size), b: humanSize(state.result.size) })));
    const link = el("a", "ag-dl", fill(t.download, { name: state.result.name }));
    link.href = state.result.url;
    link.download = state.result.name;
    if (state.result.text !== null) {
      const outLabel = el("label", "ag-label", t.outputText);
      const out = document.createElement("textarea");
      out.className = "ag-out";
      out.rows = Math.min(12, Math.max(3, state.result.text.split("\n").length));
      out.readOnly = true;
      out.spellcheck = false;
      out.value = state.result.text;
      outLabel.appendChild(out);
      result.appendChild(outLabel);
      const tools = el("div", "ag-row");
      tools.appendChild(copyButton(() => state.result.text, out));
      tools.appendChild(link);
      result.appendChild(tools);
      if (state.result.armored) result.appendChild(el("p", "ag-hint", t.crossDevice));
    } else {
      result.appendChild(link);
    }
    box.appendChild(result);
  }

  // passkey 模式的介面：加密要備援公鑰，解密可選 passkey 或備援私鑰

  // --- 收件人簿 ---
  //
  // 存在 passkey 加密的暫存區裡（window.anoniVault），只動密文的 recipients 欄位。
  // 沒有自動寫入，存與刪都是讀者按的。
  const vault = () => window.anoniVault;
  const looksLikeRecipient = (value) => !!(window.anoniPasskey && window.anoniPasskey.looksLikeRecipient(value));
  const looksLikeAnyRecipient = (value) => looksLikeRecipient(value) || looksLikePqRecipient(value);
  // 備援欄位填的是舊式的 X25519 公鑰：照樣能加密，畫面註明保護只到 X25519
  const x25519Backup = (value) => looksLikeRecipient(value);
  const inRecipientsMode = () => !!(state.file && state.file.mode === "encrypt" && state.keyMode === "recipients");
  // 簿子要存的那一把：公鑰模式是收件人的最後一行，passkey 模式是備援金鑰欄位
  function bookCandidate() {
    let value = state.backupRecipient.trim();
    if (inRecipientsMode()) {
      const lines = state.recipients.split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
      value = lines.length ? lines[lines.length - 1] : "";
    }
    return looksLikeAnyRecipient(value) ? value : "";
  }
  function useFromBook(recipient) {
    if (inRecipientsMode()) {
      const lines = state.recipients.split(/\r?\n/).map((line) => line.trim());
      if (lines.indexOf(recipient) < 0) state.recipients = (state.recipients.trim() ? state.recipients.replace(/\s+$/, "") + "\n" : "") + recipient + "\n";
    } else {
      state.backupRecipient = recipient;
    }
  }
  function classifyBookError(err) {
    const name = err && err.name;
    if (name === "NotAllowedError" || name === "AbortError") return "cancelled";
    if (name === "NotSupportedError" || name === "SecurityError") return "unsupported";
    return "failed";
  }
  async function bookRefresh() {
    const b = state.book;
    const v = vault();
    b.support = !!(window.PublicKeyCredential && navigator.credentials && v && v.available());
    b.exists = b.support ? await v.exists() : false;
  }
  async function bookGuard(action, work) {
    const b = state.book;
    b.error = null;
    b.message = "";
    b.busy = action;
    render();
    try {
      await work();
    } catch (err) {
      b.error = classifyBookError(err);
    }
    b.busy = null;
    render();
  }
  async function loadBook() {
    const data = (await vault().read()) || {};
    state.book.entries = sanitizeRecipients(data.recipients, looksLikeAnyRecipient);
    state.book.unlocked = true;
    state.book.exists = true;
  }
  async function saveEntry() {
    const recipient = bookCandidate();
    if (!recipient) return;
    const data = (await vault().read()) || {};
    const list = sanitizeRecipients(data.recipients, looksLikeAnyRecipient);
    if (list.some((entry) => entry.recipient === recipient)) {
      state.book.message = t.book.exists;
      return;
    }
    list.push({ name: state.book.name.trim().slice(0, 40), recipient: recipient, addedAt: new Date().toISOString().slice(0, 10) });
    data.recipients = list;
    await vault().save(data);
    state.book.entries = list;
    state.book.name = "";
    state.book.message = t.book.saved;
  }
  const openBook = () => bookGuard("open", async () => { await vault().unlock(); await loadBook(); });
  const openBookWithExisting = () =>
    bookGuard("open", async () => {
      await vault().openWithExisting(null);
      state.book.choosing = false;
      await loadBook();
      await saveEntry();
    });
  const openBookWithNew = () =>
    bookGuard("open", async () => {
      await vault().create(null);
      state.book.choosing = false;
      await loadBook();
      await saveEntry();
    });
  const saveToBook = () => bookGuard("save", saveEntry);
  const removeFromBook = (recipient) =>
    bookGuard("remove", async () => {
      const data = (await vault().read()) || {};
      data.recipients = sanitizeRecipients(data.recipients, looksLikeAnyRecipient).filter((entry) => entry.recipient !== recipient);
      await vault().save(data);
      state.book.entries = data.recipients;
    });
  function lockBook() {
    vault().lock();
    const b = state.book;
    b.unlocked = false;
    b.entries = [];
    b.choosing = false;
    b.message = "";
    b.error = null;
    render();
  }
  function vaultBackupRecipient() {
    const v = vault();
    const value = v && typeof v.backupRecipient === "function" ? v.backupRecipient() : null;
    return value && looksLikeAnyRecipient(value) ? value : null;
  }
  function shortKey(recipient) {
    return recipient.slice(0, 8) + "…" + recipient.slice(-6);
  }
  function canSaveToBook() {
    const recipient = bookCandidate();
    if (!recipient) return false;
    if (state.book.entries.some((entry) => entry.recipient === recipient)) return false;
    return vaultBackupRecipient() !== recipient;
  }
  function syncBookSave() {
    const save = root.querySelector(".ag-book-save");
    if (save) save.disabled = state.working || !canSaveToBook();
  }
  function renderBook(box) {
    const b = state.book;
    if (b.support === null) {
      // 第一次畫到 passkey 模式才查，查完重畫
      b.support = false;
      bookRefresh().then(render, render);
      return;
    }
    if (!b.support) return;
    const wrap = el("div", "ag-book");
    wrap.appendChild(el("div", "ag-label", t.book.title));
    if (b.busy) {
      const waiting = button(t.book.waiting, null, () => {});
      waiting.disabled = true;
      waiting.setAttribute("aria-busy", "true");
      wrap.appendChild(waiting);
    } else if (!b.unlocked) {
      const row = el("div", "ag-row");
      if (b.choosing) {
        wrap.appendChild(el("p", "ag-hint", t.book.noVault));
        row.appendChild(button(t.book.openExisting, null, openBookWithExisting));
        row.appendChild(button(t.book.createNew, null, openBookWithNew));
      } else {
        wrap.appendChild(el("p", "ag-hint", t.book.hint + (inRecipientsMode() ? " " + t.book.lastLine : "")));
        if (b.exists) row.appendChild(button(t.book.open, null, openBook));
        else {
          const save = button(t.book.save, "ag-book-save", () => {
            b.choosing = true;
            render();
          });
          save.disabled = state.working || !bookCandidate();
          row.appendChild(save);
        }
      }
      wrap.appendChild(row);
    } else {
      const entries = b.entries.slice();
      const own = vaultBackupRecipient();
      if (own && !entries.some((entry) => entry.recipient === own)) entries.unshift({ name: t.book.vaultBackup, recipient: own, builtin: true });
      if (!entries.length) wrap.appendChild(el("p", "ag-hint", t.book.empty));
      if (inRecipientsMode()) wrap.appendChild(el("p", "ag-hint", t.book.lastLine));
      for (const entry of entries) {
        const line = el("div", "ag-book-row");
        line.appendChild(el("span", "ag-book-name", entry.name || t.book.unnamed));
        line.appendChild(el("span", "ag-book-key", shortKey(entry.recipient)));
        line.appendChild(button(t.book.use, null, () => {
          useFromBook(entry.recipient);
          state.error = null;
          b.message = "";
          render();
        }));
        if (!entry.builtin) line.appendChild(button(t.book.remove, null, () => removeFromBook(entry.recipient)));
        wrap.appendChild(line);
      }
      const nameLabel = el("label", "ag-label", t.book.nameLabel);
      const saveRow = el("div", "ag-row");
      const nameInput = textField("text", b.name, t.book.namePlaceholder, (value) => {
        b.name = value;
        syncBookSave();
      });
      saveRow.appendChild(nameInput);
      const save = button(t.book.save, "ag-book-save", saveToBook);
      save.disabled = state.working || !canSaveToBook();
      saveRow.appendChild(save);
      nameLabel.appendChild(saveRow);
      wrap.appendChild(nameLabel);
      const actions = el("div", "ag-row");
      actions.appendChild(button(t.book.lock, null, lockBook));
      wrap.appendChild(actions);
    }
    if (b.error) wrap.appendChild(el("p", "ag-error", t.book.errors[b.error] || t.book.errors.failed));
    if (b.message) wrap.appendChild(el("p", "ag-hint", b.message));
    box.appendChild(wrap);
  }

  function renderPasskeyBox(box, file) {
    const pk = window.anoniPasskey;
    const types = file.types || [];
    const withPasskey = file.mode === "encrypt" || types.indexOf(STANZA_PASSKEY) >= 0;
    // 解密時檔頭有 X25519 段落才代表這個檔案加密給了備援金鑰。沒有的話，貼備援私鑰
    // 也解不開，那個欄位跟按鈕就不該出現在畫面上。
    const withBackup = file.mode === "encrypt" || types.indexOf(STANZA_X25519) >= 0 || types.indexOf(STANZA_PQ) >= 0;
    if (file.mode === "encrypt") {
      // 備援金鑰要不要加，讀者自己決定。預設加著，取消之後把後果寫在原本欄位的位置。
      const useBox = el("label", "ag-check");
      const useCb = document.createElement("input");
      useCb.type = "checkbox";
      useCb.checked = state.useBackup;
      useCb.disabled = state.working;
      useCb.addEventListener("change", () => {
        state.useBackup = useCb.checked;
        state.error = null;
        render();
      });
      useBox.appendChild(useCb);
      useBox.appendChild(document.createTextNode(" " + t.useBackup));
      box.appendChild(useBox);
      if (!state.useBackup) {
        box.appendChild(el("p", "ag-hint ag-warn", t.noBackupHint));
      }
    }
    if (file.mode === "encrypt" && state.useBackup) {
      const label = el("label", "ag-label", t.backupRecipient);
      const row = el("div", "ag-row");
      const input = textField("text", state.backupRecipient, t.backupPlaceholder, (value) => {
        state.backupRecipient = value;
        const primary = root.querySelector(".ag-primary");
        if (primary) primary.disabled = state.working || !(pk && pk.looksLikeBackupRecipient(value));
        // X25519 備援的提醒跟混用的錯誤一樣只切 hidden，打字時不整頁重畫
        const weak = root.querySelector(".ag-weak-backup");
        if (weak) weak.hidden = !x25519Backup(value);
        syncBookSave();
      });
      row.appendChild(input);
      const gen = button(t.genBackup, null, () => {
        if (!pk) return;
        pk.backupKey().then((key) => {
          state.backupRecipient = key.recipient;
          state.shownSecret = key.secret;
          state.error = null;
          render();
        }, () => {
          state.error = "libMissing";
          render();
        });
      });
      gen.disabled = state.working;
      row.appendChild(gen);
      label.appendChild(row);
      box.appendChild(label);
      const weak = el("p", "ag-hint ag-warn ag-weak-backup", t.weakBackupHint);
      weak.hidden = !x25519Backup(state.backupRecipient);
      box.appendChild(weak);
      box.appendChild(el("p", "ag-hint", t.backupHint));
      if (state.shownSecret) {
        box.appendChild(el("p", "ag-secret", state.shownSecret));
        box.appendChild(el("p", "ag-hint", t.backupSecretShown));
      }
      renderBook(box);
    }
    if (file.mode === "encrypt") {
      if (file.source === "file" && file.size <= ARMOR_MAX_BYTES) {
        const check = el("label", "ag-check");
        const cb = document.createElement("input");
        cb.type = "checkbox";
        cb.checked = state.armorOut;
        cb.disabled = state.working;
        cb.addEventListener("change", () => { state.armorOut = cb.checked; });
        check.appendChild(cb);
        check.appendChild(document.createTextNode(t.armorOut));
        box.appendChild(check);
      }
    } else {
      const hint = withPasskey
        ? withBackup
          ? t.decryptChoice
          : t.decryptPasskeyOnly
        : t.decryptBackupOnly;
      box.appendChild(el("p", "ag-hint", hint));
      if (withBackup) {
        const label = el("label", "ag-label", withPasskey ? t.backupIdentity : t.identityLabel);
        const input = textField("password", state.backupSecret, t.identityPlaceholder, (value) => {
          state.backupSecret = value;
          state.keyFileName = null;
          const b = root.querySelector(".ag-backup-go");
          if (b) b.disabled = state.working || !looksLikeAnyIdentity(value);
        });
        label.appendChild(input);
        box.appendChild(label);
        // 或者選 key.txt。拖進拖放區也認得，這裡多給一個明確的入口
        const fileRow = el("div", "ag-row");
        fileRow.appendChild(el("span", "ag-hint", t.identityFile));
        const keyPicker = document.createElement("input");
        keyPicker.type = "file";
        keyPicker.className = "ag-keyfile";
        keyPicker.setAttribute("aria-label", t.identityFile);
        keyPicker.disabled = state.working;
        keyPicker.addEventListener("change", () => loadKeyFile(keyPicker.files && keyPicker.files[0]));
        fileRow.appendChild(keyPicker);
        box.appendChild(fileRow);
        if (state.keyFileName) box.appendChild(el("p", "ag-hint", fill(t.identityLoaded, { name: state.keyFileName })));
      }
    }

    const actions = el("div", "ag-actions ag-row");
    if (state.working) {
      const busy = button("", "ag-primary", () => {});
      const spin = el("span", "anoni-spinner");
      spin.setAttribute("aria-hidden", "true");
      busy.appendChild(spin);
      busy.appendChild(document.createTextNode(t.passkeyPrompt));
      busy.setAttribute("aria-busy", "true");
      busy.disabled = true;
      actions.appendChild(busy);
    } else if (file.mode === "encrypt") {
      const primary = button(t.encryptPasskey, "ag-primary", () => runPasskey("passkey"));
      primary.disabled = !pk || (state.useBackup && !pk.looksLikeBackupRecipient(state.backupRecipient));
      actions.appendChild(primary);
    } else {
      if (withPasskey) actions.appendChild(button(t.decryptPasskey, "ag-primary", () => runPasskey("passkey")));
      if (withBackup) {
        const viaBackup = button(withPasskey ? t.decryptBackup : t.decryptIdentity, withPasskey ? "ag-backup-go" : "ag-primary ag-backup-go", () => runPasskey("backup"));
        viaBackup.disabled = !looksLikeAnyIdentity(state.backupSecret);
        actions.appendChild(viaBackup);
      }
    }
    const another = button(t.another, null, resetFile);
    another.disabled = state.working;
    actions.appendChild(another);
    box.appendChild(actions);
    appendResult(box, file);
  }

  function render() {
    // 輸入框在打字時不能重建，重畫會失去焦點。密語欄位存在就只更新其他部分。
    root.textContent = "";

    if (!state.file) {
      renderPicker();
      if (state.error) root.appendChild(el("p", "ag-error", fill(t.errors[state.error] || t.errors.broken, { limit: humanSize(MAX_BYTES) })));
      root.appendChild(el("p", "ag-note", t.note));
      return;
    }

    const file = state.file;
    const box = el("div", "ag-file" + (file.mode === "decrypt" ? " ag-file--decrypt" : ""));
    let nameText = fill(file.mode === "decrypt" ? t.decryptMode : t.encryptMode, { name: file.name, size: humanSize(file.size) });
    if (file.source === "text") nameText = fill(file.mode === "decrypt" ? t.textDecryptMode : t.textEncryptMode, { size: humanSize(file.size) });
    box.appendChild(el("p", "ag-name", nameText));

    const keyMode = activeKeyMode();
    if (keyMode === "unsupported") {
      box.appendChild(el("p", "ag-error", t.errors.unsupportedFile));
      const back = el("div", "ag-actions ag-row");
      back.appendChild(button(t.another, null, resetFile));
      box.appendChild(back);
      root.appendChild(box);
      root.appendChild(el("p", "ag-note", t.note));
      return;
    }
    if (file.mode === "encrypt") {
      const modes = el("div", "ag-modes");
      const pkOk = state.passkeyOk === true;
      [["passphrase", t.modePassphrase], ["passkey", t.modePasskey], ["recipients", t.modeRecipients]].forEach(([value, text]) => {
        const lab = el("label");
        const radio = document.createElement("input");
        radio.type = "radio";
        radio.name = "ag-keymode";
        radio.value = value;
        radio.checked = state.keyMode === value;
        radio.disabled = state.working || (value === "passkey" && !pkOk);
        radio.addEventListener("change", () => {
          state.keyMode = value;
          state.error = null;
          render();
        });
        lab.appendChild(radio);
        lab.appendChild(document.createTextNode(text));
        modes.appendChild(lab);
      });
      const modesLabel = el("div", "ag-label", t.keyMode);
      box.appendChild(modesLabel);
      box.appendChild(modes);
      if (state.passkeyOk === false) box.appendChild(el("p", "ag-hint", t.passkeyUnavailable));
    }
    if (keyMode === "passkey") {
      renderPasskeyBox(box, file);
      root.appendChild(box);
      root.appendChild(el("p", "ag-note", t.note));
      return;
    }
    if (keyMode === "recipients") {
      renderRecipientsBox(box, file);
      root.appendChild(box);
      root.appendChild(el("p", "ag-note", t.note));
      return;
    }

    const label = el("label", "ag-label", t.passphrase);
    const row = el("div", "ag-row");
    const input = document.createElement("input");
    input.type = state.show ? "text" : "password";
    input.autocomplete = "off";
    input.spellcheck = false;
    input.value = state.passphrase;
    input.addEventListener("input", () => {
      state.passphrase = input.value;
      // 只動按鈕的停用狀態，不整頁重畫
      const primary = root.querySelector(".ag-primary");
      if (primary) primary.disabled = state.working || !state.passphrase;
      const hint = root.querySelector(".ag-short");
      if (hint) hint.hidden = !isShort(state.passphrase);
    });
    input.addEventListener("keydown", (event) => {
      if (event.key === "Enter" && state.slow === null) run();
    });
    row.appendChild(input);
    row.appendChild(button(state.show ? t.hide : t.show, null, () => {
      state.show = !state.show;
      render();
    }));
    if (file.mode === "encrypt") {
      const draw = button(state.drawing ? t.drawing : t.draw, null, () => {
        loadWords().then((words) => {
          if (!words) {
            state.error = "words";
            render();
            return;
          }
          state.drawn = pickWords(words, WORDS_SUGGESTED, randomUint32).join(" ");
          state.passphrase = state.drawn;
          state.show = true;
          state.error = null;
          render();
        });
      });
      draw.disabled = state.drawing || state.working;
      row.appendChild(draw);
    }
    label.appendChild(row);
    box.appendChild(label);
    if (state.drawn) {
      box.appendChild(el("p", "ag-drawn", state.drawn));
      box.appendChild(el("p", "ag-hint", t.drawn));
    }
    if (file.mode === "encrypt") {
      const short = el("p", "ag-hint ag-short", fill(t.short, { n: WORDS_SUGGESTED }));
      short.hidden = !isShort(state.passphrase);
      box.appendChild(short);
    }
    if (file.mode === "encrypt" && file.source === "file" && file.size <= ARMOR_MAX_BYTES) {
      const check = el("label", "ag-check");
      const box2 = document.createElement("input");
      box2.type = "checkbox";
      box2.checked = state.armorOut;
      box2.disabled = state.working;
      box2.addEventListener("change", () => { state.armorOut = box2.checked; });
      check.appendChild(box2);
      check.appendChild(document.createTextNode(t.armorOut));
      box.appendChild(check);
    }

    if (state.slow !== null) {
      box.appendChild(el("p", "ag-slow", fill(t.slow, { time: humanTime(state.slow) })));
    }

    const actions = el("div", "ag-actions ag-row");
    let primaryLabel = file.mode === "decrypt" ? t.decrypt : t.encrypt;
    if (state.slow !== null) primaryLabel = fill(t.slowGo, { time: humanTime(state.slow) });
    const primary = button(state.working ? "" : primaryLabel, "ag-primary", () => {
      if (state.slow !== null) {
        state.slowAccepted = true;
        state.slow = null;
      }
      run();
    });
    if (state.working) {
      // 轉圈用全站共用的那顆，樣式定義在 overrides/base.html。scrypt 在手機上要幾秒，
      // 按鈕沒有變化的話讀者會以為沒按到而重複按。
      const spin = el("span", "anoni-spinner");
      spin.setAttribute("aria-hidden", "true");
      primary.appendChild(spin);
      primary.appendChild(document.createTextNode(t.working));
      primary.setAttribute("aria-busy", "true");
    }
    primary.disabled = state.working || !state.passphrase;
    actions.appendChild(primary);
    const another = button(t.another, null, resetFile);
    another.disabled = state.working;
    actions.appendChild(another);
    box.appendChild(actions);
    if (state.working) {
      box.appendChild(el("p", "ag-progress ag-hint", ""));
    }

    appendResult(box, file);
    root.appendChild(box);
    root.appendChild(el("p", "ag-note", t.note));
  }

  // 少於建議詞數、又不夠長的密語。不擋，只提醒。
  function isShort(passphrase) {
    const words = passphrase.trim().split(/\s+/).filter(Boolean);
    return passphrase.length > 0 && words.length < WORDS_SUGGESTED && passphrase.length < 20;
  }

  render();
  // passkey 能不能用由 passkey.js 判斷，頁面沒載它或瀏覽器不支援就只剩密語
  if (window.anoniPasskey) {
    window.anoniPasskey.support().then((s) => {
      state.passkeyOk = !!(s.webauthn && s.prf !== false);
      render();
    }, () => {
      state.passkeyOk = false;
      render();
    });
  } else {
    state.passkeyOk = false;
  }
})();
