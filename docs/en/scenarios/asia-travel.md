---
title: Device minimization and border crossings in Asia
description: A general device-minimization and border OPSEC guide plus Asia-specific border-search context and the burner question (buying abroad, bringing it home), because EFF's gold-standard crossing guide describes only US law and misleads travelers in Asia. For anywhere else, prompts to brief yourself with your own AI.
icon: material/bag-suitcase-outline
---

# :material-bag-suitcase-outline: Device minimization and border crossings in Asia

Carrying your everyday phone and laptop across a border is fine almost everywhere, almost always. The risk lives in the small set of crossings where it isn't: a destination where customs can inspect your device, where a chat history or a single app is enough to start an investigation, or where your account stays signed in and an officer scrolls through it while you stand at the desk. For journalists, human-rights defenders, NGO staff, researchers, LGBTQ+ travelers, and anyone returning to a less open jurisdiction, the safest device is the one that holds almost nothing when it crosses the line.

This page is built in two halves. The first is general device-minimization OPSEC that applies to any border. The second is Asia-specific border-search context, jurisdiction by jurisdiction, because the rules differ sharply and the wrong assumption is dangerous here. For a destination these notes don't cover, [destinations not covered here](#ai-briefing) gives you prompts to brief yourself with your own AI.

!!! info "Why this page exists"

    EFF's [Things to Consider When Crossing the U.S. Border](https://ssd.eff.org/module/things-consider-when-crossing-us-border){target="_blank"} is the gold standard for this topic, and we send you there for the US. The problem: it is structurally US-law-only, and even the Thai, Vietnamese, and Burmese translations still describe US law, which misleads travelers crossing borders in Asia. anoni.net is a volunteer community in the Sinophone Asia-Pacific, so this page keeps the general OPSEC that transfers everywhere and adds the regional border context that the canonical guide does not cover.

!!! warning "General framing, not legal advice"

    Border-search law changes fast and varies by checkpoint, officer, and your nationality. The per-jurisdiction notes below are a starting point for your own research, not legal advice. Verify the current rules against official sources and, for real exposure, consult a lawyer or an organization on the ground before you travel. If something goes wrong once you're there, see [if something goes wrong](#If-something-goes-wrong). For what changed in each revision, see the [change log](#Change-log) at the foot of the page.

## Why minimize before you travel

The principle underneath everything on this page: an officer, a thief, or a malware-laden public network can only reach what is actually on the device. Encryption, strong passcodes, and careful conduct at the desk all matter, but the single most reliable control is having less to find.

A normal phone is a poor travel device for a sensitive trip. It holds years of messages, a logged-in social-media graph, photo metadata pinning where you live and who you see, saved passwords, and cloud sync that quietly pulls everything else back down. None of that needs to cross the border for the trip to work. The sections below are roughly ordered by how much they reduce, from a quick pre-trip cleanup to carrying a separate clean device.

This is one half of [threat modeling](../basics/threat-model.md): before you decide how far to go, name the adversary (customs? a hostile destination? a colleague who borrows your laptop?), what they can reach, and the consequence if they reach it. A short threat model per trip fits on one sheet of paper and reliably catches preparation gaps.

The pre-departure steps on this page are also in [my preparation checklist](../utils/checklist.md), so you can tick them off before you leave. Ticks are encrypted with a passkey and stay on your device.

## Back up before you go, and watch the cloud double-edge

Reducing what's on your device only works if you can get it back. Make a full backup before you strip anything down, ideally an **encrypted local backup** to a drive you leave at home rather than a cloud backup you can reach from the road.

Cloud backups are a genuine double-edge for travel:

- They speed recovery if a device is lost or seized, which is the reason most people leave them on.
- They also mean that signing into your account from any device, including under pressure at a border, can pull down everything the cloud holds: messages, photos, full chat history. A wiped phone with live cloud sync is not actually minimized.

Practical handling:

- **Take the backup first**, verify you can restore from it, then delete the sensitive material off the travel device.
- **Pause cloud backup before you travel**, resume after. On iPhone, audit Settings → Apple ID → iCloud for which apps sync; on Android, WhatsApp's Google Drive backup is a common surprise (WhatsApp → Settings → Chats → Chat Backup).
- Signal's messages don't reach Apple iCloud, but an iOS device backup includes Signal's data folder if device backup is on. Signal also shipped its own end-to-end-encrypted Secure Backups (v8.0, February 2026) stored on Signal's servers; whether to opt in depends on your threat model[^1].
- If you're worried about device loss en route, a local encrypted backup before leaving beats relying on a cloud you'd have to sign into from the road.

## The clean-device strategy

For the highest-risk trips (a destination that criminalizes your work or identity, sensitive reporting, returning to a jurisdiction with hostile inspection powers), the most reliable approach is to not bring your real device at all.

