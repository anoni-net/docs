---
title: A browser fingerprint cannot be cleared the way a cookie can
description: What a browser fingerprint is made of, why it resists the fixes that work on cookies, and what Tor Browser, Brave, Safari, Firefox, and Chrome each do about it by default as of August 2026.
icon: material/fingerprint
---

# :material-fingerprint: A browser fingerprint cannot be cleared the way a cookie can

Clear your cookies, open a private window, sign in with a different account, and a site can still recognize the machine. Nothing it relies on to do that is stored on your computer.

Every time your browser loads a page, the JavaScript on that page can ask it dozens of questions. How large is the screen, which time zone is set, which fonts are installed, which graphics card is present, which features are supported. Each individual answer is shared with a lot of other people. The combination is often shared with nobody.

!!! info "Start with Cover Your Tracks if the concept is new"

    EFF's [Cover Your Tracks](https://coveryourtracks.eff.org/){target="_blank"} tests your own browser and shows which of its signals carry the most identifying power, and [Surveillance Self-Defense](https://ssd.eff.org/){target="_blank"} covers the introductory ground. We don't reproduce that work. This page is about why the problem is structurally hard, and where each major browser currently stands.

## Cookies have a file, fingerprints do not

A cookie is a small piece of data a site stores in your browser. It has a file and an expiry date, and you can delete it, refuse it, or clear it on a schedule. Consent banners and the "clear browsing data" button both rest on the assumption that a user can manage it.

A fingerprint has no file behind it. It is measured and computed afresh on every page load, and closing the browser changes nothing. There is no "clear my fingerprint" action available, because nothing was stored to begin with.

Chrome's own engineering leadership described the gap in 2019. Justin Schuh, then director of Chrome engineering, wrote that unlike cookies, users cannot clear their fingerprint and therefore cannot control how their information is collected, and that "we think this subverts user choice and is wrong"[^google2019]. Where the same company stands now is covered further down.

## Dozens of small signals add up to one identifier

- **Screen and window**: resolution, color depth, window size, device pixel ratio
- **System settings**: time zone, language, operating system and version
- **Font list**: every font you have installed can be enumerated, which makes designers' and developers' machines especially distinctive
- **Graphics hardware**: GPU vendor and model, and the list of supported features, exposed through WebGL and WebGPU
- **Canvas and audio**: ask the browser to draw a shape or process an audio buffer, and small differences between hardware and drivers produce a stable hash
- **The browser itself**: version, which APIs it supports, which extensions are installed, how it renders text

The unit of measurement is entropy, meaning how finely a single signal divides the population. A time zone shared across East Asia puts hundreds of millions of people in the same bucket, so it carries very little on its own. A complete font list frequently narrows the field to single digits on its own.

Peter Eckersley's 2010 Panopticlick study collected 470,161 browser samples. Among them, 83.6% of fingerprints were unique, rising to 94.2% for samples with Flash or Java installed, and the distribution carried at least 18.1 bits of entropy[^eckersley]. Visitors to a test site select themselves, so the share of unique results runs higher than it would across the general population. Even with that caveat, a measurement from sixteen years ago is enough to establish the scale.

<figure markdown="span">
    <img class="diagram-tall" src="https://assets.anoni.net/diagrams/fingerprint-funnel-v4.en.svg"
        alt="A funnel narrowing from top to bottom in six steps. The widest step at the top is everyone. Each step down adds one browser fingerprinting trait and the crowd shrinks: adding time zone leaves everyone in your time zone, adding language and operating system still leaves a lot of people, adding screen and window size makes the range noticeably narrower, adding graphics hardware leaves not many, and adding the full font list often leaves only you. The step widths are illustrative rather than measured. A note below records that EFF&#x27;s 2010 Panopticlick study collected 470,161 browser samples, of which 83.6% had a unique fingerprint.">
    <figcaption>Each trait measured removes another batch of people who still look like you</figcaption>
