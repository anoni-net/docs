---
title: 本機檔案加密
description: 選一個檔案、輸入密語，在瀏覽器裡加密成 age 格式下載，或把 age 檔解回來。檔案與密語都不離開裝置，任何裝了 age 命令列工具的電腦都能解開。
icon: material/lock-outline
offline_assets:
  # 加解密用的 typage 與它相依的 noble、scure 函式庫是 ES module，由頁面的 import map
  # 接到 vendor/age/ 底下，hooks/offline_index.py 只認 <script src>，所以逐一列在下面，
  # 讀者把這一頁存下來時才會一起存。清單由 tools/test_agecrypt.mjs 對照 vendor 目錄。
  - utils/asian-diceware-7776.txt
  - js/agecrypt-worker.js
  - js/vault.js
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

# :material-lock-outline: 本機檔案加密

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

<div id="age-tool">
<noscript>
<div class="admonition warning">
<p class="admonition-title">這個工具需要 JavaScript</p>
<p>運算在你的裝置上進行，所以需要瀏覽器執行程式。Tor Browser 調到 Safest 會把 JavaScript 全部關掉，工具就不會出現。處理方式見<a href="../#用-Tor-Browser-的話有一個衝突要知道">小工具區的說明</a>。</p>
</div>
</noscript>
</div>

<script src="../../js/vault.js"></script>
<script src="../../js/passkey.js"></script>
<script src="../../js/agecrypt.js"></script>

## 怎麼用

1. 把檔案拖進來，或點一下選，或把一段文字貼進下面的框。工具看開頭決定要做什麼：age 檔或 age 的文字密文就解密，其餘一律加密。
2. 輸入密語。加密時可以按「抽一組密語」，會從 Asian Diceware 詞表抽六個詞，抄下來，關掉頁面就沒了。
3. 按「加密並下載」。頁面會用同一組密語把輸出解回來比對，一致才給下載，檔名是原檔名加 `.age`。解密時檔名去掉 `.age`。環境太慢時會先告訴你預估時間，由你決定要不要等，等的話省略比對那一趟。

輸出是標準的 age 格式，任何裝了命令列工具的電腦都能解開，不需要這個網站：

```
age -d -o backup.tar backup.tar.age
```

age 是什麼、格式長什麼樣、跟 PGP 差在哪，見[什麼是 age](../tools/what-is-age.md)。

整條路徑走完長什麼樣，見[把名單交給外部夥伴](case-roster.md)與[收到來源給的檔案](case-source-file.md)。

## 跨裝置，貼進你的密碼管理器

貼一段文字進來加密，或加密檔案時勾「輸出成文字」，得到的是 `-----BEGIN AGE ENCRYPTED FILE-----` 開頭的純文字。把它跟密語一起存進你已經在用的密碼管理器（Bitwarden、Proton Pass、1Password 的安全筆記都行），另一台裝置打開這一頁貼回來、輸入密語就解開。跨裝置同步由你信任的管理器負責，站上什麼都不存。 下載下來的 `.age` 檔就是一般檔案，放進任何雲端硬碟都可以，密語另外收。

文字形式的密文存成檔案一樣是標準 age 檔，命令列會自己認出來：

```
age -d -o note.txt note.txt.age
```

文字形式比二進位大三分之一，所以檔案超過 64 KB 只給二進位下載。密碼管理器的筆記欄位多半也收不下更大的東西。

## 用 passkey 當鑰匙

加密時把鑰匙切到「passkey」，就不用記密語。瀏覽器會跳出提示，用指紋或 PIN 同意一次，檔案就加密給你的 passkey。第一次用之前先到 [passkey 鑰匙](passkey.md)建立一把。「另外加一把備援金鑰」預設勾著，那把公鑰填在下面的欄位，passkey 丟了或換到不支援的環境時只剩它能開。按「產生備援金鑰」得到的是後量子金鑰（`age1pq1` 開頭）。之前產生的 X25519 備援（`age1` 開頭）照樣能填，但檔案的保護只到 X25519，畫面上會提醒，建議換一把新的，舊檔案仍用舊的備援私鑰解。你的處境不需要那條退路就取消勾選，取消之後畫面上會寫清楚代價。解密時工具看檔頭決定要問密語、passkey 還是備援私鑰，用 age 命令列加密給 `age1` 公鑰的檔案也能在這裡貼私鑰解開。passkey 模式的檔案只能在這個網站解，理由見[什麼是 passkey](../tools/what-is-passkey.md)。這個環境算不算得出金鑰，先到[鑰匙頁](passkey.md)按「試解鎖」確認。

