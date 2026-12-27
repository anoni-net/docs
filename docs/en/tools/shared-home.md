---
title: Privacy on shared devices and accounts
description: What family, a partner or housemates can see when you share a phone, computer, Apple or Google account, or home network, which changes they will notice, and how to keep some space of your own.
icon: material/home-account
region: [tw]
reviewed:
  date: 2026-12
  scope: Apple and Google features
---

# :material-home-account: Privacy on shared devices and accounts

A shared Apple Account syncs messages and photos, the living-room computer keeps everyone's searches, and a location share turned on years ago may still be running. Most sharing starts as convenience, and wanting some space of your own is ordinary.

This page is for people who are safe with the others involved. If any of the following applies, or you are not sure, stop before you change anything:

!!! danger "When not to change any settings"

    - You are afraid of how the other person will react, or of what would follow a change
    - They force you to hand over passwords, go through your phone against your wishes, or make you report where you are
    - They know things you never told them, or have threatened, followed or hurt you, or limit your movements or money

    Call a local domestic violence helpline (`113` in Taiwan) from a phone they cannot reach, or read [domestic violence and digital safety](../scenarios/domestic-violence.md) on a device they cannot reach. You can call even if you are unsure whether it counts. If they may check this device, read on another one. Remove only this page and related searches from the history, because an empty history stands out. Deleting history does not help if a tracking app is installed.

## Changes they will notice

This table follows the official documentation. A change that is not listed may still be noticed.

| Change | What the other person may see |
|---|---|
| Stop sharing your location | You disappear from their map or Find My. On older systems they may get a notice in Messages[^apple-findmy] |
| Leave a Google family group | You are gone from the member list, and shared plans may be affected. Someone removed by the manager gets an email[^google-family] |
| Change a password, sign in on a new device, or change recovery details | The service sends an email, text or notification, which anyone sharing the mailbox or account also receives[^apple-security] |
| Sign out of a shared account or remove a device | One device fewer in their list, and the removed device has to sign in again |
| Change your phone's passcode, reset Face ID or delete a fingerprint | They cannot unlock your phone next time |
| Lock or hide an app | An icon is missing, or the app asks for authentication |
| Clear all browsing history | An empty history on a shared computer |

Looking at settings on a device that is already signed in does not usually notify anyone. Signing in somewhere new in order to look can. Keep your notes where the other person cannot reach them, and not in a notes app that syncs.

## What you are sharing now

| Shared item | What others can see |
|---|---|
| The same Apple Account | Messages, call history, photos, contacts, notes, saved passwords, and the location of each device[^apple-shared] |
| The same Google Account | Mail, photos, search and YouTube history, places in Maps |
| Location sharing | Where you are now. Google Maps also shows battery level and may show recent places[^google-location] |
| Apple Family Sharing, Google family group | Shared purchases and subscriptions, and your location if you chose to share it |
| Streaming and shopping accounts | What you watched and bought, and delivery addresses |
| Family phone plans, joint accounts and extra cards | Charges and merchants. The account holder may be able to request call records |
| Smart speakers, doorbells and cameras | Voice history, video, and when people come and go |
| Home router | On some models, the domains each device connected to |

## Separating accounts

Give each person their own account and use Family Sharing or a Google family group for subscriptions. When two people have used one account, the person who joined later should leave, and whoever created it keeps it.

Before you leave a shared Apple Account:

1. In Settings, tap the account name > iCloud > Photos > iPhone Storage, choose Download and Keep Originals, and wait for it to finish. With Optimize iPhone Storage on, the phone holds only smaller versions[^apple-photos]
2. Back up photos, contacts and notes to a computer or external drive, and check that the copies open. Back up chat apps separately
3. When you sign out, choose Sign Out But Don't Erase, which keeps most data on the phone. If a warning says some data has not synced, stop and let it finish[^apple-signout]
4. Create your own account and sign in. The data on the phone merges into it