</figure>

Entropy is exactly this shape. A time zone leaves you among hundreds of millions. A font list frequently cuts the field to single digits in one step. No single trait identifies you, and together they do.

## Three reasons the problem resists a clean fix

### Websites need the same data the trackers use

Font lists, screen dimensions, and graphics capability feed real decisions about layout and rendering. Refuse to answer any of it and some sites stop working. Usability and identifying power trade off in every defense, and where that line falls sets a ceiling on what the defense can do.

### Incomplete disguises make you easier to spot

Pierre Laperdrix, writing for the Tor Project, cites what Eckersley called the Paradox of Fingerprintable Privacy Enhancing Technologies. His example is an extension that rewrites a batch of values but misses `navigator.platform`, producing a combination of traits that exists nowhere in reality and leaving the user easier to pick out than before[^tor].

### Trackers link fingerprints that have changed

Fingerprints shift as browsers update, screens change, and fonts get installed. A tracker does not need two readings to match exactly; closeness plus continuity in time is enough to attribute both to one machine. Vastel and colleagues collected close to 100,000 fingerprints from more than 1,900 browser instances, and half of those instances changed their fingerprint within five days. Their method still tracked a browser for 54.48 days on average, and past 100 days in some cases[^fpstalker].

Changing one or two signals does not reliably break the link.

## Three approaches exist, and two of them point in opposite directions

### Uniformity removes the entropy

Report the same value for every user and that signal's identifying power drops to zero. Tor Browser takes this route, reporting one operating system across all platforms, normalizing the time zone, and using letterboxing to pad content with grey margins so the viewport snaps to fixed dimensions rather than revealing the screen size[^tor].

It works only if the population is large and genuinely uniform, which is what an anonymity set means. The cost lands on the user: changing settings, installing extensions, or maximizing the window all make you stand out from the crowd you depend on.

### Randomization breaks the linkability

Return a different value to every site, in every session. The value still carries information, but two sites cannot line up what they received, which defeats linkability rather than entropy. Brave's farbling and Safari's noise injection both work this way.

Coverage has to be thorough for it to hold. Any signal left untouched becomes a stable anchor that undoes the randomized ones.

### Limiting the answer is a third option

Refuse to answer, or answer coarsely. Firefox reports one fixed string for the graphics vendor and model when `privacy.resistFingerprinting` is on, and Safari reports screen dimensions matching the window and pins the screen position to `(0, 0)`[^webkit].

## What each browser does by default, as of August 2026

| Browser | Default state | Main approach |
|---------|---------------|---------------|
| Tor Browser | On in normal use | Uniformity |
| Brave | On in normal windows | Mostly randomization, uniformity for some fields |
| Safari | Two layers: script blocking on in normal browsing, noise injection limited to Private Browsing | Script blocking plus noise injection and limited reporting |
| Firefox | On in private windows and Strict mode, with some limits in Standard mode since `151` | Script blocking plus limited reporting |
| Chrome | Off, with no built-in protection in normal windows | None |

**Tor Browser** pushes uniformity furthest, and the protection applies to everyone using it. The cost is a fixed window size and a slower connection, in exchange for anonymity at the connection layer that no other browser offers.

**Brave** has used farbling since 2020 to add slight randomization to the output of semi-identifying APIs, with a seed that differs per session and per site[^farbling]. Version `1.93` brought graphics into scope, replacing the WebGL vendor and renderer strings with generic values, clearing the WebGPU adapter description fields, and adding noise to the WebGL extension list[^brave]. It is on by default in ordinary windows.

**Safari** protects in two layers. Advanced fingerprinting protection, shipped in `17.0`, adds small amounts of noise to canvas, WebGL readback, and WebAudio; it defaults to Private Browsing only, and a setting extends it to all browsing[^webkit]. Version `26.0` added fingerprinting script blocking, which stops known fingerprinting scripts from reading screen dimensions, hardware concurrency, the SpeechSynthesis voice list, Apple Pay capabilities, WebAudio readback, and 2D canvas, and from writing long-lived storage. An Apple engineer has said this layer belongs to Intelligent Tracking Prevention and is governed by the "Prevent cross-site tracking" setting, which is on by default in normal browsing[^webkit26].

