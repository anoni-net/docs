---
title: passkey 鑰匙
description: 建立一把 anoni.net 的 passkey 當資料的鑰匙，存進你的密碼管理器或鑰匙圈，試一次解鎖，再產生備援金鑰。兩種用法的機制、跟密語的差別與限制也在這一頁。沒有帳號、沒有伺服器，站上什麼都不存。
icon: material/fingerprint
offline_assets:
  # typage 與相依的 noble、scure 由 import map 接到 vendor/age/，hooks/offline_index.py 只認
  # <script src>，所以逐一列在下面。清單由 tools/test_agecrypt.mjs 對照 vendor 目錄。
  - utils/vendor/age/age-encryption/dist/armor.js
  - utils/vendor/age/age-encryption/dist/cbor.js
  - utils/vendor/age/age-encryption/dist/format.js
  - utils/vendor/age/age-encryption/dist/index.js
  - utils/vendor/age/age-encryption/dist/io.js
  - utils/vendor/age/age-encryption/dist/recipients.js
  - utils/vendor/age/age-encryption/dist/stream.js
  - utils/vendor/age/age-encryption/dist/webauthn.js
  - utils/vendor/age/age-encryption/dist/x25519.js
  - utils/vendor/age/noble-ciphers/_arx.js
  - utils/vendor/age/noble-ciphers/_poly1305.js
  - utils/vendor/age/noble-ciphers/chacha.js
  - utils/vendor/age/noble-ciphers/utils.js
  - utils/vendor/age/noble-curves/abstract/curve.js
  - utils/vendor/age/noble-curves/abstract/edwards.js
  - utils/vendor/age/noble-curves/abstract/fft.js
  - utils/vendor/age/noble-curves/abstract/hash-to-curve.js
  - utils/vendor/age/noble-curves/abstract/modular.js
  - utils/vendor/age/noble-curves/abstract/montgomery.js
  - utils/vendor/age/noble-curves/abstract/oprf.js
  - utils/vendor/age/noble-curves/abstract/weierstrass.js
  - utils/vendor/age/noble-curves/ed25519.js
  - utils/vendor/age/noble-curves/nist.js
  - utils/vendor/age/noble-curves/utils.js
  - utils/vendor/age/noble-hashes/_md.js
  - utils/vendor/age/noble-hashes/_u64.js
  - utils/vendor/age/noble-hashes/hkdf.js
  - utils/vendor/age/noble-hashes/hmac.js
  - utils/vendor/age/noble-hashes/pbkdf2.js
  - utils/vendor/age/noble-hashes/scrypt.js
  - utils/vendor/age/noble-hashes/sha2.js
  - utils/vendor/age/noble-hashes/sha3.js
  - utils/vendor/age/noble-hashes/utils.js
  - utils/vendor/age/noble-post-quantum/_crystals.js
  - utils/vendor/age/noble-post-quantum/hybrid.js
  - utils/vendor/age/noble-post-quantum/ml-kem.js
  - utils/vendor/age/noble-post-quantum/utils.js
  - utils/vendor/age/scure-base/index.js
---

# :material-fingerprint: passkey 鑰匙

