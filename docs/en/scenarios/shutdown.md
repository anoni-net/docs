---
title: Preparing for and responding to a network shutdown
description: How to tell a slow connection, a blocked service, a regional shutdown and a power cut apart, and what still works in each. Covers what to prepare, ways to stay in touch without the internet, exchanging files during an outage, and what to do first when the connection returns.
icon: material/lan-disconnect
---

# :material-lan-disconnect: Preparing for and responding to a network shutdown

Your phone shows bars but messages will not send. Work out what kind of outage it is first, because one blocked app and a regional shutdown leave you with very different options. You cannot download tools or look up phone numbers once the network is down, so most of the preparation has to happen while it still works.

!!! tip "If you are short of time"

    - [Store this site on your device](../offline.md) so that you can read it without a connection
    - Check that your backups open with no network, encrypted ones above all
    - Agree a way to stay in touch without the internet, and a place and time to meet, with the three to five people you must reach (see [a contact plan](../tools/contact-plan.md))
    - Write important phone numbers on paper, and keep a power bank charged

## Levels of outage { #Four-levels }

| Level | How to tell | What still works | What not to do |
|---|---|---|---|
| <span class="moved-anchor" id="Level-one-slowdowns-and-intermittent-drops"></span>1. Slow or unstable | Text gets through, photos and videos fail | Text messages. Leave large files for later | Restart or reinstall repeatedly |
| <span class="moved-anchor" id="Level-two-specific-services-blocked"></span>2. Some services blocked | Other sites load on the same connection | Services that are not blocked, a VPN or Tor | Treat one failed app as a full shutdown |
| <span class="moved-anchor" id="Level-three-total-regional-outage"></span>3. The whole area offline | Mobile data and Wi-Fi both fail, for people around you too | Anything already stored, Bluetooth and local networks, handing things over in person, and possibly ordinary calls and texts | Keep retrying, which drains the battery |
| <span class="moved-anchor" id="Level-four-power-is-out-as-well"></span>4. Power out as well | The area has no electricity | Whatever battery is left, paper, and agreed meetings | Spend power on anything that can wait |