**Firefox** added a second layer in version `145`. Known fingerprinting scripts are blocked through the same list that powers Enhanced Tracking Protection, and scripts not on that list are handled by limiting API output instead. List-based blocking has been on by default for everyone since 2020[^firefox72]. Limiting API output is on by default in private windows and in Enhanced Tracking Protection's Strict mode. Users seen as unique fall by close to half, according to Mozilla's own measurement[^mozilla]. Since version `151` in May 2026, Standard mode also limits the device and browser information sites can read, which cuts the number of users identifiable as unique by about 14% on average and about 49% on macOS[^firefox151]. A separate preference, `privacy.resistFingerprinting`, follows Tor Browser's uniformity approach, and it is off unless a user turns it on in `about:config`.

**Chrome** ships no fingerprinting protection in ordinary windows. Incognito adds none either, and IP Protection, which was planned to mask IP addresses there, has been discontinued and removed from Chrome[^ipprotection]. Privacy Sandbox launched in 2019 with fingerprinting named as a problem to solve. In October 2025 Google announced it was retiring many of its technologies[^sandbox-retire], and the feature for blocking fingerprinting scripts never launched[^sandbox-status].

The same company's advertising policy moved in the opposite direction. On 18 December 2024, Google announced a change to its advertising platform policies that removed the prohibition on device fingerprinting, effective 16 February 2025[^policy]. In a response published the following day, the UK Information Commissioner's Office (ICO) called the decision irresponsible and set out that advertisers deploying fingerprinting still have to demonstrate transparency, freely given consent, and respect for erasure rights under data protection law[^ico].

## Measure your own browser first