The old account still holds your photos and messages, and the other person can keep viewing them. Purchases stay with it too. For a shared Google Account, download your data with [Google Takeout](https://takeout.google.com/){target="_blank"} and check it opens before you move to a new account.

Then each person checks their own account, in this order:

- **Recovery phone and email**: use your own. Reset codes go to whatever is listed there
- **Password**: choose one they cannot guess and keep it in a [password manager](./password-manager.md). Changing it does not always sign out every device, so check the device list afterwards[^apple-password][^google-password]
- **Signed-in devices**: follow [account sign-in protection](./phone-privacy-settings.md#9-Account-sign-in-protection)
- **Two-factor authentication**: move from SMS to an authenticator app or hardware key, since texts may reach a number they can see

## Your own phone

If someone else's face may be enrolled in Face ID, reset it under Settings > Face ID & Passcode and set it up again[^apple-faceid]. Delete fingerprints you do not recognize, change a passcode others have seen, and [hide notification content on the lock screen](./phone-privacy-settings.md#3-Lock-screen-and-notification-previews).

iPhone can lock or hide single apps, and some Android phones have a private space. Both help against a casual look. Anyone who knows your passcode can still open hidden iPhone apps, which are also listed in Settings[^apple-hide]. Give a private space its own lock, and note that someone who can install apps on your phone or connect it to a computer may still detect it[^google-private].

### If a parent manages your phone

Hiding apps does little here. For iPhone users aged 13 to 17 in Family Sharing, a parent can still see when a hidden app was downloaded and how long it was used, and can restrict it[^apple-hide]. Installing a VPN or Tor Browser may show up in the same way. Keep anything you do not want seen off the managed phone and account. A public library computer in guest or incognito mode, or a teacher or counselor you trust, is a safer way to look for help. If you are not ready to come out to your family, see [family-controlled traces on personal devices](../scenarios/lgbtq.md#Family-controlled-traces-on-personal-devices).

## Shared computers and home networks

Create a separate user account with a password for each person in Windows or macOS. Browser profiles are no substitute, because anyone at the computer can open any Chrome profile[^chrome-profile]. An administrator can still reset passwords or install software, so do not handle important accounts on a computer someone else owns. When you borrow one, use guest or incognito mode, sign out and close every window. Downloads and new bookmarks remain[^chrome-incognito].

Whoever runs the router may see which domains each device connects to, even in incognito mode, but not the content of encrypted sites. Mobile data or [Tor Browser](./what-is-tor.md) avoids that record. A VPN moves it to the VPN provider (see [VPN risks and choices](./vpn-guide.md)). None of this helps if the device itself is monitored.

## After a breakup or a move

If any of the warning signs at the top apply, do not follow these steps. Get help first, because the time around leaving is often the most dangerous.

1. Start with email, which resets everything else. Replace the recovery phone and email, change the password, then remove the other person's devices, including ones you recognize
2. Do the same for your own Apple, Google and chat accounts, and stop location sharing. If you are signed in to a shared account the other person created, do not change its password. Back up and leave as described in [separating accounts](#Separating-accounts)
3. Go through banking, shopping and streaming accounts
4. Remove their access to the car, smart locks, doorbells and cameras. Export any recordings you need before a factory reset

If something has already been seen, do not delete accounts or conversations in the heat of the moment, since you may need them (see [records kept as evidence](./share-files.md#Records-kept-as-evidence)). For urgent situations, go to [emergency help](../help/index.md).

## Sources and checks

We checked the Apple and Google features against their support pages in December 2026, without testing them on devices. Phones, routers and smart home products differ, so what others can see depends on yours.

## Where to go from here

- [Phone privacy settings, step by step](./phone-privacy-settings.md): location sharing, notifications and signed-in devices
- [Online privacy for parents and young people](../scenarios/parents-youth.md): talking about what parents can see
- [Maintaining multiple online identities](../basics/multiple-identities.md): keeping accounts unlinked

[^apple-findmy]: [Find My and location sharing](https://support.apple.com/guide/personal-safety/ips05ede4573/web){target="_blank"}, Apple Personal Safety User Guide.
[^google-family]: [Join or leave a family on Google](https://support.google.com/families/answer/6317858?hl=en){target="_blank"} and [Manage your family on Google](https://support.google.com/families/answer/6286986?hl=en){target="_blank"}, Google For Families Help.
[^apple-security]: [Security and your Apple Account](https://support.apple.com/en-us/102614){target="_blank"}, Apple Support.
[^apple-shared]: [Make sure that each family member has their own Apple Account](https://support.apple.com/en-us/109040){target="_blank"}, Apple Support.
[^google-location]: [Manage your Location Sharing settings](https://support.google.com/maps/answer/7326816?hl=en){target="_blank"}, Google Account Help.
[^apple-photos]: [Back up and sync your photos and videos with iCloud](https://support.apple.com/guide/iphone/iph961b96c4d/ios){target="_blank"}, iPhone User Guide.
[^apple-signout]: [What happens after you choose Sign Out But Don't Erase](https://support.apple.com/en-us/122682){target="_blank"}, Apple Support.
[^apple-password]: [Change your Apple Account password](https://support.apple.com/en-us/101567){target="_blank"}, Apple Support.
[^google-password]: [Change or reset your password](https://support.google.com/accounts/answer/41078?hl=en){target="_blank"}, Google Account Help.
[^apple-faceid]: [Secure your iPhone or iPad with Face ID](https://support.apple.com/guide/personal-safety/ips037f76104/web){target="_blank"}, Apple Personal Safety User Guide.
[^apple-hide]: [Lock or hide an app on iPhone](https://support.apple.com/guide/iphone/iph00f208d05/ios){target="_blank"}, iPhone User Guide.
[^google-private]: [Hide sensitive apps with private space](https://support.google.com/android/answer/15341885?hl=en){target="_blank"}, Android Help.
[^chrome-profile]: [Manage Chrome with multiple profiles](https://support.google.com/chrome/answer/2364824?hl=en){target="_blank"}, Google Chrome Help.
[^chrome-incognito]: [Browse in Incognito mode](https://support.google.com/chrome/answer/9845881?hl=en){target="_blank"}, Google Chrome Help.
