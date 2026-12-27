---
title: Tools
subtitle: Comparisons and hardening
description: Cross-tool comparisons and hardening guidance the single-tool docs don't give you, with Asia-Pacific framing; for what each tool is, we send you to the projects' own documentation.
icon: material/toolbox-outline
---

# :material-toolbox-outline: Tools

This section has two kinds of page. The introductions cover what a tool is and why it matters here, written from the vantage point of the Sinophone Asia-Pacific, so the configuration that works in Mainland China, the legal exposure in Hong Kong, and what is unremarkable in Taiwan are part of the explanation rather than a footnote. The comparisons and hardening guidance cover decisions that span several tools, where no single project's documentation can help.

For installation steps and the current state of any individual tool, the project's own documentation is the authority and stays fresher than ours:

- **Tor** — [Tor Project Support](https://support.torproject.org/){target="_blank"} and the [Tor Browser manual](https://tb-manual.torproject.org/){target="_blank"}
- **Tails** — [Tails documentation](https://tails.net/doc/){target="_blank"}
- **OONI** — [OONI](https://ooni.org/){target="_blank"} and [OONI Probe](https://ooni.org/install/){target="_blank"}
- **OnionShare** — [OnionShare documentation](https://docs.onionshare.org/){target="_blank"}
- **GrapheneOS** — [GrapheneOS](https://grapheneos.org/){target="_blank"} and [Privacy Guides](https://www.privacyguides.org/en/android/){target="_blank"}
- **CryptPad** — [CryptPad](https://cryptpad.org/){target="_blank"}

## Start here

Introductions with the regional context built in, for readers new to a tool or working out whether it fits their situation:

- [What is Tor?](./what-is-tor.md) — onion routing, relays and bridges, which configuration works where in the region, and the situations Tor is wrong for.
- [What is Tails?](./what-is-tails.md) — the amnesic live operating system, its three design decisions, and the tasks it fits.
- [What is CryptPad?](./what-is-cryptpad.md) — zero-knowledge collaborative documents, the sharing model, and the Traditional Chinese localization this community contributed upstream.
- [OnionShare](./onionshare.md) — temporary onion services for sending files, receiving files, hosting, and one-off chat.
- [GrapheneOS](./grapheneos.md) — hardened, de-Googled Android, what it protects, and where the line at anonymity sits.
- [Getting started with password managers](./password-manager.md) — the four categories, TOTP, passkeys, hardware keys, and the regional situations international guides skip.
- [Phone privacy settings, step by step](./phone-privacy-settings.md) — work through your own phone in numbered steps, with matching paths for iPhone, Android, and Samsung Galaxy, in about thirty minutes.
- [Social media privacy settings](./social-media-settings.md) — the LINE, Facebook, Instagram, and Threads settings that decide whether coworkers, exes, family, and strangers can find you and what they see, plus running a Facebook group.
- [Detecting and handling Bluetooth trackers](./bluetooth-tracker.md) — what iPhone and Android detect when an AirTag or similar tracker is planted on you, how to find it after an alert, and why safety comes before disabling it.
- [Recognizing and preventing phishing](./phishing.md) — how fake login pages and spearphishing work, the defenses worth setting up, and what to do after typing your password into the wrong site.
- [Device encryption and data erasure](./device-encryption.md) — full-disk encryption on Windows, Mac, Linux, iPhone, and Android, where to keep the recovery key, and wiping a device before it leaves your hands.
- [Preparing for a device to be searched or taken](./device-checks.md) — what to remove before a border, checkpoint, or protest, how to lock the phone on the day, and what to do once it is held, returned, or lost.
- [A contact plan with family and colleagues](./contact-plan.md) — how to confirm a caller is really them, when to start looking for someone, backup channels, and rules for group chats.
- [Before you hand over files and photos](./share-files.md) — covering people and places in a picture, removing location and author details, and how the ways of sending differ.
- [Privacy on shared devices and accounts](./shared-home.md) — what family, a partner, or housemates can see, which changes they will notice, and how to separate accounts and computers.
- [Preventing and handling malware](./malware.md) — how malware spreads, antivirus and install sources, signs of compromise, and what to do once you find it.
- [Protecting your online banking from unauthorized transfers](./online-banking.md) — three kinds of recent incidents in Taiwan, how banks are replacing SMS codes, the transfer and alert settings you can change, and what to do about a transfer you did not make.

## How the tool families fit together

<figure markdown="span">
    <img class="diagram-tall" src="https://assets.anoni.net/diagrams/tool-layers-v4.en.svg"
        alt="The structural relationship between four tool layers. The Tor family at the connection layer is the core. The environment layer, the anonymous operating systems, wraps the entire connection layer, so the system defaults to Tor and leaves nothing behind at shutdown. The observation layer sits alongside rather than inside: it records what a connection ran into, turning blocking and throttling into public data with a time, a place, and an ASN, and it protects nothing itself. Everyday privacy basics run underneath all of it, since messengers, password management, and anonymous payment matter whichever layer you use above.">
    <figcaption>Which layer wraps which. The four are not a ladder and have no fixed order. Read the group that matches your situation, and let your threat model decide.</figcaption>
</figure>

The environment layer wraps the connection layer entirely, so installing Tails gives you both. The measurement layer sits alongside rather than inside, recording what a connection ran into without protecting it. The everyday fundamentals run underneath all of it, whichever layer you use above. How anonymity, privacy, and circumvention differ, and why newsrooms and civil society groups need anonymity networks, is on the community site's [Anonymity networks](https://anoni.net/en/about/anonymity-network/){target="_blank"} page.

To check whether what you are hitting is actually blocking, see [How network blocking works](../basics/network-censorship.md#Checking-whether-you-are-blocked), which covers OONI Probe and how to read its results. Pages for people running measurement campaigns, including [What Is OONI?](https://anoni.net/en/projects/asn-coverage/what-is-ooni/){target="_blank"}, now live under the community site's [OONI Coverage](https://anoni.net/en/projects/asn-coverage/){target="_blank"}.

## Comparisons and hardening

- [Secure messaging compared](./messaging-comparison.md) — Signal, SimpleX, Session, Briar, and Matrix against a threat-model checklist (metadata, identifiers, network resistance), with the regional twist that phone-number registration ties to a legal identity.
- [Signal settings and group management](./signal-guide.md) — Registration Lock, number privacy, disappearing messages, notifications, backups, and running large groups.
- [Following sites with RSS](./rss.md) — no account, no ranking algorithm, and a subscription list that stays on your device; local versus cloud readers, reading the onion feeds over Tor, and what changes when a team pipes feeds into Slack, Discord, or Matrix.
- [Email aliases, and who you hand your trust to](./email-alias.md) — forwarding services, catch-all on your own domain, and why plus-addressing protects nobody; which party ends up holding your correspondence record, and where aliases break.
- [Asian Diceware passphrase wordlist](./asian-diceware.md) — a community-made, EFF-compatible Diceware list that blends in dictionary-attested Asian loanwords; how to roll up a memorable-yet-strong passphrase with dice or a secure RNG.
- [What is age?](./what-is-age.md) — a file encryption format with a one-page spec, one-line keys and no options; how to use it, what the format looks like, how it differs from PGP, and why this site's file encryption tool chose it.
- [Getting started with PGP-encrypted email](./pgp.md) — when a journalist or organisation asks for PGP-encrypted mail: creating a key in Thunderbird, importing their public key, checking the fingerprint and sending encrypted mail, what Proton Mail users need to set up, and what PGP does not protect.
- [Using AI at work without leaking data](./ai-privacy.md) — where pasted text goes, why the consumer/business tier decides most of the risk, why deleting a conversation doesn't delete the data (three- and five-year retention figures from the providers themselves), and the questions to ask before trusting a service with work material.
- [Cryptocurrency privacy spectrum](./crypto-privacy-spectrum.md) — where Bitcoin, Lightning, stablecoins, Monero, and Zcash actually sit on a transparency-to-privacy axis, and what that means for at-risk users in the region.
- [Tor Browser advanced settings](./tor-browser-advanced.md) — the security-level slider, fingerprinting protections, and the common hardening mistakes, pointing to the canonical Tor docs for specifics.
- [Tor on a phone](./tor-browser-mobile.md) — the official Tor Browser on Android and the community-maintained Onion Browser on iOS: installing, first launch, confirming you are actually on Tor, and when to switch to a computer.
- [Taiwanese news sites you can read over Tor](./taiwan-news-over-tor.md) — 20 sites blocked in China that we tested over Tor, and what to do when one won't open.
- [VPN: risks and how to choose](./vpn-guide.md) — what a VPN actually changes (it moves the party watching your traffic from your ISP to the provider, not away), how to judge a trustworthy service, the trade-offs of self-hosting, and how to tell whether a VPN is usable where you are.
- [Encrypted DNS: how to choose, and how to check it actually works](./encrypted-dns.md) — why typing `1.1.1.1` into Wi-Fi settings does not guarantee encrypted DNS, what shape each platform's field accepts, which defaults silently fall back to plaintext, and why a filtering resolver quietly corrupts your OONI measurements.

## Contribute and measure regionally

- [Signal Proxy](./signal-proxy.md) — how people reach Signal where it is blocked, and what the proxy operator can see.

Running a [Tor Snowflake](https://anoni.net/en/join/tor-snowflake/){target="_blank"} proxy from a browser tab, setting up [OONI Run v2 for regional measurement](https://anoni.net/en/projects/asn-coverage/ooni-run-v2/){target="_blank"}, and the [Tails vs Whonix vs Qubes](https://anoni.net/en/articles/tails-vs-whonix-vs-qubes/){target="_blank"} comparison are on the community site.

## Where to go from here

- [Concepts](../basics/index.md) — the vocabulary and threat-modeling frame these tools serve
- [Scenarios](../scenarios/index.md) — worked examples that put these tools to use for specific people
- [OONI Coverage](https://anoni.net/en/projects/asn-coverage/){target="_blank"} — which networks in the region have measurements, on the community site
- Project docs: [Tor](https://support.torproject.org/){target="_blank"}, [Tails](https://tails.net/doc/){target="_blank"}, [OONI](https://ooni.org/){target="_blank"}, and [Privacy Guides](https://www.privacyguides.org/){target="_blank"} for tool recommendations
