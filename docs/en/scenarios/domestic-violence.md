---
title: Domestic violence and tech-enabled abuse — digital safety for survivors
description: How abusers use shared accounts, location tracking, and stalkerware, how to check and respond safely, and why leaving is the highest-risk moment, with Asia-Pacific helplines.
icon: material/shield-account-outline
region: [tw, hk]
---

# :material-shield-account-outline: Domestic violence and tech-enabled abuse — digital safety for survivors

!!! danger "Physical safety comes first"

    If you are in immediate danger, call the police on whatever phone is closest, and do not worry about the call log. In Taiwan the number is `110`. If it can wait, call a helpline from a phone at school, at work, at a clinic, or belonging to someone you trust, because your own phone and phone bill will show the number you called. In Taiwan, call the `113` Protection Hotline. For other places, see [helplines](#Helplines).

    If someone may be checking the device you are using now, close this page and keep reading on a device they cannot reach. Do not sign in to your existing Apple or Google account on that device.

    Remove only this page and related searches from your browsing history, because clearing all of it can draw attention. If you share an account with them, or a tracking app is installed on your phone, deleting history may not help.

    This page does not replace a trained advocate, and some steps below can be dangerous if done at the wrong moment.

When a partner or family member turns technology into a tool of control, the threat is different from most digital-safety situations. The adversary often has, or has had, physical access to your devices, knows your passwords, shares your accounts, pays your phone bill, and can read your reaction in person. Standard advice like "turn on two-factor authentication" or "delete the tracking app" can backfire here, because a sudden change is itself a signal that you have noticed, and noticing is what triggers escalation.

This page is written for survivors and the people helping them. It covers how tech-enabled abuse works, how to check for monitoring without tipping off the abuser, how to rebuild separate accounts safely, and how to preserve evidence. The hardest constraint runs through all of it: the safest moves are often slow ones, made on a device the abuser cannot see. **Detection and removal are two separate decisions.** Make the second one only as part of a safety plan, ideally with an advocate.

The leading specialist resources are English- and European-language only, with no Southeast Asian coverage, so this page tries to be a usable English-language starting point for at-risk readers across the region. For depth, the [Safety Net Project](https://www.techsafety.org/resources-survivors){target="_blank"} (run by the US National Network to End Domestic Violence) and the [Coalition Against Stalkerware](https://stopstalkerware.org/stalkerware-detection-removal-and-prevention/){target="_blank"} are the canonical references, and the sections below point to them throughout. For the underlying concepts, see our pages on [threat modeling](../basics/threat-model.md) and on the difference between [anonymity, privacy, pseudonymity, and confidentiality](../basics/anonymity-vs-privacy.md).

!!! warning "Use a device the abuser has never touched"

    Before you research helplines, search for "stalkerware," or read any further, switch to a device the abuser has not had physical access to and does not share an account with: a public library computer, a trusted friend's phone, or a work device the abuser cannot see. Anything you do on a monitored device, including searching for help, may be visible to them.[^1] If you only have a shared device, use a browser's private window, do not sign in to any account, close every window when you finish, and assume it is imperfect, because a tracking app may still record what you open.

## How tech-enabled abuse works

Most of these methods do not require special skill. They use ordinary consumer features that were built for families and couples, turned against one member of the household.

<figure markdown="span">
    <img class="diagram-tall" src="https://assets.anoni.net/diagrams/tech-abuse-surface-v4.en.svg"
        alt="Four boxes listing the channels through which technology-facilitated abuse most often runs in intimate relationships, all of them features designed for families and partners. The first is account access and shared plans: passwords the other person already knows or can guess, a shared Apple ID or Google account, Apple Family Sharing and carrier family plans, Google Family Link, and password reset mail arriving at a shared number or mailbox. The second is location tracking: Find My and Google Maps location sharing, Bluetooth trackers such as AirTags, connected-car apps, shared calendars, and GPS coordinates carried by synced photos. The third is stalkerware installed while the other person briefly has your phone, which forwards messages, call logs, photos, browsing and location while showing no icon at all. The fourth is smart home and shared devices: smart locks, cameras, doorbells, thermostats, voice assistants and shared streaming accounts. The blue bar below notes that the most reliable signal is usually the other person knowing something they should not, and that the period around leaving is the most dangerous.">
    <figcaption>All of it runs through features built for families and partners. Take stock before acting. Until you know a device is clean, do not use it to look up support resources or contact an advocate. Keep the evidence. Do not mass-delete harassing messages to clean things up, and do not store any of it in a cloud account the other person can reach.</figcaption>
</figure>

### Account access and shared plans

- **Known or guessable passwords**: An intimate partner often already knows, or can guess, your email, phone unlock, and banking passwords. Anything that protects an account against strangers does not protect it against someone who watched you type the PIN.
- **Shared Apple ID or Google account**: A "convenient for the family" arrangement means messages, photos, browsing history, and contacts auto-sync to a device the abuser holds. iCloud and Google Drive back these up by default.
- **Family plans**: Apple Family Sharing and a shared mobile-carrier plan expose purchase history, app installs, and sometimes location. Google Family Link, designed for parents and children, gives the account manager direct controls and location visibility, which an abuser can repurpose against an adult.
- **Recovery routes**: Password resets sent to a shared phone number or a shared email let the abuser regain access even after you change a password.

### Location tracking

- **Find My (Apple) and Find My Device / Google Maps location sharing**: Location sharing that was set up "so we always know where each other is" continues silently. The other person sees your live location without any further notification.
- **Bluetooth trackers**: An AirTag, Tile, or similar tracker slipped into a bag, a car, or a child's belongings reports location continuously. iPhones and Android phones alert you when an AirTag or compatible tracker has been moving with you for a while.[^2] No alert does not mean there is no tracker. Tile and Samsung SmartTag may not trigger one, and GPS trackers never do. You also get no alert if the other person added you to an AirTag's sharing group, or if you once chose to turn off alerts for that item indefinitely.[^apple-safety] Manual scans, and what to do if you find one, are in [detecting and handling Bluetooth trackers](../tools/bluetooth-tracker.md).
- **Connected-car apps**: Many vehicles have an app that shows the car's live location and trip history to whoever controls the account.
- **Shared calendars and photo geotags**: A shared calendar reveals where you will be. Photos posted or synced often carry GPS coordinates in their metadata, which can pinpoint a new, supposedly secret, address.

### Stalkerware and spyware on the device

Stalkerware (also called spouseware) is an app installed on your phone, usually during a moment of physical access, that secretly forwards your messages, call logs, photos, browsing, and location to the abuser.[^3] It can run with no visible icon. Possible signs include the battery draining faster than usual, the phone running warm when idle, unexplained data usage, or the device behaving oddly. None of these is conclusive, and the most reliable sign is often the abuser knowing things they should have no way to know.[^4]

### Smart-home and shared devices

- **Smart locks, cameras, doorbells, and thermostats**: Whoever holds the controlling account can watch a camera feed, see when doors open, or lock you out. After separation, these often stay linked to the abuser's account.
- **Voice assistants**: Shared Alexa or Google Home accounts can expose routines, reminders, and in some setups recorded interactions.
- **Shared streaming and "find my friends" style apps**: Watch history, login locations, and contact-sharing features all leak patterns of daily life.

## Checking for monitoring without alerting the abuser

This is the part where caution matters most. **Removing or disabling monitoring can itself be dangerous**: if you delete a stalkerware app or switch off a location share, the abuser may be notified instantly, and the response can range from an argument to physical violence.[^5]

What to do, in order:

1. **Look things up on a safe device**: Use a device the abuser cannot reach,[^1] and do not sign in to your existing accounts on it. When you sign in on a new device, Apple and Google can notify the devices you already use, with details such as the time and location.[^apple-security] [^google-alert]
2. **Look, but do not change anything**: If the abuser knows things you never told them, or has had your phone alone, do not check it yourself yet. Skip to step 3 and do the checking with an advocate, because a tracking app may record the screens you open. Otherwise, look at the following on your own phone without changing any setting, and write down what you find somewhere the abuser cannot reach:
    - **Signed-in devices**: which devices are signed in to your Apple or Google account
    - **Location sharing**: who Find My and Google Maps are sharing your location with
    - **App permissions on Android**: which apps can use your location, and whether an app you do not recognize is turned on under Accessibility in Settings. Menu names differ between brands
    - **Configuration profiles on iPhone**: whether Settings > General > VPN & Device Management lists anything you do not recognize
    - **iCloud Backup on iPhone**: it is common for this to be on. What matters is whether the abuser knows your Apple Account password, because some stalkerware gets its data from iCloud backups[^5]
3. **Talk to an advocate**: A domestic-violence advocate can help you sequence changes so that the abuser does not notice until you are safe. In Taiwan, you can start by calling the `113` Protection Hotline. If you are worried that a report will be filed or that someone will call your home, say so at the start and ask what will happen next.
4. **Prepare before you remove anything**: Agree on the timing with the advocate, and finish recording what you found as described in [documenting evidence](#Documenting-evidence-without-tipping-off-the-abuser). Only then delete a tracking app, sign out a device or turn off location sharing. Any of these can alert the abuser, and deleting a tracking app also deletes the evidence of it.[^5]
5. **Move to a clean device**: Cleaning a compromised phone is often less safe than getting an inexpensive new one the abuser has never seen or touched. Set it up with new accounts. Do not sign in to your old accounts on it or restore a backup from the old phone, and keep it somewhere they cannot find it.

When you go to a police station, a hospital or an advocate's office, your phone's location sharing, your car's app and any Bluetooth tracker will all show that you were there. Before you go, call the advocate from a safe phone. Ask whether you can meet somewhere you usually go, and what to do with your phone and car. If you are in immediate danger, do not let this delay getting help.

For step-by-step detection guidance, see the Safety Net Project's [spyware and phone surveillance](https://www.techsafety.org/spyware-and-stalkerware-phone-surveillance){target="_blank"} pages and the Coalition Against Stalkerware's [detection, removal and prevention page](https://stopstalkerware.org/stalkerware-detection-removal-and-prevention/){target="_blank"}.

### Safety Check on iPhone

On an iPhone with iOS 16 or later, Safety Check lets you review and stop sharing with other people and apps in one place. After you stop sharing, the abuser may notice that your location has disappeared, and on older system versions they may get a notification in Messages. Put the timing in your safety plan, and do not turn everything off as soon as you see it.[^apple-safety]

Go to Settings > Privacy & Security > Safety Check. It has two options:

- **Manage Sharing & Access**: review sharing one person or app at a time. You can look without changing anything
- **Emergency Reset**: immediately stops sharing with all people and apps. Use it only once you are somewhere safe, or once you have agreed on the timing with an advocate

Quick Exit, in the top-right corner of every screen, takes you straight back to the Home Screen. Changes you made before tapping it are already saved and are not undone.[^apple-safety] Safety Check does not cover your Google account or most third-party services, so handle those separately.

## Separating accounts and passwords, safely

Rebuilding a private digital life means new accounts that the abuser has no path into. The trap is doing it visibly or too early. Sequence and timing matter as much as the technical steps.

### Build the new identity off to the side

- **Create a fresh email account** on a device and network the abuser cannot see, and do not link it to your existing phone number or recovery email. Use it as the recovery anchor for everything new.
- **Get a phone number the abuser does not know about**: A prepaid SIM or a second number kept on a separate device keeps your call records away from a shared carrier account. Note the constraint below: in Taiwan and many other places, a SIM is registered to a real identity by law.
- **Use a password manager** so the new accounts have strong, unique passwords you never have to reuse or remember. See [Privacy Guides — password managers](https://www.privacyguides.org/en/passwords/){target="_blank"} for options. Create a new vault in the new identity. Do not carry on using the old one, and do not let it sync to an Apple or Google account the abuser can sign in to.

### Replace accounts in priority order

When you are ready, and ideally with a plan in place, change credentials in this order, because the first two are the keys that unlock everything else:

1. **Email and cloud account** (the recovery anchor). Write down the current list of devices first. Then replace any shared recovery phone and email, change the password, and remove the abuser's devices, in that order. While the recovery phone is still theirs, they can reset the password you just changed. These changes send notifications, and the old recovery email and phone may get them too, so finish all of them in one sitting. Use [email aliases](../tools/email-alias.md) for the new addresses you give out. What senders see after you turn an alias off depends on the service. Some return the mail, and some discard it without telling the sender, so a bounced message can tip the abuser off.
2. **Two-factor authentication**: Move from SMS to an authenticator app (Aegis on Android, 2FAS on iOS) or a hardware key, because SMS codes go to a number the abuser may control or be able to read. 2FAS turns on iCloud sync by default, so your codes appear on every device signed in to the same Apple Account.[^2fas] Check that you are the only person using that Apple Account, or turn sync off before you add any accounts. When you turn on two-factor authentication you also get backup codes. Copy them onto paper and keep them where the abuser cannot find them, so that you can still sign in if your phone is taken.
3. **Banking and financial accounts**, watching for shared statements and joint cards that reveal new purchases or a new address.
4. **Social media**, then shopping and streaming.

### Leave shared accounts last, and carefully

The abuser may notice if you sign out of a shared Apple Account, leave a family plan, or stop sharing your location. The same goes for blocking them. Blocking a contact immediately stops sharing your location with them in Find My. iOS 18 and earlier also notify them. iOS 26 and later do not, but they may still notice that your location has disappeared. If you are both in the same Family Sharing group, they can still see where your devices are after you block them.[^apple-safety] Where possible, do them after you are physically safe, or as a coordinated set of changes timed with your departure, not as isolated moves that announce "I am preparing to leave."

## Documenting evidence without tipping off the abuser

Evidence supports protection orders, custody decisions, and criminal complaints. Collect it in a way that does not itself become a risk.

- **Preserve, do not delete**: Threatening messages, location-tracking screenshots, and call logs are your evidence later. Do not mass-delete harassment to "clean up," and do not delete the original messages.
- **Check syncing before you take a screenshot**: Screenshots are saved to your photo library. If your photos sync to a shared iCloud or Google Photos account, the abuser can see them right away. If that applies to you, or you suspect a tracking app on the phone, photograph the screen with a trusted person's phone or camera instead.
- **Capture full context**: Screenshot the message, the sender, the timestamp, and any surrounding thread. Where the platform allows it, export the original. A photo of one screen taken with a second camera is better than nothing. Keep the original untouched. When a copy goes to anyone other than your social worker or lawyer, or when you ask for help in public, cover third people's names and avatars with [screenshot redaction](../utils/redact.md).
- **Store it off the shared cloud**: Do not back up evidence to an iCloud or Google account the abuser can see. Keep it on a device or storage they cannot reach, or send it to a trusted person or advocate.
- **Keep a dated log**: A simple running record of incidents, dates, and what happened is itself useful in legal proceedings, and is easier to maintain than perfect screenshots of everything.
- **Get advice before confronting**: Showing the abuser that you have collected evidence can escalate the situation. Share it with an advocate, lawyer, or the police, not with the abuser.

## Leaving is the highest-risk moment, which is what safety planning exists for

The most important thing on this page is not a technical step. **The period around leaving an abusive relationship is the most dangerous time**, and digital changes that are safe in the abstract can be the trigger that exposes a plan. This is why advocates emphasize safety planning: sequencing every move, including the digital ones, so that the abuser does not learn you are leaving until you are safe.

Practical implications:

- A sudden flurry of password changes, a deleted tracking app, or a new phone discovered in your bag can read as "they are leaving." Time these to your plan, not to whenever you happen to read this page.
- Keep the new email, the new number, helpline contacts, and any saved evidence on a device the abuser cannot find.
- Plan around physical access. Anything the abuser can pick up and unlock is not private, no matter what software you run on it.
- Do the safety planning with a trained advocate where you can. The technical steps support a safety plan; they do not substitute for one.

## Regional context

These notes cover practical realities across Sinophone Asia-Pacific that change the advice above. **This is general framing, not legal advice; consult a local advocate or counsel for your situation.** The specialist English-language resources have essentially no Southeast Asian coverage, so local helplines below are the realistic first call.

### Real-name SIM registration

Many places in the region tie prepaid SIM cards to a real identity, so check the rules where you live. In Taiwan, carriers have to check and record the applicant's identity documents.[^tw-sim] A "new, secret" number is therefore still registered to a real person, and in a household where the abuser handles paperwork or shares an account, a new line may be discoverable. This does not make a separate number useless, but it means the separation it gives you is operational rather than absolute, and it argues for help from an advocate who knows local carrier practice.

### Shared devices and extended-family dynamics

Multi-generational households and shared family devices are common, which widens the set of people with legitimate physical access to your phone, accounts, and router. Abuse is not always a single partner; in-laws and other family members may also monitor or control. The "use a device the abuser cannot reach" principle is harder to satisfy when the whole household shares hardware and accounts, so a public-library or trusted-friend device often matters more here than in single-household contexts.

### Helplines

- **Taiwan — 113 Protection Hotline**: The Ministry of Health and Welfare's nationwide 24/7 line for domestic violence, sexual assault, and harassment. It offers consultation, takes reports, and refers callers to social workers, with interpretation in English, Vietnamese, Indonesian, Thai, and Japanese. If you cannot talk, you can use online chat or SMS,[^7] but first make sure no record stays on a device the abuser can check. By law, social workers who learn of suspected domestic violence must report it to the authorities. If you are worried that the abuser will notice follow-up contact, say at the start when and on which number you can be reached.
- **Taiwan — emergency protection orders**: Under the Domestic Violence Prevention Act, when a court finds a victim is in imminent danger, it must issue an emergency protection order in writing within four hours of the application.[^8] Only a prosecutor, the police, or the municipal or county authority can apply for one (Article 12), so contact the police or `113` first. Ordinary and temporary protection orders can be applied for by the person at risk, at the family court.
- **Taiwan — partners who do not live with you**: If you are 16 or older and have been hurt by a current or former intimate partner you do not live with, Article 63-1 of the same act also lets you apply for a protection order. The partner's gender does not matter.[^8]
- **Taiwan — keeping your address confidential**: If the abuser does not know where you live now, the application can give only an address for service instead of your home address, and you can ask the court to keep your address confidential (Article 12).[^8] Check with an advocate or lawyer which address to give, and whether your new address could appear in other documents, such as your child's school records.
- **Taiwan — Stalking and Harassment Prevention Act**: In force since 1 June 2022, this law punishes repeated or continuous following, surveillance, harassing communications, and similar conduct, including by electronic means. The conduct has to be against your will and related to sex or gender, and it has to make you afraid and be enough to affect your daily life or social activities.[^9] If the police investigate and suspect a crime, they issue a written warning, which is delivered directly to the other person. If you are not in immediate danger, talk through a safety plan with `113` or an advocate before you report, and tell the police about your concerns when you do. When the person is a family member or a current or former partner, the protection order goes through the Domestic Violence Prevention Act.
- **Taiwan — intimate images shared or used as a threat**: The Ministry of Health and Welfare's [Sexual Images Processing Center](https://siarc.mohw.gov.tw/){target="_blank"} (`02-6605-7373`, daily 9:00 to 22:00) can help request removal. Save the conversation and the URLs before you contact them.
- **Hong Kong — helplines**: The Social Welfare Department runs a 24-hour hotline at 2343 2255. Harmony House operates a 24-hour women's hotline at 2522 0434 and a men's hotline at 2295 1386. RainLily, Hong Kong's first sexual-violence crisis support centre, can be reached at 2375 5322. Caritas' Family Crisis Line (向晴熱線) at 18288 provides 24-hour crisis support.[^10]
- **Hong Kong — no dedicated anti-stalking law**: Unlike Taiwan, Hong Kong has never enacted an anti-stalking offense; a Law Reform Commission proposal to do so was shelved after it was raised in 2000. A survivor being stalked, or doxxed (publishing someone's personal data without consent and with intent to cause harm, often called "起底" locally), has to rely on civil tort, sexual-harassment law, or a 2021 doxxing offense rather than a purpose-built stalking remedy, which leaves a narrower path than the Taiwan law above provides.[^11]
- **Regional and international**: For digital-safety emergencies specifically, the [Access Now Helpline](https://www.accessnow.org/help/){target="_blank"} provides 24/7 multilingual support and prioritizes at-risk people. For local domestic-violence services elsewhere in the region, [Find a Helpline](https://findahelpline.com/){target="_blank"} lists vetted hotlines by country.

## Where to go from here

- [What an ordinary person should actually do](./everyday-baseline.md) — the shared baseline underneath every scenario, which this page assumes you already have
- [Threat modeling](../basics/threat-model.md) — how to reason about "who has access to what, and what is the consequence," which is the spine of every decision on this page
- [Anonymity, privacy, pseudonymity, and confidentiality](../basics/anonymity-vs-privacy.md) — the vocabulary for what separate accounts and devices actually buy you
- [Maintaining multiple online identities](../basics/multiple-identities.md) — building a set of accounts the abuser knows nothing about, and keeping platforms from correlating them with the old ones
- [LGBTQ+ digital safety](./lgbtq.md) — the section on family-controlled traces on personal devices overlaps heavily with shared-household abuse
- [Safety Net Project — resources for survivors](https://www.techsafety.org/resources-survivors){target="_blank"} — the canonical, detailed English-language guide to technology safety in abusive situations (US NNEDV)
- [Coalition Against Stalkerware — detection, removal and prevention](https://stopstalkerware.org/stalkerware-detection-removal-and-prevention/){target="_blank"} — detection, safe removal, and the escalation risks of removing monitoring
- [Access Now Helpline](https://www.accessnow.org/help/){target="_blank"} — 24/7 multilingual digital-safety emergency support

[^1]: [Stalkerware Detection, Removal and Prevention](https://stopstalkerware.org/stalkerware-detection-removal-and-prevention/){target="_blank"} — Coalition Against Stalkerware, on using a device the other person has not had physical access to when seeking help.
[^2]: [Apple and Google deliver support for unwanted tracking alerts in iOS and Android](https://www.apple.com/newsroom/2024/05/apple-and-google-deliver-support-for-unwanted-tracking-alerts-in-ios-and-android/){target="_blank"} — Apple Newsroom, 13 May 2024.
[^3]: [Spyware and Stalkerware: Phone Surveillance](https://www.techsafety.org/spyware-and-stalkerware-phone-surveillance){target="_blank"} — Safety Net Project (NNEDV).
[^4]: [Stalkerware Detection, Removal and Prevention](https://stopstalkerware.org/stalkerware-detection-removal-and-prevention/){target="_blank"} — Coalition Against Stalkerware, on changes in the abuser's behavior being the most common sign.
[^5]: [Stalkerware Detection, Removal and Prevention](https://stopstalkerware.org/stalkerware-detection-removal-and-prevention/){target="_blank"} — Coalition Against Stalkerware, on removal being noticed, making a safety plan first, removal deleting evidence, and checking iCloud Backup.
[^7]: [113 Protection Hotline](https://dep.mohw.gov.tw/DOPS/cp-1183-6499-105.html){target="_blank"} — Department of Protective Services, Ministry of Health and Welfare (in Chinese), checked December 2026. The duty to report is in Article 50 of the [Domestic Violence Prevention Act](https://law.moj.gov.tw/Eng/LawClass/LawAll.aspx?PCode=D0050071){target="_blank"}.
[^8]: [Domestic Violence Prevention Act](https://law.moj.gov.tw/Eng/LawClass/LawAll.aspx?PCode=D0050071){target="_blank"} — Laws & Regulations Database of the Republic of China (Taiwan), checked December 2026. Emergency protection orders are in Article 16, the address on an application in Article 12, and intimate partners who do not live together in Article 63-1.
[^9]: [Stalking and Harassment Prevention Act](https://law.moj.gov.tw/ENG/LawClass/LawAll.aspx?pcode=D0080211){target="_blank"} — Laws & Regulations Database of the Republic of China (Taiwan); in force 1 June 2022.
[^10]: [RainLily services](https://rainlily.org.hk/chi/service){target="_blank"} — ACSVAW (Association Concerning Sexual Violence Against Women), in Chinese; and [24-Hour Harmony House Woman Hotline](https://findahelpline.com/organizations/24-harmony-house-24-hour-woman-hotline){target="_blank"} — Find a Helpline.
[^11]: [Stalking](https://familyclic.hk/en/category/topics/daily-lives-legal-issues/stalking/){target="_blank"} — Family CLIC, on the absence of a dedicated anti-stalking offense in Hong Kong and the reliance on civil remedies and the 2021 doxxing offense instead.
[^apple-safety]: [Apple Personal Safety User Guide](https://support.apple.com/guide/personal-safety/welcome/web){target="_blank"} — Apple, checked December 2026. Sharing groups, Safety Check, stopping location sharing, and blocking are all covered in this guide. The option to turn off alerts indefinitely is on [Apple Support](https://support.apple.com/en-us/119874){target="_blank"}.
[^apple-security]: [Security and your Apple Account](https://support.apple.com/en-us/102614){target="_blank"} — Apple Support. The map in the sign-in notification is described in the [Apple Personal Safety User Guide](https://support.apple.com/guide/personal-safety/welcome/web){target="_blank"}.
[^google-alert]: [Protect your account if there's unfamiliar activity](https://support.google.com/accounts/answer/7305876?hl=en){target="_blank"} — Google Account Help.
[^2fas]: [How does iCloud Synchronization work?](https://2fas.com/support/2fas-auth-mobile-app/how-does-icloud-synchronization-work/){target="_blank"} — 2FAS, checked December 2026.
[^tw-sim]: [Fraud Crime Hazard Prevention Act](https://law.moj.gov.tw/ENG/LawClass/LawAll.aspx?pcode=D0080226){target="_blank"}, Articles 15 and 16 — Laws & Regulations Database of the Republic of China (Taiwan), as amended on 21 January 2026, checked December 2026.
