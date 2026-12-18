---
title: Getting started with PGP-encrypted email
description: When a journalist or organisation asks you to encrypt your email with PGP, how to create a key in Thunderbird, import their public key, check the fingerprint and send an encrypted message, what Proton Mail users need to set up, and what PGP does not protect.
icon: material/email-lock-outline
---

# :material-email-lock-outline: Getting started with PGP-encrypted email

Journalists, human rights organisations and many open-source projects publish a PGP public key on their websites and ask anyone sending sensitive information to encrypt it first. The community mailbox `whisper@anoni.net` has its key on the [Stay informed](https://anoni.net/en/contact/#pgp){target="_blank"} page too. Create your own key in Thunderbird, import the other person's public key and check its fingerprint, and you can send your first encrypted email. What Proton Mail users need to set up, and what PGP does not protect, are covered further down.

Webmail such as Gmail or Outlook cannot encrypt with PGP on its own. If your mailbox is Proton Mail, go straight to [Proton Mail setup](#Proton-Mail-setup). For any other mailbox, follow the Thunderbird steps below.

For files and backups you keep yourself, [age](./what-is-age.md) is simpler. This site's [local file encryption](../utils/age.md) uses the age format, which also offers post-quantum protection (encryption designed to resist future quantum computers). PGP fits when the other side only accepts PGP, or when you want to send and receive encrypted mail under one identity for a long time.

## Public keys, private keys and fingerprints

PGP keys come in pairs. You hand the public key to others, and they use it to encrypt mail to you. The private key stays on your own computer; it opens that mail, and it signs the mail you send so the recipient can confirm it came from you and was not altered on the way.

When you write to a journalist, the encryption uses the journalist's public key. Thunderbird also needs a key pair of your own before it will send encrypted mail; without one, the "Encrypt" button in the compose window stays greyed out. When the journalist replies, they use your public key.

Besides the key itself, a public key carries a name and email address (its User ID) and a creation date, which anyone holding the key can see. If you want to contact a journalist anonymously, open a dedicated mailbox first and create the key with that address.

The fingerprint identifies a public key: 40 characters, usually shown as 10 groups of 4. A public key can be swapped in transit, so after you receive one, compare it group by group with the fingerprint the other person has published or told you directly. Only then do you know the key really belongs to them.

## Thunderbird setup

[Thunderbird](https://www.thunderbird.net/){target="_blank"} is a free, open-source email client with PGP built in (labelled OpenPGP in the interface), so no add-on is needed. The interface labels below come from the English strings of Thunderbird 162; the steps themselves were carried out on the Linux version with the Traditional Chinese interface. Menu locations on Windows and macOS may differ slightly.

Before you start, install Thunderbird and add your email account by following the on-screen prompts.

Before sending your first encrypted email, work through the first four sections below in order: your own key, the Primary Password, the other person's key and fingerprint, and sending encrypted mail. Backing up your private key can wait until after you have sent the message, but do it soon.

### Your own key

1. Open Account Settings and select "End-to-end Encryption" under your account on the left.
2. In the OpenPGP section, click "Add Key…" and choose "Create a new OpenPGP Key". If you already have a key from other software, see [Importing an existing key](#Importing-an-existing-key) below instead.
3. Under "Identity", pick the account to use. "Key expiry" defaults to 3 years; during the last six months the account settings show an expiry notice, and you can extend it then. Leave the key type under the advanced settings at its default.
4. Click "Generate key", then "Confirm" in the confirmation dialog, and wait for "OpenPGP Key created successfully!" (the new key is set as this account's key automatically).
5. In the key list, this key's entry has a "Publish" button next to "Publishing the public key on a keyserver allows others to discover it." Do not click it yet. It uploads your public key, together with your email address, to a public keyserver where anyone can look it up by your address. Give the journalist your key by attaching it to a message or exporting it to a file instead.

### Primary Password

Thunderbird protects your private key with an automatically generated password, and that password is itself protected only by the Primary Password. Without a Primary Password, anyone who gets hold of your whole Thunderbird profile folder can extract the private key.

Go to "Settings → Privacy & Security → Passwords", tick "Use Primary Password", and choose a long passphrase (the [passphrase generator](../utils/passphrase.md) can draw six or more words for you). Thunderbird then asks for it once each session, and it also protects the email account passwords Thunderbird remembers.

### The other person's key and fingerprint

A journalist's public key usually comes as an `.asc` file, or as a block of text on a web page that starts with `-----BEGIN PGP PUBLIC KEY BLOCK-----` and ends with `-----END PGP PUBLIC KEY BLOCK-----`. The community's key on the [Stay informed](https://anoni.net/en/contact/#pgp){target="_blank"} page, under "PGP public key", is such a block.

1. Open the "End-to-end Encryption" page and click "OpenPGP Key Manager" below the key list.
2. For an `.asc` file, choose "Import Public Key(s) From File" from the "File" menu and select the file. For a block of text, copy all of it, from the `BEGIN` line to the `END` line, choose "Import Key(s) From Clipboard" from the "Edit" menu, and confirm the "Do you want to import some key(s) from clipboard?" dialog.
3. The dialog lists the key ID, fingerprint and User ID. Leave the acceptance option at its default, "Not accepted (undecided)", until you have compared the fingerprint, and click "Import".
4. Click "View Details and manage key acceptance" and compare the fingerprint group by group on the key properties screen.
5. If it matches, select "Yes, I’ve verified in person this key has the correct fingerprint." on the "Your Acceptance" tab.

The fingerprint you compare against has to come from a separate source. Journalists usually list it on their outlet's contact page, a personal website or a social media bio; the community's fingerprint is on the Stay informed page. If all you have is the key file and no published fingerprint, ask the person to read it out over the phone or on Signal. If the fingerprints do not match, do not accept the key; check with the person first.

If you have not accepted the key in its properties, the recipient turns yellow when you write to them, and a bar at the bottom says the key problem must be resolved before encrypting. Clicking "Resolve…" there opens the OpenPGP Key Assistant, and clicking "Accept" in it also lets you encrypt, but only at the level "Yes, but I have not verified that it is the correct key.", and signed mail from that person will carry a yellow warning. Once you have compared the fingerprint, go back to the key properties and pick the last option.

### Sending encrypted mail

Once the other person's key is accepted, the compose window shows "OpenPGP end-to-end encryption is possible." at the bottom. Click "Encrypt" next to it, or "Encrypt" on the toolbar. Turning on encryption also turns on subject encryption and digital signing: the body, attachments and subject are encrypted, and the message is signed with your private key.

After sending, the subject appears as `...` in the "Sent" folder list; open the message to see the real subject. Thunderbird also encrypts each message to you, so being able to open it in Sent means encryption and sending both worked. Whether the recipient can open it is something only their reply can confirm.

By default Thunderbird attaches your public key to the headers of the mail you send (this is called Autocrypt, a way for mail clients to exchange keys), so the recipient can reply encrypted right away. The name and address on your key go along with it. To stop that, untick "Include this account’s public key in message headers (for Autocrypt compatibility)" under "Advanced encryption settings" near the bottom of the "End-to-end Encryption" page.

### Encrypted mail you receive

Thunderbird decrypts encrypted mail with your private key automatically when you open it. The right side of the message header shows "OpenPGP" with lock and signature icons; clicking it opens the Message Security panel, which lists whether the message is encrypted, whether it is signed, and whether the signing key has been verified.

"Good Digital Signature" with no yellow warning means the message was signed by the key whose fingerprint you verified. "No Digital Signature" means that although the content is encrypted, there is no way to confirm the other person sent it. Anyone can encrypt a message to you with your public key, so if a message asks you to click a link, transfer money or hand over information, check with the person through another channel first.

### Backing up your private key and revocation certificate

On the "End-to-end Encryption" page, expand your key and click "More":

- "Backup Secret Key To File": choose where to save it, then set a "Secret Key backup password" and enter it again. Keep it separate from the Primary Password; if you forget it, the backup cannot be restored.
- "Export Public Key To File": produces the public key file you can give to others. This is the file to send the journalist. Never hand anyone the private key backup.

A revocation certificate is a small file that declares your key void if the private key is lost or compromised. Thunderbird saves one in the profile folder automatically when it creates the key, without telling you. To keep a separate copy, open the "OpenPGP Key Manager", select your own key in the list, and choose "Save Revocation Certificate To File" from the "File" menu.

Keep the private key backup and the revocation certificate somewhere other than this computer, such as an encrypted USB drive or as attachments in a password manager, and store the two apart. If the computer is lost or breaks, these are what let you restore the key and tell others to stop using it.

### Importing an existing key

If you already created a key in other software, such as Kleopatra or GnuPG, export the private key as an `.asc` file and import it into Thunderbird:

1. On the "End-to-end Encryption" page, click "Add Key…", choose "Import an existing OpenPGP Key", then click "Select File to Import…".
2. Check that the key listed is the one you mean to import, leave "Treat this key as a Personal Key" ticked, and click "Continue".
3. Enter the key's existing passphrase. Keys created with Kleopatra or GnuPG trigger a notice that "Some of the imported secret keys advertise an unsupported feature"; click "OK" to continue.
4. When "OpenPGP Keys successfully imported!" appears, go back to the "End-to-end Encryption" page and select the key you just imported (Thunderbird does not switch to it automatically).

The key's User ID must contain the account's email address for the key to be selectable for that account. A key with only a name and no address can be imported, but it cannot be selected in the account settings.

## Proton Mail setup

[Proton Mail](https://proton.me/mail){target="_blank"} creates a PGP key for every account automatically, and mail between Proton users is encrypted without any setup. To exchange encrypted mail with PGP users outside Proton, two things need to be done in the web app; the official steps are in [How to use PGP](https://proton.me/support/how-to-use-pgp){target="_blank"}.

- Giving the other person your public key: it is under "Settings → All settings → Encryption and keys" and can be exported to a file ([official guide](https://proton.me/support/download-public-private-key){target="_blank"}). You can also turn on "Attach Public Key" from the "⋯" menu at the bottom left of the compose window so it is attached when you send.
- Adding the other person's public key: go to "Contacts", select the person, click the email settings icon, open "Show advanced PGP settings", and upload their key file under "Public Keys". Encryption for that contact can only be turned on after that, and an expired key cannot turn it on. If a signed message from them arrives with their key attached, you can also click "Trust key" on the message.

After uploading, the key list under the advanced PGP settings has a "Fingerprint" column; compare it with the fingerprint the other person published before turning on encryption. The menu names above come from Proton's English help pages and the web app's source code.

## On a phone

The most workable option on a phone today is the Proton Mail app. Proton manages the keys, and the app uses the same keys as the web app. Proton's help pages only describe adding an outside contact's key in the web app, so set that up on a computer first.

Thunderbird for Android handles PGP through a separate app, [OpenKeychain](https://github.com/open-keychain/open-keychain){target="_blank"}, but OpenKeychain no longer gets new features and only receives security fixes. On the [Thunderbird for iOS roadmap](https://roadmaps.thunderbird.net/en-US/ios){target="_blank"}, OpenPGP is planned for 2027.

## If your private key is lost or compromised

If the private key is lost and there is no backup, mail encrypted to it can never be opened again. All you can do is create a new key and give the new public key to your contacts.

If the private key may have leaked (a lost or seized computer, or a malware infection), revoke it as soon as possible. On the original computer, expand the key on the "End-to-end Encryption" page and click "Revoke Key" in the "More" menu. On a different computer, first import your public key, then choose "Import Revocation(s) From File" from the key manager's "File" menu and import the revocation certificate you saved. After revoking, give the public key to your contacts again, and if you published it, publish it again, so others know to stop encrypting to it.

After revocation you can still use the private key to open old mail, but mail that has already been taken cannot be recalled. Then create a new key and check the computer following [Preventing and handling malware](./malware.md).

## What PGP does not protect

PGP encrypts only the content of a message; the [metadata](../basics/metadata.md) of the email stays in plaintext:

- The sender, recipients and time of sending are visible to mail servers and anyone watching the network. Thunderbird encrypts the subject by default; other mail clients may not.
- Ciphertext sent by Thunderbird contains the key ID of every recipient, so anyone holding the ciphertext can work out who it was encrypted to.
- Someone who keeps the ciphertext and later obtains your private key can decrypt it. PGP has no forward secrecy (using a fresh temporary key per conversation, so one leaked key does not expose past content); messengers such as Signal do.

When you do not want third parties to know who you are in contact with, email is the wrong tool. Consider [Signal](./signal-guide.md), or a channel such as SecureDrop (an anonymous submission system run by news outlets and organisations) if the other side offers one (see [Digital preparation for insider whistleblowers](../scenarios/whistleblower.md)). Files for the community should not go in an email either; follow [Sending Us Sensitive Material](https://anoni.net/en/join/upload-sensitive/){target="_blank"} and upload them through the community's self-hosted Send.

## Related reading

- [What is age?](./what-is-age.md): a file-only encryption format with no options, and how it differs from PGP
- [Metadata, and why it matters](../basics/metadata.md): the records encrypted email still leaves
- [The Scope of End-to-End Encryption](../basics/e2ee.md): what encryption solves in transit and at rest
- [Secure messaging compared](./messaging-comparison.md): options when you do not want an email trail
