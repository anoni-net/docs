---
title: LGBTQ+ — anonymous social life across the Sinophone region
description: Account separation, dating-app risk, cross-platform correlation, family-controlled device traces, and cross-border travel preparation for LGBTQ+ readers, with Sinophone Asia-Pacific regional context.
icon: material/heart-multiple-outline
---

# :material-heart-multiple-outline: LGBTQ+ — anonymous social life across the Sinophone region

For LGBTQ+ and sexual-minority readers, *whether*, *when*, and *to whom* to disclose identity is rarely a one-time decision. Family, workplace, school, and peer pressures can turn an unintended exposure into long-term harm. This guide is written to be useful in both pre-disclosure and post-disclosure situations: the question it tries to help with is *how to maintain connections while controlling the pace of exposure*.

This page works alongside the conceptual frame in [Why networked freedom matters](https://anoni.net/en/about/internet-freedom/){target="_blank"} and the regional empirical work in [OONI Coverage](https://anoni.net/en/projects/asn-coverage/){target="_blank"} on the community site. We assume some familiarity with general digital safety; for the vocabulary, see our [anonymity, privacy, pseudonymity, and confidentiality](../basics/anonymity-vs-privacy.md) page, and for threat modeling and metadata as concepts, [EFF's Surveillance Self-Defense](https://ssd.eff.org/){target="_blank"} and [Privacy Guides](https://www.privacyguides.org/){target="_blank"} are the English-language references we usually point to.

## Why this matters

"I'm not doing anything wrong; why all the precaution?" is a common reaction. But the digital risk to LGBTQ+ people often does not come from a single adversary. It comes from accumulating, mundane traces being correlated. Common situations:

- Corporate IT sees browsing history, cloud-sync metadata, or message previews on shared devices, and a manager receives an anonymous tip
- A family member glances at lock-screen notifications and sees a Grindr push or a Lex message
- A dating-app conversation gets screenshotted and forwarded into a group chat that includes friends from your main account
- A border officer searches your phone in a destination jurisdiction with hostile laws
- A profile photo is reverse-image-searched (Google Images, PimEyes), connecting two accounts you wanted to keep separate
- An adult child still uses a family-plan Apple ID or Google Family Link, where purchase history and location are visible to a parent

The adversaries differ; the underlying problem is shared: *which of your digital traces, if connected, would link two identities you do not want connected?* The sections below break that question into operationally usable pieces.

## Separate the everyday, community, and exploration layers

Identity separation starts with not sharing email addresses, usernames, browsers, or password-manager vaults across layers. It sounds tedious; in practice it is a one-time setup that runs itself afterward.

### A three-layer model

Think of your accounts in three layers:

- **Everyday layer**: Identities shared with work, family, and long-term friends. Email, social media, banking, streaming. Default assumption: family or colleagues seeing this is fine.
- **Community layer**: Identities used for LGBTQ+ friends, community events, sexuality-related content. This layer does not intersect with the everyday layer; the goal is to participate in community life without being correlated.
- **Exploration layer**: Dating apps, anonymous communities, exploratory test accounts. Highest risk, shortest lifecycle, disposable.

Not everyone needs all three. Most readers should start by separating the everyday and community layers, and revisit the exploration layer once that's habitual.

<figure markdown="span">
    <img class="diagram-tall" src="https://assets.anoni.net/diagrams/identity-tiers-v4.en.svg"
        alt="Three side-by-side columns representing the everyday, community and exploration account tiers, separated by dashed lines marked as non-overlapping. The everyday tier is the identity you share with work, family and long-term friends, holding email, social media, banking and streaming, on the assumption that family or colleagues seeing it is fine. The community tier is the identity used with LGBTQ+ friends, community events and content about sexual orientation; it shares nothing with the everyday tier, so you can take part in the community without being linked back, and its profile picture uses no photo that appears anywhere family or colleagues can see. The exploration tier covers dating apps, anonymous communities and test accounts, the highest-risk and shortest-lived of the three. The bar at the top states the basis of the separation: no shared email, no shared username, no shared browser, no shared password manager folder. The bar at the bottom lists what each tier needs of its own: an email address, a browser profile, a password manager vault and a two-factor group.">
    <figcaption>The three tiers share no identifier</figcaption>
</figure>

### What each layer needs

Every layer needs its own email, browser profile, password-manager vault, and 2FA group. During registration you also have to avoid the phone-number and address-book matching platforms do on their side, and once the accounts exist, the correlation paths are profile photos, reused usernames, posting times, and writing style. None of that is specific to being LGBTQ+, and the full setup lives in [maintaining multiple online identities](../basics/multiple-identities.md). Each layer's email does not have to be a separate mailbox: aliases grow several outward addresses from one, and the trade-offs are in [email aliases, and who you hand your trust to](../tools/email-alias.md).

Two points deserve extra care in this context. Dating-app accounts belong to the exploration layer and should be separate from the community layer as well, covered in the next section. And a community-layer profile photo should never be an image that appears anywhere family or colleagues can see, because a reverse-image hit costs more here than in most situations.

### This applies after coming out too

People who have already disclosed to family or close friends still have reasons to compartmentalize:

- **Protecting partners and friends who haven't disclosed**: Don't put their photos, conversations, or locations on your public account
- **Professional persona separation**: Distinguish personal LGBTQ+ advocacy from a work role, especially when clients or managers are likely to search the work name
- **Per-platform pace**: LinkedIn neutral, Instagram private close-friends, Threads public advocacy — each platform with its own disclosure pace

Coming out is a series of decisions across people and contexts, not a single switch. Account separation is the infrastructure that supports those decisions over time.

## When you're already being targeted

If you find a stranger adding your alt with your main account's full name in the message, or you receive threats containing your home address, or you've been doxxed — you're past prevention:

- Document the threats (screenshots, original message text, timestamps)
- Keep the original screenshots untouched. Before a copy goes public or to anyone else, cover third people's names and avatars with [screenshot redaction](../utils/redact.md)
- Don't delete the harassment — it's your evidence later
- Move social media to friends-only, but don't mass-delete posts (often read as guilt)
- Local helplines are listed in the regional context section below
- For severe cases, contact [Access Now Helpline](https://www.accessnow.org/help/){target="_blank"} (24/7, multilingual) for emergency digital-safety support

## Dating apps and location metadata

Dating apps are the highest-density identity-management situation. A single app holds your location, sexuality, photos, conversations, payment history, and online-time patterns. Any one of those leaking can cause unintended exposure.

### Common risks (across apps)

- **Location precision**: A "500m away" indicator means the other person knows your approximate location, and vice-versa. A few days of observation around a fixed home location is enough to triangulate to a building.
- **Last-online time**: Reveals your daily rhythm; cross-app comparison can correlate identities.
- **Screenshots and forwarding**: Once a conversation is screenshotted, it's outside the app and outside your control.
- **File metadata**: Photos sent directly from the camera roll carry EXIF — GPS, device model, timestamp. The receiver gets the original.
- **Payment records**: Premium subscriptions and boost purchases show up on credit-card statements as "Grindr LLC" or "Match Group". A statement reviewed by family is a direct disclosure path.
- **Contact-list upload**: The "find friends" prompt on first launch sends your entire address book to the app's backend.

### Notes on common apps

App settings and policies change every few months; specifics here are direction, not guarantees:

- **Grindr**: High location precision; turn off the distance indicator under Profile → Settings → Show Me → Show My Distance, and also disable "Precise Location" at the OS level. Be deliberate about ethnicity, HIV status, and other sensitive profile fields.
- **HER**: Friendlier WLW / queer environment, but profile photos still need separation from main-account photos.
- **Lex**: Text-first and photo-optional, so relatively higher anonymity by design — but specific personal details in the bio still identify.
- **Queer communities on Bluesky and Mastodon**: Strictly social platforms but partly take on connection functions. Username separation matters; consider followers-only posting.
- **Tinder**: Mainstream, photo-required, lowest anonymity flexibility. Meta deprecated the general Instagram Basic Display API in late 2024 (4 December), which removed Instagram integration for Tinder and other third-party apps, so the connection feature is gone for new users; still keep an IG handle out of the bio.
- **Blued, Aloha, and other Sinophone-region MSM apps**: Smaller, more concentrated user bases; identification risk from circumstantial details (school, employer, neighborhood landmark) is higher. Blued in particular operates under continuous mainland Chinese content-regulatory pressure.
- **9monsters and other Asia-region apps**: Smaller, region-concentrated user bases; same caution.

A 10-minute audit of Settings → Privacy in any specific app blocks roughly 80% of avoidable exposure.

### General settings advice

Across apps:

- Coarsen location ("hide distance" / "approximate distance" if available)
- Start with a pseudonym and non-face photo; share more after trust is established
- Don't send photos directly from the camera roll. Strip location metadata first, or transit through an app that strips EXIF.
- Pay with prepaid gift cards or app-store credit rather than a credit card visible to family
- Disable contact-list upload
- Don't reuse a username across apps

### Move conversations off in-app chat

In-app messaging is rarely end-to-end encrypted, and is accessible to the platform side. After basic trust is established, move continuing conversations to [Signal](https://signal.org/){target="_blank"}, [SimpleX](https://simplex.chat/){target="_blank"}, or [Briar](https://briarproject.org/){target="_blank"}. SimpleX is particularly suitable when neither party wants to exchange phone numbers; QR-based onboarding works without identifiers.

## Family-controlled traces on personal devices

Adult children still living at home, or minors, often face a *legitimate-access* problem: family members have plausible reasons to look at your device. This applies in two situations: not yet planning disclosure, and disclosed but trying not to escalate.

### Audit the shared surface

Common shared surfaces in a family are listed below. For which changes relatives will notice and how to separate accounts, see [privacy on shared devices and accounts](../tools/shared-home.md):

- **Apple Family / Google Family Link**: Parent accounts can see app-installation history, purchase history, screen-time data, and (depending on settings) location. Family Link grants more direct controls for children and minors (the threshold varies by local digital-consent age).
- **Shared Apple ID or Google account**: A "convenient for family iCloud photos" arrangement effectively shares everything that auto-backs-up: messages, browsing history, photos.
- **Shared streaming services**: Netflix, Spotify, Disney+, and YouTube History are all family-visible.
- **Home router**: DNS queries and connected domains can be logged on prosumer routers and on the family-router products some ISPs provide.
- **Shared browser**: A shared family laptop's Chrome or Edge keeps history and autofill by default.

Spend 30 minutes listing what your devices and accounts expose to family members. This audit alone surfaces leaks people don't notice.

### Browsing history and search suggestions

Browsing history is the most common exposure source:

- Use Firefox / Chrome incognito for sensitive searches, but recognize incognito doesn't hide DNS, ISP, or home-router logs
- Set the browser to clear history on exit (Firefox: Settings → Privacy & Security; Chrome: Settings → Privacy and Security → Cookies and other site data)
- Search-suggestion auto-complete pulls from history; delete sensitive terms from Google's "My Activity"
- Browser autofill remembers form data; don't sign into family-shared services in a profile that has been used for sensitive accounts

### Cloud sync of messages and photos

iCloud and Google Drive sync messages and photos by default. If a family member shares your iCloud account, they may see your messages on another device:

- Audit iPhone Settings → Apple ID → iCloud for which apps sync
- Disable iCloud Backup for sensitive-conversation apps (Signal, Telegram, dating apps)
- Signal's messages don't sync to Apple iCloud, but iOS device backup includes Signal's data folder if device backup is on. Signal shipped its own Secure Backups in v8.0 (February 2026), which is E2EE and stored on Signal's servers — separate from Apple iCloud; whether to opt in depends on your threat model
- Google Photos auto-uploads from selected folders; sensitive screenshots should go to a non-uploading folder

### Lock-screen notification preview

The most common exposure is a phone on a table flashing a Grindr / HER / Tinder preview. Mitigations:

- iPhone (iOS 18): set "Show Previews" globally at Settings → Notifications → Show Previews ("When Unlocked" or "Never"), or per-app at Settings → Apps → [App] → Notifications → Lock Screen Appearance → Show Previews
- Android: Settings → Notifications → Lock Screen → "Don't show notifications" or "Don't show sensitive content"
- Move sensitive apps deeper into folders, off the home screen
- iOS 18 lets you tint icons or switch them to a dark variant, but that isn't true "custom" disguise. The actual trick for disguising Grindr as a calculator is the Shortcuts → Add to Home Screen route (available since iOS 14). Useful against casual glance, useless against active search.

### What incognito doesn't hide

Incognito only clears your local traces. Still logged elsewhere:

- DNS queries — your `grindr.com` resolution is visible to home router and ISP
- Home-router logs (some prosumer / ISP-provided units)
- ISP connection records (retained months to years, depending on jurisdiction and provider)
- Corporate or school network proxy logs

To hide the connection layer itself you need [Tor](https://www.torproject.org/){target="_blank"} or a trusted VPN. A VPN routes traffic and DNS to the VPN provider; the home router only sees a connection to the VPN endpoint. The provider then sees what you reach, so VPN-provider choice matters.

### When family already knows

If a family member has found evidence (an app, a conversation), you're past prevention:

- Don't make irreversible decisions in the moment (running away, mass-deleting accounts, dropping out of school)
- Assess immediate physical safety; if at risk, contact local helplines (see regional section below)
- If the situation might escalate to abuse (verbal threats, confinement, financial coercion), think ahead about device and account separation as part of an exit plan
- Mental-health support: country-specific hotlines and counseling services are in the regional section

## Preparing to cross into a less friendly jurisdiction

LGBTQ+ legal status varies dramatically by country. Per ILGA World's 2025 data, 64 UN member states still criminalize same-sex intimate conduct (7 with the death penalty as a possible punishment, 5 where the law is unclear), and several criminalize "LGBTQ+ propaganda"[^1]. Before travel to such jurisdictions, the digital identity on your devices needs separate handling.

### Audit the destination before you go

An hour of research before departure:

- Check [ILGA World's sexual-orientation laws map](https://database.ilga.org/){target="_blank"} for legal status
- Check your government's foreign-affairs travel advisory
- Check international LGBTQ+ travel organizations (IGLTA, Equaldex)
- Note any recent reports of phone searches at customs (parts of the Middle East, Russia, Malaysia, and Singapore have been documented)

### Device preparation before entering

For higher-risk destinations, do these in order. The full steps are in [preparing for a device to be searched or taken](../tools/device-checks.md):

- **Cloud sync and backup**: Pause iCloud, Google Photos and other sync before deleting anything. Deleting while sync is on also removes the cloud copy.
- **Uninstall sensitive apps**: Remove dating and LGBTQ+ community apps. Don't just hide the icon; uninstall.
- **Sign out of all accounts**: Including Instagram, Threads, and Bluesky alts. Border officers commonly look at "currently signed in" services.
- **Clear browser histories**: Safari, Chrome, Firefox — history, bookmarks, cookies
- **Back up and delete sensitive conversations**: Signal, Telegram, LINE, WeChat — back up to a separate device first, then delete the conversation off the travel device
- **Audit photos**: Camera roll, iCloud, Google Photos. Back up sensitive photos somewhere safe, delete them, then empty Recently Deleted.
- **Email signatures and Apple Wallet**: Check for Pride flag emoji, LGBTQ+ business loyalty cards

### "Clean phone" strategy

For the highest-risk trips (full criminalization, sensitive work travel), consider a clean device:

- A cheap secondhand Android, factory-reset, with a fresh Google account not tied to your real email
- Only essential apps (maps, translation, hotel booking)
- Main phone stays at home; sync back after the trip

Higher cost, but more reliable than wiping the main phone before each trip.

### iMessage and Signal cloud backups cut both ways

Cloud backups speed recovery on return; they also create risk during travel:

- iCloud Backup is on by default and viewable from any device that can sign into the Apple ID
- Signal's messages don't reach Apple iCloud, but iOS device backup includes Signal's folder; Signal's own Secure Backups (v8.0, February 2026) are E2EE and stored on Signal's servers
- WhatsApp on Android can back up to Google Drive — not on by default, but the onboarding flow often turns it on. Disable in WhatsApp → Settings → Chats → Chat Backup

Pause cloud backups before travel; resume after. If you're worried about device loss en route, do a local encrypted backup before leaving rather than relying on cloud.

### The legal grey zone of border searches

How deep customs can search varies:

- **United States**: Border officers can inspect phones and laptops and request unlock. Citizens can refuse but may have devices seized. Non-citizens refusing may be denied entry.
- **United Kingdom**: Customs can inspect; refusal may trigger anti-terror legislation
- **Singapore**: Immigration can search; LGBTQ+ content found is no longer directly criminal after Section 377A was repealed (Parliament November 2022, in force 3 January 2023) but can still be questioned
- **Malaysia**: Federal Section 377 plus state-level Islamic enforcement mean LGBTQ+ content found may trigger follow-up investigation
- **Parts of the Middle East**: Phone searches are routine; Grindr or visible LGBTQ+ content can lead to detention

Practical:

- Set an unlock passcode of 8 to 12 random characters, and turn off Face ID and fingerprint unlock
- Power the phone off completely before you arrive, and turn it on again only after inspection
- Do not volunteer to unlock. Whether you can refuse, and what follows, depends on the place and your nationality, and in Hong Kong refusing to hand over a password in a national-security investigation is a crime, so check before you go. Either way, never lie or give a false password (see [when you are asked to unlock it](../tools/device-checks.md#When-you-are-asked-to-unlock-it))
- For real legal exposure, contact [Access Now Helpline](https://www.accessnow.org/help/){target="_blank"} before travel (24/7, multilingual, responds within ~2 hours)

### Combine with a threat model

A short threat model per trip fits on one piece of paper and reliably catches preparation gaps. Three questions: *who is the adversary* (customs? colleagues? destination surveillance?), *what can they reach* (phone? cloud? laptop bag?), and *what are the consequences* (detention? denied entry? professional fallout?).

## Sinophone-region context

The Sinophone region spans dramatically different legal and political environments. The notes below are practical observations relevant to digital identity management. **This is general framing, not legal advice. For specific situations, consult local counsel or an organization on the ground.**

### Mainland China

Most directly relevant to digital identity management:

- **Real-name infrastructure**: Phone-number and ID-card binding to social-media accounts is the norm. Weibo, WeChat, Douyin, and Bilibili enforce real-name verification, making real-name-and-pseudonym separation harder than on most overseas platforms.
- **Content moderation cycles**: LGBTQ+ topics and accounts have been targeted in waves. In 2018 Weibo briefly announced a sweep of "homosexual-themed" content before reversing. In July 2021, multiple university LGBT student WeChat public accounts were closed in a single night[^2]. The Cyberspace Administration's "Qinglang" campaigns against "fan-circle" and so-called feminized content have collateral effects on sexual-minority expression[^3].
- **Local LGBTQ+ apps under regulatory pressure**: Blued, Aloha, and similar apps face continuous mainland-Chinese content-compliance pressure. BlueCity (Blued's parent) has restructured under regulatory pressure since its 2020 US listing[^4]. Overseas apps (Grindr, Tinder) face download and use restrictions inside mainland China.
- **Cross-border circumvention is regulated**: The legal status of cross-border circumvention services for individuals is grey and varies by region and time. Don't assume any specific tool is a stable assumption for community-layer identity.
- **Family-side risk**: "Carry on the family line" pressure, observation in family WeChat groups, and ambient monitoring on video calls (parents may see your room background) are routine. Pre-trip device preparation when visiting family overlaps with the cross-border travel checklist above.
- **Help channels**: The Beijing LGBT Center announced its closure in 2023; the Guangzhou Tongcheng youth resource center also wound down that year[^5]. Public-facing local LGBTQ+ organizations are limited. We recommend reaching local groups through encrypted messaging rather than open social media. International channels (Access Now Helpline, ILGA Asia) are useful as backup.

### Hong Kong & Macau

- **Post-2020 environment**: Following the National Security Law, civic space has contracted. Some LGBTQ+ advocacy organizations have adjusted operating models or paused activity.
- **Electronic identity expansion**: iAMSmart and related government e-identity services have expanded service integration; cross-service identity correlation is increasing.
- **Legal framework**: The 2023 Court of Final Appeal ruling gave the government two years to establish an alternative legal framework for same-sex partnerships[^6]. That deadline passed in September 2025, when the Legislative Council voted down the government's own Registration of Same-Sex Partnerships Bill 71 votes to nil, the first government bill defeated since the 2021 electoral overhaul[^13]. Hong Kong has no employment anti-discrimination law covering sexual orientation. The 2018 QT case established that foreign-spouse visas may not discriminate against same-sex partners.
- **No dedicated anti-stalking law**: Hong Kong has never enacted an anti-stalking offense; a 2000 Law Reform Commission proposal was shelved. Someone stalked or doxxed (personal data published without consent and with intent to cause harm) has to rely on civil tort, sexual-harassment law, or a 2021 doxxing offense rather than a purpose-built remedy, a narrower backstop than Taiwan's Stalking and Harassment Prevention Act provides.
- **Cross-strait device-search environment**: Travel between Hong Kong, Macau, mainland China, and Taiwan involves multiple customs checkpoints with different search standards. A device audit before departure is sensible.
- **Help channels**: GENDR (女同學社), Rainbow Action (彩虹行動), and the BGCA "Sexuality Without Limits" project are still operating, alongside Tung Wah Group of Hospitals' 24-hour "Rainbow Line" (同・一線) support line for sexual and gender minorities at 2217 5959, and [Rainbow of Hong Kong](https://www.rainbowhk.org/){target="_blank"}; contact channels and program rhythms shift, check current status.

### Singapore

- **November 2022 Section 377A repeal**: Parliament repealed the colonial-era criminalization of male same-sex intimate conduct[^7], paired with a constitutional amendment defining marriage as opposite-sex and limiting future judicial routes to same-sex marriage recognition[^8].
- **Conservative religious community pressure**: Decriminalization at the legal level has not fully translated to social acceptance. Religious and family pressure remain primary daily variables.
- **Singpass real-name ecosystem**: Singpass is a deeply integrated national digital-identity layer connecting banking, healthcare, and government services. Account separation should account for this shared substrate.
- **Corporate surveillance culture**: Multinational corporate offices in Singapore commonly monitor employee devices and network traffic; don't use a work device for community-layer identity.
- **Help channels**: Pink Dot SG (annual rally and advocacy), Oogachaga (counseling and family support), Sayoni (queer women's community), TransgenderSG.

### Malaysia

- **Section 377 still in force**: Federal Sections 377A and 377B criminalize "carnal intercourse against the order of nature," inherited from British colonial law. State-level Islamic enactments apply to Muslims in addition.
- **Religious enforcement and raids**: Bodies such as JAIS (Selangor Islamic Religious Department) have conducted multiple raids on LGBTQ+ gatherings, bars, and drag events. The Penang Pride incident in 2018 and a string of trans-related cases through 2022 are documented in HRW's coverage[^9].
- **Apps as evidence**: Reporting has documented dating-app conversations and location data (Tinder, Grindr) used as investigative leads in enforcement actions. Minimum-viable identity separation and location coarsening are essential.
- **Help channels**: Justice for Sisters (trans rights), PT Foundation (HIV and LGBTQ+ support services), Diversity. For legal counsel, Lawyers for Liberty.

### Taiwan

- **Relatively friendly legal environment**: The 2019 same-sex marriage law (Act for Implementation of J.Y. Interpretation No. 748) and the 2023 cross-jurisdictional same-sex marriage administrative order, along with the Gender Equality in Employment Act, the Gender Equality Education Act, and the 2022 Stalking and Harassment Prevention Act, form a basic protection framework.
- **Difference vs. neighboring jurisdictions**: Taiwan's legal environment differs sharply from mainland China, Hong Kong, Macau, Singapore, and Malaysia. Cross-strait, Southeast Asian, and overseas-bound relationships, migrations, and job moves should anticipate this difference and prepare devices accordingly.
- **Local practice**: Dating-app uptake is high; Grindr, HER, and Lex have substantial communities in Taipei, Taichung, and Kaohsiung, but identification risk is materially higher in smaller cities and rural areas. Workplace and campus "friendliness" varies widely.
- **PDPA 2025**: When profile photos, conversations, or chat histories are leaked maliciously, the leaker may be liable under Taiwan's revised Personal Data Protection Act. The amendments are tracked in [Taiwan's 2025 Personal Data Protection Act Amendments](https://anoni.net/en/join/privacy-guide/pdpa/){target="_blank"} on the community site.
- **Help channels**: 113 hotline (domestic violence, sexual assault, stalking — 24/7); the Taiwan Tongzhi Hotline Association[^10] (02-2392-1969, 07-281-1265); the Marriage Equality Coalition[^11]; the Taiwan LGBT Family Rights Advocacy[^12]; the 1925 mental-health hotline (Ministry of Health and Welfare; 1995 is the privately-run Lifeline Taiwan).

### Cross-border patterns

Common threads when moving across the region:

- **Sinophone family-group-chat metadata**: WeChat, LINE, and WhatsApp groups expose membership, join time, and post history to admins. A pre-trip device audit on your end doesn't cover the family side's group-chat screenshots — that risk lives on the other end.
- **Cross-border SIM and e-SIM choices**: A long-term personal SIM crossing into a hostile jurisdiction carries telco history and prior locations with it. Prepaid local SIMs or e-SIMs separate from the main number reduce the carryover.
- **Returning to less-open jurisdictions**: Run the cross-border-travel checklist above. Pay extra attention to Sinophone-language apps (WeChat, QQ, Weibo) — clear conversation history there too.
- **Cross-border tool availability shifts**: VPNs and cross-border encrypted messengers vary in usability by region and time. Test in advance using [OONI Probe](https://ooni.org/install/){target="_blank"} for the destination, and don't assume any specific tool will work.

### Universal help resources

- [ILGA World](https://database.ilga.org/){target="_blank"} — global sexual-orientation legal map, country-by-country lookup
- [ILGA Asia](https://www.ilgaasia.org/){target="_blank"} — Asia-region LGBTQ+ advocacy network
- [UNHCR LGBTI refugee resources](https://www.unhcr.org/lgbtiq-persons.html){target="_blank"} — asylum information for those persecuted on grounds of sexual orientation or gender identity
- [Access Now Helpline](https://www.accessnow.org/help/){target="_blank"} — 24/7 multilingual digital-safety helpline, prioritizing high-risk groups
- [OutRight International](https://outrightinternational.org/){target="_blank"} — global advocacy organization with emergency-assistance programs
- Local groups: see regional sections above; status and contact channels change quickly, verify current details before reaching out

## Where to go from here

- [What an ordinary person should actually do](./everyday-baseline.md) — the shared baseline underneath every scenario, which this page assumes you already have
- [Maintaining multiple online identities](../basics/multiple-identities.md) — the full account-layering setup, correlation paths, and long-term maintenance
- [Why networked freedom matters](https://anoni.net/en/about/internet-freedom/){target="_blank"} — the conceptual frame this guide builds on
- [OONI Coverage](https://anoni.net/en/projects/asn-coverage/){target="_blank"} — the empirical regional work, on the community site
- [Privacy Guides — messaging comparison](https://www.privacyguides.org/en/real-time-communication/){target="_blank"} — Signal, SimpleX, Briar, Matrix at a glance
- [Privacy Guides — password managers](https://www.privacyguides.org/en/passwords/){target="_blank"} — the infrastructure for account separation
- [About anoni.net](https://anoni.net/en/about/){target="_blank"} and [Community](https://anoni.net/en/join/){target="_blank"} — collaboration and contact

[^1]: [ILGA World — Sexual Orientation Laws Map](https://database.ilga.org/){target="_blank"}, the global LGBTI law database.
[^2]: [Chinese university LGBT WeChat accounts shut down overnight](https://www.bbc.com/news/world-asia-china-57756840){target="_blank"} — BBC News, 7 July 2021.
[^3]: [China Cyberspace Administration "Qinglang" campaign announcements](https://www.cac.gov.cn/2021-08/27/c_1631653019668942.htm){target="_blank"} — Cyberspace Administration of China.
[^4]: [BlueCity Holdings to go private in $2.5 bln deal](https://www.reuters.com/business/finance/chinas-lgbtq-app-bluecity-go-private-25-bln-deal-2022-08-12/){target="_blank"} — Reuters, 12 August 2022.
[^5]: [China's Beijing LGBT Center says it will close](https://www.bbc.com/news/world-asia-china-65567829){target="_blank"} — BBC News, 15 May 2023.
[^6]: [Sham Tsz Kit v Secretary for Justice](https://www.hkcfa.hk/en/judgments/index.html){target="_blank"} — Hong Kong Court of Final Appeal, 2023.
[^7]: [Singapore's Parliament repeals Section 377A](https://www.channelnewsasia.com/singapore/377a-repealed-singapore-parliament-3079726){target="_blank"} — Channel News Asia, 29 November 2022.
[^8]: [Parliament passes Bill to protect definition of marriage](https://www.straitstimes.com/singapore/politics/parliament-passes-bill-to-protect-definition-of-marriage){target="_blank"} — The Straits Times, 29 November 2022.
[^9]: [Malaysia: Country chapter — World Report 2024](https://www.hrw.org/world-report/2024/country-chapters/malaysia){target="_blank"} — Human Rights Watch.
[^10]: [Taiwan Tongzhi Hotline Association](https://hotline.org.tw/){target="_blank"} — emotional support, coming-out counseling, family help.
[^11]: [Marriage Equality Coalition Taiwan](https://equallove.tw/){target="_blank"} — policy advocacy and rights work.
[^12]: [Taiwan LGBT Family Rights Advocacy](https://www.lgbtfamily.org.tw/){target="_blank"} — counseling on LGBT families and same-sex marriage.
[^13]: [Registration of Same-sex Partnerships Bill](https://en.wikipedia.org/wiki/Registration_of_Same-sex_Partnerships_Bill){target="_blank"} — Wikipedia, on the Legislative Council's rejection of the bill in September 2025.
