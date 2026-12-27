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
| Traffic over Tor | Yes | Yes |
| Fingerprint resistance | Close to desktop | Not achievable under WebKit |
| Requirements | Android 8.0 or newer | As listed on the App Store |

Both route traffic over Tor, so opening an `.onion` address works on either. What differs is whether you also resist fingerprinting while you do it.

## Four ways to get it on Android

The Tor Project names Google Play, F-Droid, its own website, and GetTor.[^2]

**Google Play** is the most direct, and updates arrive through the system. It needs a Google account, and the download is recorded against that account.

**F-Droid** needs no Google account. Install F-Droid, add the Guardian Project repository under **My Apps** → **Repositories**, then search for Tor Browser for Android and install it.[^3]

**The Tor Project website** serves the APK directly, for when the first two are unreachable.

**GetTor** is the last resort for when the website itself is blocked, returning download links over email or another channel.

Which one to use follows from where you are. Avoiding a Google account points you to F-Droid. Under heavier blocking, Google Play and F-Droid may both be unreachable, which is when the website and GetTor matter.

One caveat on the direct APK: the Tor Project's signature verification instructions cover Windows, macOS and Linux, with no Android procedure.[^4] Once you hold an APK there is no documented official way to confirm it has not been altered. Prefer F-Droid or Google Play, where the store carries responsibility for integrity, and treat the direct download as the fallback for when neither is reachable.

## What to handle on first launch

Tor Browser for Android connects on startup. When it cannot, something on the network is usually blocking Tor. The app includes Connection Assist, and bridges can be selected by hand. Which bridge suits which kind of blocking is in [Tor Browser advanced settings](./tor-browser-advanced.md#Bridges-for-where-Tor-is-blocked).

The security level starts at **Standard**. Before raising it to **Safer** or **Safest**, read [what each level does](./tor-browser-advanced.md#The-security-level-slider): the higher you go, the more sites break, and whether that trade is worth making depends on who you are defending against.

## iOS means Onion Browser

!!! warning "iOS IP leak disclosed in August 2026"

    In August 2026, researchers disclosed three WebKit behaviors (DNS prefetching, passkey-related validation requests, and WebTransport) that bypass a browser's proxy settings and let websites see your real IP address, including in Onion Browser. Onion Browser's Silver security level turns on WebKit Lockdown Mode and disables WebTransport, but the coverage does not describe a setting that avoids the other two[^webkit-leak]. EFF recommends avoiding Onion Browser on iOS for highly sensitive browsing until Apple fixes the issue[^ssd-mobile]. As of November 2026 we have not found confirmation of a fix from Apple. Apple's patch status is on its [security releases page](https://support.apple.com/en-us/100100){target="_blank"}, and exploited iOS flaws are tracked in [Actively exploited flaws in operating systems and browsers](../changelog/os-browsers.md).


Onion Browser is on the App Store, open source, with contributors including Mike Tigas, Benjamin Erhart and the Guardian Project. It is not a Tor Project product.

- Traffic goes over Tor, `.onion` addresses open, and your ISP cannot see which site you reached
- Fingerprint resistance falls short of the desktop browser. The odds of a site matching your browser fingerprint to the same person across visits are higher than on desktop Tor Browser
- Its release cadence is independent of the Tor Project's desktop and Android builds

For reading an `.onion` page on iOS, Onion Browser is enough, but until the IP leak above is fixed, use a computer or Android for anything sensitive. For holding an identity that stays unlinked across sessions, iOS cannot offer that guarantee.

## Confirming you are actually on Tor

Open [check.torproject.org](https://check.torproject.org/){target="_blank"}. When you are not on Tor, the page says Sorry. You are not using Tor. and prints your IP address.

An `.onion` address carries no certificate authority endorsement, and look-alike phishing addresses are a real technique. To read the onion edition of this site, type `anoni.net/docs/en` into the address bar of Tor Browser (Onion Browser on iOS) yourself, take the address after "Tor:" in the footer of that HTTPS edition, compare it with the onion edition's address bar character by character, and bookmark it. Do not check against the footer of the onion page itself, because a fake site can print its own address there. [How you are reading this](../about/how-you-are-reading.md) sets out the three editions side by side.

## When to move to a computer

Tor on a phone suits quick lookups and everyday reading. Where your threat model sits at the journalist or activist end, fingerprint resistance and operating-system level isolation both matter, and that calls for desktop Tor Browser or [Tails](./what-is-tails.md).

## Helping others reach Tor is a separate question

Reading over Tor and helping censored users reach Tor are two different activities, and a phone can do the second. The browser-tab version of [Snowflake](https://anoni.net/en/join/tor-snowflake/){target="_blank"} is a poor fit on a phone, where Android routinely cuts the WebRTC connection once the tab goes to the background. The Tor Project also publishes a standalone Snowflake Volunteer app that runs as a background service and can be limited to Wi-Fi or to while charging, which is how a phone contributes over the long run.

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
[^webkit-leak]: [Apple WebKit privacy leaks impact Tor, Psylo, and iCloud Private Relay](https://cyberinsider.com/apple-webkit-privacy-leaks-impact-tor-psylo-and-icloud-private-relay/){target="_blank"} — CyberInsider, 2026-08-05.
[^ssd-mobile]: [How to: Use Tor on Android and iPhone](https://ssd.eff.org/module/how-to-use-tor-on-android-and-iphone){target="_blank"} — EFF Surveillance Self-Defense, note at the top of the page.
