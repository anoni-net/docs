---
title: Tor on a phone
description: Android has an official Tor Browser from the Tor Project. iOS has none and cannot have one, leaving the community-maintained Onion Browser. How to install each, what to handle on first launch, how to confirm you are actually on Tor, and when to put the phone down and use a computer.
icon: material/cellphone-lock
---

# :material-cellphone-lock: Tor on a phone

You have an `.onion` address, your usual browser refuses to open it, and what you need is Tor. What to install differs by platform, and so does what you get once it is installed.

[What is Tor](./what-is-tor.md) covers the ground this page assumes. Bridges and security levels are in [Tor Browser advanced settings](./tor-browser-advanced.md); this page only covers what is different on a phone.

## The two platforms are not equivalent

Android has a Tor Browser published by the Tor Project itself, running the same Tor engine as the desktop build, with most of its settings present.

iOS has no official build. Apple requires every browser on iOS to render with WebKit, and Tor Browser's fingerprinting defences are built from changes to the browser engine — changes that cannot be made under WebKit. The limit comes from Apple's platform policy rather than from any version lagging behind. The Tor Project therefore points iOS readers to Onion Browser.[^1]

| | Android | iOS |
|---|---|---|
| Official build | Yes, from the Tor Project | No |
| App | Tor Browser for Android | Onion Browser |
| Traffic over Tor | Yes | Mostly, except audio, video and some connections |
| Fingerprint resistance | Close to desktop | Not achievable under WebKit |
| Requirements | Android 8.0 or newer | As listed on the App Store |

