---
title: The Scope of End-to-End Encryption
description: What transport encryption, end-to-end encryption, and encryption at rest each protect against, and the parts that sit outside encryption altogether, from backups and metadata to phone-number registration and safety numbers.
icon: material/key-chain-variant
---

# :material-key-chain-variant: The Scope of End-to-End Encryption

An app that says "encrypted" may still let the provider read your messages. There are several kinds of encryption, and the difference is who holds the keys. If the provider holds them, the provider can decrypt the content. If only your device and the other person's device hold them, the provider handles nothing but unreadable data. End-to-end encryption (E2EE) is the second kind. It protects message content, and leaves backups, records of who talks to whom, and account identity to be dealt with separately.

## Boundaries of the three kinds of encryption

| Kind | Protects against | Does not protect against | Common examples |
|---|---|---|---|
| Transport encryption | People along the connection, such as others on the same Wi-Fi or your internet provider | The service itself, since the data is decrypted on arrival at the server | HTTPS in the address bar, LINE groups above 50 members, cloud AI services |
| End-to-end encryption | People along the connection, and the provider | Someone who gets into either device, and metadata | Signal, one-to-one chats on LINE |
| Encryption at rest | Someone who steals the disk or the server | Whoever holds the key, including the provider when it manages the key | Device encryption on phones and computers, typical cloud drives |

### Transport encryption

HTTPS in the browser's address bar is transport encryption (TLS), covering the stretch between your device and the server. Others on the same café Wi-Fi, or your internet provider, can see which site you connect to but not the content. Once the data reaches the server it is decrypted, and the provider can read it, keep it, and hand it over in response to a legal request. Cloud AI services follow the same model, since the service has to read your input to respond (see [using AI at work without leaking data](../tools/ai-privacy.md)).

### End-to-end encryption

The message is encrypted on your device and only the recipient's device can decrypt it. The server in between only relays it and has no key, so a provider served with a request for content has none to give. Protection ends at the two devices: if a phone is taken and unlocked, the conversation history is readable.

### Encryption at rest

Device encryption on phones and computers protects the files on a device that is lost or stolen (how to turn it on is in [device encryption and data erasure](../tools/device-encryption.md)). Most cloud drives also encrypt stored files, but the provider holds the key and can still read them. To keep the provider out as well, use an end-to-end encrypted service such as [CryptPad](../tools/what-is-cryptpad.md), or encrypt files on your own device with a tool like [age](../tools/what-is-age.md) before uploading.

## Shared keys between two devices

Two people who can only talk through a server need to agree on a key the server never learns, and the usual analogy is mixing paint. Both start from the same public base colour, each mixes in a secret colour only they know, and each sends the mixture to the other. Each then adds their own secret to what they received. Both end with the same colour, while anyone relaying the mixtures cannot work backwards to the secrets in any reasonable time. The mathematics behind this is Diffie-Hellman key exchange.

Tools like Signal also change keys with every message, so a key stolen today does not decrypt yesterday's messages. That property is forward secrecy. The Double Ratchet, group encryption, and a comparison of the main protocols are covered in [end-to-end encryption protocols](https://anoni.net/en/articles/e2ee-protocols/){target="_blank"} on the community site.

