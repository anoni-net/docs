---
title: Local file encryption
description: Pick a file, type a passphrase, and encrypt it to the age format in your browser, or open an age file. Neither the file nor the passphrase leaves the device, and any computer with the age command-line tool can open the result.
icon: material/lock-outline
offline_assets:
  # typage and the noble and scure libraries it depends on are ES modules wired up by the
  # page's import map under vendor/age/. hooks/offline_index.py only sees <script src>, so
  # they are listed here one by one for offline copies. tools/test_agecrypt.mjs checks the
  # list against the vendor directory.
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

# :material-lock-outline: Local file encryption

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
<p class="admonition-title">This tool needs JavaScript</p>
<p>The work happens on your own device, so the browser has to run the code. Tor Browser at the Safest level turns JavaScript off and the tool will not appear. The browser tools index explains <a href="../#One-conflict-to-know-about-if-you-use-Tor-Browser">how to work around that</a>.</p>
</div>
</noscript>
</div>

<script src="../../js/vault.js"></script>
<script src="../../js/passkey.js"></script>
<script src="../../js/agecrypt.js"></script>

## How to use it

1. Drop a file in, click to choose one, or paste some text into the box below. The tool reads the start to decide: an age file or an age text file gets decrypted, anything else gets encrypted.
2. Type a passphrase. When encrypting, "Draw a passphrase" picks six words from the Asian Diceware list. Write it down. It is gone when you close the page.
3. Press "Encrypt and download". The page decrypts the output again with the same passphrase and checks it against the original before offering the download. The file name is the original with `.age` added. Decrypting removes the `.age`. In a slow environment the page shows an estimate first and lets you decide. If you go on, the check pass is skipped.

The output is a standard age file. Any computer with the command-line tool opens it, without this site:

```
age -d -o backup.tar backup.tar.age
```

What age is, what the format looks like and how it differs from PGP are on [What is age?](../tools/what-is-age.md).