You can open an `.onion` address on either. The difference is that iOS cannot resist fingerprinting, which is when a site recognizes you by the traits of your browser, and some connections may also reveal your real IP address (see [iOS means Onion Browser](#iOS-means-Onion-Browser)).

## Four ways to get it on Android

The Tor Project names Google Play, F-Droid, its own website, and GetTor.[^2]

**Google Play** is the most direct, and updates arrive through the system. It needs a Google account, and the download is recorded against that account.

**F-Droid** needs no Google account. Install F-Droid, add the Guardian Project repository under **My Apps** → **Repositories**, then search for Tor Browser for Android and install it.[^3]

**The Tor Project website** serves the APK directly, for when the first two are unreachable.

**GetTor** is the last resort for when the website itself is blocked, returning download links over email or another channel.

Which one to use follows from where you are. Avoiding a Google account points you to F-Droid. Under heavier blocking, Google Play and F-Droid may both be unreachable, which is when the website and GetTor matter.

One caveat on the direct APK: the Tor Project's signature verification instructions cover Windows, macOS and Linux, with no Android procedure.[^4] The official download directory has a signature file (`.apk.asc`) for each APK, so if you already know the desktop steps you can verify it on a computer. If you do not, download only from the official website or a link GetTor gives you, and never install an APK someone forwards to you. Prefer F-Droid or Google Play, where the store carries responsibility for integrity, and treat the direct download as the fallback for when neither is reachable.

## What to handle on first launch

Tor Browser for Android connects on startup. When it cannot, something on the network is usually blocking Tor. The app includes Connection Assist, and bridges can be selected by hand. Which bridge suits which kind of blocking is in [Tor Browser advanced settings](./tor-browser-advanced.md#Bridges-for-where-Tor-is-blocked).

The security level starts at **Standard**. Before raising it to **Safer** or **Safest**, read [what each level does](./tor-browser-advanced.md#The-security-level-slider): the higher you go, the more sites break, and whether that trade is worth making depends on who you are defending against.

## iOS means Onion Browser

!!! warning "When iOS may reveal your real IP address"

    Every iOS browser is built on Apple's WebKit, and some connections bypass Tor and let websites see your real IP address. For sensitive browsing use a computer, or the Android version if you have no computer. EFF also recommends against using Onion Browser on iOS for highly sensitive browsing[^ssd-mobile].

    - **With the app's built-in Tor**: websites can get your real IP address through WebRTC, the technology behind video calls in web pages, and audio and video do not go through Tor. This is a limit of WebKit itself, so updating the app does not remove it. Onion Browser's FAQ says using Orbot is safer[^ob-faq]
    - **WebKit flaws disclosed in August 2026**: websites could bypass Tor and get your IP address. Onion Browser 3.4.1 fixed one of them, and according to the developers the Silver and Gold security levels block the rest[^ob-341][^webkit-leak]

    If you have to use iOS, set it up in this order:

    1. Update iOS and Onion Browser to the latest versions
    2. Install Orbot, an app that sends the whole phone's connections through Tor, and connect to Tor in Orbot first
    3. When you open Onion Browser for the first time, choose to use Orbot. If you chose the built-in Tor before, switch back to Orbot in the app's settings
    4. Keep the app's security level at Silver or raise it to Gold, and do not use Bronze. A higher level does not replace Orbot
    5. iOS may stop Orbot, so check that it is still connected every time you start browsing

    Exploited iOS flaws are tracked in [Actively exploited flaws in operating systems and browsers](../changelog/os-browsers.md).

Onion Browser is on the App Store, open source, with contributors including Mike Tigas, Benjamin Erhart and the Guardian Project. It is not a Tor Project product.

- Ordinary web traffic goes over Tor and `.onion` addresses open. WebRTC, audio and video are the exceptions (see above)
- Fingerprint resistance falls short of the desktop browser. The odds of a site matching your browser fingerprint to the same person across visits are higher than on desktop Tor Browser
- Its release cadence is independent of the Tor Project's desktop and Android builds

For reading an `.onion` page on iOS, Onion Browser is enough once you have set it up as described above. For holding an identity that stays unlinked across sessions, iOS cannot offer that guarantee.

## Confirming you are actually on Tor

Open [check.torproject.org](https://check.torproject.org/){target="_blank"}. When you are not on Tor, the page says Sorry. You are not using Tor. and prints your IP address. On iOS, passing this check only means the page itself went over Tor. It does not cover WebRTC, audio or video.

An `.onion` address carries no certificate authority endorsement, and look-alike phishing addresses are a real technique. To read the onion edition of this site, type `anoni.net/docs/en` into the address bar of Tor Browser (Onion Browser on iOS) yourself, take the address after "Tor:" in the footer of that HTTPS edition, compare it with the onion edition's address bar character by character, and bookmark it. Do not check against the footer of the onion page itself, because a fake site can print its own address there. [How you are reading this](../about/how-you-are-reading.md) sets out the three editions side by side.

## When to move to a computer

Tor on a phone suits quick lookups and everyday reading. Where your threat model sits at the journalist or activist end, fingerprint resistance and operating-system level isolation both matter, and that calls for desktop Tor Browser or [Tails](./what-is-tails.md).

## Helping others reach Tor is a separate question

Reading over Tor and helping censored users reach Tor are two different activities, and a phone can do the second. The browser-tab version of [Snowflake](https://anoni.net/en/join/tor-snowflake/){target="_blank"} is a poor fit on a phone, where Android routinely cuts the WebRTC connection once the tab goes to the background. There is also a standalone Snowflake Volunteer app, made by Bloco, a development studio in Portugal, and introduced on the Tor Project's blog[^snowflake-app]. It runs as a background service and can be limited to Wi-Fi or to while charging, which is how a phone contributes over the long run.

## Where to go from here

With the browser installed, the settings themselves are in [Tor Browser advanced settings](./tor-browser-advanced.md). To work out how far you need to go, start from [threat modeling](../basics/threat-model.md).

## :material-chat-question: Related reading

<div class="grid cards" markdown>

- [:material-chat-question: What is Tor](./what-is-tor.md)
- [:material-cog-outline: Tor Browser advanced settings](./tor-browser-advanced.md)
- [:material-routes: How you are reading this](../about/how-you-are-reading.md)

</div>

## :fontawesome-solid-diagram-project: Projects you can join

<div class="grid cards" markdown>

- [:material-snowflake: Tor Snowflake bridges](https://anoni.net/en/join/tor-snowflake/){target="_blank"}
- [:material-server-network: Tor Relay Setup Guide](https://anoni.net/en/join/setup-tor-relay/){target="_blank"}
- [:material-translate-variant: Translation and localisation](https://anoni.net/en/join/i18n/){target="_blank"}

</div>

[^1]: [Can I run Tor Browser on an iOS device?](https://support.torproject.org/tormobile/tormobile-3/){target="_blank"} — Tor Project Support. "Apple requires browsers on iOS to use something called Webkit, which prevents Onion Browser from having the same privacy protections as Tor Browser."
[^2]: [Tor Browser for Android](https://support.torproject.org/mobile-tor/){target="_blank"} — Tor Project Support. "Tor Browser for Android is available on the Play Store, F-Droid, the Tor Project website and GetTor", requiring Android 8.0 or newer.
[^3]: [How do I install Tor Browser for Android from F-Droid?](https://support.torproject.org/tormobile/tormobile-7/){target="_blank"} — Tor Project Support, including the step of adding the Guardian Project repository.
[^4]: [How can I verify Tor Browser's signature?](https://support.torproject.org/tbb/how-to-verify-signature/){target="_blank"} — Tor Project Support, which covers Windows, macOS and GNU/Linux only.
[^ob-faq]: [FAQs](https://onionbrowser.com/faqs){target="_blank"} — Onion Browser, viewed 2026-12-28. The page has no date.
[^ob-341]: [Onion Browser 3.4.1](https://github.com/OnionBrowser/OnionBrowser/releases/tag/v3.4.1){target="_blank"} — Onion Browser, 2026-08-11.
[^snowflake-app]: [Snowflake Volunteer](https://blog.torproject.org/snowflake-volunteer-standalone-app-to-help-people-bypass-censorship/){target="_blank"} — Tor Project Blog.
[^webkit-leak]: [Apple WebKit privacy leaks impact Tor, Psylo, and iCloud Private Relay](https://cyberinsider.com/apple-webkit-privacy-leaks-impact-tor-psylo-and-icloud-private-relay/){target="_blank"} — CyberInsider, 2026-08-05.
[^ssd-mobile]: [How to: Use Tor on Android and iPhone](https://ssd.eff.org/module/how-to-use-tor-on-android-and-iphone){target="_blank"} — EFF Surveillance Self-Defense, note at the top of the page.