[Cover Your Tracks](https://coveryourtracks.eff.org/){target="_blank"} lists what your browser reports and scores the identifying power of each signal. [AmIUnique](https://amiunique.org/){target="_blank"} offers a second sample to compare against.

Two things help when reading the result. The sample comes from people who chose to visit a test site, so the share reported as unique is inflated. The useful part is the per-signal breakdown, because the highest-scoring fields are where a change buys you the most.

Tor Browser users fall into several groups by operating system and window size, and the test compares you with all of its recent visitors[^cyt-about], so a unique result does not necessarily mean something is wrong. Do not change settings to improve the score. That makes you easier to single out.

## Three tiers of effort do different amounts of work

Each tier notes what it leaves untouched.

### Low effort

- **Switch to a browser that handles this by default**: Brave works out of the box on desktop and Android, Firefox needs Enhanced Tracking Protection set to Strict, and Safari has a setting that extends the `17.0` protections to all browsing
- **Do not stack up privacy extensions that alter fingerprint values**: a disguise with gaps produces a distinctive combination and works against the goal

Any account you sign into is left untouched, because fingerprinting defenses address unnamed cross-site correlation and signing in tells the site who you are directly.

### Moderate effort

- **Separate purposes across different browsers**: separate profiles within one browser do nothing here, because the hardware and system signals are identical across them. Switching to another browser is not enough either: a 2017 study linked different browsers on the same computer through hardware features such as the graphics card[^cross-browser]. Make sure at least one of them has fingerprinting protection, and use Tor Browser for anything sensitive
- **Block third-party scripts** with a content blocker, which reduces how many parties get to measure you at all. Firefox supports uBlock Origin. Chrome no longer does, so use the more limited uBlock Origin Lite there[^mv2]
- **Reduce what can be enumerated** by removing fonts and extensions you don't need

This tier handles part of the cross-site correlation, and leaves first-party measurement by the site you are actually visiting untouched.

### High effort

- **Use Tor Browser and leave the settings alone**, covered in [Tor Browser advanced settings](../tools/tor-browser-advanced.md)
- **Use a separate device** for sensitive work

Anything you hand over voluntarily is left untouched, since changing devices and tools changes what can be correlated rather than what a single site accumulates about you.

All three assume your jurisdiction permits the tools. Direct Tor connections are blocked in mainland China and require bridges or another entry method, and in several jurisdictions across the region the use of circumvention tools carries its own risk. [Threat modeling](./threat-model.md) covers how to weigh that.

## Four common measures do nothing for fingerprinting

- **Private or incognito windows** clear local history, cookies, and sign-in state. The fingerprint is computed the same way regardless. Private windows in Safari and Firefox do carry extra protection, and the benefit comes from those protections rather than from private mode itself
- **A VPN** changes the IP address and leaves the fingerprint untouched, covered in [VPNs, their risks and how to choose one](../tools/vpn-guide.md)
- **Editing the User-Agent by hand** usually makes you easier to identify, for the reason given above under incomplete disguises
- **Clearing cookies on a schedule** has no effect on fingerprinting

## This page will go out of date

Browsers ship every few weeks, and defaults and feature names move with them. What is written here is the mechanism and the way to judge a claim; check the current state against each vendor's own documentation. If something no longer matches what you see, tell us in the [community Matrix room](https://anoni.net/en/services/){target="_blank"}.

## Where to go from here

- [How platforms collect your data, and the microphone question](./platform-tracking.md) — where device fingerprinting sits in the wider tracking ecosystem
- [Threat modeling](./threat-model.md) — establish who you are defending against before deciding what to spend
- [Maintaining multiple online identities](./multiple-identities.md) — the limits account separation runs into when fingerprinting is in play
- [Tor Browser advanced settings](../tools/tor-browser-advanced.md) — the uniformity approach in practice
- [What surveillance can actually do](./surveillance-capability.md) — fingerprinting placed against the five-layer capability comparison
- [Two Opposite Approaches to Flattening GPU Fingerprints in Brave](https://anoni.net/en/articles/brave-gpu-fingerprinting/){target="_blank"} — the technical detail behind the graphics protections in version `1.93`, in the community site's Articles

[^google2019]: [Building a more private web](https://blog.google/products-and-platforms/products/chrome/building-a-more-private-web/){target="_blank"} — Justin Schuh, Google, 22 August 2019. "Unlike cookies, users cannot clear their fingerprint, and therefore cannot control how their information is collected. We think this subverts user choice and is wrong." Verified 2026-08-18.
[^eckersley]: [How Unique Is Your Web Browser?](https://coveryourtracks.eff.org/static/browser-uniqueness.pdf){target="_blank"} — Peter Eckersley, Electronic Frontier Foundation, PETS 2010. Source for the 470,161 samples, the 83.6% unique share, and the 18.1 bits of entropy.
[^tor]: [Browser Fingerprinting: An Introduction and the Challenges Ahead](https://blog.torproject.org/browser-fingerprinting-introduction-and-challenges-ahead/){target="_blank"} — Pierre Laperdrix, The Tor Project, 4 September 2019. Source for the uniformity approach and letterboxing, and for the Paradox of Fingerprintable Privacy Enhancing Technologies, which that piece credits to Eckersley, PETS 2010. The specific measures described there match the Tor Browser version current at the time of writing.
[^fpstalker]: [FP-STALKER: Tracking Browser Fingerprint Evolutions](https://inria.hal.science/hal-01652021v1){target="_blank"} — Vastel, Laperdrix, Rudametkin, and Rouvoy, IEEE S&P 2018. Source for the sample size, the rate of fingerprint change, and the 54.48-day average tracking duration.
[^farbling]: [Fingerprinting defenses 2.0](https://brave.com/privacy-updates/4-fingerprinting-defenses-2.0/){target="_blank"} — Brave privacy update 4, 2020. Source for the definition of farbling and the seed mechanism.
[^brave]: [Brave improves protections against GPU fingerprinting](https://brave.com/privacy-updates/38-webgl-webgpu-fingerprinting-protections/){target="_blank"} — Brave privacy update 38. Source for the three protections shipped in version `1.93`.
[^webkit]: [Private Browsing 2.0](https://webkit.org/blog/15697/private-browsing-2-0/){target="_blank"} — WebKit Blog, 16 July 2024. Source for Safari's advanced fingerprinting protection from `17.0`, the scope of noise injection, and the screen-dimension normalization.
[^webkit26]: [WebKit Features in Safari 26.0](https://webkit.org/blog/17333/webkit-features-in-safari-26-0/){target="_blank"} — WebKit Blog, 15 September 2025. Source for the list of APIs closed to known fingerprinting scripts. The attribution of that layer to Intelligent Tracking Prevention, governed by "Prevent cross-site tracking", comes from an Apple engineer's public reply, recorded in [Safari 26 advanced fingerprinting protection](https://lapcatsoftware.com/articles/2025/9/4.html){target="_blank"}. Verified 2026-08-18.
[^mozilla]: [Firefox expands fingerprint protections: advancing towards a more private web](https://blog.mozilla.org/en/firefox/fingerprinting-protections/){target="_blank"} — The Mozilla Blog, 10 November 2025. Source for the two layers shipped in Firefox `145`, the modes they are enabled in, and the near-halving of users seen as unique.
[^firefox151]: [Firefox 151.0 Release Notes](https://www.firefox.com/en-US/firefox/151.0/releasenotes/){target="_blank"} — Mozilla, 19 May 2026.
[^ipprotection]: [IP Protection](https://privacysandbox.google.com/protections/ip-protection){target="_blank"} — Google Privacy Sandbox, marked as discontinued and removed from Chrome. Verified 2026-12-28.
[^sandbox-retire]: [Update on Plans for Privacy Sandbox Technologies](https://privacysandbox.google.com/blog/update-on-plans-for-privacy-sandbox-technologies){target="_blank"} — Google Privacy Sandbox, 2025-10-17.
[^policy]: [Google to lift fingerprinting restrictions amid privacy concerns](https://ppc.land/google-to-lift-fingerprinting-restrictions-amid-privacy-concerns/){target="_blank"} — PPC Land, December 2024, for the 18 December 2024 announcement and the 16 February 2025 effective date. [Lukasz Olejnik's analysis](https://blog.lukaszolejnik.com/biggest-privacy-erosion-in-10-years-on-googles-policy-change-towards-fingerprinting/){target="_blank"} covers the removal of the "Google doesn't allow fingerprinting" clause.
[^ico]: [Our response to Google's policy change on fingerprinting](https://ico.org.uk/about-the-ico/media-centre/news-and-blogs/2024/12/our-response-to-google-s-policy-change-on-fingerprinting/){target="_blank"} — Information Commissioner's Office, 19 December 2024.
[^sandbox-status]: [Privacy Sandbox feature status](https://privacysandbox.google.com/overview/status){target="_blank"} — Google Privacy Sandbox. Verified 2026-12-28.
[^firefox72]: [Firefox 72.0 release notes](https://www.firefox.com/en-US/firefox/72.0/releasenotes/){target="_blank"} — Mozilla.
[^cyt-about]: [About Cover Your Tracks](https://coveryourtracks.eff.org/about){target="_blank"} — EFF.
[^cross-browser]: [(Cross-)Browser Fingerprinting via OS and Hardware Level Features](https://yinzhicao.org/TrackingFree/crossbrowsertracking_NDSS17.pdf){target="_blank"} (PDF) — NDSS 2017. It predates the protections browsers have today.
[^mv2]: [Manifest V2 support timeline](https://developer.chrome.com/docs/extensions/develop/migrate/mv2-deprecation-timeline){target="_blank"} — Chrome for Developers.
