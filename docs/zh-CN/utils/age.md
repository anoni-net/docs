---
title: 本机文件加密
description: 选一个文件、输入密语，在浏览器里加密成 age 格式下载，或把 age 文件解回来。文件与密语都不离开设备，任何装了 age 命令行工具的电脑都能解开。
icon: material/lock-outline
offline_assets:
  # 加解密用的 typage 与它相依的 noble、scure 函数库是 ES module，由页面的 import map
  # 接到 vendor/age/ 底下，hooks/offline_index.py 只认 <script src>，所以逐一列在下面，
  # 读者把这一页存下来时才会一起存。清单由 tools/test_agecrypt.mjs 对照 vendor 目录。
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

# :material-lock-outline: 本机文件加密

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
<p class="admonition-title">这个工具需要 JavaScript</p>
<p>运算在你的设备上进行，所以需要浏览器执行程序。Tor Browser 调到 Safest 会把 JavaScript 全部关掉，工具就不会出现。处理方式见<a href="../#用-Tor-Browser-的话有一个冲突要知道">小工具区的说明</a>。</p>
</div>
</noscript>
</div>

<script src="../../js/vault.js"></script>
<script src="../../js/passkey.js"></script>
<script src="../../js/agecrypt.js"></script>

## 怎么用

1. 把文件拖进来，或点一下选，或把一段文字贴进下面的框。工具看开头决定要做什么：age 文件或 age 的文字密文就解密，其余一律加密。
2. 输入密语。加密时可以按「抽一组密语」，会从 Asian Diceware 词表抽六个词，抄下来，关掉页面就没了。
3. 按「加密并下载」。页面会用同一组密语把输出解回来比对，一致才给下载，文件名是原文件名加 `.age`。解密时文件名去掉 `.age`。环境太慢时会先告诉你预估时间，由你决定要不要等，等的话省略比对那一趟。

输出是标准的 age 格式，任何装了命令行工具的电脑都能解开，不需要这个网站：

```
age -d -o backup.tar backup.tar.age
```

age 是什么、格式长什么样、跟 PGP 差在哪，见[什么是 age](../tools/what-is-age.md)。

整条路径走完长什么样，见[把名单交给外部伙伴](case-roster.md)与[收到来源给的文件](case-source-file.md)。

## 跨设备，贴进你的密码管理器

贴一段文字进来加密，或加密文件时勾「输出成文字」，得到的是 `-----BEGIN AGE ENCRYPTED FILE-----` 开头的纯文字。把它跟密语一起存进你已经在用的密码管理器（Bitwarden、Proton Pass、1Password 的安全笔记都行），另一台设备打开这一页贴回来、输入密语就解开。跨设备同步由你信任的管理器负责，站上什么都不存。 下载下来的 `.age` 文件就是一般文件，放进任何云端硬盘都可以，密语另外收。

文字形式的密文存成文件一样是标准 age 文件，命令行会自己认出来：

```
age -d -o note.txt note.txt.age
```

文字形式比二进制大三分之一，所以文件超过 64 KB 只给二进制下载。密码管理器的笔记栏位多半也收不下更大的东西。

## 用 passkey 当钥匙

加密时把钥匙切到「passkey」，就不用记密语。浏览器会跳出提示，用指纹或 PIN 同意一次，文件就加密给你的 passkey。第一次用之前先到 [passkey 钥匙](passkey.md)创建一把。「另外加一把备援密钥」预设勾着，那把公钥填在下面的栏位，passkey 丢了或换到不支持的环境时只剩它能开。按「生成备援密钥」得到的是后量子密钥（`age1pq1` 开头）。之前生成的 X25519 备援（`age1` 开头）照样能填，但文件的保护只到 X25519，画面上会提醒，建议换一把新的，旧文件仍用旧的备援私钥解。你的处境不需要那条退路就取消勾选，取消之后画面上会写清楚代价。解密时工具看文件头决定要问密语、passkey 还是备援私钥，用 age 命令行加密给 `age1` 公钥的文件也能在这里贴私钥解开。passkey 模式的文件只能在这个网站解，理由见[什么是 passkey](../tools/what-is-passkey.md)。这个环境算不算得出密钥，先到[钥匙页](passkey.md)按「试解锁」确认。

