---
title: Signal settings and group management
description: Signal works out of the box, but Registration Lock, phone number visibility, disappearing messages, notification content, and backups are worth ten minutes. This page covers setup, recommended settings, settings for higher-risk situations, and running large groups.
icon: material/message-lock-outline
---

# :material-message-lock-outline: Signal settings and group management

Signal is an open-source, end-to-end encrypted messenger for text, media, files, and voice and video calls. Signal has told courts that the only user data it can provide to law enforcement is when an account was created and when it last connected[^ssd-signal].

This page is adapted from two EFF Surveillance Self-Defense guides, [How to: Use Signal](https://ssd.eff.org/module/how-to-use-signal){target="_blank"} and [Creating and Managing Signal Groups](https://ssd.eff.org/module/creating-and-managing-signal-groups){target="_blank"}, which walk through each step on Android and iPhone. This page condenses them into one checklist and links to our related pages: [secure messaging compared](./messaging-comparison.md), [the scope of end-to-end encryption](../basics/e2ee.md) for phone-number registration and safety numbers, and [Signal Proxy](./signal-proxy.md) for places where Signal is blocked, including mainland China.

!!! tip "Short on time? Start here"

    - Turn on Registration Lock and write down your Signal PIN. Someone who gets only your SMS verification code then cannot register your number on another phone
    - Never give anyone your verification code, PIN or backup recovery key, and never scan a QR code a stranger sends you. Anyone who claims to be Signal Support and asks for these is a scammer. If you have already handed something over, see [if you gave information to a fake Signal Support](#fake-support) first
    - Set a username and check that "Who can see my number" is Nobody. To stop people who have your number from finding you, set "Who can find me by number" to Nobody too
    - Use disappearing messages for sensitive chats, remembering that anyone can still take a screenshot
    - In a large group, set permissions and admins first, and require admin approval for the group link

## Setup and everyday use

Signal can match your contacts through private contact discovery, deleting the uploaded data after matching, or you can deny the permission and enter numbers manually. Registration usually needs a phone number (the exception is [below](#Registering-without-a-phone-number)), which is not shown on your profile unless someone already has it saved. Your profile name is required but can be made up. The Signal PIN restores your settings on a new phone and powers Registration Lock[^ssd-signal]. Signal also has a desktop app, which you link to the account on your phone. When you link it, you can choose to transfer your past messages and the last 45 days of media[^signal-sync], so give the computer a strong login password and turn on full-disk encryption (see [device encryption](./device-encryption.md)). Before discussing anything sensitive, you can compare safety numbers: tap the contact's name > View Safety Number, scan the QR code in person or read the numbers, then Mark as Verified[^ssd-signal].

### Registering without a phone number

Since September 2026, Signal's Android beta lets you register without a phone number for a one-time fee (US$2.99 on the support page), paid for now only through Google Play[^signal-login-forum][^signal-login-support]. On iOS, the 8.42 beta from December 2026 can sign in to an existing account without a phone number but cannot buy one yet[^signal-login-ios]. Signal has not said when the stable releases will sell them. After paying you get an Account ID and a key, which replace the phone number and the Signal PIN. Lose them and the account cannot be recovered, so keep them in a password manager with a separate backup. What the payment leaves on Google's side and on Signal's is covered in [the scope of end-to-end encryption](../basics/e2ee.md).

Whether to use it depends on what you are defending against:

- **Keeping your number from contacts and strangers**: a username is enough, and it works on iPhone too. Set both "Who can see my number" and "Who can find me by number" to Nobody and give out only the username
- **Keeping the account from leading back to you**, as a journalist's source or an activist working across borders might need: numberless registration removes the phone number as a direct link, but the payment date stays with the account on Signal's servers[^signal-login-server] and Google holds the paying account and the time of purchase, so matching the two by time can still narrow things down. Pay with something that bypasses banks, such as a Google Play gift card. The beta may still have bugs and the key exists in only one copy, so move important channels over once the stable release is out
- **Hiding the fact that you use Signal at all**: numberless registration does not help, since the Google purchase record is itself the evidence, just as a phone-number registration is. Go back to your [threat model](../basics/threat-model.md) and see [secure messaging compared](./messaging-comparison.md) for other tools

## Recommended settings

Paths start from your profile picture in the chat list. On iPhone, tap Settings first[^ssd-signal].

<figure class="setting-panel">
  <div class="setting-panel__head">Recommended Signal settings</div>
  <ul class="setting-panel__list">
    <li><span class="setting-panel__name">Registration Lock</span> <span class="setting-panel__path">Account › Registration Lock</span> <span class="setting-panel__state setting-panel__state--rec">Recommended: on</span></li>
    <li><span class="setting-panel__name">Username</span> <span class="setting-panel__path">Your name › Username</span> <span class="setting-panel__state setting-panel__state--rec">Recommended: set one</span></li>
    <li><span class="setting-panel__name">Who can see my number</span> <span class="setting-panel__path">Privacy › Phone Number</span> <span class="setting-panel__state setting-panel__state--default">Default: Nobody</span></li>
    <li><span class="setting-panel__name">Who can find me by number</span> <span class="setting-panel__path">Privacy › Phone Number</span> <span class="setting-panel__state setting-panel__state--default">Default: Everybody</span></li>
    <li><span class="setting-panel__name">Disappearing messages</span> <span class="setting-panel__path">Privacy › Disappearing messages</span> <span class="setting-panel__state setting-panel__state--default">Optional: pick a time</span></li>
    <li><span class="setting-panel__name">Notification content</span> <span class="setting-panel__path">Notifications › Show</span> <span class="setting-panel__state setting-panel__state--rec">Recommended: hide from lock screen</span></li>
  </ul>
  <figcaption>Compiled from this section, not a real screen.</figcaption>
</figure>

- **Registration Lock** (Account): someone who has only your phone number or SMS verification code cannot register your number on another phone without your PIN. Forgetting the PIN can lock you out for at least seven days.

    Registration Lock lapses once your account has not connected to Signal's servers for more than 7 days[^signal-reglock]. If you lose your phone, report the SIM lost to your carrier and get a replacement first, then register the same number on a new phone. If the police or customs are holding your phone, ask a lawyer before you register again (see [still held by the authorities](./device-checks.md#Still-held-by-the-authorities)). Someone who has your backup recovery key may also be able to take over the account (see [backups](#backups)).

- **Username and number privacy**: tap your name for the username, which must end in at least two digits and can be changed anytime. Under Privacy > Phone Number, "Who can see my number" defaults to Nobody and "Who can find me by number" defaults to Everybody
- **Disappearing messages** (Privacy, or per chat): messages are deleted from both devices after the chosen time, counting from when they are read. This helps if someone gets hold of a phone, but not against the other person taking screenshots. View-once photos and videos work the same way. If you receive threats or harassment, save the screen before the timer runs out, following [records kept as evidence](./share-files.md#Records-kept-as-evidence)
- **Notification content** (Notifications > Show): hide the name, the content, or both from the lock screen and from AI notification summaries

### Backups { #backups }

Signal's backups are end-to-end encrypted. When you turn them on you get a recovery key. Signal does not have a copy, and without the key you cannot restore the backup[^ssd-signal], so keep it in a [password manager](./password-manager.md) and not in your photos, notes or chats.

- **Secure Backups**: stored on Signal's servers. The free plan covers all text messages and the last 45 days of media, and the paid plan up to 100 GB of media. A backup runs once a day and leaves out view-once messages and messages set to disappear within 24 hours
- **On-device backups**: stored on your own device or an external drive. Since September 2026 they are also available on iPhone and desktop, and both kinds of backup can be restored across Android, iPhone and computers[^signal-backup]. The same recovery key opens all of your past on-device backups, so if you want old messages gone, delete the old backup files too. If you have been summoned or know you are involved in a case, do not delete messages or backups before you talk to a lawyer

Guard the recovery key like a password. Anyone who has it can read the past private and group messages in the backup and take over the account. In June 2026, the FBI and CISA warned that attackers posing as messaging-app support accounts were tricking people into handing over this key[^ic3]. If you already gave yours away, follow [the steps below](#fake-support).

If you do not use backups, Signal's built-in device transfer moves your messages to a new phone, but only between phones of the same type (iPhone to iPhone, Android to Android). Once backups are on, set a chat to disappear within 24 hours if you want Secure Backups to leave it out[^ssd-signal].

### If you gave information to a fake Signal Support { #fake-support }

What to do depends on what you gave them. These steps are compiled from guidance by Germany's Federal Office for Information Security (BSI) and domestic intelligence service (BfV), and from the FBI and CISA announcement[^bsi][^ic3].

- **You scanned their QR code or tapped a link**: open Linked Devices, unlink every device you do not recognize, then turn on Registration Lock
- **You gave them a verification code or PIN, and your account still works**: change your PIN and turn on Registration Lock right away. Then save the conversations you need and delete the account from Signal's settings, because they may still take it over later. Removing the app alone does nothing. Register again, set a new PIN and turn on Registration Lock
- **You gave them a verification code or PIN, and you can no longer use the account**: according to the guidance, an account that has been taken over cannot be recovered. Get a new phone number and register again with a new PIN
- **You gave them your recovery key**: create a new key in the backup settings and check Linked Devices. If you only create a new account with the same phone number, the old key still works. You cannot take back a backup they have already downloaded, so treat the conversations in it as leaked

In every case, tell your contacts by phone or another channel not to trust messages from this account. If the account was taken over, also ask them to block it and remove it from every group. Reset the group link in every group you manage, or the attacker can use the old link to join again.

### Automatic key verification

Since August 2026, Signal can check a one-to-one contact's key automatically, confirming that the same identifier maps to the same key across the whole system so you do not have to compare safety numbers in person. Open the contact's profile, tap View Safety Number, and use the automatic verification button under Automatic Key Verification[^signal-akv]. It needs the contact's phone number, so contacts you reach only by username still need a safety-number check.

The green check means the server has not swapped the key behind that number. It does not mean the person is who you think. If someone intercepts the SMS code, swaps the SIM, or gets hold of the contact's unlocked phone and re-registers the same number, the new key is logged the normal way and the check still appears. The real warning is the safety-number change notice in the chat: stop there and confirm through another channel before discussing anything sensitive.

Group chats have no automatic verification. Checking members means a one-to-one verification with each of them, so in a large group verify the few people who make decisions and bring everyone else in through someone trusted who introduces them in person (see [activists and protest digital safety](../scenarios/activist.md)).

Linked devices are outside the check as well. Signal Desktop and the iPad app share the phone's identity key, so if someone tricks you into scanning a malicious linking QR code, their device joins your account and keeps receiving your messages. If you choose to transfer message history while linking, your past conversations leak too[^signal-sync]. The key does not change, so the green check stays. Google's Threat Intelligence Group documented attacks in February 2025 that disguised linking QR codes as group invitations[^gtig-signal]. Review Linked Devices from time to time and make sure you recognize every entry. Before you unlink one, read the note under [higher-risk situations](#Higher-risk-situations).

## Higher-risk situations

Use these if your threat model calls for them ([threat modeling](../basics/threat-model.md))[^ssd-signal].

- **Screen Lock** (Privacy): require authentication again to open Signal
- **Hide Screen in App Switcher** (iPhone, Privacy), or Screen security on Android, which also blocks your own screenshots
- **Screen reading by system AI**: on iOS 27, Signal blocks screenshots by default. On Android, it blocks them automatically when it detects an AI assistant reading the screen. If you need a screenshot as evidence, turn this off for a while in Signal's settings (Block Siri AI on iPhone, Screen security on Android), or photograph the screen with another phone. Signal cannot block this on macOS 27, so if you use the desktop app on a Mac, you can add Signal to Siri's list of excluded apps[^signal-ai]
- **Generate Link Previews** (Chats): check whether this is on, and turn it off if you do not need it. New installs on Android and iPhone may have it on by default[^signal-preview]. Previews tell the site the link was shared on Signal, and tracking tokens in URLs can hint at who you talk to
- **Incognito keyboard** (Android, Privacy), and remove third-party keyboards you no longer use
- **Always Relay Calls** (Privacy > Advanced): hides your IP address from the person you call, at some cost to call quality
- **Linked Devices**: lists the computers, tablets and other phones linked to your account[^signal-linked]. Review it regularly. If a partner or family member might hurt you, do not unlink anything yet, because they will notice. Read [domestic violence and digital safety](../scenarios/domestic-violence.md) first. Otherwise, when you see a device you do not recognize, write down its name and the time, then unlink it. Messages it has already received may stay on that device
- **Stories**: limit who sees My Story, turn off View Receipts, or turn off Stories entirely
- **Change Phone Number** (Account) when you move to a new or secondary number

## Running groups

Anything in a group can be screenshotted, and encryption does not help if a member's phone is seized and unlocked. Groups can hold up to 1,000 people. Once a group passes about 50 people, or its link is shared publicly, treat it like social media: anything in it may end up outside the group, including in a police file[^ssd-groups].

- **Check your profile first**: Every group sees your name and photo. Change them before joining, because later changes show up in the chat history. Remember that other people's names may be pseudonyms too[^ssd-groups]
- **Invites**: Adding members by number or username keeps track of who is in the group. Group links (`https://signal.group`) suit flyers and events. For higher-risk groups, keep links short-lived, reset them between events, turn them off after the first wave, and turn on Require Admin Approval[^ssd-groups]
- **Set the rules early**: To create a group, tap the pencil icon on the Chats tab, then New Group, and choose members. Set the disappearing-message timer on the same screen where you name the group, a day or a week for sensitive ones. Under Permissions, Add Members, Edit Group Info, and Send Messages can each be set to Only Admins, and setting all three makes an announcement-only channel. Appoint at least two trusted admins, agree on the workload, and consider rotating. Put the group's purpose and rules, including screenshot norms, in the group description. Pinned messages disappear on the same timer, and member labels help people tell each other apart[^ssd-groups]
- **Removing people**: Removing a member does not delete old messages from their phone, and neither does shortening the timer. Deleting your own message within 24 hours removes it for everyone. If a member is under criminal investigation or their phone has been seized, talk to a lawyer before changing group settings[^ssd-groups]
- **Staying organized**: Mute large groups. Use folders to group chats, and nicknames to keep track of who is who, keeping in mind that notes on a nickname could expose someone if your phone is seized[^ssd-groups]

<figure class="setting-panel">
  <div class="setting-panel__head">Signal group settings</div>
  <ul class="setting-panel__list">
    <li><span class="setting-panel__name">Require Admin Approval</span> <span class="setting-panel__path">Group link › Require Admin Approval</span> <span class="setting-panel__state setting-panel__state--rec">Higher-risk groups: on</span></li>
    <li><span class="setting-panel__name">Add Members</span> <span class="setting-panel__path">Permissions › Add Members</span> <span class="setting-panel__state setting-panel__state--default">Can set: Only Admins</span></li>
    <li><span class="setting-panel__name">Edit Group Info</span> <span class="setting-panel__path">Permissions › Edit Group Info</span> <span class="setting-panel__state setting-panel__state--default">Can set: Only Admins</span></li>
    <li><span class="setting-panel__name">Send Messages</span> <span class="setting-panel__path">Permissions › Send Messages</span> <span class="setting-panel__state setting-panel__state--default">Can set: Only Admins</span></li>
  </ul>
  <figcaption>Compiled from the group section of this page, not a real screen.</figcaption>
</figure>

For group design in organizing work, see [activists and protest digital safety](../scenarios/activist.md).

## Sources and review

Adapted from two guides in EFF's [Surveillance Self-Defense](https://ssd.eff.org/){target="_blank"}, both licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/){target="_blank"}: [How to: Use Signal](https://ssd.eff.org/module/how-to-use-signal){target="_blank"} (last reviewed 2026-06-15) and [Creating and Managing Signal Groups](https://ssd.eff.org/module/creating-and-managing-signal-groups){target="_blank"} (last reviewed 2026-12-03). We merged the settings into one list, generalized the US neighborhood example in the group guide, and linked our existing pages on phone numbers, safety numbers, and Signal Proxy. We differ from the original on three points: the risk of handing over a recovery key, the default for link previews, and which platforms have on-device backups. Those follow the FBI and CISA announcement and Signal's own posts and source code. anoni.net is responsible for any differences from the original, and this page does not represent EFF's views. The sections on registering without a phone number, on automatic key verification, and on fake Signal Support do not come from SSD. We wrote them from the sources cited in their footnotes.

## Where to go from here

- [Secure messaging compared](./messaging-comparison.md): how Signal compares with SimpleX, Session, Briar, and Matrix
- [The scope of end-to-end encryption](../basics/e2ee.md): phone-number registration, safety numbers, and encrypted backups
- [Signal Proxy](./signal-proxy.md): reaching Signal where it is blocked

[^ssd-signal]: [How to: Use Signal](https://ssd.eff.org/module/how-to-use-signal){target="_blank"} - EFF Surveillance Self-Defense, last reviewed 2026-06-15.
[^ssd-groups]: [Creating and Managing Signal Groups](https://ssd.eff.org/module/creating-and-managing-signal-groups){target="_blank"} - EFF Surveillance Self-Defense, last reviewed 2026-12-03.
[^signal-login-forum]: [Beta feedback for the upcoming Android 8.28 release](https://community.signalusers.org/t/beta-feedback-for-the-upcoming-android-8-28-release/76457){target="_blank"} - Signal Community Forum, announcement and thread from 2026-09-16.
[^signal-login-support]: [Phone Numberless Registration for Android](https://support.signal.org/hc/en-us/articles/11197884108826-Phone-Numberless-Registration-for-Android){target="_blank"} - Signal Support.
[^signal-login-server]: The payment date is stored with the account as the credential's expiry date. See [LoginPurchaseManager.java](https://github.com/signalapp/Signal-Server/blob/main/service/src/main/java/org/whispersystems/textsecuregcm/subscriptions/LoginPurchaseManager.java){target="_blank"} and [Accounts.java](https://github.com/signalapp/Signal-Server/blob/main/service/src/main/java/org/whispersystems/textsecuregcm/storage/Accounts.java){target="_blank"} - signalapp/Signal-Server, checked 2026-09.
[^signal-akv]: [Introducing Automatic Key Verification](https://signal.org/blog/automatic-key-verification/){target="_blank"} - Signal Blog, 2026-08-11.
[^gtig-signal]: [Signals of Trouble: Multiple Russia-Aligned Threat Actors Actively Targeting Signal Messenger](https://cloud.google.com/blog/topics/threat-intelligence/russia-targeting-signal-messenger){target="_blank"} - Google Threat Intelligence Group, 2025-02-20.
[^ic3]: [Russian Intelligence Services Continue to Target Commercial Messaging Applications](https://www.ic3.gov/PSA/2026/PSA260626){target="_blank"} - FBI and CISA, 2026-06-26.
[^signal-backup]: [Back to Backups: A Year in Review](https://signal.org/blog/backup-improvements/){target="_blank"} - Signal Blog, 2026-09-28.
[^signal-sync]: [A Synchronized Start for Linked Devices](https://signal.org/blog/a-synchronized-start-for-linked-devices/){target="_blank"} - Signal Blog, 2025-01-27.
[^signal-linked]: [More linked devices are on the table (and the Android tablet)](https://signal.org/blog/linked-devices-and-android-tablets/){target="_blank"} - Signal Blog, 2026-08-04.
[^signal-reglock]: `REGISTRATION_LOCK_EXPIRATION_DAYS` in [StoredRegistrationLock.java](https://github.com/signalapp/Signal-Server/blob/main/service/src/main/java/org/whispersystems/textsecuregcm/auth/StoredRegistrationLock.java){target="_blank"} - signalapp/Signal-Server, checked 2026-12.
[^signal-login-ios]: [Beta feedback for the upcoming iOS 8.42 release](https://community.signalusers.org/t/77406){target="_blank"} - Signal Community Forum, announcement from 2026-12-17.
[^signal-preview]: [SettingsValues.kt](https://github.com/signalapp/Signal-Android/blob/v8.39.5/app/src/main/java/org/thoughtcrime/securesms/keyvalue/SettingsValues.kt){target="_blank"} and [LinkPreviewSettingStore.swift](https://github.com/signalapp/Signal-iOS/blob/main/SignalServiceKit/Messages/Interactions/LinkPreview/Manager/LinkPreviewSettingStore.swift){target="_blank"} - Signal-Android and Signal-iOS, checked 2026-12. We have not confirmed this on a phone.
[^signal-ai]: [Signal is Serious About Protecting Your Privacy](https://signal.org/blog/protecting-your-privacy/){target="_blank"} - Signal Blog, 2026-11-20.
[^bsi]: [Handlungsleitfaden bei Phishing über den Signal Support](https://www.bsi.bund.de/dok/phishing-signal-support){target="_blank"} - BSI and BfV, in German, checked 2026-12.