passkey 是一把存在你裝置或密碼管理器裡的憑證，網站請它簽名時，你用指紋、臉或 PIN 同意，它才簽。一般網站拿它登入（見[密碼管理器入門](../tools/password-manager.md#Passkeys取代密碼的新方案)的 Passkeys 一節），anoni.net 沒有登入也沒有帳號，拿它當你資料的鑰匙。

在這裡建立一把 anoni.net 的 passkey，存進你的密碼管理器或鑰匙圈。之後站上要保護你的資料時，就請這把 passkey 開鎖，每一次都要你同意。沒有伺服器，也沒有任何識別碼離開裝置。只用準備清單這類工具的話，下面「怎麼用」的第一步按一次就夠。鑰匙的強度等於保管它的地方：知道你手機解鎖密碼、或能打開你密碼管理器的人，一樣開得了。同一把 passkey 在站上有兩種用法，各靠什麼機制、跟密語差在哪、限制在哪，寫在「怎麼用」之後的幾節。

<script type="importmap">
{
  "imports": {
    "age-encryption": "../vendor/age/age-encryption/dist/index.js",
    "@noble/ciphers/chacha.js": "../vendor/age/noble-ciphers/chacha.js",
    "@noble/curves/abstract/edwards.js": "../vendor/age/noble-curves/abstract/edwards.js",
    "@noble/curves/abstract/fft.js": "../vendor/age/noble-curves/abstract/fft.js",
    "@noble/curves/abstract/montgomery.js": "../vendor/age/noble-curves/abstract/montgomery.js",
    "@noble/curves/abstract/weierstrass.js": "../vendor/age/noble-curves/abstract/weierstrass.js",
    "@noble/curves/ed25519.js": "../vendor/age/noble-curves/ed25519.js",
    "@noble/curves/nist.js": "../vendor/age/noble-curves/nist.js",
    "@noble/curves/utils.js": "../vendor/age/noble-curves/utils.js",
    "@noble/hashes/hkdf": "../vendor/age/noble-hashes/hkdf.js",
    "@noble/hashes/hkdf.js": "../vendor/age/noble-hashes/hkdf.js",
    "@noble/hashes/hmac": "../vendor/age/noble-hashes/hmac.js",
    "@noble/hashes/hmac.js": "../vendor/age/noble-hashes/hmac.js",
    "@noble/hashes/scrypt.js": "../vendor/age/noble-hashes/scrypt.js",
    "@noble/hashes/sha2": "../vendor/age/noble-hashes/sha2.js",
    "@noble/hashes/sha2.js": "../vendor/age/noble-hashes/sha2.js",
    "@noble/hashes/sha3.js": "../vendor/age/noble-hashes/sha3.js",
    "@noble/hashes/utils": "../vendor/age/noble-hashes/utils.js",
    "@noble/hashes/utils.js": "../vendor/age/noble-hashes/utils.js",
    "@noble/post-quantum/hybrid.js": "../vendor/age/noble-post-quantum/hybrid.js",
    "@scure/base": "../vendor/age/scure-base/index.js"
  }
}
</script>

<div id="passkey-tool">
<noscript>
<div class="admonition warning">
<p class="admonition-title">這個工具需要 JavaScript</p>
<p>運算在你的裝置上進行，所以需要瀏覽器執行程式。Tor Browser 調到 Safest 會把 JavaScript 全部關掉，工具就不會出現。處理方式見<a href="../#用-Tor-Browser-的話有一個衝突要知道">瀏覽器工具區的說明</a>。</p>
</div>
</noscript>
</div>
<script src="../../js/vault.js"></script>
<script src="../../js/passkey.js"></script>

## 怎麼用

1. 按「建立 passkey」，瀏覽器會問你要存到哪裡。存到會同步的地方（iCloud 鑰匙圈、Google 密碼管理員、Bitwarden、1Password），其他裝置才能用同一把。建立前先確認要存的那個帳號沒有跟你要防的人共用，共用的 iCloud 或 Google 帳號會把這把 passkey 同步到對方的裝置上，見[家暴受害者的數位準備](../scenarios/domestic-violence.md)。iPhone 沒有另外裝密碼管理器的話，「iCloud 鑰匙圈」就是手機平常替你記密碼的那個功能，選它就好。Android 的 Chrome 會列出手機上啟用的密碼管理器，選單裡沒有你要的 Bitwarden 這類 app，先到系統設定的「密碼與帳號」把它開起來再回來建。Windows 上的瀏覽器會先提議存在這台電腦（Windows Hello），只用這台電腦的話維持預設就好，要同步就改選你的密碼管理器或 Google 帳號那一項。視窗由系統顯示，語言跟系統一樣，最後會要你輸入登入用的 PIN、指紋或臉。建好之後畫面會列出它能做哪些事，你的密碼管理器裡也會多一筆名字叫 anoni.net 的項目，翻得到密碼管理器的人看得到這個名字，「站上什麼都不存」說的是伺服器那一端。
2. 要用清單那類工具，到這裡就好。打開[我的準備清單](checklist.md)按「用我已有的鑰匙開」。
3. 要用本機檔案加密，先按「試解鎖」確認這個環境算得出金鑰，再按「產生備援金鑰」，把私鑰存進密碼管理器、放在跟密文不同的地方。備援金鑰是後量子的（公鑰 `age1pq1` 開頭），用 age 命令列解要 1.3.0 以上。做完到[本機檔案加密](age.md)選「passkey」模式。

這把鑰匙在實際流程裡的位置，見[帶新同事做一次裝置盤點](cases.md#onboarding)。

## 這把鑰匙能做什麼

同一把 passkey 在站上有兩種用法，機制不同，能用的環境也不同。

### 暫存區

建立時站上產生一把資料金鑰，放進 passkey 裡跟著它走（規格裡的 user handle，寫作 `user.id`）。之後在任何有這把 passkey 的裝置上驗證一次，資料金鑰就回來，站上用它解開存在你裝置裡的密文。[我的準備清單](checklist.md)、[威脅模型清單](threat-model.md)的存檔、本機檔案加密裡的收件人簿都放在這個暫存區，三個共用同一份密文。規格要求任何保管方式都把它交回來，我們在 iPhone 配 Bitwarden 與電腦的 Chrome 上驗過。資料金鑰跟著 passkey 存在密碼管理器裡，安全等於那個管理器的安全：知道你螢幕鎖或主密碼的人、共用的 vault、匯出檔，都拿得到，服務端被入侵加上一組弱的主密碼也一樣。安全程度跟裝置的螢幕鎖同一個等級，對多數人夠用，對能接觸到你的裝置、又可能要求你解鎖的對手不夠，威脅模型清單遇到這種對手就不提供存檔。

passkey 丟了，暫存區就無法解開。清單重勾就好，威脅模型存檔與收件人簿會一起沒，要留退路就用清單頁的「匯出」或「傳到另一台」多放一份。

### 檔案加密

[本機檔案加密](age.md)請 passkey 用 PRF 現場算出金鑰。WebAuthn 的 PRF 擴充讓 passkey 內部多藏一把秘密，永遠不離開驗證器。網頁每次驗證附一段輸入，你同意之後，驗證器回傳固定 32 位元組的輸出，同一把 passkey 配同一段輸入，永遠得到同一段輸出。站上拿這段輸出去包 age 的 file key（見[什麼是 age](../tools/what-is-age.md)），沒有 passkey 就算不出金鑰，檔案只是一堆密文。寫在網頁裡、「驗證通過才顯示」的門禁誰都繞得過，這裡的保護來自密碼學。

跟暫存區的差別：資料金鑰是憑證裡的一個欄位，密碼管理器看得到，匯出檔可能也帶著。PRF 的秘密只以算出來的結果離開驗證器，網頁與畫面上都看不到原始秘密。密碼管理器本身被打開的話，兩種用法都守不住。代價是只有部分保管方式做得到，見下面的表格。加密時預設同時加密給 passkey 與備援金鑰，兩把任何一把都開得了。備援那一把可以取消，取消之後只有 passkey 開得了，代價寫在加密工具的畫面上。

有幾種情況還是該用密語模式：

- 要在別台電腦用 age 命令列解開，而那台電腦沒有你的 passkey
- 要給別人，對方不可能有你的 passkey
- 你用 Tor Browser，它整個關閉 WebAuthn
- 你要用的裝置無法算出金鑰，見下面的表格

兩種模式輸出的都是標準 age 檔，差別只在收件人是誰。同一份資料兩種各做一份、放在不同地方，也是可以的。

## passkey 與密語的差別

| | 密語 | passkey |
|---|---|---|
| 要記什麼 | 一組六個詞以上的密語 | 不用記，指紋或 PIN |
| 強度來源 | 密語本身，scrypt 拖慢猜測 | 驗證器裡的隨機秘密（檔案加密）或密碼管理器裡的資料金鑰（暫存區），都猜不了 |
| 跨裝置 | 密語跟著人走 | passkey 同步過去就有。不同步的裝置，暫存區可以「登錄另一台」，檔案加密可以貼備援私鑰 |
| 能在哪裡解 | 任何裝了 age 命令列工具的電腦 | 只有 anoni.net 的網頁，而且瀏覽器要支援 |
| 丟了怎麼辦 | 忘了就永遠無法開啟 | 丟了就永遠無法開啟。檔案加密預設搭備援金鑰，暫存區靠匯出或傳到另一台多放一份 |
| Tor Browser | 可以 | 不行，WebAuthn 整個關閉 |

密語模式的檔案在任何地方都解得開，passkey 模式的檔案綁在這個網域與你的裝置上。

## 存到哪裡

別的網站用 passkey 登入，需要的只是簽個名證明是你，任何保管方式都做得到，暫存區也只需要這個能力。檔案加密要它多做一件事，算出一把加密金鑰，那個能力要保管方式另外實作才有。所以同一把 passkey 在別的網站與暫存區好好的，檔案加密卻可能無法算出金鑰。下面這張表列的就是哪些做得到。只用清單這類暫存區工具的話，每一列都可以，看第三欄就好，第四欄只跟檔案加密有關。

| 存放位置 | 會不會同步到其他裝置 | 暫存區 | 檔案加密算得出金鑰嗎 |
|---|---|---|---|
| iCloud 鑰匙圈 | 會，Apple 裝置之間 | 可以 | macOS 15、iOS 18.4 以上 |
| Google 密碼管理員 | 會 | 可以 | Android 的 Chrome |
| Bitwarden、1Password、Dashlane | 會 | 可以 | 電腦上的瀏覽器擴充可以，iPhone 與 iPad 的 app 不行，Android 的 app 沒測過 |
| Windows Hello | 只在這台電腦 | 可以 | Windows 11 加 2026 年 2 月更新之後 |
| USB 安全金鑰 | 帶著走 | 本頁不支援 | 本頁不支援，它需要另一種保管方式 |

瀏覽器的版本也要夠新。PRF 擴充的支援面到 2026 年 3 月：macOS 15 以上的 Safari 18、Chrome 132、Firefox 139，iOS 18.4 以上，Android 的 Chrome 配 Google 密碼管理員，Windows 11 要 2026 年 2 月的更新之後。Firefox Android 與 Windows 10 不支援。瀏覽器與保管 passkey 的地方兩邊都支援，才算得出金鑰。

這張表只列我們測過的組合。沒列到的保管方式，例如 KeePassXC 這類桌面密碼管理器，暫存區一樣能用，檔案加密算不算得出金鑰，用「怎麼用」第三步的「試解鎖」當答案。

### 只有檔案加密要在 iPhone 與 iPad 上選 iCloud 鑰匙圈

只用暫存區的話，存哪裡都行。要用檔案加密的話，建立時選 iCloud 鑰匙圈。Apple 的實作不把算金鑰要用的資料傳給 iCloud 鑰匙圈以外的保管方式，選了第三方密碼管理器的 app，passkey 建得起來，鑰匙頁會說這一把只給暫存區用。在另一台裝置上掃 QR code 建立的那條路也一樣拿不到。要在哪一台裝置上做檔案加密，就在那一台上直接建立。

## 兩台以上的裝置

三條路，對應不同的處境。

### 讓 passkey 跟著你走

存在會同步的地方，另一台裝置上這把 passkey 已經在了，不用再建一把。跟著過去的是鑰匙，暫存區的資料還留在原來那台，要用清單頁的「匯出」或「傳到另一台」搬過去，另一台再用同一把解開。檔案加密的檔案本來就是檔案，帶到哪台都用同一把開。代價是那個密碼管理器的帳號變成單點，帳號沒了，所有裝置上的鑰匙一起沒。

### 登錄另一台裝置

passkey 不會同步過去的第二台（例如手機用 iCloud 鑰匙圈、電腦用 Windows Hello，或兩台同類裝置沒登入同一個密碼管理器帳號），在[我的準備清單](checklist.md)解開後按「登錄另一台裝置」，另一台按「用另一台的鑰匙登錄這台」拍 QR code 或貼上字串，另一台就建出一把用同一份資料金鑰的 passkey。這條路只給暫存區。畫面上那串就是資料金鑰本身，只在自己的兩台裝置之間用。暫存區的資料再用「傳到另一台」搬。那串一旦被拍到就收不回來，也沒有換掉的功能，只能清掉暫存區、重建一把 passkey 再把資料搬回來。建了不只一把 passkey 的話，密碼管理器裡只看得到建立的日期與時間，分不出哪把做得到檔案加密。建好當下鑰匙頁會念出名字並說這一把能不能，到密碼管理器把它改名（例如加上「檔案加密」），選單裡才分得出來，之後也可以靠「試解鎖」分辨。

### 用備援私鑰開檔案

Windows Hello 這種只留在本機的環境，另一台裝置上沒有那把 passkey，解密時把備援私鑰貼進去。這條路只給檔案加密，不依賴任何雲端帳號，代價是私鑰會比較常出現在剪貼簿與螢幕上，它一旦外流，加密就等於沒做。

主力裝置用會同步的 passkey，備援私鑰收在密碼管理器裡當最後一道，兩者放在不同地方，是多數人適用的安排。

passkey 那一段是對稱金鑰，不受量子電腦威脅，整份檔案的強度看備援那一段。公鑰 `age1` 開頭的舊備援金鑰是 X25519，照樣能填、能解，但用它加密的檔案只有 X25519 的保護。建議到上面產生一把新的後量子備援換上。舊檔案仍要用舊的備援私鑰解，舊的那把也要留著。

## 簽章演算法

passkey 登入時的簽章多半用 P-256 橢圓曲線。2026 年 12 月有密碼學家推測 256 位元的橢圓曲線可能已被削弱，NSA 沒有證實。站上的兩種用法都沒有靠這個簽章保護資料，暫存區的資料金鑰是存進 passkey 再原樣交回的欄位，檔案加密的 PRF 是驗證器裡的對稱秘密。拿 passkey 登入其他服務時的考量，見[密碼管理器入門](../tools/password-manager.md#量子電腦與-2026-年-12-月的新聞)。

## 注意

- passkey 綁在 `anoni.net` 這個網域（WebAuthn 的 RP ID），瀏覽器只允許在同一個網域使用，鏡像站、onion 位址無法使用。Tor Browser 整個關閉 WebAuthn，`security.webauth.webauthn` 在它的預設設定檔裡是 false。
- passkey 丟了、密碼管理員的帳號沒了，用它加密的檔案只剩備援金鑰可以解開，備援金鑰也丟了就永遠無法開啟，沒有任何人能救。暫存區只剩你用匯出或傳到另一台多放的那一份。
- 站上不會存任何跟 passkey 有關的東西。瀏覽器基於隱私不讓網頁查詢這個網域有沒有 passkey，任何查詢都會跳提示，站上也就查不出你有沒有建過。頁面每次打開都是空的，刻意如此，每一次開鎖都要你當場同意。
- 第一次使用需要連上網把程式抓回來，之後會留在裝置上。
- 要刪掉這把 passkey：iPhone 在「密碼」App 裡搜 anoni.net，Android 在 Google 密碼管理員，Bitwarden 與 1Password 在它們的項目裡，其他密碼管理器在它們的項目裡搜 anoni.net。清單頁的「清除這台裝置的暫存區」只刪這台裝置上的密文，passkey 要另外刪。
- 密碼管理器的匯出檔與共享的 vault 會帶著 passkey，也就帶著暫存區的資料金鑰，留意它們的去向。
- 清單頁閒置 5 分鐘會自動鎖上，離開前還是按一下「鎖上」。