Someone could record an encrypted conversation today and, once a large quantum computer exists, work out the key that was agreed at the time. This risk is called "harvest now, decrypt later." Signal has added post-quantum algorithms when a conversation is set up since 2023, and since October 2025 the key changes during a conversation are protected too. The major browsers already use a hybrid post-quantum key exchange by default when the website supports it. Both arrive with ordinary software updates, so keeping your apps updated is enough. Matrix encryption has no post-quantum mechanism as of December 2026. The late-2026 news about "AI breaking encryption" concerns theoretical research, and nothing public shows a practical break of any encryption in use today (see [post-quantum cryptography](https://anoni.net/en/articles/post-quantum/#lattice-2026){target="_blank"} on the community site).

## Metadata outside the encryption

End-to-end encryption protects message content. Who messaged whom, when, how often, and from which IP address is metadata, and it still passes through the server. The pattern of contacts alone can reconstruct someone's social network and daily routine (see [metadata, and why it matters](./metadata.md)). Signal's Sealed Sender hides the sender of an individual message, while the account's own metadata stays on the server. On LINE, all of it passes through the servers. SimpleX and Session are designed to reduce what the server side holds, with trade-offs covered in [secure messaging compared](../tools/messaging-comparison.md).

## Multi-device and backup trade-offs

When a phone, tablet, and computer all need the same conversation, or old messages need to come along to a new phone, keys have to leave the original device. There are three common approaches:

- **Linked devices** (Signal, WhatsApp): each device has its own keys, and a new device joins by scanning a QR code on the primary. This is the strongest on privacy. When you link a device in Signal, you can choose to transfer past messages and the last 45 days of media[^signal-link], so if someone tricks you into linking their device, your past conversations can leak too
- **End-to-end encrypted cloud backup** (Signal, WhatsApp): message history is encrypted under a password or key that only you hold and stored in the cloud. You have to turn it on in both. Until you do, WhatsApp backups on Google or iCloud are not end-to-end encrypted[^whatsapp-backup]. If you lose the key you cannot restore the backup, and anyone who gets the key can open it
- **One long-term key shared across all devices** (some enterprise messaging platforms): sync is simplest, and one stolen device exposes every conversation

Telegram's ordinary chats, groups, and channels are stored on Telegram's servers and are not end-to-end encrypted. Only secret chats are. They stay on the two devices involved and do not move to a new phone[^telegram].

Signal introduced encrypted backups (Secure Backups) in September 2025, first in the Android beta; by the time the iOS version shipped in September 2026 they were available on every platform[^1]. The backup is unlocked by a 64-character recovery key generated on your device. Signal's servers never receive it, so Signal cannot recover it for you if it is lost. Anyone who gets the key can read the backup and take over the account[^ic3]. For how to store it, and what to do if it leaks, see [Signal settings and group management](../tools/signal-guide.md#fake-support). The free tier covers all text messages and the last 45 days of media, and older media needs a paid plan. Since September 2026, backups kept on your own device can also be restored across Android, iPhone, and computers[^signal-backup].

## Advanced Data Protection for iCloud

Much of what is on an iPhone also syncs to iCloud. By default iCloud uses Standard Data Protection: data is encrypted in transit and at rest, but Apple holds the keys for most of it, which is what lets Apple restore your data on a new phone or after a forgotten password, and also what lets it hand data over when legally required. Fifteen categories, including Health data and passwords in iCloud Keychain, are end-to-end encrypted even under Standard Data Protection[^apple-icloud].

Under Standard Data Protection, iCloud Backup is not end-to-end encrypted. Backups include Messages, so even though iMessage itself is end-to-end encrypted, Apple can read conversations stored in an iCloud backup[^ssd-icloud]. If the other person uses standard iCloud Backup, your conversation is in their backup too, and turning on Advanced Data Protection yourself does not change that.

Turning on Advanced Data Protection raises the end-to-end encrypted categories to 25, including iCloud Backup (device and Messages backups), iCloud Drive, Photos, and Notes, with keys held only on your trusted devices[^apple-icloud]. Still not end-to-end encrypted: iCloud Mail, Contacts, and Calendars, which must work with other systems' standards[^apple-icloud]; iWork collaboration, Shared Albums in Photos, and anything shared with "anyone with the link"[^apple-adp]; and some metadata about backups, iCloud Drive files, photos, and notes, which Apple still keeps[^ssd-icloud].

The trade-off is that Apple can no longer help you recover that data. Before you can turn it on, you must set up at least one recovery contact, a trusted person who can give you a code but cannot see your data, or a recovery key, and update all your Apple devices[^apple-adp]. On iPhone, go to Settings > your name > iCloud > Advanced Data Protection > Turn on Advanced Data Protection. On a Mac, go to System Settings > your name > iCloud > Advanced Data Protection > Turn On. Turning it on for one device turns it on for the whole account, and you can turn it off at any time. Managed Apple Accounts and child accounts are not eligible[^apple-adp]. Since February 2025, UK users who had not already turned it on can no longer do so[^apple-uk], which EFF describes as Apple's response to the UK government's demand for a backdoor[^ssd-icloud].

This section is adapted from EFF Surveillance Self-Defense's [How to: Encrypt Your iPhone](https://ssd.eff.org/module/how-encrypt-your-iphone){target="_blank"} (last reviewed 2025-02-25, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/){target="_blank"}), with data categories and steps updated against Apple's 2026 documentation. anoni.net is responsible for any differences from the original, and this section does not represent EFF's views.

## LINE, WhatsApp, WeChat, and Signal across the region { #what-this-looks-like-across-the-region }

Messaging in this region concentrates in a small number of applications, and which one dominates changes the question.

Taiwan and Japan run on LINE. Letter Sealing, LINE's end-to-end encryption, launched as an option in 2015, extended to groups in 2016, and has been on by default on the main clients since that year, with the option to turn it off removed in 2021[^2]. Text and media are covered in one-to-one chats and in groups of up to 50, and so are one-to-one voice and video calls. In the following cases there is only transport encryption, and LINE's servers can read the content[^2]:

- Groups above 50 members
- Chats an official account or bot has joined, from the moment it joins
- Group voice calls, group video calls, and LINE Meeting
- OpenChat, photos and videos in albums, Notes, and LINE AI

Messages in a cloud backup made through Apple or Google are not end-to-end encrypted either[^2]. With URL previews on, links are sent to LINE's servers. You can turn previews off in the settings.

The LINE client is not open source, key management cannot be independently audited, and metadata passes through the servers regardless.

Hong Kong runs on WhatsApp. Since the National Security Law, records on messaging and social platforms have become evidence in national security and sedition cases[^hk], so the threat model there is national security surveillance rather than ordinary legal process. Mainland China runs on WeChat, which has no end-to-end encryption and operates under real-name registration, which puts it in a different category from everything else on this page.

Across the dominant platforms, the gaps concentrate in group encryption and metadata. We, a community based in Taiwan, suggest two paths:

- **Signal** for one-to-one and small groups, where the experience is close enough to mainstream messaging that the barrier is low
- **Matrix**, open source, federated, and self-hostable, for group and community discussion, including the homeserver anoni.net operates

In sensitive settings the two paths diverge further, which [journalists and source protection](../scenarios/journalist.md), [activists and protest digital safety](../scenarios/activist.md), and [digital safety for survivors of domestic violence](../scenarios/domestic-violence.md) each take up.

## Phone numbers and number-free registration on Signal

Signal accounts have long been tied to a phone number. Buying a SIM in Taiwan, Hong Kong, Macau, or mainland China requires real-name registration, so however strong the message encryption, the account still leads back to a named person through the carrier's records. Since 2024 Signal has offered usernames: contacts can exchange usernames instead of numbers, and you can set your number so nobody can see it, while Signal's servers still store the number bound to every account[^3].

In September 2026 Signal's Android beta opened a way to register without a phone number, called Signal Login, for a one-time fee (US$2.99 on the support page), paid for now only through Google Play[^4]. Zero-knowledge credentials separate the payment from the account, so Signal cannot match an account to the purchase that created it, but the payment date stays attached to the account and Google keeps a record of the purchase. Registering with a phone number remains free and remains the main route, and Signal has not said when the stable releases will sell it. On iOS, the December 2026 beta can sign in to an existing account but cannot buy one yet. How to choose for your threat model is covered in [registering without a phone number](../tools/signal-guide.md#Registering-without-a-phone-number) in the Signal guide.

## Safety number checks

End-to-end encryption guarantees that only the two ends can decrypt a message, on the assumption that the other end really is the person you think. Signal gives each conversation a safety number. On the contact's profile, open "View safety number", then scan each other's QR codes in person or compare the digits over a separate channel you trust[^5].

A safety number change notice means the contact's key has changed. That may be a new phone or a reinstall, or it may be someone else taking over the account. Stop, confirm through another channel, and only then carry on with anything sensitive.

In August 2026 Signal added automatic key verification, in which the app and third-party auditors check that a contact's public key is consistent across the whole system, without arranging to meet[^6]. It works only when you have the contact's phone number, so contacts you know only by username still need the safety number check.

## Related reading

- [Secure messaging compared](../tools/messaging-comparison.md): identity, metadata, and group design across Signal, SimpleX, Session, Briar, and Matrix
- [Signal settings and group management](../tools/signal-guide.md): Registration Lock, usernames, disappearing messages, and running large groups
- [Metadata, and why it matters](./metadata.md): the contact patterns encryption leaves exposed
- [Device encryption and data erasure](../tools/device-encryption.md): full-disk encryption on computers and phones, and wiping a device before selling it
- [What is an anonymity network?](https://anoni.net/en/about/anonymity-network/){target="_blank"}: a separate layer that hides where a connection comes from
- [End-to-end encryption protocols](https://anoni.net/en/articles/e2ee-protocols/){target="_blank"}: the Double Ratchet, Sender Keys, MLS, and four protocols compared
- [Post-quantum cryptography](https://anoni.net/en/articles/post-quantum/){target="_blank"}: the quantum threat to current encryption and the migration timeline
- [Zero-knowledge identity and payments](https://anoni.net/en/articles/zk-identity-payments/){target="_blank"}: proving identity or payment without revealing anything else
- [Journalists and source protection](../scenarios/journalist.md) and [activists and protest digital safety](../scenarios/activist.md): encrypted messaging in practice
- [Localization and translation](https://anoni.net/en/join/i18n/){target="_blank"}: you are welcome to join the docs site's translation work

[^1]: [Introducing Signal Secure Backups](https://signal.org/blog/introducing-secure-backups/){target="_blank"}, Signal
[^2]: [LINE Encryption Report](https://www.lycorp.co.jp/en/privacy-security/security/transparency/encryption-report/2025/){target="_blank"}, LY Corporation
[^3]: [Keep your phone number private with Signal usernames](https://signal.org/blog/phone-number-privacy-usernames/){target="_blank"}, Signal
[^4]: [Phone Numberless Registration for Android](https://support.signal.org/hc/en-us/articles/11197884108826-Phone-Numberless-Registration-for-Android){target="_blank"}, Signal Support
[^5]: [What is a safety number and why do I see that it changed?](https://support.signal.org/hc/en-us/articles/360007060632-What-is-a-safety-number-and-why-do-I-see-that-it-changed){target="_blank"}, Signal Support
[^6]: [Introducing Automatic Key Verification](https://signal.org/blog/automatic-key-verification/){target="_blank"}, Signal
[^hk]: On surveillance and speech prosecutions after Hong Kong's National Security Law, see [Internet censorship in Hong Kong](https://hongkongfp.com/2024/10/12/internet-censorship-in-hong-kong/){target="_blank"}, Hong Kong Free Press, and [Hong Kong: New Security Law a Full-Scale Assault on Rights](https://www.hrw.org/news/2024/03/19/hong-kong-new-security-law-full-scale-assault-rights){target="_blank"}, Human Rights Watch.
[^apple-icloud]: [iCloud data security overview](https://support.apple.com/en-us/102651){target="_blank"} - Apple Support, 2026-01-05.
[^apple-adp]: [How to turn on Advanced Data Protection for iCloud](https://support.apple.com/en-us/108756){target="_blank"} - Apple Support, 2026-04-17.
[^ssd-icloud]: [How to: Encrypt Your iPhone](https://ssd.eff.org/module/how-encrypt-your-iphone){target="_blank"} - EFF Surveillance Self-Defense, last reviewed 2025-02-25.
[^apple-uk]: [Apple can no longer offer Advanced Data Protection in the United Kingdom to new users](https://support.apple.com/en-gb/122234){target="_blank"} - Apple Support (UK), 2025-09-23.
[^signal-link]: [A Synchronized Start for Linked Devices](https://signal.org/blog/a-synchronized-start-for-linked-devices/){target="_blank"} - Signal Blog, 2025-01-27.
[^signal-backup]: [Back to Backups: A Year in Review](https://signal.org/blog/backup-improvements/){target="_blank"} - Signal Blog, 2026-09-28.
[^ic3]: [Russian Intelligence Services Continue to Target Commercial Messaging Applications](https://www.ic3.gov/PSA/2026/PSA260626){target="_blank"} - FBI and CISA, 2026-06-26.
[^whatsapp-backup]: [End-to-End Encrypted Backups on WhatsApp](https://about.fb.com/news/2021/10/end-to-end-encrypted-backups-on-whatsapp/){target="_blank"} - Meta, October 2021 announcement, which describes the feature as optional.
[^telegram]: [FAQ](https://telegram.org/faq){target="_blank"} - Telegram, checked December 2026.
