---
title: Preparing for a device to be searched or taken
description: What to remove from a phone or laptop before a border crossing, a checkpoint or a protest, how to lock it on the day, and what to do differently when it is held by the authorities, returned to you, or lost.
icon: material/cellphone-remove
region: [tw]
reviewed:
  date: 2026-12
  scope: iPhone and Pixel steps
---

# :material-cellphone-remove: Preparing for a device to be searched or taken

A border inspection, a checkpoint at a protest, or a reporting trip can all end with someone asking you to unlock your phone, holding it for a while, or taking it away. The preparation is much the same in each case, so this page collects it in one place. The scenario pages cover only what differs.

EFF's [Attending a Protest](https://ssd.eff.org/module/attending-protest){target="_blank"} and [Things to Consider When Crossing the US Border](https://ssd.eff.org/module/things-consider-when-crossing-us-border){target="_blank"} are the fuller guides. This page is a short version for readers outside the US, with the rules in Taiwan added.

!!! danger "If the person you worry about is a partner or family member"

    Do not clear the device or sign out of accounts by following this page. A partner who notices may become more dangerous. Read [domestic violence and digital safety](../scenarios/domestic-violence.md) first.

## A few days before

Encryption protects the storage of a device that is fully powered off. A phone that is only screen-locked is easier for forensic tools to read, and encryption does not help once you are made to unlock it, so removing what you do not need does the most good. Work in this order, because deleting while sync is on also deletes the copies elsewhere.

