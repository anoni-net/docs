---
title: Actively Exploited Flaws in Operating Systems and Browsers
description: Vulnerabilities in iOS, macOS, Windows, Android, Chrome, and Firefox that are being exploited in the wild. Only items the vendor flags as exploited or that CISA has added to its Known Exploited Vulnerabilities catalog, with the affected versions and the version to update to.
icon: material/shield-alert-outline
digest:
  name: Operating systems and browsers
  devices: [iphone, mac, windows, linux, android]
  tracks:
    - name: iOS
      devices: [iphone]
    - name: macOS
      devices: [mac]
    - name: Windows
      devices: [windows]
    - name: Android
      devices: [android]
    - name: Chrome
      devices: [windows, mac, linux, android]
    - name: Firefox
      devices: [windows, mac, linux, android]
  basis: Vendor flags it as exploited, or it is in the CISA catalog
---

# :material-shield-alert-outline: Actively Exploited Flaws in Operating Systems and Browsers

Phones, computers, and browsers get hundreds of security fixes every month. Almost all of them install fine through automatic updates, and following every release adds little for most readers. This page lists only flaws that someone is already exploiting: items the vendor flags as exploited in its advisory, or that the US CISA has added to its Known Exploited Vulnerabilities (KEV) catalog. Every entry is rated <span class="urg-tag urg-tag--now">Now</span>, so update the same day you see it. For Windows, only months with an exploited flaw that affects the desktop are listed. Months where the exploited flaws are only in server products such as SharePoint or Exchange, or in components that update automatically such as Microsoft Defender, are left out. The newest entry is always at the top, and only the two most recent entries per system are kept. Updates are cumulative, so installing the latest version covers earlier fixes. Older entries are in the [GitHub history](https://github.com/anoni-net/docs/commits/main/docs/en/changelog/os-browsers.md){target="_blank"}.

What you need to do is turn on automatic updates, install updates as soon as you are prompted, and restart afterwards. How to set that up on each device is covered in [What an ordinary person should actually do](../scenarios/everyday-baseline.md). Tor Browser releases are tracked separately in the [Tor Changelog](./tor.md).

If you want to follow the upstream announcements yourself, these are the official sources:

- Apple: the [security releases page](https://support.apple.com/en-us/100100){target="_blank"}; an item whose advisory mentions exploitation is one being exploited
- Microsoft: the [MSRC Security Update Guide](https://msrc.microsoft.com/update-guide){target="_blank"}; check the Exploited field
- Android: the [Android Security Bulletin](https://source.android.com/docs/security/bulletin){target="_blank"} and the [Pixel Update Bulletin](https://source.android.com/docs/security/bulletin/pixel){target="_blank"}; exploitation status is sometimes only in the latter
- Chrome: [Chrome Releases](https://chromereleases.googleblog.com/){target="_blank"}; exploited flaws are marked as existing in the wild
- Firefox: Mozilla's [security advisories](https://www.mozilla.org/security/advisories/){target="_blank"}; look for a mention of attacks in the wild
- Across vendors: CISA's [Known Exploited Vulnerabilities catalog](https://www.cisa.gov/known-exploited-vulnerabilities-catalog){target="_blank"}, where evidence of exploitation that the vendor adds later often shows up first

## Check your own version first

### iPhone and iPad

Apple often ships several release lines on the same day, with very different version numbers and different contents. As of 14 September 2026, when iOS 27 arrived:

| Model | Current release line |
|---|---|
| iPhone 11 and later, iPad Pro 12.9-inch 4th gen and later, iPad Pro 11-inch 2nd gen and later, iPad Air 4 and later, iPad 9 and later, iPad mini 6 and later | 27.x |
| iPad Pro 12.9-inch 3rd gen, iPad Pro 11-inch 1st gen, iPad Air 3, iPad 8, iPad mini 5 | 26.x, hardware cannot run 27 |
| iPhone XS, XS Max, XR, iPad 7 | 18.x |
| iPad Pro 12.9-inch 2nd gen, iPad Pro 10.5-inch, iPad 6 | 17.x |
| iPhone 8, 8 Plus, X, iPad 5, iPad Pro 9.7-inch, iPad Pro 12.9-inch 1st gen | 16.x |
| iPhone 6s, 7, SE 1st gen, iPad Air 2, iPad mini 4, iPod touch 7 | 15.x |

Older lines get fewer fixes and get them later. A device that no longer receives updates at all means known vulnerabilities go unpatched, so consider replacing it if you handle sensitive material.

If you are likely to be targeted over the long term (journalists, lawyers, human rights workers, activists), also turn on Lockdown Mode under Settings, Privacy & Security, Lockdown Mode. It disables several features commonly used to deliver attacks, at the cost of some web pages and attachments not rendering properly.

### Mac

Apple maintains the current release plus the two before it. Security fixes ship to all three, but only the current line gets new features and the complete set of fixes.

| Line | Version | Status |
|---|---|---|
| Golden Gate | 27.x | Current, most complete fixes |
| Tahoe | 26.x | Previous, security fixes keep pace |
| Sequoia | 15.x | Two back, receives the fewest fixes |

Golden Gate 27 arrived on 14 September 2026 and pushed every line back a step. Since then Sonoma 14.x has received only 14.8.10, on 21 December, fixing one certificate validation issue, with no matching release in the rounds between. Apple's security releases page lists no end-of-support date, so a Mac still on Sonoma should not count on getting system fixes every round. If your hardware cannot run the current line, staying on Tahoe or Sequoia still gets you security fixes.

### Android

The patch level a device actually runs is decided by its manufacturer, which is a separate matter from the date on Google's bulletin. Look under Settings, About phone, Android security update. Names vary between vendors, and what you see is a date like `2026-08-05`.

- Within one month is normal. Every vendor needs time to integrate and test.
- Three months or more behind means the vulnerabilities disclosed in that window are still unpatched on your device.
- A device that has stopped receiving updates will not get fixes for known vulnerabilities at all. If you handle sensitive contacts or reporting work, consider replacing it or installing a system that is still maintained.

### Chrome and Firefox

Both browsers download updates in the background, but an update only takes effect after the browser restarts. Anyone who keeps their browser open for days may have the new version downloaded while still running the old one. In Chrome, type `chrome://settings/help` into the address bar to see the version; in Firefox, open "Help" in the menu and choose "About Firefox".

Chrome and Firefox on iPhone and iPad use Apple's WebKit engine, so their fixes arrive with system updates. Chromium-based browsers such as Edge and Brave need their own updates.

## iOS 27.3.1

> 2026-12-21 · [27.3.1 advisory](https://support.apple.com/en-us/150281){target="_blank"} · [CISA Known Exploited Vulnerabilities catalogue](https://www.cisa.gov/known-exploited-vulnerabilities-catalog){target="_blank"}

- <span class="urg-tag urg-tag--now">Now</span>iPhone 11 and later, and the iPads on the 27.x line in "Check your own version first", should update to 27.3.1 today. When MobileBackup, the component that handles backups, processes a maliciously crafted SQLite database, it may lead to arbitrary code execution (CVE-2026-145459). Apple's advisory says the issue may have been exploited in an extremely sophisticated attack against specific targeted individuals on versions of iOS before iOS 27.3. CISA added it to KEV on 22 December.
- The flaw was reported by researchers at OpenAI and The Citizen Lab, which has long studied spyware aimed at journalists and activists. If you may be a target, turn on Lockdown Mode after updating; [Check your own version first](#Check-your-own-version-first) says where it is.
- 27.3.1 also fixes two issues Apple does not flag as exploited. A certificate validation issue in boringssl could let an attacker in a privileged network position intercept network traffic (CVE-2026-114015), and a WebKit issue could let a website determine your IP address with Private Relay turned on (CVE-2026-145443).
- iPadOS 26.7.5 and iOS 18.7.13, released the same day, list only the boringssl fix, and Apple does not say whether those lines are affected by the MobileBackup flaw. An iPhone 11 or later still on iOS 26 has to move to 27.3.1 to get that fix.
- macOS also had updates the same day. Their advisories flag nothing as exploited, so installing them through automatic updates is enough.

## Windows December 2026

> 2026-12-08 · [MSRC](https://msrc.microsoft.com/update-guide){target="_blank"} · [IIS out-of-band update guidance](https://www.microsoft.com/en-us/msrc/blog/2026/12/customer-guidance-for-the-out-of-band-iis-security-update-cve-2026-105519){target="_blank"}

- <span class="urg-tag urg-tag--now">Now</span>Two flaws affecting desktop editions were added to CISA's Known Exploited Vulnerabilities catalogue (KEV) in turn. One was fixed in the regular update on 8 December, and the other was patched by an additional out-of-band update on 10 December. Both take effect only after the update is installed and the computer restarts.
- CVE-2026-145705: an out-of-bounds read in HTTP.sys. HTTP.sys is the kernel component built into Windows that receives HTTP requests on behalf of various services; an attacker who is not logged in can send a crafted HTTP request and read memory belonging to a high-privilege process, CVSS 7.5. When it was released on 8 December Microsoft marked it as not exploited, then on 16 December revised the data to state it had reliable evidence of exploitation, and CISA added it to KEV the same day. The Exploited field in the data still read No as of 19 December, so anyone checking only that field will miss it.
- The HTTP.sys flaw affects Windows 10 1809, 21H2 and 22H2, Windows 11 24H2, 25H2, 26H1 and 26H2, and Windows Server 2019 and later. Installing the December regular update already covers it.
- CVE-2026-105519: a path parsing error in IIS (Internet Information Services, the web server built into Windows). Without logging in or any user interaction, an attacker sending a crafted request may bypass a site's access restrictions, and at worst execute code remotely, CVSS 8.1. It applies when the site uses ASP.NET Forms authentication or URL-based authorization. Microsoft marked it as exploited and publicly disclosed when it was released on 10 December, and CISA added it to KEV the same day.
- Windows 10 and 11 are both in scope for the IIS flaw, but IIS is not installed by default and most personal computers do not have it turned on. People who host websites or do ASP.NET development on their own computers should deal with it first, and several versions of Visual Studio 2017 and later are also listed as affected products. The out-of-band update is cumulative, so anyone who has not yet installed the December regular update can install this one to cover both, with a single restart.
- Three more items this month are flagged as exploited, but all are on servers or in the cloud, so under this page's criteria they are not listed separately. A .NET Framework flaw in ASP.NET dynamic compilation (CVE-2026-142748) has had evidence of attacks since 9 December, and CISA notes it has been used in ransomware attacks. The other two are a cross-site scripting flaw in Outlook on the web for Exchange Server (CVE-2026-145693) and one in Azure API Management (CVE-2026-139934). Anyone managing ASP.NET sites or Exchange needs to handle these separately.
- Counted against Microsoft's 19 December revision, December has 3,763 CVEs, 385 rated Critical (counting distinct CVEs), and 811 list Windows among the affected products. Of the total, Azure Linux accounts for 1,752 and Edge for 666, and nearly all of the 1,255 first registered on or after 9 December also fall in those two product lines.
- Four CVSS 9.8 flaws reachable over the network without logging in can hit desktop editions: Kerberos (CVE-2026-132566), QUIC (CVE-2026-135352), OLE (CVE-2026-135353) and OpenSSH for Windows (CVE-2026-125570). Microsoft rates the OLE one as Exploitation More Likely; it triggers when an application processes a crafted file. The OpenSSH one only affects computers running the OpenSSH server. None of the four is flagged as exploited, so install them on your normal update schedule.
- Publicly disclosed but not yet exploited is a privilege escalation in Narrator (CVE-2026-135312). Someone with physical access to the computer can use Narrator on the lock screen to bypass sign-in restrictions, provided the device offers a Microsoft account sign-in option.

## Chrome November 2026

> 2026-11-23 · [Chrome Releases](https://chromereleases.googleblog.com/2026/11/){target="_blank"}

- <span class="urg-tag urg-tag--now">Now</span>157.0.8103.50/.51 on 9 November (157.0.8103.50 on Linux) fixed 9 security issues, and one of them, CVE-2026-125350, is being exploited. Google's announcement states that it is aware an exploit exists in the wild, and rates the flaw High. The later 157.0.8103.78, 158 on 17 November and 158.0.8127.88 on 23 November all include this fix, and 158.0.8127.107 followed on 1 December; update to the latest stable release.
- CVE-2026-125350 is a use-after-free (memory used again after being released) in the XML handling component. It was reported on 6 November and fixed three days later. CISA added it to its Known Exploited Vulnerabilities catalogue (KEV) on 10 November.
- The other 6 High issues in the same release are one each in WebGL, FileSystem, Compositing, GPU, V8 and XML, plus 2 Medium in GPU.
- Extended Stable (Windows and Mac only) moved to 156.0.8078.96 the same day, and its fix list also includes CVE-2026-125350. The Android release 157.0.8103.50 shipped the same day, and its announcement states it carries the same security fixes as desktop. Chromium-based browsers such as Edge and Brave need their own updates; Tor Browser is built on Firefox and is not affected by this flaw.
- 158.0.8127.88/.89 on 23 November (158.0.8127.88 on Linux) fixes a single security issue, a Critical improper input validation in Variations, the mechanism Chrome uses to roll out experimental features in stages (CVE-2026-134401), reported by Google on 28 August. Google does not flag it as actively exploited, so this release on its own is Soon. Extended Stable moved to 156.0.8078.114 the same day with the same fix. The Android release 158.0.8127.92 shipped the same day, and its announcement states it carries the same security fixes as desktop.
- Major version 158.0.8127.36/.37 on 17 November (158.0.8127.36 on Linux) fixed 204 security issues: 6 Critical, 62 High, 82 Medium and 54 Low. Google does not flag any of them as actively exploited. The 6 Critical issues are in WebView, GPU, Media, GarbageCollection, ANGLE and WebAudio (CVE-2026-130963, CVE-2026-131031, CVE-2026-131060, CVE-2026-131008, CVE-2026-131054, CVE-2026-130975); among the High ones, GPU has 7 and ANGLE 6.
- Extended Stable moved to 156.0.8078.108/.109 the same day, fixing 79, 3 of them Critical. The Android release 158.0.8127.42 shipped the same day. 159 went out as an Early Stable release to a small share of Windows and Mac users on 18 November, with Android following the same day; neither announcement lists security fixes. On 24 November the Early Stable release moved to 159.0.8154.33/.34, with Android following the same day, again without listed security fixes.
- 157.0.8103.78/.79 on 11 November (157.0.8103.78 on Linux) fixed 83 security issues, 5 Critical and 78 High. Google does not flag any of them as actively exploited, so on its own this release would rate Soon. All 5 Critical issues are use-after-free bugs, in ServiceWorker, CSS, Layout, Skia and Accessibility (CVE-2026-126885, CVE-2026-126895, CVE-2026-126879, CVE-2026-126846, CVE-2026-126911). Among the High ones, V8 (Chrome's JavaScript engine) has 17, its Turbolev compiler another 2, and the Skia graphics library 16.
- Extended Stable moved to 156.0.8078.100 the same day, fixing 72, 4 of them Critical. The Android release 157.0.8103.78 shipped the same day, and its announcement states it carries the same security fixes as desktop.
- Major version 157.0.8103.38/.39 on 3 November fixed 213 security issues: 7 Critical, 77 High, 75 Medium and 54 Low. Google does not flag any of them as actively exploited.
- Of the 7 Critical issues in 157, two are buffer overflows in Dawn, Chrome's WebGPU implementation (CVE-2026-121156, CVE-2026-121247), one is memory corruption in ANGLE (CVE-2026-121229), and the other four are use-after-free bugs in WebGL, Prerender, Geometry and Core (CVE-2026-121246, CVE-2026-121035, CVE-2026-121203, CVE-2026-121126). Among the High ones, V8 has 10, Skia 5, and the PDFium PDF engine 3.
- Extended Stable first moved to 156.0.8078.88 on 3 November, fixing 55 security issues, 3 of them Critical. The Android release 157.0.8103.38 shipped the same day, and its announcement states it carries the same security fixes as desktop.
- 158 went out as an Early Stable release to a small share of Windows users on 4 November, with Android following on 5 November, and both moved to 158.0.8127.36 on 12 November. iOS went straight to a stable 158 release on 10 November. None of these announcements lists security fixes.

## Windows November 2026

> 2026-11-10 · [MSRC](https://msrc.microsoft.com/update-guide){target="_blank"}

- <span class="urg-tag urg-tag--now">Now</span>As of 11 November, 1,342 CVEs (745 in Windows itself), 68 rated Critical (counting distinct CVEs), one flagged as actively exploited. The exploited one is in Outlook, not Windows itself, but it targets Office on the desktop, so under this page's criteria it rates Now.
- CVE-2026-124194: a spoofing flaw in Outlook. An attacker sends a crafted email file, and when the user opens it in Outlook, Outlook connects to a network location the attacker controls without showing the usual external content warning. This leaks the user's NTLMv2 hash (a digest of the credential Windows uses to prove who is logged in), which the attacker can use to impersonate the user. The user has to open the file themselves; the Preview Pane does not trigger it. Microsoft's data marks it as exploitation detected, CVSS 6.5.
- Affected products are Microsoft 365 Apps for enterprise and Office LTSC 2021 and 2024. Office updates come through their own channel and usually install automatically in the background, though organisations often delay them. If you read email in Outlook, you can run an update by hand under File, Account, Update Options, Update Now.
- CISA's Known Exploited Vulnerabilities catalogue (KEV) has now listed it, with 10 November as the date added, although it could not be found there when this was written on 11 November.
- Nothing in Windows itself is flagged as actively exploited this month, and nothing in the entire dataset is flagged as publicly disclosed. Windows itself has 37 Critical, most concentrated in 8 privilege escalations in Hyper-V, plus 5 remote code execution flaws in Message Queuing (MSMQ).
- Among the Critical flaws reachable over the network without logging in, CVE-2026-119958 in LDAP and CVE-2026-112967 in Xbox Live Networking Service are both CVSS 9.8. The LDAP one covers everything from Windows 10 1607 through Windows 11 26H2 and Windows Server 2016 and later; the Xbox Live one affects desktop editions only and requires the attacker to be on the same network. Microsoft rates CVE-2026-113862 in NAT as Exploitation More Likely, though the attacker has to win a race condition. None of the three is flagged as actively exploited, so install them on your normal schedule.
- CVE-2026-116928 in Windows Search is also CVSS 9.8, with the attack path running through Exchange Server. Exchange indexes attachments automatically, so it triggers without the recipient opening the message, and Exchange administrators should prioritise it.
- Of the 745 in Windows itself, the four largest components are Windows Advanced Rasterization Platform (WARP, software rendering on the CPU) with 37, Windows Installer 36, Graphics Kernel 35 and Windows Kernel 28. Privilege escalation is the most common type at 475, with remote code execution and information disclosure at 104 each.
- Of the 1,342 total, Azure Linux accounts for 84 and Edge for 166, with the remaining 347 spread across Office, developer tools and other products. Counts for those two product lines usually keep growing for weeks after release; October's round grew from 1,758 on release day to 3,491 by 7 November.
- Recounted on 14 November against Microsoft's revision of that day, the total stands at 1,644 with 76 rated Critical (counted by distinct CVE). Nearly all the growth falls in Azure Linux and Edge: entries first registered on or after 11 November alone include 174 in Azure Linux and 121 in Edge, plus one in Office (OneNote). Among them, the 4 Critical entries in Edge are the Chromium flaws Chrome fixed on 11 November, and Azure Linux has another 3. Windows itself gained no new entries; on 13 November a few entries only had their acknowledgements updated and two had affected Office versions added, and CVE-2026-124194 remains the only one marked exploited.
- Recounted on 21 November against Microsoft's 20 November revision, the total stands at 1,918 with 109 rated Critical (counted by distinct CVE). Of the entries first registered on or after 14 November, 221 are in Azure Linux (14 Critical), and another 15 cloud services were registered together on 19 November, including several Azure services, Entra ID, SharePoint Online and Microsoft 365 Copilot, all 15 rated Critical. Microsoft fixes cloud services on its side, and the entries state there is no action for users to take.
- Microsoft also added two SharePoint entries (CVE-2026-124222, CVE-2026-124223), explaining they were fixed by the November updates but inadvertently omitted from the release, so anyone who installed the November updates has nothing more to do. Windows itself gained no new entries, and CVE-2026-124194 remains the only one marked exploited.

## iOS 27.2.1, 26.7.3, 18.7.12

> 2026-11-09 · [27.2.1 advisory](https://support.apple.com/en-us/149715){target="_blank"} · [26.7.3 advisory](https://support.apple.com/en-us/149716){target="_blank"} · [18.7.12 advisory](https://support.apple.com/en-us/149717){target="_blank"}

- <span class="urg-tag urg-tag--now">Now</span>Devices on the 27.x and 26.x lines should update today. 27.2.1 fixes 9 CVEs and 26.7.3 fixes 8, among them an out-of-bounds write in Brotli (CVE-2026-111497) that CISA added to KEV on 27 October. Brotli is a compression format developed by Google; web servers commonly use it to compress what they send to browsers, and a great deal of software bundles a Brotli decoder. Apple's advisory says processing maliciously crafted input may lead to memory corruption. It does not flag any item as actively exploited, and it does not say which parts of the system use Brotli.
- The KEV entry covers the Brotli library itself and does not say which product the attacks targeted. Under this page's criteria, a flaw that enters the CISA catalogue rates Now. Apple's fix arrived 13 days after CISA listed it.
- The 18.7.12 list has no Brotli fix, and Apple does not say whether the 18.x line is affected. All 6 of its fixes require proximity to the device, whether within Bluetooth range, on the same network, or with physical access to the phone. Apple does not flag any of them as actively exploited.
- All three lines share fixes for Bluetooth pairing. In CoreUtils, one issue let a malicious Bluetooth device complete pairing without user interaction (CVE-2026-113965), and another let an attacker in Bluetooth range bypass the limit on pairing code attempts and pair, again without user interaction (CVE-2026-113964). AirPlay and rapportd each had a bypass of the pairing code attempt limit, the first reachable within Bluetooth range and the second from the same network. With the limit bypassed, someone nearby can keep guessing the pairing code until their own device is paired.
- A use-after-free in Bluetooth (the program keeps using memory it has already released) let an attacker in Bluetooth range corrupt process memory (CVE-2026-113970), also fixed on all three lines.
- Two iMessage group issues are fixed on the 27.x and 26.x lines but are not in the 18.7.12 list. A remote attacker may be able to join an iMessage group and receive its messages (CVE-2026-113961), and someone newly added to a group may be able to read messages sent before they joined (CVE-2026-113960). If you discuss sensitive matters in iMessage groups, hold off on sending anything important there until you have updated.
- Only in 27.2.1 is an App Intents issue that let an app access sensitive user data (CVE-2026-113963). Only in 18.7.12 is a MediaRemote issue that let someone with physical access pair the device to an AirPlay receiver from the lock screen (CVE-2026-113971).
- All 8 fixes in 26.7.3 appear in the 27.2.1 list, which adds only the App Intents item. The macOS releases from the same day fix the same set; see the next entry.

## macOS Golden Gate 27.2.1, Tahoe 26.7.3, Sequoia 15.8.3

> 2026-11-09 · [Golden Gate 27.2.1 advisory](https://support.apple.com/en-us/149718){target="_blank"} · [Tahoe 26.7.3 advisory](https://support.apple.com/en-us/149719){target="_blank"} · [Sequoia 15.8.3 advisory](https://support.apple.com/en-us/149720){target="_blank"}

- <span class="urg-tag urg-tag--now">Now</span>All three lines shipped the same day, each fixing the same 8 CVEs. Among them is an out-of-bounds write in Brotli (CVE-2026-111497) that CISA added to KEV on 27 October. Brotli is a compression format developed by Google; web servers commonly use it to compress what they send to browsers, and a great deal of software bundles a Brotli decoder. Apple's advisory says processing maliciously crafted input may lead to memory corruption. It does not flag any item as actively exploited, and it does not say which parts of the system use Brotli.
- The KEV entry covers the Brotli library itself and does not say which product the attacks targeted. Under this page's criteria, a flaw that enters the CISA catalogue rates Now, so all three lines should update today. Apple's fix arrived 13 days after CISA listed it.
- Five of the other 7 relate to Bluetooth and AirPlay and require being within Bluetooth range or on the same network. In CoreUtils, one issue let a malicious Bluetooth device complete pairing without user interaction (CVE-2026-113965), and another let an attacker in Bluetooth range bypass the limit on pairing code attempts and pair, again without user interaction (CVE-2026-113964). AirPlay and rapportd each had a bypass of the pairing code attempt limit, and Bluetooth had an issue letting an attacker in range corrupt process memory (CVE-2026-113970).
- There are two iMessage group issues. A remote attacker may be able to join a group and receive its messages (CVE-2026-113961), and someone newly added to a group may be able to read messages sent before they joined (CVE-2026-113960). If you take part in iMessage groups through the Messages app on a Mac, update both your iPhone and your Mac.
- Apple's security releases page has no Safari entry for 9 November, and Sonoma 14.x again has no matching release this round. The corresponding iPhone and iPad releases are in the previous entry; iOS 27.2.1 has one more item than Golden Gate 27.2.1, in App Intents.

## Chrome September 2026

> 2026-09-29 · [Chrome Releases](https://chromereleases.googleblog.com/2026/09/){target="_blank"}

- <span class="urg-tag urg-tag--now">Now</span>Both exploited flaws are in V8, Chrome's JavaScript engine. Google's announcements state that exploits exist in the wild, and CISA added each to KEV the following day. Version 153.0.8010.36 or later covers both; the latest is 154.0.8037.92 from 29 September.
- CVE-2026-85046: type confusion in V8, rated High by Google, fixed in 152.0.7977.82 on 3 September.
- CVE-2026-87491: out of bounds write in V8, rated Medium by Google, fixed in 153.0.8010.36 on 8 September.
- Chromium-based browsers such as Edge and Brave also use V8 and need their own updates. Tor Browser is built on Firefox, has no V8 and is not affected by either.
- 154.0.8037.92 on 29 September fixed 32 security issues, one of them Critical: a buffer overflow in ANGLE (CVE-2026-102331), the layer that translates web graphics calls into each platform's native graphics API. Google does not flag anything in this release as exploited.
- Seven stable updates this month fixed 466 security issues in total, 24 of them Critical. The two major versions, 153 on 8 September and 154 on 22 September, account for 338.

## macOS Tahoe 26.7.1, Sequoia 15.8.1 (Golden Gate 27.0.1 shipped the same day)

> 2026-09-28 · [Tahoe 26.7.1 advisory](https://support.apple.com/en-us/149228){target="_blank"} · [Sequoia 15.8.1 advisory](https://support.apple.com/en-us/149229){target="_blank"}

- <span class="urg-tag urg-tag--now">Now</span>Each of the two older lines gets one fix, the same out-of-bounds write in CoreGraphics (CVE-2026-86950), where processing a maliciously crafted file may lead to arbitrary code execution. CISA added it to KEV on 29 September, and its entry explicitly covers macOS.
- Both macOS advisories carry the same exploitation note as the iOS one: the issue may have been exploited in an extremely sophisticated attack against specific targeted individuals on versions of iOS before iOS 27. The advisories do not say whether attacks have been seen on the Mac. It is the same component and the same CVE, and it is in the CISA catalog, so under this page's criteria it rates Now.
- If you are on Tahoe or Sequoia, update today. Golden Gate 27.0.1 shipped the same day, and Apple notes it has no published CVE entries; the 14 September advisory for Golden Gate 27 does not list this CVE either.
- Sonoma 14.x again got no matching release; see "Mac" at the top of this page for where it stands now.
- The matching iPhone and iPad releases are iOS 26.7.1 and iPadOS 26.7.1 from the same day, and every later version includes the fix.

## Android September 2026

> Patch level 2026-09-05 · [Google bulletin](https://source.android.com/docs/security/bulletin/2026/2026-09-01){target="_blank"} · [Pixel Update Bulletin](https://source.android.com/docs/security/bulletin/pixel/2026/2026-09-01){target="_blank"} · [GrapheneOS releases](https://grapheneos.org/releases){target="_blank"}

- <span class="urg-tag urg-tag--now">Now</span>The Android Security Bulletin itself does not mention any item under active exploitation. The separate Pixel Update Bulletin, published on 15 September, states that there are indications CVE-2026-58704 may be under limited, targeted exploitation, and CISA added it to its Known Exploited Vulnerabilities catalogue (KEV) the next day.
- CVE-2026-58704 sits in the Pixel cellular modem: a logic error in a permission check that allows privilege escalation, rated High by Google. The attacker needs to be physically nearby, but no user interaction is required. Pixels are covered from the 2026-09-05 patch level, so any Pixel still on 2026-09-01 should update promptly. The Pixel bulletin only covers Google's own phones; other manufacturers publish their own.
- The bulletin went up on 8 September with vulnerability details present again, so the figures in this entry come straight from Google.
- 180 CVEs: 32 rated Critical and 148 High. They split across the 2026-09-01 and 2026-09-05 patch levels, so a device has to report 2026-09-05 or later to be covered by both.
- The most serious group sits in the System component: eight Critical remote code execution issues needing no additional execution privileges and no user interaction, affecting Android 14 through 17 (CVE-2026-28604, CVE-2026-28618, CVE-2026-28639, CVE-2026-28662, CVE-2026-49882, CVE-2026-49884, CVE-2026-49919, CVE-2026-49921).
- System also carries 12 Critical privilege escalations and three Critical denial-of-service issues, and Framework has three Critical. Of the four Critical privilege escalations in the Kernel section, three land in Protected KVM.
- On the chipset side the volume concentrates in Imagination Technologies (25) and MediaTek (21), all rated High.
- On the GrapheneOS side, the CVEs patched ahead of schedule as of the 10 September release now cover what Google has slated for the October 2026 through March 2027 bulletins. The listed patch level rose to 2026-09-05 with the 2 October release.

## Android June 2026

> Patch levels 2026-06-01 and 2026-06-05 · [Google bulletin](https://source.android.com/docs/security/bulletin/2026/2026-06-01){target="_blank"} · [GrapheneOS releases](https://grapheneos.org/releases){target="_blank"}

- <span class="urg-tag urg-tag--now">Now</span>CVE-2025-48595 was flagged as possibly under limited, targeted exploitation. It sits in the Framework component, is an elevation of privilege (a program obtaining higher system privileges than it started with), rated High, affecting Android 14, 15, 16, and 16-qpr2. When Google uses the phrase "limited, targeted", what usually sits behind it is commercial spyware aimed at specific individuals, and journalists and human rights workers are common targets. If your work falls into that category, confirm your device is on patch level 2026-06-05 or later, and until it is, avoid handling sensitive contacts on it.
- The last month with complete public details. Google's bulletin lists 119 CVEs.
- The five largest component groups: System 37, Framework 30, Qualcomm closed-source 19, Unisoc 16, MediaTek 11. The remainder sit in Kernel, Imagination, and non-closed-source Qualcomm components.
- Type split: 40 elevation of privilege, 21 denial of service, 6 information disclosure, 1 remote code execution. Elevation of privilege dominating is normal for Android: an attack chain usually gets code running first, then uses privilege escalation to reach system level.
- The 2026-06-05 level shipped on 18 June alongside Android 17.