備援金鑰欄位與收件人欄位下面有一本收件人簿：常用的公鑰（`age1pq1` 或 `age1` 開頭）取個名字存進你 passkey 加密的暫存區，跟[我的準備清單](checklist.md)同一份密文，下次選一個就填進去。存與刪都要你自己按。名單本身是誰跟你往來的線索，它跟清單一樣存在暫存區，安全等於密碼管理器的安全。

## 用公鑰加密給別人

鑰匙切到「公鑰」，收件人一行一個，每一位收件人都能用自己的私鑰解開。要自己也能解，把自己的公鑰也放一行。

公鑰有兩種，age1pq1 開頭的後量子混合金鑰與 age1 開頭的 X25519 金鑰，同一份檔案的收件人只能用其中一種。檔案金鑰會分別包給每一位收件人，混進一把 X25519 的話，將來能破解 X25519 的人只要拆開那一段，就能解開整份檔案，後量子的保護跟著失效。工具遇到混用會直接擋下，age 命令列 1.3.0 也會拒絕。

沒有金鑰的話按「產生金鑰」，預設產生後量子金鑰。公鑰約兩千個字元，複製時要整段帶走，對方需要 age 1.3.0 以上的命令列工具才能解開。對方用更舊的 age 或其他工具時，勾「改產生 X25519 金鑰」再按。公鑰會加進收件人，私鑰只能下載成 `key.txt`，這一頁不留，關掉就沒了。跟 age 命令列的 `age-keygen`（1.4.0 起預設產生後量子金鑰，1.3.x 要加 `-pq`）產的檔案格式一樣，兩邊可以互用。

加密完會檢查檔頭的段落數跟收件人數一致，查的只是數量，貼錯公鑰查不出來。剛產生的那把在收件人裡時，順便用它解回來比對。只用別人的公鑰時本機沒有東西能解回來驗證，先寄一份測試檔請對方確認解得開，再寄正式的。

解密時檔頭只有公鑰段落，工具會要私鑰：貼進欄位，或選 `key.txt`，把 `key.txt` 拖進拖放區也認得。

## 密語就是全部

密語模式沒有金鑰要管，代價是加密的強度完全等於密語的強度。scrypt 讓每一次猜測都要花零點幾秒，能拖慢暴力嘗試，但對一個好猜的密語沒有幫助。六個詞以上、不是名言或歌詞、沒有在別處用過，理由見 [Asian Diceware 密語字典](../tools/asian-diceware.md)。忘了密語沒有任何人能救，備份的密語自己也要備份，寫在紙上放在跟備份不同的地方。

## 注意

- 整份檔案在記憶體裡處理，超過 200 MB 會先擋下。大的備份先切小，或直接用命令列工具，安裝方式見[什麼是 age](../tools/what-is-age.md)。
- 檔名不在密文裡，輸出檔名是原檔名加 `.age`，別人會看到。備份取一個不透露內容的檔名。
- 加密給後量子金鑰（`age1pq1` 開頭）的檔案，命令列需要 age 1.3.0 以上才能解開。對方的版本比較舊，就改用 X25519 金鑰。
- 第一次使用需要連上網把程式抓回來，之後會留在裝置上。
- 關掉 JavaScript JIT 的瀏覽器算 scrypt 慢五十倍以上，桌機實測一次要 50 秒。IronFox 預設關閉，可在設定的 Security 開啟。Tor Browser 的「較安全」等級也會關。工具會先量一次再告訴你預估時間，期間頁面照常能操作。

## Gears 檔案工作台

社群另外開發的[Gears 檔案工作台](https://anoni.net/gears/encrypt/){target="_blank"}的加密一樣輸出 age 格式，可以用密語或對方的公鑰加密，完成的畫面附上給對方的解密說明。另外有 [age 金鑰產生器](https://anoni.net/gears/age-keygen/){target="_blank"}與[加密一段文字](https://anoni.net/gears/text-crypt/){target="_blank"}（Gears 跟這一區的差別見[小工具首頁](index.md#Gears-檔案工作台)）。

## 離線可用

跟這一區其他工具一樣，程式存進裝置之後斷網也能用，那就是檔案與密語沒有偷偷送出去最直接的證明。

要把這一頁帶著走，見[離線閱讀](../offline.md)。