备援密钥栏位与收件人栏位下面有一本收件人簿：常用的公钥（`age1pq1` 或 `age1` 开头）取个名字存进你 passkey 加密的暂存区，跟[我的准备清单](checklist.md)同一份密文，下次选一个就填进去。存与删都要你自己按。名单本身是谁跟你往来的线索，它跟清单一样存在暂存区，安全等于密码管理器的安全。

## 用公钥加密给别人

钥匙切到「公钥」，收件人一行一个，每一位收件人都能用自己的私钥解开。要自己也能解，把自己的公钥也放一行。

公钥有两种，age1pq1 开头的后量子混合密钥与 age1 开头的 X25519 密钥，同一个文件的收件人只能用其中一种。文件密钥会分别包给每一位收件人，混进一把 X25519 的话，将来能破解 X25519 的人只要拆开那一段，就能解开整个文件，后量子的保护跟着失效。工具遇到混用会直接挡下，age 命令行 1.3.0 也会拒绝。

没有密钥的话按「生成密钥」，默认生成后量子密钥。公钥约两千个字符，复制时要整段带走，对方需要 age 1.3.0 以上的命令行工具才能解开。对方用更旧的 age 或其他工具时，勾「改为生成 X25519 密钥」再按。公钥会加进收件人，私钥只能下载成 `key.txt`，这一页不留，关掉就没了。跟 age 命令行的 `age-keygen`（1.4.0 起默认生成后量子密钥，1.3.x 要加 `-pq`）生成的文件格式一样，两边可以互用。

加密完会检查文件头的段落数跟收件人数一致，查的只是数量，贴错公钥查不出来。刚生成的那把在收件人里时，顺便用它解回来比对。只用别人的公钥时本机没有东西能解回来验证，先寄一份测试文件请对方确认解得开，再寄正式的。

解密时文件头只有公钥段落，工具会要私钥：贴进栏位，或选 `key.txt`，把 `key.txt` 拖进拖放区也认得。

## 密语就是全部

密语模式没有密钥要管，代价是加密的强度完全等于密语的强度。scrypt 让每一次猜测都要花零点几秒，能拖慢暴力尝试，但对一个好猜的密语没有帮助。六个词以上、不是名言或歌词、没有在别处用过，理由见 [Asian Diceware 密语字典](../tools/asian-diceware.md)。忘了密语没有任何人能救，备份的密语自己也要备份，写在纸上放在跟备份不同的地方。

## 注意

- 整份文件在内存里处理，超过 200 MB 会先挡下。大的备份先切小，或直接用命令行工具，安装方式见[什么是 age](../tools/what-is-age.md)。
- 文件名不在密文里，输出文件名是原文件名加 `.age`，别人会看到。备份取一个不透露内容的文件名。
- 加密给后量子密钥（`age1pq1` 开头）的文件，命令行需要 age 1.3.0 以上才能解开。对方的版本比较旧，就改用 X25519 密钥。
- 第一次使用需要联网把程序抓回来，之后会留在设备上。
- 关掉 JavaScript JIT 的浏览器算 scrypt 慢五十倍以上，桌机实测一次要 50 秒。IronFox 默认关闭，可在设置的 Security 开启。Tor Browser 的「较安全」等级也会关。工具会先量一次再告诉你预估时间，期间页面照常能操作。

## Gears 文件工作台

社区另外开发的[Gears 文件工作台](https://anoni.net/gears/zh-cn/encrypt/){target="_blank"}的加密一样输出 age 格式，可以用密语或对方的公钥加密，完成的画面附上给对方的解密说明。另外有 [age 密钥生成器](https://anoni.net/gears/zh-cn/age-keygen/){target="_blank"}与[加密文本](https://anoni.net/gears/zh-cn/text-crypt/){target="_blank"}（Gears 跟这一区的差别见[小工具首页](index.md#Gears-文件工作台)）。

## 离线可用

跟这一区其他工具一样，程序存进设备之后断网也能用，那就是文件与密语没有偷偷送出去最直接的证明。

要把这一页带着走，见[离线阅读](../offline.md)。
