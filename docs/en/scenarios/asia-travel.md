---
title: Device minimization and border crossings in Asia
description: What to change in your preparation for borders in East and Southeast Asia. Covers which destinations call for a separate phone, VPN and SIM choices, what is blocked or risky in each place, and what to do if a phone is searched, seized or cut off. For anywhere else, prompts to brief yourself with your own AI.
icon: material/bag-suitcase-outline
---

# :material-bag-suitcase-outline: Device minimization and border crossings in Asia

On most trips your everyday phone causes no trouble. In a few places it can be searched at the border or stop connecting to the apps you rely on, and even a like you tap there can break local law. Prepare before you leave, because some tools cannot be downloaded once you arrive.

<span class="moved-anchor" id="Why-minimize-before-you-travel"></span>How to clean up a phone is covered in [preparing for a device to be searched or taken](../tools/device-checks.md). This page covers what changes with the destination in East and Southeast Asia. For the United States, use EFF's [guide to crossing the US border](https://ssd.eff.org/module/things-consider-when-crossing-us-border){target="_blank"}, which describes US law and does not carry over to Asia.

!!! tip "If you are short of time"

    - Check [your destination](#Per-jurisdiction-border-context-Asia), and whether it calls for [a separate phone](#The-clean-device-strategy)
    - Install [a VPN](../tools/vpn-guide.md) at home and connect once to test it. For mainland China, prepare at least two with obfuscation. For Myanmar, read [that note](#Macau-and-the-rest-of-the-region) before you install one
    - Clean up your phone and laptop, and power them off completely before the checkpoint
    - Write the numbers of [your embassy or consulate](#You-are-detained-out-of-contact-or-questioned-over-something-you-posted), a lawyer and a colleague on paper

!!! warning "Checked in December 2026, not legal advice"

    Blocking and entry rules can change within months. Before you leave, check [OONI Explorer](https://explorer.ooni.org/){target="_blank"} for recent measurements and official sources for SIM and entry rules. The reasoning and sources for each place are in the [full per-jurisdiction notes](https://anoni.net/en/join/privacy-guide/asia-travel-notes/){target="_blank"} on the community site.

## Before you leave { #Back-up-before-you-go-and-watch-the-cloud-double-edge }

- <span class="moved-anchor" id="At-the-border-conduct-and-device-state"></span>**Devices**: follow [preparing for a device to be searched or taken](../tools/device-checks.md). Back up, pause sync, then sign out of accounts and delete files this trip does not need. Set a long passcode, turn off face and fingerprint unlock, and power off before a checkpoint. If your employer owns the device, ask IT whether you may clean it, or borrow one kept for travel
- **Connection tools**: install a VPN and test it at home. For Myanmar, read [that note](#Macau-and-the-rest-of-the-region) first. Tor Browser is the backup if the VPN is blocked, with [bridges](../tools/tor-browser-advanced.md#Bridges-for-where-Tor-is-blocked) set up in advance for Thailand, Vietnam, Cambodia and mainland China. For mainland China, prepare at least two VPNs [with obfuscation](../tools/vpn-guide.md#Why-obfuscation-matters-more-and-more), which makes the traffic look like ordinary web browsing
- **Messaging**: use an end-to-end encrypted app such as Signal, and agree with colleagues on a backup. Signal is blocked in mainland China and Myanmar
- <span class="moved-anchor" id="SIM-eSIM-and-the-history-that-travels-with-you"></span>**Phone number**: buy a local SIM only if you need a local number, because most places tie it to your passport and some also require a face scan. Roaming, or a travel eSIM bought outside the destination, usually needs no local registration, though rules are changing and the local network still sees your phone's location and identifiers (see [phone numbers and connectivity abroad](./travel-connectivity.md))
- **Login codes**: move them to an authenticator app or your home number, and write backup codes on paper, so that losing a local SIM or your phone does not lock you out
- **Check-ins**: agree how often you will report in, and how long a silence should last before someone acts (see [a contact plan](../tools/contact-plan.md))

You can tick these off in [my preparation checklist](../utils/checklist.md). [Install this site as an offline app](../help/index.md) so that you can still read it without a connection.

## A separate phone { #The-clean-device-strategy }

| Destination | What to do |
|---|---|
| Hong Kong, mainland China, Myanmar | Take a separate phone and leave your everyday phone at home |
| Elsewhere in East and Southeast Asia | Cleaning up your everyday phone is enough for most people |
| Anywhere your work or identity puts you at risk, such as reporting on a sensitive subject or meeting local activists | Take a separate phone |

We found no record of routine phone inspections at the border in Thailand, Vietnam or Cambodia. Public information is thin, so this is not a guarantee.

To set up a separate phone:

1. Use a phone that still receives security updates, and factory-reset it
2. Sign in with a new Apple or Google account, not your everyday email, social or cloud accounts
3. Install only what the trip needs, such as maps, bookings and one messaging app. Check [your destination](#Per-jurisdiction-border-context-Asia) before you add a VPN
4. Set a long passcode, turn off face and fingerprint unlock, and test that you can reach the people you need to
5. Decide on the number. Roaming on your own SIM links this phone to your registered number, and a separately bought travel eSIM avoids that

Reset it when you get back, and keep it for the next trip.

### Phones and SIMs bought abroad { #Buying-a-burner-abroad-and-taking-it-home }

Buying a phone or SIM at your destination does not make you anonymous, because local SIMs are registered to your passport almost everywhere in the region. A phone also has its own identifier (IMEI), so the carrier can still recognize it after you change the SIM. Signing in to an everyday account, or carrying both phones switched on, also links the phone to you.

<span class="moved-anchor" id="What-changes-when-you-take-it-home"></span>Do not put your home SIM in the separate phone when you return, because that ties it to your registered number. Tourist SIMs usually expire within 30 days to three months, so they do not work as a long-term second line.

If you live in mainland China, your phone may be inspected when you return, and a foreign number that keeps roaming there stands out. Clean up before the trip home as well.

## Destination notes { #Per-jurisdiction-border-context-Asia }

### United States and United Kingdom { #United-States-and-United-Kingdom-the-rules-people-already-know }

- **United States**: border officers can search phones and laptops without a warrant. A citizen who refuses to unlock one cannot be denied entry, but the device may be held. A non-citizen may be denied entry[^4]
- **United Kingdom**: under Schedule 7 of the Terrorism Act 2000, officers at ports and airports can stop travelers without suspicion, examine devices and require passwords. Refusing is a criminal offence[^6]

### Hong Kong

Since 23 March 2026, anyone under a national security investigation, or believed to know the password of a device involved in one, must provide it. Refusing carries up to one year in prison, and knowingly giving false information up to three[^7]. The US State Department says this applies to everyone, including people who only change planes at the airport[^hk-transit].

An ordinary crossing is unlikely to lead to a demand. If one comes, refusing is itself the offence, so take a separate phone and keep sensitive material outside Hong Kong. [Full Hong Kong notes](https://anoni.net/en/join/privacy-guide/asia-travel-notes/#Hong-Kong){target="_blank"}

### Mainland China

Google, WhatsApp, Signal, Telegram, X and Wikipedia are blocked. Using a VPN is a legal grey area for individuals, and the state security ministry warned publicly in late 2025 that it would hold people to account. Install at least two VPNs with obfuscation before you go, and assume every connection is monitored. For Tor, try WebTunnel bridges first. Roaming on a foreign number usually sends traffic out through its home country, which often avoids local blocking.

This site probably won't load on networks there, so save the pages you need before you go (see [offline reading](../offline.md)). If your phone is inspected, saved pages can be seen too. The site stores its core chapters automatically. To carry only a few pages, press "Clear all offline content" on the offline reading page first, then tick the ones you want.

Since July 2024, state security officers can inspect phones and computers. Officials say this does not target ordinary people, and public accounts so far concern phones[^8]. Since 15 September 2026, entry and exit checks can also require travelers to hand over electronic data, and we found no public case of a traveler being asked under this rule. Taiwan has confirmed three cases in 2026 of its technology professionals being barred from leaving mainland China, and advises people in that field to take a clean phone or meet by video[^11]. [Full mainland China notes](https://anoni.net/en/join/privacy-guide/asia-travel-notes/#Mainland-China){target="_blank"}

### Singapore

Most travelers are not asked to unlock a phone, but police can search without a warrant when investigating some offences. The government can order corrections to statements it considers false, or block them, under POFMA, the online falsehoods law. Defamation and foreign interference laws can also apply to what you publish. [Full Singapore notes](https://anoni.net/en/join/privacy-guide/asia-travel-notes/#Singapore){target="_blank"}

### Malaysia

Content about the monarchy, religion or race, or seen as seditious, can break the law. Same-sex acts are criminalized, so see [the LGBTQ+ travel section](./lgbtq.md#Preparing-to-cross-into-a-less-friendly-jurisdiction). [Full Malaysia notes](https://anoni.net/en/join/privacy-guide/asia-travel-notes/#Malaysia){target="_blank"}

### Thailand

Insulting the monarchy carries 3 to 15 years in prison. That law and the Computer Crime Act apply to foreigners, and even a like or a share can lead to charges, so do not comment publicly on the monarchy. Messaging apps work at present, but blocking has grown, so set up Tor bridges before you go. [Full Thailand notes](https://anoni.net/en/join/privacy-guide/asia-travel-notes/#Thailand){target="_blank"}

### Macau and the rest of the region { #Macau-and-the-rest-of-the-region }

- **Macau**: carriers keep communication records, including location, for at least a year. If the trip passes through Hong Kong, prepare to the Hong Kong standard
- **Vietnam**: whether Tor connects depends on the carrier, so set up bridges. You can be fined for publicly teaching people how to get around blocking. Do not move a local SIM to another phone, because the carrier restricts outgoing calls within two hours of the switch and cuts the line off after 30 days without face verification
- **Cambodia**: independent news and human rights sites are blocked. A journalist was jailed for two years in 2026 over a Facebook video, so avoid posting about the military or the Thai border conflict
- **Indonesia**: platforms that have not registered are blocked, so check the services you rely on. A phone used with a local SIM has to be registered with customs on arrival
- **Philippines**: the government can block a platform by order, as it did with Discord for about a day in September 2026. Online libel is a crime
- **Japan, South Korea and Taiwan**: everyday tools are enough. South Korea filters some categories of site, so have a VPN ready if you depend on a particular one
- **Myanmar**: Facebook, WhatsApp, Signal and major VPNs are blocked, and Tor bridges may fail. Officers search phones for VPNs and social media content at checkpoints. The law punishes unlicensed VPN providers, and for a traveler, the risk is that officers find a VPN on the phone, so do not keep a VPN on a phone you will carry through checkpoints. Rely on the check-in times you agreed. You may bring at most two phones, must declare the IMEI of any unregistered one, and have 30 days to register it, which ties even a separate phone to your passport[^12]. Assume all communications are monitored, avoid buying a local SIM, and get advice from an organization with local experience before you go

[Full notes for the rest of the region](https://anoni.net/en/join/privacy-guide/asia-travel-notes/#Macau-and-the-rest-of-the-region){target="_blank"}

## Destinations not covered here { #ai-briefing }

The notes above cover a handful of crossings in Asia. For any other destination, paste the prompts below into an AI you use yourself and have it draft the same picture: censorship, legal risk, SIM registration, and emergency contacts. Then check each answer against the primary sources at the end of this section, and apply the preparation above as far as the answers call for.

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

## Conferences

- **Registration**: sign-up forms, badges and check-in leave a record that you attended. For a sensitive event, decide first which identity to use and whether to attend publicly
- **Work files**: do not take a work laptop with unpublished research into Hong Kong, mainland China or Myanmar. Borrow a wiped laptop and copy only the files for this event
- **Changing planes in Hong Kong**: prepare to the [Hong Kong](#Hong-Kong) standard even if you will not enter. If you have not booked yet, choose another connection where you can
- **Venue and hotel Wi-Fi**: use a VPN or mobile data for work, after checking the [Myanmar note](#Macau-and-the-rest-of-the-region) if you are there. Do not sign in to your accounts on venue or borrowed computers
- **Talks and posts**: local law can apply to your slides and social media posts. If they touch on local politics, the monarchy, religion or race, check with the organizers first

## If something goes wrong

### An app or website won't connect

If other sites load and only one app fails, that service is probably blocked. Turn on the VPN you set up at home. For a website, Tor Browser with a bridge also works, but it does not carry traffic from other apps. You can point Signal at a [Signal Proxy](../tools/signal-proxy.md). If the VPN fails too, switch to an obfuscated protocol, or to WebTunnel or Snowflake bridges. If only the hotel or venue network fails, try mobile data first.

### The whole area loses connectivity

A VPN or bridge cannot help in a shutdown. Follow the times and methods you agreed before leaving (see [preparing for and responding to a network shutdown](./shutdown.md)).

### A local SIM can't be registered or gets cut off

Use home-number roaming or a travel eSIM for data. If login codes already go to the local number, change that from a device that is still signed in, or use a backup code.

### You are asked to unlock a device, or it is taken { #Your-device-was-out-of-your-sight-at-the-border }

Refusing at the border commonly means being denied entry or having the device held, depending on the place. In a Hong Kong national security investigation it is a crime. Never give a false password or lie, and note the time, place and the officers' unit (see [when you are asked to unlock it](../tools/device-checks.md#When-you-are-asked-to-unlock-it)).

When you get the device back, do not sign in to anything on it until you have followed [returned to you](../tools/device-checks.md#Returned-to-you).

### A device is lost or seized

If it is lost or stolen, lock it remotely, ask your carrier to suspend the SIM and change your passwords, following [lost or stolen device](../help/index.md#Lost-or-stolen-device). If local authorities are holding it, ask a lawyer before you lock it, wipe it or change passwords, because these can be treated as obstruction in some places (see [still held by the authorities](../tools/device-checks.md#Still-held-by-the-authorities)).

### You are detained, barred from leaving, or out of contact { #You-are-detained-out-of-contact-or-questioned-over-something-you-posted }

Contact your embassy or consulate and a lawyer, and do not sign anything you cannot read. The same applies if you are questioned over a post. Look up your country's number before you travel and write it on paper. These cover Taiwanese and Chinese nationals:

- **Taiwanese nationals in most countries**: Ministry of Foreign Affairs, `+886-800-085-095`[^boca]
- **Taiwanese nationals in mainland China**: Straits Exchange Foundation, `+886-2-2533-9995`[^sef]
- **Taiwanese nationals in Hong Kong**: Taipei Economic and Cultural Office, `+852-6143-9012`[^teco-hk]
- **Taiwanese nationals in Macau**: Mainland Affairs Council office, `+853-6687-2557`[^boca]
- **Chinese nationals**: consular protection hotline, `+86-10-12308`

Journalists, human rights defenders and civil society groups whose accounts or devices are under attack can contact the [Access Now Digital Security Helpline](https://www.accessnow.org/help/){target="_blank"} at any hour.

## Updates and corrections { #Change-log }

Monthly changes are recorded in the [change log of the per-jurisdiction notes](https://anoni.net/en/join/privacy-guide/asia-travel-notes/#Change-log){target="_blank"}. If something here is out of date, tell us in the [community Matrix room](https://anoni.net/en/services/){target="_blank"} or write to [whisper@anoni.net](mailto:whisper@anoni.net).

## Where to go from here

- [Preparing for a device to be searched or taken](../tools/device-checks.md): cleaning up a phone, and what to do when you get it back
- [Phone numbers and connectivity abroad](./travel-connectivity.md): roaming, travel eSIMs, local SIMs and hotel Wi-Fi
- [Preparing for and responding to a network shutdown](./shutdown.md): what to agree beforehand, and how to stay in touch
- [Emergency help](../help/index.md): compromised accounts, lost devices and helplines

[^4]: [Border Search of Electronic Devices at Ports of Entry](https://www.cbp.gov/travel/cbp-search-authority/border-search-electronic-devices){target="_blank"} — U.S. Customs and Border Protection, official statement of CBP's warrantless device-search authority.
[^6]: [Examined under Schedule 7 of the Terrorism Act 2000: What are my rights?](https://www.libertyhumanrights.org.uk/advice_information/examined-under-schedule-7-of-the-terrorism-act-2000-what-are-my-rights/){target="_blank"} — Liberty, on the obligation to answer questions and supply passwords, and that refusal is a criminal offence.
[^7]: [Security Alert: Refusal to Give the Government Passwords to Personal Mobile Devices Criminalized in Hong Kong](https://hk.usconsulate.gov/security-alert-2026032601/){target="_blank"} — U.S. Consulate General Hong Kong & Macau, 26 March 2026. The amendment itself is in the [Government Gazette notice of 23 March 2026](https://www.info.gov.hk/gia/general/202603/23/P2026032300310.htm){target="_blank"}. Penalty figures follow [Hong Kong Free Press](https://hongkongfp.com/2026/03/23/hong-kong-introduces-offence-requiring-national-security-suspects-to-hand-over-passwords/){target="_blank"} (23 March 2026) and [The Standard](https://www.thestandard.com.hk/politics/article/327446/Hong-Kong-enacts-National-Security-Law-Amendments-allowing-police-to-demand-device-passwords){target="_blank"}; for the scope of who can be designated to supply a password, see [Hivos EU SEE's legal analysis](https://eusee.hivos.org/alert/hong-kong-amends-national-security-law-implementation-rules-to-expand-police-powers/){target="_blank"}, which also notes that the customs powers added at the same time cover seizure of seditious material rather than device decryption.
[^8]: [New rules let China's state security police check people's devices](https://www.rfa.org/english/news/china/security-police-check-devices-05082024130107.html){target="_blank"} — Radio Free Asia, on the Ministry of State Security procedures effective 1 July 2024 governing inspection of personal electronic devices. The first-hand accounts of phone checks at the Futian crossing and Shanghai airport are reported by [TVBS](https://news.tvbs.com.tw/world/2479452){target="_blank"} (8 May 2024); Taiwan's Straits Exchange Foundation advises auditing both [phones and personal computers](https://www.sef.org.tw/article-1-204-16295){target="_blank"} before travel.
[^11]: [Provisions of the State Council on Exit and Entry Administration](https://www.gov.cn/zhengce/content/202607/content_7077172.htm){target="_blank"} — full text on the Chinese government portal, promulgated 31 July 2026 and effective 15 September 2026; Article 3 covers the electronic-data demand, Article 4 the exit bans (its third limb carries no outer limit), Article 6 the withholding of notice. Taiwan's reminders are reported in [the Straits Exchange Foundation's cross-strait trade bulletin](https://www.seftb.org/cp-1021-2753-732f6-1.html){target="_blank"} (5 August 2026) and by [CNA](https://www.cna.com.tw/news/acn/202608060280.aspx){target="_blank"} (6 August 2026, naming technology and semiconductor staff). The three exit-ban cases and the clean-phone advice are reported by [Liberty Times](https://news.ltn.com.tw/news/politics/breakingnews/5638161){target="_blank"} (12 November 2026, in Chinese).
[^12]: [Mobile phone registration for travelers entering Myanmar](https://www.dfdl.com/insights/legal-and-tax-updates/myanmar-mobile-phone-registration-for-travelers-entering-myanmar/){target="_blank"} — DFDL, 17 July 2026, for the PD Form declaration, the 30-day CEIR deadline, and the documents required. [The Star](https://www.thestar.com.my/aseanplus/aseanplus-news/2026/07/17/passengers-entering-myanmar-limited-to-two-mobile-phones-each){target="_blank"} (17 July 2026) reports the two-phone limit, the cap of two registrations within one year of the first declaration, and that it covers land crossings and seaports as well as airports.
[^hk-transit]: [Hong Kong Travel Advisory](https://travel.state.gov/en/international-travel/travel-advisories/hong-kong.html){target="_blank"} — US Department of State, checked December 2026.
[^boca]: [Emergency assistance numbers for nationals abroad](https://www.boca.gov.tw/cp-87-2121-7a5da-1.html){target="_blank"} — Bureau of Consular Affairs, Taiwan (in Chinese), checked December 2026.
[^sef]: [Straits Exchange Foundation](https://www.sef.org.tw/){target="_blank"} — emergency line on the home page (in Chinese), checked December 2026.
[^teco-hk]: [Taipei Economic and Cultural Office, Hong Kong](https://www.teco-hk.org/Default.aspx){target="_blank"} — emergency assistance number (in Chinese), checked December 2026.
