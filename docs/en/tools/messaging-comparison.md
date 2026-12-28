---
title: Secure messaging compared
description: Signal, SimpleX, Session, Briar, and Matrix against a threat-model checklist, with the regional catch that phone-number registration ties to a legal identity under real-name SIM laws.
icon: material/message-lock-outline
---

# :material-message-lock-outline: Secure messaging compared

"End-to-end encrypted" is printed on the box of LINE, Telegram, WhatsApp, Signal, SimpleX, Session, Briar, and Matrix, and it means something different on each. The label answers one question (can an intermediary read the content?) and stays silent on the ones that decide whether a tool fits your situation: what the operator must learn about you to let you register, whether it can see who you talk to, whether encryption is on by default or an opt-in mode, and whether anything keeps working when the network is cut.

This page compares the tools against a threat-model checklist rather than a feature beauty-contest. We don't try to crown a winner. We line up what each tool exposes and what it protects, so you can match it to what *your* task needs to keep secret. For the underlying vocabulary, [anonymity, privacy, pseudonymity, and confidentiality](../basics/anonymity-vs-privacy.md) draws the lines this page assumes, and [metadata](../basics/metadata.md) explains why "who talks to whom" can matter more than message content.

!!! info "Why this page exists"

    No authoritative organization publishes a neutral cross-tool comparison aimed at this region. [Privacy Guides](https://www.privacyguides.org/en/real-time-communication/){target="_blank"} maintains the canonical recommendation list and does the per-tool depth far better than we could, but it doesn't run a head-to-head against a single checklist, and it deliberately excludes tools like Session. EFF's curriculum is concept-only. And none of it reaches readers in Southeast Asian languages. anoni.net is a volunteer community in the Sinophone Asia-Pacific; this page is the comparison that's missing, written for readers across the region who use English as a working language. For *which tool to install*, the depth links at the end send you back to Privacy Guides.

## The checklist that actually matters

Before the table, here is what each column is asking and why it changes your risk.

- **Identifier to register**: A phone number, an email, a random ID, or nothing at all. This is the column that decides whether the tool is an *anonymity* tool or only a *confidentiality* tool. Read the regional note below before you skip it.
- **Metadata exposure**: Whether the operator can see who-talks-to-whom, when, and how often. Strong content encryption with weak metadata protection still hands an adversary your social graph. This is the [metadata](../basics/metadata.md) problem.
- **E2EE by default**: Whether end-to-end encryption is always on, or a mode you have to switch into per chat. An opt-in scheme that most users never enable protects almost no one.
- **Forward secrecy**: Whether a compromised key exposes only a narrow window of past messages or the whole history. Modern protocols rotate keys constantly so that yesterday's stolen key can't decrypt last month's messages.
- **Network and censorship resistance**: Whether it runs over Tor, survives a network shutdown peer-to-peer (like Briar over Bluetooth), and how easily a national firewall can block it.
- **Centralization**: One operator, a federation of independent servers, a decentralized routing network, or no server at all. This decides who can be subpoenaed and who can pull the plug.
- **Multi-device and disappearing messages**: Practical hygiene: can you read on a laptop and a phone, and can messages auto-delete on a timer.

## At a glance

| Tool | Registration identifier | Metadata exposure | E2EE default | Forward secrecy | Tor / offline / blockable | Structure | Multi-device | Disappearing msgs |
|---|---|---|---|---|---|---|---|---|
| **Signal** | Phone number (username optional for contact)[^1] | Minimized: sealed sender, private contact discovery; server still sees the account exists | Yes | Yes (Double Ratchet) | No native Tor; central endpoints are blockable | Centralized (one operator) | Yes (linked devices) | Yes |
| **SimpleX** | None at all, not even a random ID[^2] | Designed away: per-connection queue IDs, no user profile on any server | Yes | Yes | Tor-capable; HTTPS relays usually pass; self-hostable | Decentralized relays, no accounts | Limited (desktop connects to your phone on the same network) | Yes |
| **Session** | Random account ID (no phone/email) | Onion-routed over the Session Network; no central operator sees the graph[^3] | Yes | No. Protocol V2 will restore it but is still in development[^4] | Routes over its own onion network; higher latency; relays blockable | Decentralized (Session Network) | Limited | Yes |
| **Briar** | On-device keypair (no account) | No central server to expose anything[^5] | Yes | Yes | Tor when online; Bluetooth / Wi-Fi to nearby devices offline; Tor reachability is the choke point | Peer-to-peer, no server | No (one device = one identity) | Limited |
| **Matrix / Element** | Username on a homeserver (email optional) | Visible to participating homeservers: who's in a room, timestamps, message sizes[^6] | On by default for direct messages and invite-only rooms in Element[^matrix-default]; public rooms usually not | Yes when encrypted (Megolm) | Reachable over Tor; homeservers are blockable; self-hostable | Federated (many homeservers) | Yes | Yes |
| *(baseline)* **WhatsApp** | Phone number | Broad: collects when, how often, and how long you interact, and shares information with other Meta companies[^whatsapp] | Yes (Signal Protocol) | Yes | No native Tor; blockable | Centralized (Meta) | Yes | Yes |
| *(baseline)* **Telegram** | Phone number | Broad: server sees everything outside Secret Chats | No (only Secret Chats and voice/video calls) | In Secret Chats only | No native Tor; blockable | Centralized | Yes (not for Secret Chats) | Yes |
| *(baseline)* **Threema** | Random Threema ID (no phone/email)[^7] | Minimized; Swiss jurisdiction | Yes | Yes | No native Tor; blockable | Centralized (paid) | Yes | Yes |

The baseline rows are there because most readers already use them. Their "E2EE default" entry describes message content only; it never implies the metadata layer is protected. Telegram's "no" is the important correction: ordinary chats, groups, and channels are not end-to-end encrypted, only the manually-enabled one-to-one Secret Chat is.

<figure markdown="span">
    <img class="diagram-tall" src="https://assets.anoni.net/diagrams/messaging-landscape-v4.en.svg"
        alt="A scatter plot. The horizontal axis is how identity is bound, from a phone number on the left to no lookupable identity on the right. The vertical axis is where metadata sits, from a central server seeing everything at the bottom to no central server to look at, at the top. LINE, Telegram, and WhatsApp, the comparison group, sit in the lower left. Signal sits higher because of its metadata-minimising design, and still to the left because identity is tied to a phone number. Matrix sits centre-low, since every homeserver in a room can see the traffic. Session, SimpleX, and Briar sit in the upper right, with no phone binding and no central server holding who talks to whom. Positions are relative rather than measured.">
    <figcaption>Where the eight tools land on identity binding and metadata</figcaption>
</figure>

The table above lists the value in each column. Plotting two of those columns as axes shows something else: the comparison group clusters in the lower left, while the upper right group has unpicked both identity and metadata. Signal sits high and to the left, with the leanest metadata design on the main list and an identity still tied to a phone number. Positions are relative rather than measured.

## The regional point that reorders the table

In much of the Asia-Pacific, registering a SIM ties the phone number to a legal identity. Mandatory real-name SIM registration is in force across the region, including Thailand, Vietnam, Indonesia, Malaysia, and the Philippines under its 2022 SIM Registration Act[^8]. Mainland China binds phone numbers and national ID to most online accounts as a matter of course.

The consequence is direct: **a tool that registers you by phone number is anchored to your real identity, no matter how strong its encryption is.** Signal, WhatsApp, Telegram, and LINE all sit on a phone number. Their content encryption can be excellent and they are still not anonymity tools, because the account *is* a legal identity in these jurisdictions. Signal's 2024 username feature lets you exchange contacts without revealing the number to the other party, but registration still passes through phone verification, so the link exists at the operator and the carrier even if it's hidden from your contacts[^1].

This is the same trap as mistaking *confidential* for *anonymous*, explained in [anonymity, privacy, pseudonymity, and confidentiality](../basics/anonymity-vs-privacy.md). If your threat model includes the carrier, the state, or anyone who can compel either, the identifier column outranks every other column. That is what moves SimpleX, Session, Briar, and Threema into a different category from the phone-anchored tools: they let you register without ever presenting a number that resolves to your name.

Hong Kong is a concrete instance of exactly this shift. WhatsApp, not LINE, is the territory's default everyday app, phone-anchored and visible across Meta's graph. During the 2019 protests, organizers moved en masse to Telegram and Signal specifically to get away from that default. Since the 2020 National Security Law, messaging activity and social-platform records have been used as evidence in national-security and sedition cases[^10], which is the same logic as the regional SIM-registration point above playing out in practice: once the state is the adversary, what a tool's operator and carrier can be compelled to hand over matters more than the label on the box.

## The trade-offs, tool by tool

### Signal

[Signal](https://signal.org/){target="_blank"} is the consensus default for everyday encrypted messaging: a mature protocol, mainstream usability, and metadata minimized by design through sealed sender and private contact discovery. One-to-one chats use the Double Ratchet (a fresh key per message); groups use Sender Keys. The catch is the one above. Registration runs on a phone number, and the optional username changes only what your *contacts* see, not what the operator and carrier know[^1]. Use Signal where confidentiality is the goal and the phone-number anchor is acceptable: a long-term work channel, a first contact with a journalist who can take your username instead of your number.

For Registration Lock, usernames, disappearing messages, and group settings, see [Signal settings and group management](./signal-guide.md).

### SimpleX

[SimpleX Chat](https://simplex.chat/){target="_blank"} makes the most aggressive identifier choice on the list: there is no user identifier at all, not even a random one[^2]. Instead of accounts, it uses temporary per-connection message queues, each with its own disposable address, rotated over time. The relay sees a message arriving for a queue and nothing about who owns it. You add a contact by exchanging an invitation link or QR code, which is exactly the property the [LGBTQ+ guide](../scenarios/lgbtq.md) leans on when neither party wants to hand over a phone number. The cost is a learning curve (people raised on contact lists find "no account" disorienting), a smaller user base, and limited multi-device use: one identity cannot run on two phones at once, and the desktop app connects only while it is on the same network as your phone[^simplex-faq]. If you forget the database passphrase, your messages are gone. An external audit published in November 2026 led to fixes for several high-severity issues, and SimpleX asks everyone to update to 7.1.4 or later[^simplex-audit].

### Session

[Session](https://getsession.org/){target="_blank"} drops the phone number for a random account ID and routes traffic over its own onion network. It originally ran on the Oxen Service Node Network and migrated to the renamed Session Network in May 2025, with the project moving to a Swiss jurisdiction in late 2024[^3]. The current release has no forward secrecy, so if a device's keys leak, old messages that someone intercepted and kept may be decrypted. Protocol V2, announced in December 2025, will add forward secrecy and post-quantum protection, but as of October 2026 it was still being integrated into the apps[^4]. Restoring from your recovery password brings back only the last 14 days of messages. Session paused development in April 2026 when funds ran short, resumed with a smaller team in June, and joined the Interfold ecosystem in December[^session-2026], so check that it is still getting updates before you adopt it. It buys you no-phone-number registration without SimpleX's mental model, at the price of higher message latency from multi-hop routing and weaker group features. Note that Privacy Guides deliberately does not recommend Session; if that matters to your trust model, weigh it.

### Briar

[Briar](https://briarproject.org/){target="_blank"} takes a different road entirely: no server exists. Identity is a keypair on the device, and messages sync directly between devices over Tor when online, or over Bluetooth and Wi-Fi when the internet is down[^5]. Working offline is the whole point. During a regional shutdown or a deliberate network cut, Briar still passes messages between nearby devices, within Bluetooth and Wi-Fi range. The trade-offs are steep for daily use: one device is one identity, with no backup or export, so losing the phone, uninstalling the app, or forgetting the password loses the account[^briar-manual]. Both people have to be online or in range at the same time, unless you run Briar Mailbox on a spare Android device to receive messages for you. There are Android and desktop versions, and the download page lists none for iPhone. Since July 2026 Briar has been in maintenance mode, with only essential security updates and bug fixes[^briar-status]. Treat it as field backup for protest and shutdown scenarios, not as your main channel. Its peer-to-peer cousin Bridgefy is best avoided after researchers found serious flaws in its encryption design[^9].

### Matrix / Element

[Matrix](https://matrix.org/){target="_blank"} is a federated open protocol, most often used through the [Element](https://element.io/){target="_blank"} client, structured like email: everyone has a homeserver, and homeservers talk to each other. That federation is its strength for community work, because no single operator can pull the plug, and it's the reason anoni.net runs its own homeserver for collaboration. The trade-offs sit in two places. Encryption is set per room. Element turns it on by default for direct messages and invite-only rooms[^matrix-default], other clients may differ, and a public room is typically unencrypted. And metadata stays visible to the participating homeservers: who joined which room, message timing, and message sizes are not hidden, even in encrypted rooms[^6]. The project is working on this (encrypted room metadata is an experimental feature), but as of now Matrix is the right tool for durable multi-party collaboration rather than for hiding who is talking to whom.

## Where each tool fits

- **Everyday confidentiality, phone-number anchor acceptable:** Signal. The default for most people, most of the time.
- **No identity exposure, even a random one:** SimpleX, where neither side wants to reveal a phone number and the connection itself should leave no account trail.
- **No phone number, simpler than SimpleX:** Session, if you can accept higher latency and the recommendation caveat.
- **Network is cut, you need to reach people physically nearby:** Briar, over Bluetooth or Wi-Fi.
- **Long-running multi-party collaboration across organizations:** Matrix / Element, accepting that homeservers see the metadata.

And the inverse, the mistakes this page is meant to prevent: don't treat a phone-anchored tool as anonymous under a real-name SIM regime, don't assume an opt-in encryption mode is on when you never switched it on, and don't read strong content encryption as protection for the social graph. Strong content encryption with exposed metadata is still confidentiality, not anonymity.

## Post-quantum protection

The quantum risk is "harvest now, decrypt later": encrypted messages recorded today could be decrypted once someone has the capability. Conversations that need to stay private for years belong in tools that already add post-quantum protection. The December 2026 "AI breaks encryption" stories and what each party has said are collected in [The "AI breaks encryption" rumours and the post-quantum response](https://anoni.net/en/articles/ai-encryption-rumours/){target="_blank"} on our community site.

| Tool | Post-quantum protection | Basis |
|---|---|---|
| **Signal** | Yes, both when a conversation starts and for ongoing key updates | PQXDH added in 2023, SPQR in 2025[^pq-signal] |
| **SimpleX** | Yes | Since v5.6, March 2024[^pq-simplex] |
| *(baseline)* **iMessage** | Yes (PQ3) | Since 2024[^pq-imessage] |
| **Matrix / Element** | Not yet | Discussion in the spec is still open[^pq-matrix] |
| *(baseline)* **LINE** | Not yet | The December 2025 whitepaper lists Curve25519 for messages and P-256 for calls, with no mention of post-quantum[^pq-line] |
| *(baseline)* **WhatsApp** | No official statement found | |
| *(baseline)* **Telegram** | No | Secret Chats use 2048-bit Diffie-Hellman; ordinary chats have no end-to-end encryption at all[^pq-telegram] |
| **Session** | Not yet, in development | Protocol V2 will use ML-KEM, and had not been released as of October 2026[^4] |
| **Briar** | Nothing found | |

There is no need to delete the tools you already use. Keep sensitive conversations that must stay private for years on Signal or SimpleX, and everyday chat where it is.

## Where to go from here

- [Privacy Guides — real-time communication](https://www.privacyguides.org/en/real-time-communication/){target="_blank"} — the canonical, regularly-updated tool recommendations; start here for *which one to install*.
- [Anonymity, privacy, pseudonymity, and confidentiality](../basics/anonymity-vs-privacy.md) — why a phone-anchored tool is confidential but not anonymous.
- [Metadata](../basics/metadata.md) — why "who talks to whom" is its own risk, independent of message content.
- [Threat modeling](../basics/threat-model.md) — work out which checklist column actually outranks the others for your situation.
- [Scenarios](../scenarios/index.md) — worked examples that put these choices to use for specific people.

[^1]: [Phone Number Privacy and Usernames](https://support.signal.org/hc/en-us/articles/6712070553754-Phone-Number-Privacy-and-Usernames){target="_blank"} — Signal Support. Usernames let you connect without sharing your number, but a phone number is still required to register.
[^2]: [SimpleX Chat: private and secure messenger without any user IDs](https://simplex.chat/){target="_blank"} — SimpleX. The network operates without user identifiers of any kind, using temporary per-connection message queues instead.
[^3]: [Migrating from the Oxen Network to Session Network](https://getsession.org/migrating-from-the-oxen-network-to-session-network){target="_blank"} — Session, on the May 2025 network migration; the project also moved to a Swiss jurisdiction in November 2024.
[^4]: [FAQ](https://getsession.org/faq){target="_blank"} and [Session Protocol v2 update](https://getsession.org/blog/session-protocol-v2-update){target="_blank"} — Session, the latter dated 2026-10-13.
[^5]: [How it works](https://briarproject.org/how-it-works/){target="_blank"} — Briar. Peer-to-peer with no central server; syncs over Tor online, and over Bluetooth or Wi-Fi when the internet is unavailable.
[^6]: [Hiding room metadata from servers](https://element.io/blog/hiding-room-metadata-from-servers/){target="_blank"} — Element. Room metadata such as membership, timestamps, and sizes remains visible to homeservers; encrypted state events are an experimental effort to address this.
[^7]: [Threema Private](https://threema.com/en/products/private){target="_blank"} — Threema. Can be used anonymously with a randomly generated Threema ID, without a phone number or email.
[^8]: [GSMA — Mandatory Registration of Prepaid SIM Cards](https://www.gsma.com/public-policy/wp-content/uploads/2021/08/GSMA-Mandatory-Registration-of-Prepaid-SIM-Cards-2021.pdf){target="_blank"} — GSMA, for the regional picture of identity-linked SIM registration.
[^9]: [Mesh Messaging in Large-scale Protests: Breaking Bridgefy](https://eprint.iacr.org/2021/214){target="_blank"} — IACR ePrint 2021/214.
[^10]: [Internet censorship in Hong Kong](https://hongkongfp.com/2024/10/12/internet-censorship-in-hong-kong/){target="_blank"} — Hong Kong Free Press; and [Hong Kong: New Security Law a Full-Scale Assault on Rights](https://www.hrw.org/news/2024/03/19/hong-kong-new-security-law-full-scale-assault-rights){target="_blank"} — Human Rights Watch, on surveillance and prosecutions since the 2020 National Security Law.
[^pq-signal]: [Signal Protocol and Post-Quantum Ratchets](https://signal.org/blog/spqr/){target="_blank"} — Signal
[^pq-simplex]: [SimpleX Chat v5.6 (beta): adding quantum resistance to Signal double ratchet algorithm](https://simplex.chat/blog/20240314-simplex-chat-v5-6-quantum-resistance-signal-double-ratchet-algorithm.html){target="_blank"} — SimpleX
[^pq-imessage]: [iMessage with PQ3: The new state of the art in quantum-secure messaging at scale](https://security.apple.com/blog/imessage-pq3/){target="_blank"} — Apple Security Research
[^pq-matrix]: [Quantum-resistant crypto (matrix-org/matrix-spec#975)](https://github.com/matrix-org/matrix-spec/issues/975){target="_blank"} — Matrix
[^pq-line]: [LINE Encryption Overview v2.2](https://www.lycorp.co.jp/en/privacy-security/line-encryption-whitepaper-ver2.2.pdf){target="_blank"} — LY Corporation
[^pq-telegram]: [End-to-End Encryption, Secret Chats](https://core.telegram.org/api/end-to-end){target="_blank"} — Telegram
[^session-2026]: [Session is Joining the Interfold Ecosystem](https://getsession.org/blog/session-is-joining-the-interfold-ecosystem){target="_blank"} — Session, 2026-12-16.
[^briar-status]: [Briar is in maintenance mode](https://briarproject.org/news/2026-maintenance-mode/){target="_blank"} — Briar, 2026-07-09.
[^briar-manual]: [Manual](https://briarproject.org/manual/){target="_blank"} — Briar, checked December 2026.
[^matrix-default]: [Cross-signing and End-to-end Encryption by Default is HERE!!!](https://matrix.org/blog/2020/05/06/cross-signing-and-end-to-end-encryption-by-default-is-here/){target="_blank"} — Matrix.org, 2020-05-06.
[^simplex-audit]: [SimpleX Chat security audit](https://simplex.chat/blog/20261121-simplex-chat-security-audit-trail-of-bits-security-process.html){target="_blank"} — SimpleX, November 2026.
[^simplex-faq]: [FAQ](https://simplex.chat/faq/){target="_blank"} — SimpleX, checked December 2026.
[^whatsapp]: [Privacy Policy](https://www.whatsapp.com/legal/privacy-policy){target="_blank"} — WhatsApp, the version for users outside Europe, checked December 2026.
