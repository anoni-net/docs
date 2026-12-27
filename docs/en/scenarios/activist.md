---
title: Activists and protest digital safety
description: Protest and mobilization digital safety is well covered by EFF in several regional languages; this page adds the Asia-Pacific delta and points you to the canonical guide.
icon: material/bullhorn-outline
---

# :material-bullhorn-outline: Activists and protest digital safety

Digital preparation for protests and mobilization, what to bring, what to leave at home, how to handle your phone if you are detained, is one of the best-covered topics in English-language digital safety, and the canonical guide is already translated into the region's major languages.

!!! info "We point outward on this one"

    EFF's [Attending a Protest](https://ssd.eff.org/module/attending-protest){target="_blank"} is the reference we use, available in Thai, Vietnamese, and Burmese among other languages. The [Digital First Aid Kit](https://digitalfirstaid.org/){target="_blank"} and Security in a Box cover the same ground with regional translations. We don't reproduce that work; this page is the regional delta.

## The Asia-Pacific delta

A few things the general guides under-weight for this region:

- **Real-name SIM registration**: Across most of the region the SIM in your phone is tied to your legal identity, so "burner" expectations from other contexts don't hold. A cheap second handset with a prepaid SIM still carries a registered identity in many jurisdictions. Do not get around this with a SIM registered to someone else. Mainland China prohibits [unlawfully selling, renting or lending phone cards](https://www.spp.gov.cn/spp/fl/202209/t20220902_575631.shtml){target="_blank"} (Article 31). Taiwan requires a transferred number to be [re-registered](https://law.moj.gov.tw/LawClass/LawAll.aspx?PCode=D0080226){target="_blank"} (Article 16), and courts there have convicted people whose handed-over numbers were later used for fraud (for example New Taipei District Court, case 114-Yi-1122, December 2025).
- **Device search at borders and checkpoints**: For cross-border organizers the device-search risk is often higher leaving or entering than at the event itself. See the [cross-border travel](./asia-travel.md) guide.
- **Network-level observation**: Deep packet inspection and lawful-intercept tooling documented in the region means network surveillance belongs in the threat model, not just on-the-ground policing.
- **Coordination metadata**: Group-chat membership is itself sensitive: who is in the room, who joined when. Content encryption alone does not cover it. See [anonymity, privacy, pseudonymity, and confidentiality](../basics/anonymity-vs-privacy.md).
- **Pre-event venue detail**: Anthropic's September 2026 abuse report documented a cluster of banned accounts tied to Chinese municipal security bureaus, one operation of which produced advance venue intelligence on lawful public events overseas, including assembly points, routes, and end points, for a democracy march in Vancouver, a Uyghur cultural event in Turkey, and screening sessions at the Oslo Freedom Forum. Publish the region and the date early, hold the exact address for registered attendees until the day before, and keep routes and exit plans with the on-site team. Our [summary of the report](https://anoni.net/en/articles/anthropic-threat-report-taiwan/){target="_blank"} has the page numbers.
- **Private coordination groups are a target in themselves**: A commercial intelligence vendor documented in Anthropic's September 2026 abuse report sold exactly this, with fake accounts joining private WhatsApp and Telegram groups to harvest member lists before escalating to phishing and device compromise (pp. 82-85, via a 2023 Forbidden Stories investigation the report cites). Know who vouched for each member, announce who invited a new one, review the member list each quarter, and keep full contact lists out of the group. Our [summary of the report](https://anoni.net/en/articles/anthropic-threat-report-taiwan/){target="_blank"} has the page numbers.
- **Deleting records afterwards**: Once someone has been summoned or detained, or a case is likely, ask a lawyer before anything is deleted. In Taiwan, Article 165 of the Criminal Code punishes destroying evidence in another person's criminal case. A disappearing-message period agreed before the action and applied routinely reads very differently from a sudden purge.

## Hong Kong: a sharper risk tier

Everything in the delta above still applies, but Hong Kong sits in a different risk category, not just a stricter version of the same one. Since the 2020 National Security Law and the 2024 Safeguarding National Security Ordinance ([the Article 23 legislation](https://hongkongfp.com/article23-security-law/){target="_blank"}), the maximum sentence for sedition alone rose from 2 years to 7, and to 10 with a foreign element. National-security police can seize a device under warrant, and a decryption obligation in force since March 2026 compels a person under national-security investigation to hand over device passwords, with up to a year's imprisonment for refusal (see the Hong Kong entry in our [VPN risks and choices](../tools/vpn-guide.md) guide for the fuller legal picture). Assembly participation, group-chat membership, and ordinary device content can all become evidence in a national-security case, a different order of consequence than the fine-based public-order enforcement common elsewhere in the delta above.

Local organizations that once absorbed this kind of risk, the Civil Human Rights Front and the Hong Kong Confederation of Trade Unions among them, dissolved under pressure in 2021. Treat "there's a local group that handles this" as no longer reliably true, and route to international organizations instead: [Reporters Without Borders](https://rsf.org/en){target="_blank"}, the [Committee to Protect Journalists](https://cpj.org/){target="_blank"}, the [Access Now Digital Security Helpline](https://www.accessnow.org/help/){target="_blank"} (24/7, multilingual), and [Citizen Lab](https://citizenlab.ca/){target="_blank"} for device forensics.

## Where to go from here

- [A contact plan with family and colleagues](../tools/contact-plan.md) — check-ins, an outside contact, and rules for group chats
- [Preparing for a device to be searched or taken](../tools/device-checks.md) — the shared steps for before, during, and after, with the rules in Taiwan
- [What an ordinary person should actually do](./everyday-baseline.md) — the shared baseline underneath every scenario, which this page assumes you already have
- [Attending a Protest](https://ssd.eff.org/module/attending-protest){target="_blank"} — the canonical guide, in multiple languages
- [Cross-border travel and device searches](./asia-travel.md) — for organizers moving across the region
- [Threat modeling](../basics/threat-model.md) — run the five questions for your specific action
- [Maintaining multiple online identities](../basics/multiple-identities.md) — separating an organizing identity from a day job, and how to retire it afterwards
- [Access Now Digital Security Helpline](https://www.accessnow.org/help/){target="_blank"} — 24/7 multilingual support if you or someone in your network is detained or a device is seized
