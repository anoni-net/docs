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

Phones, computers, and browsers get hundreds of security fixes every month. Almost all of them install fine through automatic updates, and following every release adds little for most readers. This page lists only flaws that someone is already exploiting: items the vendor flags as exploited in its advisory, or that the US CISA has added to its Known Exploited Vulnerabilities (KEV) catalog. Every entry is rated <span class="urg-tag urg-tag--now">Now</span>, so update the same day you see it. For Windows, only months with an exploited flaw that affects the desktop are listed. Months where the exploited flaws are only in server products such as SharePoint or Exchange, or in components that update automatically such as Microsoft Defender, are left out. The newest entry is always at the top.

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

Golden Gate 27 arrived on 14 September 2026 and pushed every line back a step. Sonoma 14.x last received operating system fixes in 14.8.9 on 6 August. Apple's security releases page lists no end-of-support date, so a Mac still on Sonoma should not count on further system fixes. If your hardware cannot run the current line, staying on Tahoe or Sequoia still gets you security fixes.

### Android

The patch level a device actually runs is decided by its manufacturer, which is a separate matter from the date on Google's bulletin. Look under Settings, About phone, Android security update. Names vary between vendors, and what you see is a date like `2026-08-05`.

- Within one month is normal. Every vendor needs time to integrate and test.
- Three months or more behind means the vulnerabilities disclosed in that window are still unpatched on your device.
- A device that has stopped receiving updates will not get fixes for known vulnerabilities at all. If you handle sensitive contacts or reporting work, consider replacing it or installing a system that is still maintained.

### Chrome and Firefox

Both browsers download updates in the background, but an update only takes effect after the browser restarts. Anyone who keeps their browser open for days may have the new version downloaded while still running the old one. In Chrome, type `chrome://settings/help` into the address bar to see the version; in Firefox, open "Help" in the menu and choose "About Firefox".

Chrome and Firefox on iPhone and iPad use Apple's WebKit engine, so their fixes arrive with system updates. Chromium-based browsers such as Edge and Brave need their own updates.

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

## iOS 27.2, 26.7.2, 18.7.11