For what the whole path looks like, see [handing a list to an outside partner](cases.md#roster) and [a file from a source](cases.md#source-file).

## Across devices, through your password manager

Paste text to encrypt, or tick "Output as text" when encrypting a file, and you get plain text starting with `-----BEGIN AGE ENCRYPTED FILE-----`. Store it together with the passphrase in the password manager you already use (a secure note in Bitwarden, Proton Pass or 1Password all work). Open this page on another device, paste it back, type the passphrase, and it decrypts. Your manager does the syncing. This site stores nothing. The downloaded `.age` file is an ordinary file; any cloud drive will hold it, with the passphrase kept elsewhere.

Saved to a file, the text form is still a standard age file and the command-line tool recognises it on its own:

```
age -d -o note.txt note.txt.age
```

The text form is a third larger than the binary, so files over 64 KB only get the binary download. Password manager notes rarely hold more than that anyway.

## Using a passkey as the key

Switch the key to "Passkey" when encrypting and there is no passphrase to remember. The browser shows a prompt, you approve once with a fingerprint or PIN, and the file is encrypted to your passkey. Before the first use, go to [Passkey as your key](passkey.md) to create one and generate a backup key. "Also add a backup key" is ticked by default, and that public key goes in the field below. If the passkey is lost or you move to an unsupported environment, only the backup secret opens the file. "Generate a backup key" gives a post-quantum key (starting with `age1pq1`). An X25519 backup generated earlier (starting with `age1`) can still be used, but the file is then only as strong as X25519. The screen points this out; generate a new one to replace it, and keep the old backup secret for older files. Untick it when your situation does not need that way out, and the cost is spelled out on screen. When decrypting, the tool reads the header to decide whether to ask for a passphrase, the passkey or the backup secret. Files encrypted with the age command line to an `age1` public key can be opened here by pasting the secret. Files in passkey mode only open on this site. The reasons are under [Things to keep in mind](passkey.md#Things-to-keep-in-mind) on the key page. Whether this environment can derive the key, check first with "Test an unlock" on the [key page](passkey.md).

Under the backup key and recipient fields there is an address book: give a frequently used public key (starting with `age1pq1` or `age1`) a name and it is kept in your passkey-encrypted stash, the same ciphertext as [my preparation checklist](checklist.md). Next time, pick one and it fills the field. Saving and deleting both take a deliberate press. The list itself is a record of who you correspond with; like the checklist it lives in the stash, and its security equals the password manager's.

## Encrypting to someone else's public key

Switch the key to "Public keys" and list recipients one per line. Each recipient opens the file with their own secret key. Add your own public key as a line if you want to open it too.

There are two kinds of public key: post-quantum hybrid keys starting with age1pq1, and X25519 keys starting with age1. All recipients of one file must be the same kind. The file key is wrapped separately for each recipient, so if a single X25519 key is mixed in, anyone who can later break X25519 only has to open that one stanza to decrypt the whole file, and the post-quantum protection is gone. The tool refuses a mixed list, and so does the age command-line tool from 1.3.0.

If you have no key yet, press "Generate a key". It generates a post-quantum key by default. The public key is about two thousand characters long, so copy all of it, and the recipient needs the age command-line tool 1.3.0 or later to decrypt. If they use an older age or another tool, tick "Generate an X25519 key instead" before pressing. The public key is added to the recipients and the secret key can only be downloaded as `key.txt`. This page keeps nothing; close it and the key is gone. The file has the same format as `age-keygen` on the command line (post-quantum by default from 1.4.0; add `-pq` on 1.3.x), so the two are interchangeable.

After encrypting, the tool checks that the number of header stanzas matches the number of recipients; that is a count only, and a mistyped public key passes it. If the key just generated is among the recipients, it also decrypts the output with it and compares. With other people's public keys alone there is nothing local to decrypt with, so send a test file and have the recipient confirm it opens before sending the real one.

When a file's header has only public-key stanzas, the tool asks for a secret key: paste it into the field, pick `key.txt`, or drop `key.txt` onto the drop zone.

## The passphrase is everything

Passphrase mode has no keys to manage, at the cost that the strength of the encryption is exactly the strength of the passphrase. scrypt makes every guess cost a fraction of a second, which holds against brute force but not against a guessable passphrase. Six words or more, not a quote or a lyric, never used elsewhere. The reasoning is in [Asian Diceware](../tools/asian-diceware.md). Nobody can recover a forgotten passphrase, so back up the passphrase too, on paper, somewhere other than where the backup is.

## Things to keep in mind

- The whole file is processed in memory, and anything over 200 MB is refused up front. Split large backups, or use the command-line tool directly; installation is on [What is age?](../tools/what-is-age.md).
- The file name is not inside the ciphertext. The output name is the original plus `.age`, visible to anyone. Give backups a name that gives nothing away.
- Files encrypted to a post-quantum key (starting with `age1pq1`) need the age command-line tool 1.3.0 or later to decrypt. If the recipient's version is older, use an X25519 key instead.
- The first use needs a connection to fetch the code. After that it stays on the device.
- Browsers with the JavaScript JIT off compute scrypt fifty times slower or more. One pass took 50 seconds on a desktop in testing. IronFox turns the JIT off by default (Settings, Security), and Tor Browser's Safer level does too. The tool measures first and shows an estimate. The page stays usable while it works.

## Gears

Encryption in [Gears](https://anoni.net/gears/en/encrypt/){target="_blank"}, the community's file workbench, also produces age files, with a passphrase or the recipient's public key, and the finished screen includes decryption instructions for the recipient. It also has an [age key generator](https://anoni.net/gears/en/age-keygen/){target="_blank"} and [text encryption](https://anoni.net/gears/en/text-crypt/){target="_blank"} (see the [tools overview](index.md#Gears) for how Gears differs from this section).

## Works offline

Like the rest of this section, the code stays on your device once stored and works without a network. That is the most direct proof that neither the file nor the passphrase was sent anywhere.

To take this page with you, see [offline reading](../offline.md).
