---
title: Activists and protest digital safety
description: Protest and mobilization digital safety is well covered by EFF in several regional languages; this page adds the Asia-Pacific delta and points you to the canonical guide. Also covers election observation.
icon: material/bullhorn-outline
---

# :material-bullhorn-outline: Activists and protest digital safety

Digital preparation for protests and mobilization, what to bring, what to leave at home, how to handle your phone if you are detained, is one of the best-covered topics in English-language digital safety, and the canonical guide is already translated into the region's major languages.

!!! info "We point outward on this one"

    EFF's [Attending a Protest](https://ssd.eff.org/module/attending-protest){target="_blank"} is the reference we use, available in Thai, Vietnamese, and Burmese among other languages. The [Digital First Aid Kit](https://digitalfirstaid.org/){target="_blank"} and Security in a Box cover the same ground with regional translations. We don't reproduce that work; this page is the regional delta. For watching a count or joining an observation mission, go to [election observation](#Election-observation).

## The Asia-Pacific delta

A few things the general guides under-weight for this region:

- **Real-name SIM registration**: Across most of the region the SIM in your phone is tied to your legal identity, so "burner" expectations from other contexts don't hold. A cheap second handset with a prepaid SIM still carries a registered identity in many jurisdictions. Do not get around this with a SIM registered to someone else. Mainland China prohibits [unlawfully selling, renting or lending phone cards](https://www.spp.gov.cn/spp/fl/202209/t20220902_575631.shtml){target="_blank"} (Article 31). Taiwan requires a transferred number to be [re-registered](https://law.moj.gov.tw/LawClass/LawAll.aspx?PCode=D0080226){target="_blank"} (Article 16), and courts there have convicted people whose handed-over numbers were later used for fraud (for example New Taipei District Court, case 114-Yi-1122, December 2025).
- **Device search at borders and checkpoints**: For cross-border organizers the device-search risk is often higher leaving or entering than at the event itself. See the [cross-border travel](./asia-travel.md) guide.
- **Network-level observation**: Deep packet inspection and lawful-intercept tooling documented in the region means network surveillance belongs in the threat model, not just on-the-ground policing.
- **Coordination metadata**: Group-chat membership is itself sensitive: who is in the room, who joined when. Content encryption alone does not cover it. See [anonymity, privacy, pseudonymity, and confidentiality](../basics/anonymity-vs-privacy.md).
- **Pre-event venue detail**: Anthropic's September 2026 abuse report documented a cluster of banned accounts tied to Chinese municipal security bureaus, one operation of which produced advance venue intelligence on lawful public events overseas, including assembly points, routes, and end points, for a democracy march in Vancouver, a Uyghur cultural event in Turkey, and screening sessions at the Oslo Freedom Forum. Publish the region and the date early, hold the exact address for registered attendees until the day before, and keep routes and exit plans with the on-site team. Our [summary of the report](https://anoni.net/en/articles/anthropic-threat-report-taiwan/){target="_blank"} has the page numbers.
- <span id="Organizations-with-a-fixed-address"></span>**Organizations with a fixed address**: Churches, associations and NGOs that hold regular public meetings should first review what their website, event pages and past event records already show, then decide when to publish details of a single event.
- <span id="Verifying-group-members"></span>**Private coordination groups are a target in themselves**: A commercial intelligence vendor documented in Anthropic's September 2026 abuse report sold exactly this, with fake accounts joining private WhatsApp and Telegram groups to harvest member lists before escalating to phishing and device compromise (pp. 82-85, via a 2023 Forbidden Stories investigation the report cites). Know who vouched for each member, announce who invited a new one, review the member list each quarter, and keep full contact lists out of the group. Our [summary of the report](https://anoni.net/en/articles/anthropic-threat-report-taiwan/){target="_blank"} has the page numbers.
- **Deleting records afterwards**: Once someone has been summoned or detained, or a case is likely, ask a lawyer before anything is deleted. In Taiwan, Article 165 of the Criminal Code punishes destroying evidence in another person's criminal case. A disappearing-message period agreed before the action and applied routinely reads very differently from a sudden purge.

## Hong Kong: a sharper risk tier

Everything in the delta above still applies, but Hong Kong sits in a different risk category, not just a stricter version of the same one. Since the 2020 National Security Law and the 2024 Safeguarding National Security Ordinance ([the Article 23 legislation](https://hongkongfp.com/article23-security-law/){target="_blank"}), the maximum sentence for sedition alone rose from 2 years to 7, and to 10 with a foreign element. National-security police can seize a device under warrant, and a decryption obligation in force since March 2026 compels a person under national-security investigation to hand over device passwords, with up to a year's imprisonment for refusal (see the Hong Kong entry in our [VPN risks and choices](../tools/vpn-guide.md) guide for the fuller legal picture). Assembly participation, group-chat membership, and ordinary device content can all become evidence in a national-security case, a different order of consequence than the fine-based public-order enforcement common elsewhere in the delta above.

Local organizations that once absorbed this kind of risk, the Civil Human Rights Front and the Hong Kong Confederation of Trade Unions among them, dissolved under pressure in 2021. Treat "there's a local group that handles this" as no longer reliably true, and route to international organizations instead: [Reporters Without Borders](https://rsf.org/en){target="_blank"}, the [Committee to Protect Journalists](https://cpj.org/){target="_blank"}, the [Access Now Digital Security Helpline](https://www.accessnow.org/help/){target="_blank"} (24/7, multilingual), and [Citizen Lab](https://citizenlab.ca/){target="_blank"} for device forensics.

## Election observation

!!! warning "Do not use this section to observe elections in Hong Kong"

    Since Hong Kong changed its electoral system in 2021, candidates have to pass a vetting committee before they can stand, and the opposition is effectively shut out[^hk-election]. Any independent observation or monitoring there as a member of civil society, alone or in a group, may be treated as foreign interference. That is our reading of how the offences are written, and we have found no public prosecution for it. To follow elections in Hong Kong, read the reports that international organizations have already published instead of observing yourself.

If you watch a count, or serve as an accredited poll watcher, openly and lawfully where you live, you rarely need to hide who you are. That does not hold where observing itself draws hostility. Check the local rules on phones and filming first. If you are observing in another country, also read [observing abroad](#Observing-abroad).

### Phones at polling places in Taiwan

- **While voting is under way**: nobody except officials on duty may bring a phone, or anything else that can film, into a polling station unless it is powered off. The fine is NT$30,000 to NT$300,000[^tw-recall]
- **During the count**: the public can watch from the viewing area and may take photos and video. Do not use a flash or extra lighting, let yourself or your equipment cross out of the viewing area, block anyone's view, disrupt the count, or point your camera at particular staff[^tw-cec]
- **Reporting results**: the results sheet is posted at the door after the count[^tw-recall]. A photo of it is more reliable than notes taken by ear
- **Poll watchers**: a candidate or party nominates them, or in a recall the lead petitioner and the person facing recall, and the election commission appoints them[^tw-recall]. Ask at the briefing whether you may use a phone on duty

### Location and time in your records

Check first that you are allowed to take the picture. In Taiwan, follow the rules above. Elsewhere, look up the law on photographing polling places and voters.

The time and place in a photo can prove when and where a violation happened. They can also help someone find the people in it, so decide by what the photo shows:

| What it shows | What to do |
|---|---|
| An empty ballot box, a posted results sheet, a queue where nobody can be recognized | Keep the time and location, and leave the original untouched |
| Election staff, voters or other observers who could be harmed if identified | Avoid faces and name tags when you shoot. Remove the location and time and cover faces and name tags in any copy you hand over (see [before you hand over files and photos](../tools/share-files.md)). Move the original to an encrypted computer or drive soon after you leave, then delete it from the phone |

In written notes, use a role or code such as "observer, station 4" unless the name itself matters. Record counts and incidents on the mission's own form, not across chat messages. Agree with the mission before you go on how long group messages are kept and which records must be preserved. Once a legal case is likely, ask a lawyer before you delete anything.

### Observing abroad

Accreditation asks for your name, passport and organization, so the host government probably knows who you are already. Your preparation is mainly about protecting the people who give you information:

- **Devices**: follow [preparing for a device to be searched or taken](../tools/device-checks.md), and check [the rules at your destination](./asia-travel.md). What happens if you refuse to unlock a phone depends on your nationality and the place, so ask the mission to explain it before you leave
- **Reporting**: follow the mission's security plan. Agree on a main and a backup channel, how often to report, and who acts if you go silent (see [a contact plan](../tools/contact-plan.md)). Some governments cut the internet around elections, so also read [preparing for a network shutdown](./shutdown.md)
- **Names**: the members of a mission's group chat are a list of its observers. Where the risk is high, use smaller groups and leave the full list with whoever is responsible for it
- **Harassment**: nonpartisan citizen observers face growing harassment and violence[^gndem]. Save any threatening messages and tell the mission, so that the organization can respond publicly
- **If you are detained**: contact the mission, your embassy or consulate, and a lawyer. Write the numbers on paper before you leave

For conditions in a particular Asian country, ask [ANFREL](https://anfrel.org/){target="_blank"}, which organizes and trains observer missions across the region. For methods, see the OSCE's [election observation handbooks](https://www.osce.org/odihr/elections/handbooks){target="_blank"}.

## Where to go from here

- [A contact plan with family and colleagues](../tools/contact-plan.md) — check-ins, an outside contact, and rules for group chats
- [Preparing for a device to be searched or taken](../tools/device-checks.md) — the shared steps for before, during, and after, with the rules in Taiwan
- [What an ordinary person should actually do](./everyday-baseline.md) — the shared baseline underneath every scenario, which this page assumes you already have
- [Attending a Protest](https://ssd.eff.org/module/attending-protest){target="_blank"} — the canonical guide, in multiple languages
- [Cross-border travel and device searches](./asia-travel.md) — for organizers moving across the region
- [Threat modeling](../basics/threat-model.md) — run the five questions for your specific action
- [Maintaining multiple online identities](../basics/multiple-identities.md) — separating an organizing identity from a day job, and how to retire it afterwards
- [Access Now Digital Security Helpline](https://www.accessnow.org/help/){target="_blank"} — 24/7 multilingual support if you or someone in your network is detained or a device is seized

[^tw-recall]: [Civil Servants Election and Recall Act](https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=D0020010){target="_blank"} (in Chinese), Articles 57, 65, and 106 — Laws & Regulations Database of the Republic of China (Taiwan). Checked 2026-12-25. The [Presidential and Vice Presidential Election and Recall Act](https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=D0020053){target="_blank"} (in Chinese), Article 61, carries the same ban.
[^tw-cec]: [Polling station staff handbook for the 2024 presidential and legislative elections](https://2024.cec.gov.tw/data/file/02fd9922f5e24c04bb25acd076ec038d.pdf){target="_blank"} (PDF, in Chinese) — Central Election Commission, August 2023. It records that the older rulings against filming the count stopped applying in October 2015. Check the current handbook before the next election.
[^gndem]: [Report on the Global State of Nonpartisan Citizen Election Observers' Rights](https://gndem.org/stories/observer-rights-report-released/){target="_blank"} — Global Network of Domestic Election Monitors (GNDEM) with the National Democratic Institute (NDI), 2024. The report documents restrictive legal frameworks, politicized or inefficient accreditation, and escalating violence and harassment as the primary threats facing nonpartisan citizen observers, based on a survey of organizations across dozens of countries.
[^hk-election]: [2021 Hong Kong electoral changes](https://en.wikipedia.org/wiki/2021_Hong_Kong_electoral_changes){target="_blank"} — Wikipedia, checked July 2026.