- Carry a **separate travel device**: a cheap secondhand Android, factory-reset, signed into a fresh account that isn't tied to your real email.
- Install only what the trip needs (maps, translation, hotel booking, the one messenger you'll actually use).
- Leave your main phone at home and sync back after the trip.

The cost is real (a second device, the setup time), but it's more dependable than wiping and rebuilding your main phone before and after every crossing, where one forgotten app or cached login defeats the whole exercise.

If a clean device isn't practical, the fallback is a thorough pre-trip cleanup of your main device:

- **Uninstall sensitive apps** rather than hiding the icon. Dating apps, community apps, anything tied to work that shouldn't travel.
- **Sign out of all accounts**, including alt accounts on Instagram, Threads, Bluesky, and the like. Officers commonly look at what's currently signed in, which is far easier than searching a wiped device.
- **Clear browser history, bookmarks, and cookies** across every browser on the device.
- **Back up and delete sensitive conversations** (Signal, Telegram, LINE, WeChat) to your home backup first, then remove them from the travel device.
- **Audit the camera roll and cloud photo libraries**: Sensitive images can be moved to encrypted storage and re-downloaded after the trip.
- **Check the small stuff**: email signatures, wallet/loyalty cards, lock-screen wallpaper. Identity leaks through details.

For LGBTQ+ travelers specifically, the [border section of our LGBTQ+ guide](./lgbtq.md) covers the same cleanup with attention to dating apps, community-app traces, and destinations that criminalize same-sex conduct.

## At the border: conduct and device state

How you carry the device through the checkpoint matters as much as what's on it. A few habits, none of which require special tools:

- **Use a strong passcode, not biometrics, at the border**: A passcode of 8 to 12 random characters is what protects the device. Turn off Face ID and fingerprint before you reach the checkpoint. A face or finger can be applied to a phone in seconds, sometimes without your active cooperation; a passcode you have to type is harder to compel and, in some jurisdictions, better protected legally[^2].
- **Power the device fully off before arrival**: A phone that has been unlocked since boot sits in an "after first unlock" state, where much of its data is decrypted in memory and far easier for forensic tools to extract. A full power-off returns it to the "before first unlock" state, where file-based encryption keeps data locked until the passcode is entered, and clears any in-memory unlock state[^3]. Powering off also disables biometrics on both iOS and Android until the next PIN entry.
- **Stay calm and don't volunteer**: Don't offer to unlock, don't narrate what's on the device, don't hand over passwords unasked. Comply only with an explicit, lawful request, and know that the consequence of refusing varies enormously by jurisdiction (see below).
- **Know the trade-off of refusing**: In some places refusal means denied entry; in others, device seizure; in a growing number, a criminal charge. Decide your line before you're at the desk, not in the moment.
- **Have a fallback contact**: If a device is seized or you're detained, you want a way to reach a colleague, a lawyer, or a helpline. The [Access Now Digital Security Helpline](https://www.accessnow.org/help/){target="_blank"} is 24/7 and multilingual; contact them before travel if you expect real exposure.

## SIM, eSIM, and the history that travels with you

The SIM in your phone carries a record, and the question is who holds it and whether the destination's authorities can tie it directly to you. Three options, three different exposures:

- **Local real-name SIM bought on arrival**: your passport (and, in a growing number of places, your face) is bound to a local number that sits in the local carrier's and often the government's database. Local law enforcement can query it on the spot, and the record is frequently retained long-term.
- **Home-number roaming**: the carrier that holds your identity is back home. The destination sees a foreign roaming connection and its locations, but tying that to you usually requires a cross-border legal request.
- **Data-only eSIM with no local number**: there's no local-SIM layer at all; your identity sits in the eSIM seller's account and your payment record. The trade-off is that traffic often exits from a third country and passes through more carriers, and sellers rarely say which.

For the threat of *destination surveillance*, roaming and data-only eSIMs keep the identity mapping outside the destination, which makes on-the-spot attribution harder. A long-term personal SIM crossing into a hostile jurisdiction is the opposite: it carries your telco history and prior locations with it. Buy a local real-name SIM only when you genuinely need a local number (for example to receive a verification code), and weigh that against the on-arrival registration it triggers. One caveat to the eSIM advantage: real-name registration is spreading even to data-only eSIMs in some places, so verify the destination's current rule rather than assuming an eSIM is anonymous.

Where each option's traffic actually exits, what the local network can see, and how to handle the two lines on a dual-SIM phone, hotel Wi-Fi, and travel routers are covered in [phone numbers and connectivity abroad](./travel-connectivity.md).

## Buying a burner abroad, and taking it home

Two questions come up often enough to answer directly: can you buy an anonymous phone or SIM while traveling, and what changes when you bring it back.

**Separate the handset from the number**: "Burner" collapses two things with different exposures. The handset carries an IMEI, a hardware identifier the network sees no matter which SIM is in it. The SIM carries the registration that binds a number to a legal identity. Once you separate them, the answer for most trips is a reusable clean device plus whatever number the destination requires, rather than discarding both after every crossing.

**Buying abroad is not buying anonymity**: Across this region, a SIM bought on arrival is registered to your passport in almost every jurisdiction, and in mainland China, Thailand, Malaysia, and Indonesia to your face as well — Thailand has required biometric liveness checks for SIM registration since August 2025, Malaysia's mandatory standard of February 2026 has non-citizens verify their passport by facial recognition, and since 1 July 2026 Indonesia has required foreigners registering a new number to pair a passport or residence permit with a facial biometric check[^13]. Tourist SIMs also expire quickly, anywhere from 30 days to three months. If the threat you're managing is *destination* surveillance, the move is the one already covered in the SIM section above: keep the identity mapping outside the country with roaming or a data-only eSIM. Buying locally does not buy anonymity.

### What changes when you take it home

- **A foreign number roaming at home** reports your location to the foreign carrier, so attribution generally requires a cross-border request. The trade-off is that a foreign roaming number sitting near your home address for months is itself a pattern.
- **Prepaid validity** runs out. A 30-day tourist SIM is not a long-term second line.
- **Swapping in a domestic SIM** binds that handset to your local identity, which is exactly what the clean device was avoiding.
- **The IMEI links both numbers**: One handset that carried a foreign SIM and then a domestic one shows the carrier a single device with two numbers under it.
- **Customs**: Carrying more than one phone is not itself unlawful in most of the region, but it invites questions. A plain reason (a work phone and a personal one) travels better than concealment.

!!! warning "Returning to mainland China inverts several of these"

    A foreign roaming number is not discreet there; it stands out and sits inside the same monitoring scope, and the cross-border-request threshold is not protection. The device itself may be inspected on entry: state-security officers have had explicit authority to check personal electronic devices since July 2024, and from 15 September 2026 the State Council's exit-and-entry provisions add an express power to require electronic data at the line, which puts mainland China at the top of the range described in the per-jurisdiction notes below. Swapping in a local SIM means real-name registration with a face check. Only the short prepaid validity carries over unchanged. Full context is in [posting on mainland Chinese platforms](./mainland-speech.md) and the mainland China entry in the per-jurisdiction section below.

**The practical shape**: Keep the device and reuse it, resetting before each trip and not using it for daily life in between. Don't mix foreign and domestic SIMs in one handset. Get a domestic second line domestically if you need one, accepting that registration applies there too. Physical destruction is for a device that genuinely took on risk. If a case is already involved, ask a lawyer first.

**What a burner does not fix**: Signing into your everyday email, social, or cloud accounts on the clean device defeats it entirely. So does contacting the same people, keeping the same hours, and appearing in the same places. Carrying both phones powered on at once lets cell-tower records pair them. The device is one layer; the account layer is in [maintaining multiple online identities](../basics/multiple-identities.md).

## Per-jurisdiction border context (Asia)

The notes below cover border *device-search* powers specifically, with two reference points (US and UK) that many travelers already half-know but routinely misapply to Asia. Each one keeps only what changes your preparation. The full notes, with the reasoning, the sources, and the monthly change log, are on the community site's [per-jurisdiction notes for travel in Asia](https://anoni.net/en/join/privacy-guide/asia-travel-notes/){target="_blank"}. **This is general framing as of December 2026, not legal advice.** Verify against official sources before you travel.

### United States and United Kingdom (the rules people already know)

- **United States**: Customs and Border Protection can search phones and laptops at the border without a warrant and can ask you to unlock them. US citizens who refuse cannot be denied entry, but the device may be held for days to weeks; non-citizens who refuse may be denied entry[^4]. For anything US-specific, use EFF's [crossing-the-US-border guide](https://ssd.eff.org/module/things-consider-when-crossing-us-border){target="_blank"}.
- **United Kingdom**: Under Schedule 7 of the Terrorism Act 2000, officers at ports and airports can stop travelers without suspicion, examine devices, and require passwords, and refusing is itself a criminal offence[^6].

### Hong Kong

Since 23 March 2026, a person under a national-security investigation, or anyone designated as knowing a seized device's password, commits a criminal offence by refusing to provide it: up to one year and HK$100,000, or up to three years and HK$500,000 for knowingly giving false information. It applies to everyone, including travelers who only transit Hong Kong International Airport and clear immigration[^7]. An ordinary crossing is unlikely to trigger a demand, but once one is made there is no "decline and be refused entry" option, so cross with a minimized device and leave sensitive material outside Hong Kong. Treat every leg between Hong Kong, Macau, mainland China, and Taiwan the same way. [Full Hong Kong notes](https://anoni.net/en/join/privacy-guide/asia-travel-notes/#Hong-Kong){target="_blank"}.

### Mainland China

Treat device inspection as a baseline assumption. Since 1 July 2024, state-security officers can inspect phones and computers and gather messages, documents, and app records; public traveler accounts so far concern phones[^8]. From 15 September 2026, immigration can also require *electronic data* when verifying your identity or purpose of travel, and an exit ban for export-control or technology-transfer breaches has no outer time limit. Taiwan's Mainland Affairs Council has confirmed cases of Taiwanese technology professionals barred from leaving, and advises people in that sector to carry a clean phone or meet by video[^11]. SIM registration is real-name plus face, so a clean device is the safest answer. [Full mainland China notes](https://anoni.net/en/join/privacy-guide/asia-travel-notes/#Mainland-China){target="_blank"}.

### Singapore

Most travelers clear immigration without a device search, and mainstream services are reachable. Search powers broadened in 2024 have a comparatively low legal threshold, so don't read "no routine search" as "no possible search." The larger practical risk is what you publish, under POFMA (the online-falsehoods law), defamation, and foreign-interference legislation. [Full Singapore notes](https://anoni.net/en/join/privacy-guide/asia-travel-notes/#Singapore){target="_blank"}.

### Malaysia

We could not verify a border statute compelling device unlock; the realistic threat is content-based follow-up. Material touching the monarchy, religion, race, or sedition can trigger it, and for LGBTQ+ travelers, dating-app conversations or location data on a device can become an investigative lead[^9]. Bring a minimized device and remove location-revealing data. [Full Malaysia notes](https://anoni.net/en/join/privacy-guide/asia-travel-notes/#Malaysia){target="_blank"}.

### Thailand

Routine checks are not deep device searches; officers may ask for proof of tourist intent, and accessing the data on your phone generally needs a court process under the Computer Crime Act[^10]. The real exposure is what you post or carry: lèse-majesté carries 3 to 15 years per offence, has been applied to foreigners, and even a like or a share can attract liability. Never carry or post anything touching the royal family. [Full Thailand notes](https://anoni.net/en/join/privacy-guide/asia-travel-notes/#Thailand){target="_blank"}.

### Macau, and the rest of the region

For Macau and several other Asian jurisdictions, verifiable information on border device-search powers is thin, so apply the general OPSEC above: minimized device, strong passcode, biometrics off, powered down at arrival. Myanmar is the exception: each traveler may bring at most two phones, must list each unregistered phone's IMEI on the customs declaration, and has 30 days to register it with CEIR, which ties the handset to your passport, clean device or not[^12]. For a briefing tuned to your exact destination, use the [prompts for destinations not covered here](#ai-briefing). [Full notes for Macau and the rest of the region](https://anoni.net/en/join/privacy-guide/asia-travel-notes/#Macau-and-the-rest-of-the-region){target="_blank"}.

## Destinations not covered here { #ai-briefing }

The notes above cover a handful of crossings in Asia. For any other destination, paste the prompts below into an AI you use yourself and have it draft the same picture: censorship, legal risk, SIM registration, and emergency contacts. Then check each answer against the primary sources at the end of this section, and apply the minimization steps above at whatever depth the answers call for.

!!! note "Why prompts instead of an online lookup tool"
    The query itself ("I'm going to country X, I'm a journalist, I leave on date Y") is sensitive. On any server it gets logged and could be subpoenaed or leaked, so we hand you the prompts and you ask your own AI: your destination and identity never reach us. A cloud AI such as ChatGPT, Claude, or Gemini still sees what you paste. For a sensitive destination use a local model, or the low-data priming prompt below, which names only the country and leaves out your name, organization, and exact dates. How providers differ on retention and training is in [using AI at work without leaking data](../tools/ai-privacy.md).

!!! warning "AI will fabricate phone numbers, laws, and prices"
    Language models sound confident while being wrong, and emergency numbers, legal citations, visa rules, and tariffs are where it happens most. The more obscure the destination, the less the model has to go on and the more it invents, which is exactly when you need accuracy. Treat each reply as a list of things to verify against the primary sources at the end of this section.

### Priming prompt

Paste this first to set the AI's role and your destination; you fill it in only once. Replace the origin, destination, and length of stay in braces with your own details; dates and role are optional.

=== "Full (self-hosted / local AI)"

    ```text
    You are an assistant helping a civil-society worker (journalist, human-rights
    defender, NGO staffer, researcher, activist) assess digital and physical safety
    before travel.

    I'm travelling from {origin} to {destination}, staying about {length of stay} days.
    (Optional) The dates are roughly {date range}; my line of work is {leave blank if unsure}.

    I'll paste questions one at a time — they won't repeat the destination or origin,
    so always use what I set above. For each, please:
    1. Cite verifiable primary sources where possible (OONI, Tor Metrics/Onionoo,
       Access Now, both countries' foreign ministries, RSF, Freedom House, CIVICUS),
       with links and the date of the data.
    2. Clearly separate "sourced fact" from "your inference".
    3. Say so when you're unsure — do not invent phone numbers, statute numbers, or prices.
    4. End each item with a one-line "so what should I do".
    ```

=== "Low-data (cloud AI)"

    ```text
    You are an assistant helping a civil-society worker assess digital and physical
    safety before travel. I'm going to {destination} (country level is enough); assume
    a short stay. I will not give my name, organization, or exact dates.

    I'll paste questions one at a time — they won't repeat the destination, so always
    use what I set above. For each, cite verifiable primary sources with links, separate
    fact from inference, say when you're unsure, and end with one actionable line.
    ```

### The questions

Each block is one question. None of them repeats the destination, because the AI carries it over from the priming prompt. Paste one, read the answer, check it, then paste the next: pasted all at once, the questions tend to blur into one vague reply that is hard to verify.

??? example "1. Digital environment: censorship, Tor, VPN, device search"

    ```text
    [Digital 1 / Censorship & blocking] Check OONI Explorer for the destination over the
    last 6–12 months: are Tor, Signal, WhatsApp, Telegram, major VPNs (e.g. ProtonVPN),
    and independent news / human-rights sites showing DNS/TCP/HTTP blocking or anomalies?
    List confirmed/anomaly findings with dates and link to OONI Explorer.
    ```

    ```text
    [Digital 2 / Tor reachability] How many running Tor relays and bridges, and roughly
    how much bandwidth, does the destination have (per Tor Metrics / Onionoo)? Based on that,
    can Tor connect directly, or will I need a pluggable transport (obfs4 / Snowflake /
    WebTunnel)? Give me an on-arrival connection plan with a fallback order.
    ```

    !!! note "(advanced) Want real Tor relay numbers? Connect the community's Tor relay lookup for AI assistants"
        With no external data source, an AI will often invent the relay/bridge counts and bandwidth this question asks for (exactly the failure warned about above). If your assistant supports MCP (a standard interface that lets an AI connect to external live data sources), such as claude.ai, you can connect our community-run [Tor relay lookup for AI assistants](https://anoni.net/en/projects/onionoo-mcp/){target="_blank"} (onionoo MCP). It wraps Tor Project's public Onionoo data behind a single URL, so the AI can pull real, citable numbers as of the moment you ask, instead of guessing. If you only use the ChatGPT web app, skip this and cross-check the AI's answer against Tor Metrics in the primary sources at the end of this section.

    ```text
    [Digital 3 / VPN legality & usability] Is using a VPN legal in the destination? Are
    protocols like WireGuard or OpenVPN blocked or throttled? Are only government-approved
    VPNs allowed? What should I install before departure, and what backups should I prepare?
    ```

    ```text
    [Digital 4 / Border & device search] On entry to the destination, might customs search my
    phone or laptop, or ask me to log into social accounts? Are there laws compelling
    disclosure of passwords or encryption keys? Is possessing or using encrypted messaging
    apps illegal? Any record of journalists or HRDs being denied entry or detained?
    ```

    ```text
    [Digital 5 / Shutdown risk] Has the destination had internet shutdowns or throttling in
    the past (see Access Now #KeepItOn)? If my stay overlaps an election, protests, or a
    sensitive anniversary, how elevated is the risk? What offline fallbacks should I prepare?
    ```

??? example "2. Legal and political risk"

    ```text
    [Legal 6 / Travel advisory] What advisory level has my origin's foreign ministry issued
    for the destination? Cross-check the current US State Department and UK FCDO advisories.
    Any recent unrest, protests, or conflict? Include official links and update dates.
    ```

    ```text
    [Legal 7 / Risk to my role] For journalists / NGOs / activists, what is the legal climate
    in the destination? Reference the RSF Press Freedom Index, Freedom House "Freedom on the
    Net", and the CIVICUS Monitor rating. Are there foreign-agent / NGO-registration laws,
    defamation / lèse-majesté / blasphemy offences, or assembly restrictions? Which routine
    activities of mine could break local law?
    ```

    ```text
    [Legal 8 / Entry & identity] Entering the destination on my passport — what visa
    or electronic travel authorization (ETA / ETIAS, etc.) is required? Does my length of
    stay fit the visa-free allowance? Do my origin's and the destination's diplomatic
    relations affect the consular help I can get?
    ```

??? example "3. Connectivity (SIM / eSIM)"

    ```text
    [Connectivity 9 / SIM & eSIM] Does buying a physical SIM in the destination require
    real-name registration (passport / biometrics)? Given my length of stay and origin,
    should I use a regional or single-country eSIM (e.g. Airalo)
    or home-number roaming? List a few options with rough prices and the local carriers
    they use — and remind me to use VoIP (Signal/WhatsApp) for voice over traditional roaming.
    ```

??? example "4. Emergency contacts and support network"

    ```text
    [Emergency 10 / Consular office] What are the 24-hour emergency line, general phone,
    address, and office hours of my origin's embassy/representative office in the destination?
    If my origin has no office there, which nearest accredited office covers it? Format it so
    I can copy it onto a card.
    ```

    ```text
    [Emergency 11 / Digital security & local support] Give me the Access Now Digital Security
    Helpline contact (24/7, multilingual, help@accessnow.org, responds within two hours).
    What local digital-rights, journalist-protection, or legal-aid organizations exist in
    the destination? Who do I contact if a device is seized or an account is attacked?
    ```

    ```text
    [Emergency 12 / Local emergency numbers & legal aid] What are the police, ambulance, and
    fire numbers in the destination? If I'm stopped or detained, what local legal-aid or lawyer
    hotlines can I reach in real time?
    ```

??? example "5. Physical and surveillance environment (optional)"

    ```text
    [Physical 13 / Surveillance & safety, optional] How pervasive is public surveillance in
    the destination (CCTV, facial recognition)? What is the police attitude toward assemblies
    and street photography? Which areas or behaviours carry higher risk for someone in my
    line of work, and should be avoided?
    ```

### Pocket emergency card

Copy the contacts from group 4 (emergency contacts and support network) onto a card, print and laminate it, keep one in your wallet and one in your luggage, and save a copy to an offline note on your phone.

```text
[Digital security incident] Access Now Digital Security Helpline (24/7, multilingual)
  help@accessnow.org

[Consular | {destination}] {origin} office in {destination}
  Emergency 24h: ________________ (accidents / robbery / life-threatening only)
  General:       ________________ (hours ______)
  Address:       ________________

[{origin} foreign-ministry 24h emergency center]
  ________________

[Local police / ambulance / fire] ________ / ________ / ________

[Local digital / legal support] ________________________
```

### Primary sources to check against

- [OONI Explorer](https://explorer.ooni.org/){target="_blank"} — per-country censorship and blocking measurements
- [Tor Metrics](https://metrics.torproject.org/){target="_blank"} — Tor relays, bridges, and connections per country; the community's [Tor relay observatory](https://anoni.net/en/projects/pulse/){target="_blank"} draws on the same Onionoo data
- [Access Now Digital Security Helpline](https://www.accessnow.org/help/){target="_blank"} — 24/7 digital-security help
- [Access Now #KeepItOn](https://www.accessnow.org/keepiton/){target="_blank"} — internet shutdown tracker
- Your foreign ministry — travel advisories and consular emergency numbers
- [RSF Press Freedom Index](https://rsf.org/en/index){target="_blank"}, [Freedom on the Net](https://freedomhouse.org/report/freedom-net){target="_blank"}, and [CIVICUS Monitor](https://monitor.civicus.org/){target="_blank"} — press freedom, internet freedom, and civic-space ratings
- [EFF Surveillance Self-Defense](https://ssd.eff.org/){target="_blank"} and [Front Line Defenders](https://www.frontlinedefenders.org/){target="_blank"} — digital-security guides and support for human rights defenders

## If something goes wrong

However thorough the preparation, things still break on the ground: a tool stops connecting, a local SIM can't be registered, or an officer asks for your phone. The situations below are in rough order of how often they happen, each with the first thing to do and a link to the page on this site that covers it in full. Before you leave, install this site as an offline app (the steps are on the [emergency help](../help/index.md) page) so this section and the help page still open when the network doesn't.

### An app or website won't connect

First work out whether one service is blocked or the whole connection is down. If other sites load and only one app sits on "connecting", that is usually targeted blocking, and the VPN or Tor bridge you set up before leaving should get you through; Signal can also be pointed at a proxy ([Signal Proxy](../tools/signal-proxy.md)). To confirm a local block, run OONI Probe once or check the recent measurements on [OONI Explorer](https://explorer.ooni.org/){target="_blank"}. If an ordinary VPN fails too, switch to an obfuscated protocol or to WebTunnel or Snowflake bridges ([Tor Browser advanced settings](../tools/tor-browser-advanced.md)). If only the hotel or venue network fails while mobile data works, the problem is usually the venue's network, and switching to mobile data is quicker than fiddling with the VPN.

### The whole area loses connectivity

In places like Myanmar's conflict areas a whole region can go dark, and no VPN or bridge helps. What helps is what you agreed with colleagues or family before leaving: how often you check in, how long a silence counts as a problem, and which channel to fall back to (see [a contact plan with family and colleagues](../tools/contact-plan.md)). The levels of shutdown, how to keep working during one, and what not to let sync automatically when the connection returns are in [preparing for and responding to a network shutdown](./shutdown.md).

### A local SIM can't be registered or gets cut off

Registration rules keep tightening. In Vietnam, a number moved to a different handset is suspended if facial verification isn't completed within 30 days; Malaysia and Indonesia now check faces for new registrations; Thailand caps foreigners at three SIMs per carrier. If registration fails or the line is cut, fall back to home-number roaming or a travel eSIM for data. Keep verification codes for important accounts on your home number or an authenticator app, so a local number is never the only way back in. How each option routes traffic is in [phone numbers and connectivity abroad](./travel-connectivity.md).

### Your device was out of your sight at the border

Treat a device that was taken away, even briefly, as possibly tampered with. Once you're somewhere safe, sign in to your important accounts from another trusted device, review recent sign-ins, sign out other sessions, and change passwords (the steps are in [account compromise](../help/index.md#account-compromise)). Don't use that device for sensitive work until you're home, and reset it if in doubt. Whatever happens at the desk, never give a false password or a false account of what's on the device: in Hong Kong, knowingly giving false information carries a heavier penalty than refusing.

### A device is lost or seized

Lock it remotely and mark it lost from another device, report the SIM to the carrier, and change passwords for every service signed in on it, following [lost or stolen device](../help/index.md#Lost-or-stolen-device). Do not follow those steps if local authorities are holding it. Changing passwords or wiping it remotely can be treated as obstruction, so contact your embassy or representative office and a lawyer before you decide. See [Preparing for a device to be searched or taken](../tools/device-checks.md#Still-held-by-the-authorities).

### You are detained, out of contact, or questioned over something you posted

Contact your embassy or representative office first. Look up its number and your foreign ministry's emergency line before you travel and write them on paper, because a seized phone or a dead network is exactly when you'll need them; for Taiwanese nationals, the numbers are listed under [travelling or working across borders](../help/index.md#Travelling-or-working-across-borders). For a digital-security incident, such as a compromised account or a device you no longer trust, journalists, human rights defenders, and civil-society workers can reach the [Access Now Digital Security Helpline](https://www.accessnow.org/help/){target="_blank"} around the clock. When travelling as a team, agree in advance who handles outside contact and how long a silence triggers these channels.

## Change log

What each monthly verification pass changed is recorded in the [change log of the per-jurisdiction notes](https://anoni.net/en/join/privacy-guide/asia-travel-notes/#Change-log){target="_blank"} on the community site. For this page's own revisions, see [its commits on GitHub](https://github.com/anoni-net/docs/commits/main/docs/en/scenarios/asia-travel.md){target="_blank"}.

## Where to go from here

- [What an ordinary person should actually do](./everyday-baseline.md) — the shared baseline underneath every scenario, which this page assumes you already have
- [Preparing for and responding to a network shutdown](./shutdown.md) — the four levels of shutdown, what to agree with people beforehand, and how to work during and after one
- [Emergency help](../help/index.md) — step-by-step lists for a compromised account, a lost device, and getting help across borders
- [Phone numbers and connectivity abroad](./travel-connectivity.md) — where traffic exits with roaming, a travel eSIM, or a local SIM card, plus hotel Wi-Fi and travel routers
- [LGBTQ+ digital safety](./lgbtq.md) — the border section there covers the same device prep with attention to dating apps and destinations that criminalize same-sex conduct.
- [Threat modeling](../basics/threat-model.md) — the five questions to ask before deciding how far to minimize for a given trip.
- [Maintaining multiple online identities](../basics/multiple-identities.md) — keeping business contacts, conference socializing, and personal accounts on separate layers, so one being flagged doesn't reach the others.
- [My preparation checklist](../utils/checklist.md) — the pre-departure steps from this page, plus the everyday baseline, as a list you can tick off; encrypted with a passkey and kept on your device.
- [OONI Coverage](https://anoni.net/en/projects/asn-coverage/){target="_blank"} — how completely OONI measurements cover each network in the region, on the community site.
- [EFF — Things to Consider When Crossing the U.S. Border](https://ssd.eff.org/module/things-consider-when-crossing-us-border){target="_blank"} — the canonical US-border guide, and EFF's deeper [Digital Privacy at the U.S. Border](https://www.eff.org/wp/digital-privacy-us-border-2017){target="_blank"} whitepaper.
- [Access Now Digital Security Helpline](https://www.accessnow.org/help/){target="_blank"} — 24/7 multilingual support if a device is seized or you're detained.

[^1]: [Signal — Secure Value Recovery and Secure Backups](https://signal.org/blog/introducing-secure-backups/){target="_blank"} — Signal's end-to-end-encrypted backup feature, shipped in v8.0 (February 2026).
[^2]: [Fifth Amendment Does Not Protect Against Biometric Phone Unlock, Says 9th Circuit Appeals Court](https://idtechwire.com/fifth-amendment-does-not-protect-against-biometric-phone-unlock-says-9th-circuit-appeals-court/){target="_blank"} — ID Tech Wire, on the legal asymmetry (in the US) between compelling a passcode versus a fingerprint or face. The legal protection is US-specific; the practical point (biometrics are easier to compel physically) is general.
[^3]: [BFU and AFU Lock States](https://blogs.dsu.edu/digforce/2023/08/23/bfu-and-afu-lock-states/){target="_blank"} — DigForCE Lab, Dakota State University, on why a powered-off "before first unlock" device resists forensic extraction far better than one that has been unlocked since boot.
[^4]: [Border Search of Electronic Devices at Ports of Entry](https://www.cbp.gov/travel/cbp-search-authority/border-search-electronic-devices){target="_blank"} — U.S. Customs and Border Protection, official statement of CBP's warrantless device-search authority.
[^6]: [Examined under Schedule 7 of the Terrorism Act 2000: What are my rights?](https://www.libertyhumanrights.org.uk/advice_information/examined-under-schedule-7-of-the-terrorism-act-2000-what-are-my-rights/){target="_blank"} — Liberty, on the obligation to answer questions and supply passwords, and that refusal is a criminal offence.
[^7]: [Security Alert: Refusal to Give the Government Passwords to Personal Mobile Devices Criminalized in Hong Kong](https://hk.usconsulate.gov/security-alert-2026032601/){target="_blank"} — U.S. Consulate General Hong Kong & Macau, 26 March 2026. The amendment itself is in the [Government Gazette notice of 23 March 2026](https://www.info.gov.hk/gia/general/202603/23/P2026032300310.htm){target="_blank"}. Penalty figures follow [Hong Kong Free Press](https://hongkongfp.com/2026/03/23/hong-kong-introduces-offence-requiring-national-security-suspects-to-hand-over-passwords/){target="_blank"} (23 March 2026) and [The Standard](https://www.thestandard.com.hk/politics/article/327446/Hong-Kong-enacts-National-Security-Law-Amendments-allowing-police-to-demand-device-passwords){target="_blank"}; for the scope of who can be designated to supply a password, see [Hivos EU SEE's legal analysis](https://eusee.hivos.org/alert/hong-kong-amends-national-security-law-implementation-rules-to-expand-police-powers/){target="_blank"}, which also notes that the customs powers added at the same time cover seizure of seditious material rather than device decryption.
[^8]: [New rules let China's state security police check people's devices](https://www.rfa.org/english/news/china/security-police-check-devices-05082024130107.html){target="_blank"} — Radio Free Asia, on the Ministry of State Security procedures effective 1 July 2024 governing inspection of personal electronic devices. The first-hand accounts of phone checks at the Futian crossing and Shanghai airport are reported by [TVBS](https://news.tvbs.com.tw/world/2479452){target="_blank"} (8 May 2024); Taiwan's Straits Exchange Foundation advises auditing both [phones and personal computers](https://www.sef.org.tw/article-1-204-16295){target="_blank"} before travel.
[^9]: [Malaysia: Country chapter — World Report 2024](https://www.hrw.org/world-report/2024/country-chapters/malaysia){target="_blank"} — Human Rights Watch, on Section 377, state-level Islamic enforcement, and the use of app data in enforcement actions against LGBTQ+ people.
[^10]: [Can immigration check your phone when you arrive in Thailand?](https://thethaiger.com/travel/guides-travel/can-immigration-check-your-phone-when-you-arrive-in-thailand){target="_blank"} — The Thaiger, on the warrant requirement under the Computer Crime Act for accessing internal device data, and the separate, severe lèse-majesté exposure.
[^11]: [Provisions of the State Council on Exit and Entry Administration](https://www.gov.cn/zhengce/content/202607/content_7077172.htm){target="_blank"} — full text on the Chinese government portal, promulgated 31 July 2026 and effective 15 September 2026; Article 3 covers the electronic-data demand, Article 4 the exit bans (its third limb carries no outer limit), Article 6 the withholding of notice. Taiwan's reminders are reported in [the Straits Exchange Foundation's cross-strait trade bulletin](https://www.seftb.org/cp-1021-2753-732f6-1.html){target="_blank"} (5 August 2026) and by [CNA](https://www.cna.com.tw/news/acn/202608060280.aspx){target="_blank"} (6 August 2026, naming technology and semiconductor staff). The three exit-ban cases and the clean-phone advice are reported by [Liberty Times](https://news.ltn.com.tw/news/politics/breakingnews/5638161){target="_blank"} (12 November 2026, in Chinese).
[^12]: [Mobile phone registration for travelers entering Myanmar](https://www.dfdl.com/insights/legal-and-tax-updates/myanmar-mobile-phone-registration-for-travelers-entering-myanmar/){target="_blank"} — DFDL, 17 July 2026, for the PD Form declaration, the 30-day CEIR deadline, and the documents required. [The Star](https://www.thestar.com.my/aseanplus/aseanplus-news/2026/07/17/passengers-entering-myanmar-limited-to-two-mobile-phones-each){target="_blank"} (17 July 2026) reports the two-phone limit, the cap of two registrations within one year of the first declaration, and that it covers land crossings and seaports as well as airports.
[^13]: [MCMC introduces mandatory standard to tighten prepaid SIM card registration](https://www.thestar.com.my/news/nation/2026/02/26/mcmc-introduces-mandatory-standard-to-tighten-prepaid-sim-card-registration){target="_blank"} — The Star, 26 February 2026: biometric passport verification for non-citizens, two SIMs per operator, and tourist SIMs terminated after three months. [Lowyat.NET](https://www.lowyat.net/2026/384391/mcmc-enforces-prepaid-sim-registration-rules/){target="_blank"} describes the same check as facial recognition against the passport. For Indonesia, [Bisnis.com](https://teknologi.bisnis.com/read/20260701/101/1984663/registrasi-sim-card-baru-wajib-pakai-biometrik-mulai-hari-ini-berikut-ketentuannya){target="_blank"} (1 July 2026) sets out the passport-or-residence-permit plus facial-biometric requirement for foreigners under Communications and Digital Ministerial Regulation No. 7 of 2026.