1. **Back up** what you want to keep to a place that stays home, and keep backup codes for important accounts on paper
2. **Pause sync**: on iPhone, turn off Photos and iCloud Backup under your name > iCloud. On Android, turn off Google backup and the backup setting in Google Photos
3. **Remove what this trip does not need**: signed-in accounts, apps, conversations, photos, browser history and downloads. Empty Recently Deleted or the trash as well, which otherwise keeps photos for 30 days[^delete]
4. **Set a passcode of 8 to 12 random characters** and turn off face and fingerprint unlock. On iPhone, choose Custom Alphanumeric Code under Passcode Options[^passcode]
5. **Tighten the lock screen**: hide notification content, turn off the voice assistant while locked, and [set a SIM PIN](https://support.apple.com/en-us/118228){target="_blank"}, asking your carrier for the default PIN rather than guessing. On iPhone, check that [Wired Accessories](https://support.apple.com/en-us/111806){target="_blank"} is not set to Always Allow. Pixel 6 and later can block new USB data connections while locked with [Advanced Protection](https://support.google.com/android/answer/16778864?hl=en){target="_blank"}

If you have been summoned, or know you are involved in a case, do not delete anything until you have spoken to a lawyer.

For destinations with a high chance of device inspection, or when you may be searched on site, a separate phone holding only what the day needs is worth the cost. The setup is under [the clean-device strategy](../scenarios/asia-travel.md#The-clean-device-strategy). It reduces what you hand over and does not make you anonymous.

## On the day

**Power the device off completely** before a checkpoint. After a restart it needs the passcode, and its data is still encrypted.

If the phone has to stay on, practise the quick lock beforehand:

- **iPhone**: hold the side button and either volume button for 2 seconds until the sliders appear, then press the side button once. Face ID stays off until you enter the passcode[^faceid]. Do not keep holding, because the countdown ends in [a call to emergency services](https://support.apple.com/guide/iphone/iph3c99374c/ios){target="_blank"}
- **Android**: turn on the lockdown option in Settings first (search for "lockdown"). Then press power and volume up together and tap Lockdown[^lockdown]. Names and buttons differ between brands, so test yours

## When you are asked to unlock it

The consequences of refusing depend on the place and on your nationality. [The travel page](../scenarios/asia-travel.md#Per-jurisdiction-border-context-Asia) has notes for borders in Asia. Three things hold everywhere:

- Never give a false password or lie about what is on the device
- Do not physically resist. Say that you do not consent, and note the time, place and unit
- Carry the phone numbers of a lawyer and a support organization on paper

In Taiwan, the stop-and-identify powers in the Police Power Exercise Act list questions, identity documents and, where clear facts show you are carrying something that could hurt you or others, a check of your body and belongings. They do not list looking through a phone[^tw-police]. A search of its contents generally needs a court warrant, with exceptions that include your voluntary consent and searches on arrest[^tw-search]. State clearly that you do not consent, do not unlock the phone and hand it over, and do not sign what you do not understand. This is a reading of the statutes and not legal advice.

## Afterwards

### Still held by the authorities

Ask a lawyer before you wipe it remotely, sign it out or change passwords. In some places those steps can be treated as obstruction or destroying evidence. In Taiwan, the Legal Aid Foundation runs a 24-hour line, `02-2559-2119`, that sends a lawyer to police and prosecutor questioning. For most people it covers a first interrogation on charges with a minimum sentence of three years or more. Indigenous people, and people whose disability prevents them from giving a full statement, are exempt from that limit[^laf]. Most protest-related charges do not meet it, so arrange a lawyer in advance. The Foundation's general line, `412-8518` (dial `02` first from a mobile), gives legal advice to anyone, without an eligibility test.

### Returned to you

Treat it as possibly tampered with. Do not sign in on it. From another trusted device, review sign-ins, sign out other sessions and change passwords, following [account compromise](../help/index.md#account-compromise). If a case is still open, ask a lawyer first. Tell the people whose messages or photos were on it, then factory-reset it before using it again. If you suspect spyware and may need to prove it, leave it as it is. Journalists, activists and civil society groups can contact the [Access Now Digital Security Helpline](https://www.accessnow.org/help/){target="_blank"}.

### Lost or stolen

Here speed matters. Lock it remotely, report the SIM and change passwords, following [lost or stolen device](../help/index.md#Lost-or-stolen-device).

## Sources and checks

The approach follows the two EFF guides linked at the top, last reviewed by EFF on 26 June 2026 and 29 October 2018 and licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/){target="_blank"}. The changes are ours and do not represent EFF's position. We checked the iPhone and Pixel steps against Apple and Google support pages in December 2026, and did not check other brands.

## Where to go from here

- [Cross-border travel and device searches](../scenarios/asia-travel.md): clean devices, SIMs and rules by destination
- [Activists and protest digital safety](../scenarios/activist.md): what differs in the Asia-Pacific
- [Device encryption and data erasure](./device-encryption.md): full-disk encryption and recovery keys

[^delete]: [Delete photos on your iPhone or iPad](https://support.apple.com/en-us/104967){target="_blank"} (Apple Support) and [Delete photos & videos](https://support.google.com/photos/answer/6128858?hl=en){target="_blank"} (Google Photos Help).
[^passcode]: [Set a passcode on iPhone](https://support.apple.com/guide/iphone/iph14a867ae/ios){target="_blank"}, iPhone User Guide. The recommended length is from EFF's Attending a Protest.
[^faceid]: [Set up Face ID on iPhone](https://support.apple.com/guide/iphone/iph6d162927a/ios){target="_blank"}, iPhone User Guide, "Temporarily disable Face ID".
[^lockdown]: [Choose when your Android phone can stay unlocked](https://support.google.com/android/answer/9075927?hl=en){target="_blank"}, Android Help.
[^tw-police]: [Police Power Exercise Act](https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=D0080145){target="_blank"}, Articles 6 and 7 (in Chinese), checked December 2026.
[^tw-search]: Code of Criminal Procedure, [Article 128](https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=C0010001&flno=128){target="_blank"} and [Article 131-1](https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=C0010001&flno=131-1){target="_blank"}, with searches on arrest and urgent searches in Articles 130 and 131 (in Chinese), checked December 2026.
[^laf]: [Lawyer accompaniment during questioning](https://www.laf.org.tw/service-project-detail/19){target="_blank"}, Legal Aid Foundation (in Chinese), updated 24 December 2026.