> 2026-10-26 · [27.2 advisory](https://support.apple.com/en-us/149230){target="_blank"} · [26.7.2 advisory](https://support.apple.com/en-us/149227){target="_blank"} · [18.7.11 advisory](https://support.apple.com/en-us/149225){target="_blank"}

- <span class="urg-tag urg-tag--now">Now</span>Devices still on the 18.x line should update today. The iPhone XS, XS Max, XR and iPad 7 receive 18.7.11, which brings the CoreGraphics out-of-bounds write (CVE-2026-86950) fixed in 26.7.1 on 28 September. Apple attaches the same note to this advisory: the issue may have been exploited in an extremely sophisticated attack against specific targeted individuals on versions of iOS before iOS 27. CISA added it to KEV on 29 September.
- 18.7.11 arrives 28 days after 26.7.1, and older devices went without a fix for the same flaw in the meantime. The other two items are a CoreMedia issue letting a malicious app access the camera without permission (CVE-2026-86990) and an Audio issue letting an app leak sensitive user information (CVE-2026-65339). Apple does not flag either as actively exploited.
- The 27.x and 26.x lines have no exploited items. 27.2 fixes 163 CVEs and 26.7.2 fixes 134, and Apple does not flag any item as actively exploited.
- WebKit is the group to watch. 27.2 has 30 WebKit-related CVEs, 8 of which could lead to arbitrary code execution when processing malicious web content; 26.7.2 has 24, 7 of them of that kind. 27.2 also fixes a WebKit Process Model issue that may let a remote attacker break out of the web content sandbox (CVE-2026-113897). Both lines fix a website being able to use a media format that Lockdown Mode should restrict (CVE-2026-113952), so people relying on Lockdown Mode only get that protection after updating.
- An App Store issue on both lines may let a remote attacker break out of the web content sandbox (CVE-2026-112690). Kernel accounts for 15 CVEs in 27.2 and 14 in 26.7.2, mostly apps causing unexpected system termination or kernel memory corruption; none this round allow code execution with kernel privileges.
- The tracking-related fixes are the same on both lines. MobileGestalt and Power Management each have an issue letting an app fingerprint the user, and Maps has one letting an app identify which other apps you have installed. Privacy preference bypasses number 4 in 27.2 and 3 in 26.7.2, in Accounts, Kernel, Photos Storage and Spotlight; the Spotlight one is only in 27.2.
- Several fixes cover attacks that need physical proximity. A Wi-Fi issue lets an attacker in radio range corrupt process memory (CVE-2026-113909), an AccessorySetupKit issue lets a malicious app access Bluetooth without consent, and an Accounts issue lets an attacker with physical access to a trust-paired device read and write arbitrary files (CVE-2026-112612). 27.2 also fixes a Thread issue (Thread is a network protocol used by smart home devices) that lets a nearby attacker craft malicious traffic to join a Thread network.
- The two lists are still not a simple subset. 15 CVEs in 26.7.2 do not appear in the 27.2 list, and Apple added 13 of them to the September iOS 27 advisory the same day, meaning 27 already had those fixes when it shipped.
- The figures above are from the first version. Apple revised both advisories on 20 November: 27.2 went from 163 to 172 CVEs and 26.7.2 from 134 to 138. Both lines gained a Storage issue that lets an app gain root privileges (CVE-2026-112487) and an AVEVideoEncoder issue that lets a user cause arbitrary code execution (CVE-2026-114025). After the revision, 16 CVEs in 26.7.2 are not in the 27.2 list, 13 of which appear in the 27 advisory. The revised advisories still flag nothing as actively exploited, and if you already run 27.2 or 26.7.2 or later there is nothing more to do.
- Apple revised them again on 14 December, bringing 27.2 to 206 CVEs and 26.7.2 to 155. ImageIO accounts for most of the additions, where processing a malicious image may corrupt or leak process memory: 8 added to 27.2 and 3 to 26.7.2. 27.2 also gained two Kernel issues that may let an app corrupt or write kernel memory (CVE-2026-112549, CVE-2026-112694). This revision likewise flags nothing as actively exploited, and if you already run 27.2 or 26.7.2 or later there is nothing more to do.
- On 23 October Apple also released 27.1 for the iPhone Duo only, and Apple noted that it published no CVE entries for it.

## Windows October 2026

> 2026-10-13 · [MSRC](https://msrc.microsoft.com/update-guide){target="_blank"}

- <span class="urg-tag urg-tag--now">Now</span>As of 21 October, 2,575 CVEs (1,171 in Windows itself), 206 rated Critical, one flagged as actively exploited, and it reaches desktop machines. CISA added it to KEV on release day.
- CVE-2026-96951: a security feature bypass in Windows Shell that gets around the Mark of the Web. Windows attaches this mark to files downloaded from the internet or received by email or instant message, and shows a warning or opens them in Protected View. An attacker sends a crafted file by email or instant message, and when the user opens the link or attachment, that warning never appears. Microsoft's data marks it as exploitation detected, CVSS 8.8.
- Affected versions run from Windows 10 1607, 1809, 21H2 and 22H2 through Windows 11 23H2, 24H2, 25H2, 26H1 and 26H2, plus Windows Server 2012 R2 and later. It removes the warning layer before a file is opened, whereas September's two were privilege escalations after access was gained. Opening a file from an unknown sender is the most common starting point for this kind of attack.
- The 1,171 in Windows itself are another step up from September's 729, and nearly all were listed on release day, 13 October, with only 3 added since. The four largest components are DNS Server with 52, Windows Kernel 46, Windows Installer 38 and Win32k 36. Windows itself has 42 Critical, most concentrated in 5 remote code execution flaws in DHCP Server and 5 privilege escalations in VBS Enclave.
- Two more were publicly disclosed but not exploited. CVE-2026-108398 in .NET Framework can bypass Windows Defender Application Control (WDAC) and requires a local attacker who is already logged in. CVE-2026-92707 is a denial of service in the MessagePack package used by .NET's SignalR, of little concern to ordinary desktop users.
- Of the 2,575 total, Azure Linux accounts for 868 and Edge for 255. The release-day total was 1,758, and nearly all the growth since falls in those two product lines.
- Rechecked on 29 October, the total has grown to 3,327 with 231 rated Critical. Of the 742 added after 21 October, Edge accounts for 451 and Azure Linux for 284, with the remaining 7 spread across other products; Windows itself gained none. CVE-2026-96951 remains the only one marked exploited.
- Recounted on 11 November against Microsoft's 7 November revision, the total stands at 3,491 with 238 rated Critical. The 7 new Critical entries were all registered on 31 October, 3 in Azure Linux and 4 in Edge. Windows itself gained no new entries; 14 entries only had their acknowledgements updated, and CVE-2026-96951 remains the only one marked exploited.

## Chrome September 2026

> 2026-09-29 · [Chrome Releases](https://chromereleases.googleblog.com/2026/09/){target="_blank"}

- <span class="urg-tag urg-tag--now">Now</span>Both exploited flaws are in V8, Chrome's JavaScript engine. Google's announcements state that exploits exist in the wild, and CISA added each to KEV the following day. Version 153.0.8010.36 or later covers both; the latest is 154.0.8037.92 from 29 September.
- CVE-2026-85046: type confusion in V8, rated High by Google, fixed in 152.0.7977.82 on 3 September.
- CVE-2026-87491: out of bounds write in V8, rated Medium by Google, fixed in 153.0.8010.36 on 8 September.
- Chromium-based browsers such as Edge and Brave also use V8 and need their own updates. Tor Browser is built on Firefox, has no V8 and is not affected by either.
- 154.0.8037.92 on 29 September fixed 32 security issues, one of them Critical: a buffer overflow in ANGLE (CVE-2026-102331), the layer that translates web graphics calls into each platform's native graphics API. Google does not flag anything in this release as exploited.
- Seven stable updates this month fixed 466 security issues in total, 24 of them Critical. The two major versions, 153 on 8 September and 154 on 22 September, account for 338.

## iOS 26.7.1, iPadOS 26.7.1 (27.0.1 shipped the same day)

> 2026-09-28 · [26.7.1 advisory](https://support.apple.com/en-us/149226){target="_blank"} · [Security releases page](https://support.apple.com/en-us/100100){target="_blank"}

- <span class="urg-tag urg-tag--now">Now</span>A single fix: an out-of-bounds write in CoreGraphics (CVE-2026-86950), where processing a maliciously crafted file may lead to arbitrary code execution. Apple's advisory states it is aware of a report that the issue may have been exploited in an extremely sophisticated attack against specific targeted individuals on versions of iOS before iOS 27. CISA added it to KEV on 29 September.
- CoreGraphics is the system component that draws graphics and renders PDFs, and many apps pass through it when opening images and documents. The trigger is processing one maliciously crafted file; Apple does not say how that file reaches the device.
- If you are still on 26.x, update to 26.7.1 today. The iPad Pro 12.9-inch 3rd generation, iPad Pro 11-inch 1st generation, iPad Air 3, iPad 8 and iPad mini 5 cannot move to 27, so this release is their only option.
- If you are already on 27, update to 27.0.1 as usual. Apple's releases page notes that 27.0.1 has no published CVE entries, the 14 September advisory for 27 does not list this CVE, and the only thing the 26.7.1 advisory says about 27 is that the attacks targeted earlier versions.
- Apple describes the targets as specific individuals. If you are likely to be targeted over the long term, turn on Lockdown Mode (see "iPhone and iPad" at the top of this page) in addition to updating; the advisory does not say whether Lockdown Mode blocks this flaw.
- The 18.x line got no update this round. The advisory's wording, versions of iOS before iOS 27, literally covers 18.x, yet Apple has released no fix for that line and does not say whether it is affected. Devices still on 18.x remain on 18.7.10 from 17 August. 18.7.11 on 26 October brought this fix (see the iOS 27.2 entry).
- macOS Tahoe 26.7.1 and Sequoia 15.8.1 fix the same flaw on the same day; see the next entry.

## macOS Tahoe 26.7.1, Sequoia 15.8.1 (Golden Gate 27.0.1 shipped the same day)

> 2026-09-28 · [Tahoe 26.7.1 advisory](https://support.apple.com/en-us/149228){target="_blank"} · [Sequoia 15.8.1 advisory](https://support.apple.com/en-us/149229){target="_blank"}

- <span class="urg-tag urg-tag--now">Now</span>Each of the two older lines gets one fix, the same out-of-bounds write in CoreGraphics (CVE-2026-86950), where processing a maliciously crafted file may lead to arbitrary code execution. CISA added it to KEV on 29 September, and its entry explicitly covers macOS.
- Both macOS advisories carry the same exploitation note as the iOS one: the issue may have been exploited in an extremely sophisticated attack against specific targeted individuals on versions of iOS before iOS 27. The advisories do not say whether attacks have been seen on the Mac. It is the same component and the same CVE, and it is in the CISA catalog, so under this page's criteria it rates Now.
- If you are on Tahoe or Sequoia, update today. Golden Gate 27.0.1 shipped the same day, and Apple notes it has no published CVE entries; the 14 September advisory for Golden Gate 27 does not list this CVE either.
- Sonoma 14.x again got no matching release; its last operating system fixes remain 14.8.9 from 6 August (see "Mac" at the top of this page).
- The matching iPhone and iPad releases are in the previous entry.

## Windows September 2026

> 2026-09-08 · [MSRC](https://msrc.microsoft.com/update-guide){target="_blank"}

- <span class="urg-tag urg-tag--now">Now</span>As of 23 September, 2,001 CVEs (729 in Windows itself), 159 rated Critical, two flagged as actively exploited, and both reach desktop machines.
- The first count on 11 September was 1,206 with 119 Critical, and 17 September's was 1,713 with 137. Microsoft added 795 in twelve days, only 3 of them in Windows itself and none after the 17th, so nearly all the growth sits in other product lines (Azure Linux now accounts for 718). The two exploited flaws are unchanged, and so are their affected versions and CVSS scores.
- CVE-2026-81963: privilege escalation in the Windows Update Stack, affecting Windows 11 23H2, 24H2, 25H2 and 26H1 plus Windows Server 2025. Microsoft's data marks it as exploitation detected.
- CVE-2026-85880: privilege escalation in Windows Advanced Local Procedure Call (ALPC, the mechanism system components use to call each other), affecting Windows 10 1607, 1809, 21H2 and 22H2 plus Windows Server 2012 and later.
- Together they cover desktop Windows from 10 1607 through 11 26H1, so no supported desktop version sits outside the range. Both are privilege escalations scoring CVSS 7.8, both need code running on the machine first, and paired with a browser or document flaw either one completes a takeover.
- The 729 CVEs in Windows itself are the highest of the past six months; recounting from the same 23 September data, August has 253 and July 439. They cluster in a handful of components: Windows Biometric Service 64, DHCP Server 36, NTFS 29, Win32k 23.
- For anyone running Tor Browser, both exploited flaws this month are privilege escalations: once the operating system is owned, the anonymity tools running on it cannot protect you.
- On 25 September CISA also added CVE-2026-65660, fixed in August, to KEV. It is a code injection flaw in SharePoint affecting SharePoint Enterprise Server 2016, 2019 and Subscription Edition, CVSS 8.8, reachable only on servers; desktop users are unaffected. Microsoft added the line "As of 9/25/2026, Microsoft had reliable evidence of observed attacks" to the revision history of its August entry, yet the exploited field still reads No, so anyone checking only that field would miss it. Anyone running SharePoint should confirm the August update is installed.
- Microsoft revised the data again on 28 October, bringing the total to 2,988 with 183 rated Critical. Of the 977 added after 23 September, Azure Linux accounts for 640 and Edge for 145, and another 192 list no affected product; Windows itself gained none. The two marked as actively exploited are still the two at the top of this entry.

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

## Windows August 2026

> 2026-08-11 · [MSRC](https://msrc.microsoft.com/update-guide){target="_blank"}

- <span class="urg-tag urg-tag--now">Now</span>1,506 CVEs (248 in Windows itself), 134 rated Critical, one flagged as actively exploited.
- CVE-2026-68820: privilege escalation in the Ancillary Function Driver for WinSock. It affects desktop Windows 10 1607 and later plus Windows Server 2012 and later, right through to current releases, so do not assume an older machine is out of scope.
- Privilege escalation flaws are typically chained: something else (a browser, a document) gets code running first, and this takes it to system privileges. On its own it needs local execution, but chained it completes the takeover.
- On 18 August CISA also added CVE-2026-33824, fixed back in April, to KEV, meaning it has been exploited. It is a double free in the Windows IKE Service Extensions (the system service that handles IPsec key exchange) that lets an unauthenticated attacker execute code remotely over the network, CVSS 9.8, affecting desktop Windows 10 1607 through Windows 11 26H1 and Windows Server 2016 and later. Any machine that has installed a monthly update since April is covered; anything still on March or earlier should update now.
- CVE-2026-65660, a SharePoint flaw fixed this month, was added to KEV on 25 September; see the Windows September 2026 entry.

## macOS Tahoe 26.6.1, Sequoia 15.7.9, Sonoma 14.8.9

> 2026-08-06 · [26.6.1](https://support.apple.com/en-us/148170){target="_blank"} · [15.7.9](https://support.apple.com/en-us/148171){target="_blank"} · [14.8.9](https://support.apple.com/en-us/148172){target="_blank"}

- <span class="urg-tag urg-tag--now">Now</span>All three lines shipped the same day with a single fix each. Spending three releases on one issue means Apple decided it could not wait for the next scheduled update. Apple flags none of these as actively exploited.
- CVE-2026-65400: an attacker on your network could authenticate to Screen Sharing without valid credentials. The cause was a state management flaw in the authentication flow.
- CISA added CVE-2026-65400 to KEV on 18 August, meaning it has been exploited, so under this page's criteria it rates Now.
- Prioritise this if you have Screen Sharing enabled. System Settings, General, Sharing shows whether it is on, and turning it off when you do not use it is the most direct fix available.

## Android June 2026

> Patch levels 2026-06-01 and 2026-06-05 · [Google bulletin](https://source.android.com/docs/security/bulletin/2026/2026-06-01){target="_blank"} · [GrapheneOS releases](https://grapheneos.org/releases){target="_blank"}

- <span class="urg-tag urg-tag--now">Now</span>CVE-2025-48595 was flagged as possibly under limited, targeted exploitation. It sits in the Framework component, is an elevation of privilege (a program obtaining higher system privileges than it started with), rated High, affecting Android 14, 15, 16, and 16-qpr2. When Google uses the phrase "limited, targeted", what usually sits behind it is commercial spyware aimed at specific individuals, and journalists and human rights workers are common targets. If your work falls into that category, confirm your device is on patch level 2026-06-05 or later, and until it is, avoid handling sensitive contacts on it.
- The last month with complete public details. Google's bulletin lists 119 CVEs.
- The five largest component groups: System 37, Framework 30, Qualcomm closed-source 19, Unisoc 16, MediaTek 11. The remainder sit in Kernel, Imagination, and non-closed-source Qualcomm components.
- Type split: 40 elevation of privilege, 21 denial of service, 6 information disclosure, 1 remote code execution. Elevation of privilege dominating is normal for Android: an attack chain usually gets code running first, then uses privilege escalation to reach system level.
- The 2026-06-05 level shipped on 18 June alongside Android 17.

## Windows April 2026

> 2026-04-14 · [MSRC](https://msrc.microsoft.com/update-guide){target="_blank"}

- <span class="urg-tag urg-tag--now">Now</span>682 CVEs (139 in Windows itself), 32 rated Critical, two flagged as actively exploited.
- CVE-2026-32202: a Windows Shell spoofing flaw affecting desktop Windows 10 1607 and later plus Windows Server 2012 and later. Shell is the layer behind File Explorer and shortcut handling, and spoofing flaws there make a malicious file look like something ordinary on screen.
- The other is a SharePoint Server spoofing flaw, servers only.
- CVE-2026-33824 (remote code execution in the Windows IKE Service Extensions), fixed the same month, was not flagged as exploited at the time; CISA added it to KEV on 18 August. See the Windows August 2026 entry.
- Separately, on 13 April CISA added CVE-2025-60710, fixed back in November 2025, to KEV and marked it as known to be used in ransomware campaigns. It is a link following flaw in the Host Process for Windows Tasks that lets an attacker who can already run code on the machine escalate privileges, affecting Windows 11 24H2 and 25H2 plus Windows Server 2025, and Microsoft rated it Important at the time. Any machine that has installed a monthly update since November 2025 is covered.