If you suspect level 2, open two or three other sites, then look up recent measurements for your area on OONI Explorer (see [checking whether you are blocked](../basics/network-censorship.md#Checking-whether-you-are-blocked)). The tools that can help are in [ways around blocking](../basics/network-censorship.md#Ways-around-blocking).

If there is nobody nearby to ask, work through these on your own phone:

1. Turn off any VPN and Wi-Fi, then use mobile data to open two or three sites you do not normally visit. Then try Wi-Fi alone. Sites you have visited may be stored on the device, so they prove nothing
2. If both fail, the outage may be wider than one line. If one company provides both your broadband and your mobile service, it may be only that company
3. Make a phone call. If it connects, use calls and texts first. Count a text as delivered only when you get a reply, and remember that iMessage on iPhone needs the internet, so it does not count as a text
4. If the call fails, try another number. If that fails too, go to the agreed place at the agreed time

Signal bars show only how strong the reception is, not whether the network behind the tower is working.

## Before an outage { #What-to-finish-beforehand }

- <span class="moved-anchor" id="What-needs-to-be-on-the-device-already"></span>**Offline content**: store [this site](../offline.md), an offline map of your area and any reference material you rely on. If your contacts exist only in the cloud, copy the important numbers onto paper
- **Connection and messaging tools**: a VPN or Tor Browser carries legal risk in some places, so read [the risks of circumvention](../basics/network-censorship.md#Risks-of-circumvention) first. Then install what you need and try it once. Briar also has to be installed beforehand
- **File tools**: on the [offline reading](../offline.md) page, select local file encryption, the file metadata stripper and screenshot redaction. None of these three is stored automatically. Select the scenario pages you need as well, then test everything with the network off
- <span class="moved-anchor" id="Backups-have-to-open-without-a-connection"></span>**Backups**: keep at least one copy on a computer or external drive, and open it once with the network off, because some services need to go online to decrypt. Files made with [local file encryption](../utils/age.md) open offline if that page is stored on your device. Keep a separate record of the password
- <span class="moved-anchor" id="Power"></span>**Power**: have a charged power bank, a car charger and a battery radio, and find out which places nearby keep power during a cut. A radio lets you hear news but not contact anyone
- <span class="moved-anchor" id="Agree-who-does-what-with-the-people-you-live-with"></span>**The people you live with**: decide who collects children and older relatives, and where they wait if nobody comes. If someone depends on powered medical equipment or refrigerated medicine, or cannot move easily, ask the hospital or supplier what to do in a power cut, and decide when you would leave
- **Paper at home**: write down emergency contacts, medicines and doses, and where documents are kept. Leave it in one place that everyone knows

## Agreeing things with other people in advance

Use [a contact plan](../tools/contact-plan.md) to settle whom to include, what to agree, how to confirm identity and how to keep it on paper. Then add these for an outage:

- <span class="moved-anchor" id="One-the-six-things-to-agree-on"></span>**When to meet**: the time each day, the place, how long to wait, and whether to try again the next day
- **How long to wait before you start looking**: if you agreed to meet, count from the first time the other person does not appear. If you did not, count from when the connection returns, because people often cannot send word during a shutdown
- <span class="moved-anchor" id="Five-three-steps-after-the-conversation"></span>**Where to meet**: walk there once at night and once on a weekend, and assume that lifts and public transport have stopped. At a protest, do not keep meeting at the same spot, because it can become a target
- <span class="moved-anchor" id="Four-the-trade-off-in-writing-it-down"></span>**Paper**: write the plan down, except any distress phrase, so that you can read it when your phone is dead. If you may be searched, carry only code names and numbers, and memorize where and when to meet (see [what to put on paper](../tools/contact-plan.md#What-to-put-on-paper))

### Backup channels { #Two-the-backup-channel-has-to-fail-differently }

Two messaging apps cannot back each other up, because a shutdown takes out both. Each option below fails under different conditions, so include at least one that does not use the internet:

| Channel | What to know |
|---|---|
| Ordinary calls and texts | When Myanmar cut mobile data in February 2021, the carrier Telenor said that voice and SMS stayed open[^telenor]. In Iran's January 2026 shutdown, mobile service was cut as well[^iran], so do not count on it. Check that VoLTE is turned on, or calls may fail even on a normal day |
| Landline | Phones on fiber or cable depend on a modem at home, and may stop in a power cut. During Taiwan's large outage in March 2022, landlines failed in some areas too[^cht]. To check in advance, unplug the power to the phone and modem and try a call |
| Bluetooth apps | [Briar](../tools/messaging-comparison.md) syncs with contacts nearby over Bluetooth or Wi-Fi with no internet. Its phone app is Android only. Both people must install it beforehand, and can add each other in person by scanning a QR code. Bridgefy relays messages through phones in between, and researchers have twice found flaws that let others read messages, track users or send messages in their name[^bridgefy], so do not use it for anything sensitive. Neither reaches people spread across a city |
| Satellite phone or internet | Needs power, and with satellite internet the other person must be online too. Some countries restrict it. India, for example, bans bringing in or using a satellite phone without permission[^satphone] |
| Meeting in person | Needs no power or network, as long as you agreed the place and time |

## During an outage { #Working-during-an-outage }

- <span class="moved-anchor" id="Break-the-work-into-units-that-finish-offline"></span>**Work**: do the writing, sorting and captioning that needs no network, and list what you have to look up later. Save files to the device, because text in an online editor may be lost if the tab closes before it syncs
- **Power**: dim the screen and check for a connection only at set times each day, taking turns if you are in a group. Use airplane mode only when you are not waiting for a call, text or Bluetooth message, because it stops you receiving them
- <span class="moved-anchor" id="Everything-starts-syncing-at-once"></span>**Automatic sync**: turn it off for photos and backups. Otherwise everything uploads at once when the connection returns, including photos you have not decided to share
- <span class="moved-anchor" id="What-is-queued-may-no-longer-be-safe-to-send"></span>**Unsent messages**: go through them while you are still offline, because they send themselves as soon as a connection appears. Delete any that should no longer go out, or that must wait until you know the other person is safe, and note the content elsewhere. Things may have changed, and something you meant to publish could now reveal a location or put someone at risk
- <span class="moved-anchor" id="When-the-outage-runs-into-days"></span>**If it lasts for days**: sort out food, water and sleep before communication. After Kashmir was cut off in 2019, thousands of people a day took trains to towns with a connection, to apply for jobs or send email[^kashmir]. Ukraine's government opens public shelters with power, heating and internet during long power cuts[^ukraine]. Find out whether your government or neighborhood has announced anything similar, and tell your family where you are going before you leave

### Exchanging files with people nearby { #Exchanging-things-with-the-person-in-front-of-you }

Once stored on your device, these browser tools work with no network and send nothing out:

| To do this | Use |
|---|---|
| Move a file to another device | [QR code frame stream](../utils/qr-stream.md). One device plays it and the other reads it with a camera. Best for small files |
| Give someone a web address or text | [QR code generator](../utils/qrcode.md) and [QR code reader](../utils/qr-read.md) |
| Send a file with someone on a USB stick | Encrypt it with [local file encryption](../utils/age.md) first. Agree the password with the recipient beforehand or tell them by phone, and do not give it to the person carrying the file. The recipient needs the tool stored on their device too |
| <span class="moved-anchor" id="Get-what-you-are-sending-ready-before-connectivity-returns"></span>Prepare photos and screenshots to send later | [File metadata stripper](../utils/strip-metadata.md) and [screenshot redaction](../utils/redact.md) |

The metadata stripper cannot handle HEIC photos, the iPhone default. Before taking photos you may need to share, go to Settings > Camera > Formats and choose Most Compatible. <span class="moved-anchor" id="Where-the-tools-do-not-help"></span>Screens and cameras use a lot of power, so switch to paper or talking in person when the battery is low.

## When the connection returns { #The-moment-connectivity-returns }

Queued messages and photos may go out the moment a connection appears, so deal with automatic sync and unsent messages during the outage (see above). Then go in this order:

1. <span class="moved-anchor" id="Check-on-the-other-person-before-transferring-anything"></span><span class="moved-anchor" id="Three-whoever-checks-has-to-know-the-answer-already"></span>Open one channel only. Check that the other person is safe, that it is really them, and that the channel can still be trusted. If someone has a new number or account, call the old number first, then ask the question you agreed (see [confirming it is really them](../tools/contact-plan.md#Confirming-it-is-really-them))
2. <span class="moved-anchor" id="Location-and-time-travel-with-the-content"></span>Photos usually carry the place and time they were taken. Remove both before you send any photo (see [before you hand over files and photos](../tools/share-files.md))
3. Send messages and files only once you know their situation
4. Before you turn photo sync back on, move anything that must not be uploaded to a place that does not sync. The stripper makes a new copy, so the original in your library still has its location. Also check each app that has location access, and turn off what it does not need

If the shutdown came during a protest or conflict and your phone may be searched, also follow [preparing for a device to be searched or taken](../tools/device-checks.md).

## In Taiwan { #Taiwan-in-context }

- **Power cuts**: Taipower's line `1911` answers 24 hours a day. It is free from landlines and mobiles, with a limit of 5 minutes per call[^taipower]
- **Internet faults**: call your own carrier, and write its number on paper beforehand
- **Emergencies**: `110` for the police, `119` for fire and ambulance

Taiwan's international connections depend on undersea cables. You can zoom in on the landing points, substations and main transmission lines on the [Tor relay globe](../games/tor-network.md), and [ASN diversity and Taiwan's observation gap](https://anoni.net/en/projects/asn-coverage/asn-diversity/){target="_blank"} shows which networks are being measured. This tells you how concentrated the infrastructure is, not when an outage will happen.

## Different situations { #How-this-differs-by-role }

The journalist, protest and election observer pages are not stored automatically, so select the ones you need on the [offline reading](../offline.md) page.

| Situation | What to add |
|---|---|
| [Journalists](./journalist.md) | You may still need to file stories while protecting your sources. CPJ interviewed reporters in Iran, Gaza and Sudan about how they manage[^cpj] |
| [Protests and actions](./activist.md) | How to reach each other when the group chat fails, and what to do when someone is missing |
| [Election observers](./activist.md#Election-observation) | Follow the mission's reporting plan |
| [Travel and borders](./asia-travel.md) | Parts of Myanmar are cut off often, so agree on contact methods before you go |

## Sources and limits { #How-well-evidenced-this-is }

Phone calls and travelling to a place with a connection are reported from real shutdowns, and the public shelters come from long power cuts. Contact lists on paper, agreed meetings and waiting times follow disaster-preparedness and journalist-safety advice. We looked at shutdowns in Iran, Myanmar, Kashmir, Sudan, Ethiopia, Ukraine, Cuba and Hong Kong, and found no record of individuals using these arrangements, or the browser tools on this page. The arrangements cost little, so they are still worth making. Try them once after you agree on them.

<span class="moved-anchor" id="What-this-page-does-not-do"></span>Any backup can fail, so prepare more than one. Rules on communications differ by country, so ask a local lawyer about your own case.

## Where to get help

- [Emergency help](../help/index.md): steps for accounts, devices and shutdowns
- [Access Now Digital Security Helpline](https://www.accessnow.org/help/){target="_blank"}: digital security help for journalists, activists and civil society groups, 24 hours a day
- [Access Now #KeepItOn](https://www.accessnow.org/keepiton/){target="_blank"}: reporting and tracking shutdowns around the world

## Related reading

<span class="moved-anchor" id="Three-things-you-can-do-now"></span>

- [A contact plan with family and colleagues](../tools/contact-plan.md): confirming identity, what to agree, and keeping it on paper
- [Offline reading](../offline.md): storing this site and its browser tools on your device
- [How network blocking works and how to get around it](../basics/network-censorship.md): when only some sites or apps fail
- [Comparing anonymous messaging tools](../tools/messaging-comparison.md): how Briar and other tools behave without a network

[^telenor]: [Data network restored in Myanmar](https://www.telenor.com/media/newsroom/data-network-restored-in-myanmar/){target="_blank"} — Telenor, February 2021.
[^iran]: [Iran plunged into digital darkness](https://www.accessnow.org/press-release/keepiton-iran-digital-darkness-human-rights-abuses/){target="_blank"} — Access Now, January 2026.
[^cht]: [Central News Agency report](https://www.cna.com.tw/news/ahel/202203030188.aspx){target="_blank"} — 3 March 2022 (in Chinese).
[^bridgefy]: [Mesh Messaging in Large-scale Protests: Breaking Bridgefy](https://eprint.iacr.org/2021/214){target="_blank"} and [Breaking Bridgefy, again](https://www.usenix.org/conference/usenixsecurity22/presentation/albrecht){target="_blank"} (USENIX Security 2022).
[^satphone]: [Satellite phones in India](https://www.indembassy-tokyo.gov.in/eoityo_pages/Njcz){target="_blank"} — Embassy of India, Tokyo, checked December 2026.
[^kashmir]: [How 'Internet Express' is helping Kashmiris go online](https://www.aljazeera.com/features/2020/1/13/how-internet-express-is-helping-kashmiris-go-online){target="_blank"} — Al Jazeera, 13 January 2020.
[^ukraine]: [Points of Invincibility operational now](https://www.kmu.gov.ua/en/news/mvs-rozpochali-robotu-punkti-nezlamnosti){target="_blank"} — Government of Ukraine, 24 November 2022.
[^cpj]: [How Middle East journalists report during internet blackouts](https://cpj.org/2026/04/how-middle-east-journalists-report-during-internet-blackouts/){target="_blank"} — CPJ, April 2026.
[^taipower]: [Taipei City Branch](https://service.taipower.com.tw/branch/d102/xmdoc/cont?xsmsid=0M242581318996871074&sid=0M244383200091891115){target="_blank"} — Taiwan Power Company (in Chinese), checked December 2026. Not free from public phones.
