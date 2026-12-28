---
title: "VPN: risks and how to choose"
description: A VPN doesn't remove the party watching your traffic — it swaps your ISP for the VPN provider. This page covers the concrete risks, how to judge a trustworthy service, and how to assess whether a VPN is usable where you are, with the Sinophone Asia-Pacific context anoni.net watches.
icon: material/vpn
---

# :material-vpn: VPN: risks and how to choose

For civil-society groups, human-rights organizations, and journalists, installing a VPN is almost a reflex of getting "security-ready". But many people install one and assume they are safe, without understanding what a VPN actually changes. A VPN does not remove the party watching you — it moves the party that can see all your traffic from your ISP to the VPN provider. In some situations that trade is worth it; in others it concentrates risk onto a single point that is harder to verify.

This page answers three questions: what the concrete risks of a VPN are, how to choose among the services on the market, and how to judge whether a VPN is usable where you are. Before you start, it helps to think through [your security plan](https://ssd.eff.org/module/your-security-plan){target="_blank"} so you know which adversary you actually face, and how Tor differs from a VPN (see [the Tor Project](https://www.torproject.org/){target="_blank"}).

!!! tip "No time to read it all? Start here."

    - A VPN changes *who can see your traffic*. It moves trust from your ISP to the VPN provider — it does not make you anonymous.
    - For everyday protection against public Wi-Fi snooping and for unblocking geo-restricted sites, an independently audited, ownership-transparent provider is enough. If you have no preference, start with Mullvad or Proton VPN.
    - To resist an adversary who can subpoena the provider, or to protect a source, a VPN is not enough — use [Tor](https://www.torproject.org/){target="_blank"}.
    - In heavily censored places (China, Myanmar, and others), pick a service with obfuscation and test it before you travel. For the pre-departure workflow, see the [briefing prompts](../scenarios/asia-travel.md#ai-briefing).

## What a VPN actually changes

A VPN works by encrypting your device's network traffic, sending it first to the VPN provider's server, and then connecting out from there. To the ISP, public Wi-Fi, or local network operator on your side, all they see is that you connected to some VPN server — not which sites you are actually visiting. But at the other end of that tunnel, the VPN provider can see where you connect, when, and for how long.

What a VPN can do:

- On public Wi-Fi, hotels, and venue networks, block same-segment eavesdropping and local-ISP logging of what you browse.
- Hide the source IP and rough geographic location you reveal to the destination site.
- Get around ISP-level blocking (when your carrier blocks a particular site).

What a VPN cannot do:

- Make you anonymous. The Google, Facebook, or bank account you log into still recognizes you; browser fingerprint, cookies, and login state all remain.
- Hide your activity from the VPN provider itself. The provider is the new single point: its logs, its jurisdiction, and its honesty all become your risk.
- Stop malware, phishing, or a device that has already been compromised.

Even with a VPN on, the timing of your connections, the size of your traffic, the account you log into, and your browser fingerprint — all that metadata remains. A VPN only handles the connection layer. For why that layer is a separate risk, see [why metadata matters](https://ssd.eff.org/module/why-metadata-matters){target="_blank"}.

The difference from Tor is in how trust is distributed. Tor routes your connection through three mutually independent relays (volunteer-run intermediate nodes), so no single node knows both who you are and where you are going — you don't have to trust any single node. A VPN concentrates trust in one provider, and your privacy depends on whether that provider is honest and whether it can be compelled to talk.

<figure markdown="span">
    <img class="diagram-tall" src="https://assets.anoni.net/diagrams/vpn-trust-shift-v4.en.svg"
        alt="Three ways of connecting, compared. Connecting directly, the ISP knows both who you are and where you go, and the site sees your real IP. Through a VPN, the ISP only sees you reaching a VPN, while the VPN provider now knows both who you are and where you go, and the site sees the VPN&#x27;s IP. Through Tor, the ISP only sees you using Tor, the guard relay knows who you are but not where you go, the middle relay knows neither side, the exit relay knows where you go but not who you are, and the site sees the exit node&#x27;s IP. The first two each have one node holding both facts. Tor has none.">
    <figcaption>What a VPN changes is who the single point is</figcaption>
</figure>

The trust question above, drawn out. The orange box is the node that knows both who you are and where you are going. Connecting directly that is your ISP; with a VPN it becomes the provider. The count stays at one, and what changes is which company it is. The Tor row has no orange box, because those two facts are split across three unrelated relays.

## The concrete risks

- **Concentrated trust**: "Doesn't log" is not the same as "can't log". The VPN provider can technically see all your traffic. Most providers claim no-log (they don't keep usage records), but there is a gap between the claim and the practice. A "no-log" claim with no independent audit and no real-world case behind it is just marketing copy. A few providers have proof: in April 2023 Swedish police arrived at Mullvad's office with a search warrant to seize computers holding customer data, and left empty-handed because that data simply does not exist[^mullvad-raid]. Having nothing to hand over after a search is what no-log actually means.
- **Jurisdiction and data-retention law**: The law of the country the provider operates in decides whether it can — and must — hand over data. Some countries mandate data retention (for example Vietnam's cybersecurity law requires in-country providers to retain data), so a service based in such a jurisdiction is bound by local law no matter how it markets its no-log policy. When picking a service, check where the company is registered and where its servers are.
- **Opaque ownership**: Many seemingly independent brands belong to the same parent group. Kape Technologies owns ExpressVPN, CyberGhost, Private Internet Access, and other VPN brands as well as several VPN review sites[^kape], playing both player and referee. NordVPN and Surfshark came under the same parent, Nord Security, in 2022[^nord]. This doesn't mean those services are necessarily unsafe, but the reassurance of "I compared several before choosing" may just be different signs over the same company.
- **The free-VPN business model**: A free VPN has to make money somewhere. A 2016 academic study of 283 VPN apps on Google Play found that 38% were flagged by antivirus engines as containing some form of malware, 18% did not encrypt traffic at all, and 84% leaked IPv6 traffic — and 75% embedded third-party tracking libraries[^free-vpn]. The data is from 2016 and the app ecosystem has changed, but the underlying model — free VPNs monetizing user data or ads — has not. For something free and trustworthy, see the non-profit options further down.
- **Payment leaves an identity trail**: Subscribing to a VPN with a credit card tied to your real name leaves the provider a record of whose account this is. If anonymity is genuinely in your threat model, the payment method (cash, or a privacy coin like Monero that is designed to be hard to trace) matters as much as whether signup requires an email. If the signup email is shared with other sensitive services, accounts can be linked across them — use a dedicated email plus a [password manager](https://www.privacyguides.org/en/basics/passwords-overview/){target="_blank"} to isolate them.
- **Connection leaks**: Even with the VPN on, your real IP can escape through a few gaps. The common ones are DNS queries (the lookups that turn a hostname into an IP) not going through the VPN tunnel, IPv6 (the newer IP-address format) traffic not being captured by the tunnel, and the browser's WebRTC (a browser real-time-communication feature) exposing your local IP directly. A competent VPN client should have a kill switch (a switch that cuts all traffic the moment the VPN drops), so your real IP isn't exposed in the instant the VPN disconnects. On Android, a kill switch does not stop a malicious app. Two Android flaws disclosed in 2026 let a malicious app on the device send traffic outside the VPN, even with the system setting that blocks connections without a VPN turned on. They affect every VPN app, and when they were disclosed Google had no plan to fix them[^android-leak], so only install apps you trust. After setup, it's worth running a leak test once — see the FAQ at the end for how.
- **In a censored country, using a VPN is itself a risk**: In heavily censored regions, VPN traffic can be identified by DPI (deep packet inspection — analyzing each connection to decide whether to let it through) and then blocked, and the use itself may be illegal. Myanmar's Cybersecurity Law, enacted in January 2025 and in force from July 2025, criminalizes providing unauthorized VPN services, with up to one to six months' imprisonment or a fine, and has extraterritorial reach. The law primarily targets unauthorized VPN *providers*; whether it applies to individual use remains unclear[^myanmar]. In China, the regulations prohibit individuals from using unapproved channels for international connections, individuals have been fined, and in late 2025 officials publicly warned that circumvention would be pursued[^china] (see [how network blocking works](../basics/network-censorship.md#Risks-of-circumvention)). These places need services with obfuscation (disguising VPN traffic as ordinary HTTPS) — for regional detail see the section below.
- **Treating a VPN as an anonymity tool is the most dangerous misconception**: What a VPN provides is privacy (encrypted content, hidden IP). For anonymity, use Tor. Using a VPN as an anonymity tool in a high-risk situation means entrusting your safety entirely to one company's integrity record.

## How to choose a VPN you can trust

Turn the risks above into a checklist and work through it in order when picking a service. If you don't have time to check everything, the first three (jurisdiction, independently audited no-log, ownership transparency) matter most — start there.

Evaluation criteria:

1. **Jurisdiction**: The law of the company's country of registration and its server locations: is there mandatory data retention, and how easily can it be subpoenaed?
2. **Independently audited no-log**: Don't go by the claim; look for whether a third party (Cure53, Assured, Securitum, etc.) has audited it, and whether a real-world search has tested it.
3. **Ownership and transparency**: Who is the parent company, are there regular transparency reports, and is it playing both player and referee?
4. **Anonymous signup and payment**: Can you sign up without an email, and pay with cash or Monero?
5. **Protocols and obfuscation**: Modern protocols like WireGuard and OpenVPN — plus obfuscation if you're in a censored region.
6. **Open source**: Client (and ideally infrastructure) code published for external scrutiny.
7. **RAM-only infrastructure**: Servers running from memory only, never writing to disk, wiped on power-off, to reduce exposure if seized.

### Comparison at a glance

| Service | Jurisdiction | Audited no-log | Ownership transparency | Anonymous signup/payment | Obfuscation | Open source |
|------|---------|--------------|-----------|--------------|---------|------|
| Mullvad | Sweden | Yes | High | No email; cash, Monero, BTC | Yes (Shadowsocks, QUIC, LWO) | Yes |
| Proton VPN | Switzerland | Yes | High | BTC, cash | Yes (Stealth protocol) | Yes |
| IVPN | Gibraltar | Yes | High | Monero, cash, BTC | Yes (V2Ray) | Yes |
| Riseup VPN | Non-profit | No logs (non-profit) | High | Free, no account needed | Limited | Yes (LEAP/Bitmask) |
| (reference) ExpressVPN | British Virgin Islands | Yes | Low (Kape group) | BTC | Yes (automatic obfuscation) | Protocol only (Lightway) |
| (reference) NordVPN, Surfshark | Panama, Netherlands | Yes | Medium (both Nord Security) | Crypto | Yes | Partial |

Most mainstream commercial services have also been audited, so the table puts the distinctions in ownership transparency, anonymous signup and payment, and open source. Verified `2026-12`, except the two comparison rows, which were verified `2026-06`. VPN ownership, audit results, and local laws can change at any time; treat each provider's latest audit report and current local rules as authoritative, and cross-check a non-commercial index like [Privacy Guides](https://www.privacyguides.org/en/vpn/){target="_blank"}.

### Why obfuscation matters more and more

Obfuscation is the column to confirm first. Censors' methods for blocking VPNs have evolved from the early days of blocking VPN server IPs to inspecting what the traffic looks like. A standard WireGuard or OpenVPN connection carries a fixed, recognizable signature at handshake time, and DPI spots it as a VPN at a glance and cuts it. Obfuscation wraps the VPN traffic to look like ordinary HTTPS web browsing, so the detection system can't identify it. Whether a service has obfuscation often directly decides whether you can connect at all in a heavily censored region.

Obfuscation is not a "more is better" setting; whether to enable it depends on where you are and which kind of censorship you face. In environments with no systematic blocking (most democracies), you don't need it — standard protocols are faster and more stable. Obfuscation is for DPI-heavy environments like China, Myanmar, and Iran, and the cost is usually some speed.

Each product page has its own marketing name, but they all point to the same obfuscation technique:

- Shadowsocks-, V2Ray-, and QUIC-style obfuscation (Mullvad offers Shadowsocks, QUIC, and LWO under Anti-censorship in its app).
- Wrapping WireGuard inside TLS (Proton VPN's Stealth).
- Vendor-specific names: ExpressVPN's automatic obfuscation, NordVPN's NordWhisper, Surfshark's Camouflage Mode, Astrill's StealthVPN.

Two cautions. First, strong censorship systems use active probing (actively connecting to a suspicious server to test whether it's a VPN or proxy — China's Great Firewall does this), so only obfuscation that withstands probing holds up. Second, obfuscation is never settled once and for all: censors keep updating their detection, and a protocol that works today may be blocked next month — so carry two or more options and actually test before you travel. If obfuscated protocols are also blocked, fall back to Tor's WebTunnel or Snowflake bridges (see [bridges in Tor Browser](./tor-browser-advanced.md#Bridges-for-where-Tor-is-blocked)).

The first four services below meet the criteria above. Pick the one that fits your threat model. Without a particular technical background and on a limited budget, starting with Proton VPN's free plan or Mullvad is the least hassle. The first three all have official iOS and Android apps. Download them from the official site or a legitimate app store, never as a free VPN app of unknown provenance.

### Mullvad

[Mullvad](https://mullvad.net/){target="_blank"} needs no email to sign up and accepts cash by mail and Monero, and the Swedish police search mentioned earlier is the proof of its no-log policy in practice. It suits people who put anonymity in their threat model, and journalists and organizations who need a service that holds up under a search. It has dropped port forwarding and is weak at unblocking streaming geo-restrictions. In China, most of Mullvad's servers in Asia are blocked. Mullvad suggests connecting to servers in the USA with obfuscation turned on[^mullvad-cn], so change the settings and test them before you travel.

### Proton VPN

[Proton VPN](https://protonvpn.com/){target="_blank"} has an unlimited free plan and the Stealth protocol, which wraps WireGuard inside TLS to get through DPI blocking[^stealth], so it suits people on a limited budget or who need obfuscation in a censored region. The free plan offers fewer countries, and for places like China you still need to test Stealth before you travel.

### IVPN

[IVPN](https://www.ivpn.net/){target="_blank"} accepts Monero and cash, supports multi-hop, is audited annually by Cure53, and deliberately avoids affiliate marketing and limited-time promotions. It suits advanced users who value transparency and an audit record. There is no free plan. Where WireGuard and OpenVPN are blocked, you can turn on its built-in V2Ray obfuscation[^pg].

### Riseup VPN { #Riseup-VPN-CalyxVPN }

[Riseup VPN](https://riseup.net/en/vpn){target="_blank"} is provided free by the non-profit Riseup. You install it and run it without registering an account, and it does not log your IP address[^riseup], which suits activists on a limited budget. The website offers versions for Android, Windows, macOS, and Linux, and describes the service as an experiment funded by donations. Capacity, speed, and obfuscation are all limited: enough for everyday basic privacy, while high-sensitivity anonymity still needs Tor. CalyxVPN, also run by a non-profit, said in May 2026 that it was rebuilding the capacity to maintain the app[^calyx]. We do not recommend it until it is back.

### Mainstream commercial services (ExpressVPN, NordVPN, Surfshark, etc.)

Their strengths are speed, compatibility (unblocking geo-restrictions, streaming), and one-tap obfuscation, and all have been third-party audited. The trade-off is concentrated ownership and a marketing orientation: ExpressVPN belongs to Kape, and NordVPN and Surfshark both belong to Nord Security. They're enough for protection against public Wi-Fi snooping and for unblocking geo-restrictions, but where a mistake is unaffordable, their trustworthiness and transparency fall short of the services above.

### Red flags: avoid these

- Free VPN apps of unknown provenance — most make money by selling your data or pushing ads.
- Treating a browser's built-in free VPN as full protection — its coverage and guarantees are usually very limited.
- Services that claim no-log only on a marketing page, with no third-party audit or real-world case behind it.

If you'd rather not just take our word for it, cross-check [Privacy Guides' VPN recommendations](https://www.privacyguides.org/en/vpn/){target="_blank"}. Unlike the Kape-owned review sites mentioned earlier, it takes no advertisers and earns no referral cuts, its selection criteria are public, and it currently lists the same three — Mullvad, Proton VPN, IVPN[^pg].

## Self-hosting a VPN

Self-hosting moves trust from the VPN provider to the VPS provider you rent and to your own operational skills, and its exit IP is usually yours alone, which makes it easier to trace back to you. It suits organizations with technical staff for internal connections or circumvention, not situations where you need to hide who you are. Common tools and trade-offs are on the community site's [self-hosting a VPN](https://anoni.net/en/join/self-hosted-vpn/){target="_blank"} page.

## Tor VPN (Beta, Android only for now)

The Tor Project itself has built an app called Tor VPN. It uses the system's VPN mechanism as the interface to route traffic from the apps you select into the Tor network; the underlying engine is Arti (the Rust implementation of Tor) plus Onionmasq[^torvpn-about], which makes it a different thing from an ordinary commercial VPN. It's free and open source (BSD 3-Clause), and for now it's Android only (7.0 and up) — there is no iOS or desktop version yet[^torvpn-install].

What it means is that the core trade-off of this whole page becomes something you can just install and use. An ordinary VPN concentrates trust in one provider; Tor VPN's exit is Tor's volunteer relays, with no single party seeing both your source and your destination, and each app takes its own independent Tor circuit (connection path) with a different exit IP, reducing the chance of being correlated across apps[^torvpn-intro].

!!! warning "It's Beta right now — don't use it for anything high-sensitivity"

    The Tor Project explicitly marks Tor VPN as still in Beta: it may leak information and should not be used for any sensitive purpose[^torvpn-about]. For high-risk users like human-rights workers and journalists, it is suitable at this stage for testing and getting familiar, while genuinely high-sensitivity tasks still use the mature [Tor Browser](https://www.torproject.org/){target="_blank"} or Tails. Usability and security will evolve with each version — treat the official latest status as authoritative before adopting it.

A few practical limits:

- The exit is a Tor exit node, so it's slower than an ordinary VPN, and it's not suited to unblocking geo-restrictions or streaming, since most mainstream platforms block Tor exit IPs.
- It's Android only. There is no Tor VPN on iOS; to use Tor on an iPhone or iPad, use the Tor-recommended [Onion Browser](https://onionbrowser.com/){target="_blank"}, optionally paired with Guardian Project's Orbot to harden against leaks[^ios-tor]. iOS also has a [disclosed IP leak](./tor-browser-mobile.md#iOS-means-Onion-Browser), so use a computer or Android for sensitive browsing.
- It overlaps heavily with Guardian Project's Orbot, differing in the development team and the underlying engine (Orbot uses the older C-based Tor implementation, Tor VPN uses Arti); the project hasn't said which replaces which[^torvpn-orbot].

If Tor VPN cannot connect, the fix is a bridge, not a different exit location. In usability testing during development, the Tor Project found that people trying to get around censorship were changing the exit location when what they needed was a bridge, so the current design requires connecting to the Tor network before an exit can be selected[^torvpn-beta]. WebTunnel bridges arrived in the 1.4.0 beta; they wrap Tor traffic in an HTTPS connection so it resembles traffic to an ordinary website, which makes it harder to detect and block[^torvpn-beta]. Bridge types are explained in [Tor Browser advanced settings](./tor-browser-advanced.md#Bridges-for-where-Tor-is-blocked). If you are heading somewhere that blocks Tor, install the app and learn it before you leave, since the download pages may be unreachable there. Google Play is unavailable in mainland China, where the F-Droid listing and the direct APK download are the ways to get it.

On security, in 2025 the Tor Project commissioned Cure53 to do a source-code audit of Tor VPN's Android version and the Onionmasq network layer, with a public report in April 2026 concluding that the core routing is solid with no fundamental problems, the items to improve being input validation, DNS handling, and cleartext config storage. The announcement and the full report are in the Tor Project's [Code audit for Tor VPN completed by Cure53](https://blog.torproject.org/code-audit-tor-vpn/){target="_blank"}.

## Can you use a VPN there? Assess first, don't wait until you land

Whether a VPN is usable in a given place has no universal answer — it varies by region and over time. Before you travel or work somewhere, use the framework below to assess, and check current observations on [OONI Explorer](https://explorer.ooni.org/){target="_blank"} and the latest country status on [Freedom House's Freedom on the Net](https://freedomhouse.org/report/freedom-net){target="_blank"}.

Legality falls roughly into four tiers (to judge risk, not legal advice):

- **Legal:** everyday use unrestricted, e.g. Taiwan, Japan, and most democracies.
- **Regulated:** legal, but providers are subject to data-retention or real-name rules, e.g. Vietnam, Macau.
- **Grey area:** individual use is not clearly prohibited, but blocking is aggressive and officials issue warnings, e.g. Hong Kong. In China the regulations prohibit individuals from using unapproved channels, and individuals have been fined, so the risk is higher than this tier.
- **Criminalized:** unauthorized provision may break the law (individual use is a contested grey zone), e.g. Myanmar.

Pre-departure and on-the-ground must-dos:

- **Install and test the connection before you leave**: In heavily censored places, the app stores and the VPN's own site may be unreachable, so downloading after you land is usually too late.
- **Carry two or more connection methods**: A single protocol often gets blocked; in heavily blocked places (China, Myanmar) use an obfuscated option, since standard WireGuard or OpenVPN can be blocked within seconds.
- **Judge whether you need obfuscation**: Standard protocols are fine in ordinary regions; only heavily censored places need disguises like Stealth or Shadowsocks.
- **Turn on the kill switch** to avoid briefly exposing your real IP the moment you switch networks or the VPN drops. On Android, also remove apps you do not trust, because a malicious app can get around the kill switch (see connection leaks under [the risks](#The-concrete-risks)).

Extra risks in censored countries:

- Using a VPN at all may be identified and flagged by DPI.
- Street checks and border device inspections may search the VPN apps and social content on your device — Myanmar and some regions already have such cases.
- For high-sensitivity tasks, bring a clean device (a dedicated phone with no everyday accounts and no personal data, e.g. a factory reset or a separately prepared one), and assume monitoring throughout. When the VPN won't connect, switch to Tor's WebTunnel or Snowflake bridges; for setup see [bridges in Tor Browser](./tor-browser-advanced.md#Bridges-for-where-Tor-is-blocked).

For the full pre-departure briefing workflow — censorship, legal, SIM, and emergency contacts for any destination — see the [pre-departure briefing prompts](../scenarios/asia-travel.md#ai-briefing).

## VPN or Tor?

The two tools solve different problems; choose based on who you need to resist.

- **A VPN is enough** for encrypting your connection on public Wi-Fi, at venues, and in hotels, for unblocking geo-restrictions, for secure internal connections in an organization, or for speed-sensitive everyday use. Your adversary is the same-segment eavesdropper, the local ISP, geo-blocking.
- **You need Tor** when the adversary can obtain the VPN provider's records, when you're protecting a source, or for high-sensitivity anonymity. Your adversary can subpoena providers and do traffic correlation.
- **Combining the two** is for a few situations. Connecting to a VPN first and then into Tor hides from your ISP that you're using Tor, at the cost of one more trust point and some speed. Tor first then out to a VPN is rare and sacrifices some of Tor's anonymity advantage. Most people don't need to stack them, and stacking it wrong is worse — when unsure, use Tor alone.
- **In between the two:** if you want Tor's distributed trust together with a VPN's whole-app protection, you can try the Tor VPN (Beta) described above — but it's still Beta, so don't use it for anything high-sensitivity.

## Regional context: the Sinophone Asia-Pacific

VPN legality and monitoring intensity differ sharply by jurisdiction, and transplanting habits from a permissive environment to a stricter one is dangerous. The same "legal" can mean anything from fully unrestricted, to legal but subject to mandatory real-name retention, to not prohibited for individuals yet actively blocked. The Asia-Pacific region anoni.net watches has all of these side by side.

- **Hong Kong**: VPNs are legal, with no Great-Firewall-level blanket blocking, but it's a grey area. After the 2020 National Security Law, police used Article 43 to require ISPs to block specific sites via DNS tampering, and HKChronicles and Hong Kong Watch were among those blocked. The 2024 Safeguarding National Security Ordinance, together with a decryption obligation in force from March 2026 (an update to the 2020 National Security Law's implementation rules, under which police in a national-security case can require passwords from the person under investigation and also from anyone who owns, holds, or uses the device or knows the password, which can include colleagues and family. A court warrant is generally needed, though officials say it can be skipped in an emergency. Refusing carries up to one year in prison and a HK$100,000 fine, and giving false information up to three years and HK$500,000), have sharply tightened the legal basis for device searches and surveillance. Legal does not mean safe — journalists and human-rights workers should treat national-security monitoring and selective blocking as real risks[^hk].
- **Macau**: VPNs are legal with no systematic blocking; it's regulated. The Cybersecurity Law (Law 13/2019) requires real-name telecom registration; separately, a 2020 amendment to the cybercrime law requires ISPs to retain mapping records that can trace a connection back to a specific user for at least one year[^macau]. The connection itself is logged long-term, which sensitive tasks should account for.
- **Mainland China**: The Great Firewall is in place, regulations prohibit individuals from using unapproved channels, and individuals have been fined. See the censored-country risks above; for current status check OONI Explorer and Freedom House.

What actually matters is often what you left in your accounts and what you published — the connection itself is secondary. A VPN hides your source IP, not the identity you log in with. For the concepts of anonymity versus privacy, see [Privacy Guides on common threats](https://www.privacyguides.org/en/basics/common-threats/){target="_blank"}.

## FAQ

??? question "My company requires its VPN — is it safe?"

    A company VPN is usually designed to protect the company network and let you connect back to the intranet, and along the way it can see the traffic passing through it. It protects the organization, not your personal privacy. Fine for work, but don't use a company VPN for private sensitive matters — that hands your browsing record to your employer.

??? question "How do I tell if my VPN is leaking?"

    With the VPN connected, open a tool like [browserleaks.com](https://browserleaks.com/){target="_blank"} that tests IP, DNS, and WebRTC leaks at once, and check whether the IP and DNS shown are the VPN's and whether your original real IP is leaking. It belongs to no VPN provider, though no authority formally vouches for it either — treat it as a handy reference. Confirm the client's kill switch is on. Leaks are most likely when you switch Wi-Fi or your phone moves to mobile data, so test again at those moments.

## :material-chat-question: Related reading

<div class="grid cards" markdown>

- [:material-chat-question: Why networked freedom matters](https://anoni.net/en/about/internet-freedom/){target="_blank"}
- [:material-shield-airplane-outline: Pre-departure briefing prompts](../scenarios/asia-travel.md#ai-briefing)
- [:material-shield-check: Cure53's audit of Tor VPN](https://blog.torproject.org/code-audit-tor-vpn/){target="_blank"}

</div>

## :fontawesome-solid-diagram-project: Get involved

<div class="grid cards" markdown>

- [:material-account-group-outline: Join the community](https://anoni.net/en/join/){target="_blank"}
- [:material-bridge: Tor WebTunnel Bridge Setup Guide](https://anoni.net/en/join/setup-tor-webtunnel/){target="_blank"}
- [:material-server-network-outline: Tor relay lookup for AI assistants](https://anoni.net/en/projects/onionoo-mcp/){target="_blank"}

</div>

[^mullvad-raid]: [Mullvad VPN was subject to a search warrant. Customer data not compromised](https://mullvad.net/en/blog/2023/4/20/mullvad-vpn-was-subject-to-a-search-warrant-customer-data-not-compromised){target="_blank"} — Mullvad official blog (2023-04-20)
[^kape]: [Kape Technologies (Formerly Crossrider) Now Owns ExpressVPN, CyberGhost, Private Internet Access, Zenmate](https://cyberinsider.com/kape-technologies-owns-expressvpn-cyberghost-pia-zenmate-vpn-review-sites/){target="_blank"} — Cyber Insider. See also [Kape Technologies — Wikipedia](https://en.wikipedia.org/wiki/Kape_Technologies){target="_blank"}
[^nord]: [Nord Security joins forces with Surfshark](https://nordvpn.com/blog/nord-security-surfshark-merger-agreement/){target="_blank"} — NordVPN official announcement (2022-02-02)
[^free-vpn]: [An Analysis of the Privacy and Security Risks of Android VPN Permission-enabled Apps](https://dl.acm.org/doi/10.1145/2987443.2987471){target="_blank"} — ACM IMC 2016 (CSIRO, ICSI, UNSW). The data is from 2016 and the app ecosystem has evolved, but the basic business-model problem of free VPNs persists.
[^myanmar]: [Myanmar enacts cybersecurity law that aims to restrict use of VPNs](https://www.rfa.org/english/myanmar/2025/01/02/cybersecurity-law-vpn/){target="_blank"} — Radio Free Asia. Legal analysis: [Myanmar Cybersecurity Law Takes Effect](https://www.tilleke.com/insights/myanmar-cybersecurity-law-takes-effect/){target="_blank"} — Tilleke & Gibbins
[^china]: [FOTN 2025 China](https://freedomhouse.org/country/china/freedom-net/2025){target="_blank"} — Freedom House. GFW and circumvention guidance: [Tor's guidance for connecting from China](https://support.torproject.org/censorship/connecting-from-china/){target="_blank"} — Tor Project. The late-2025 official warning: [AI Cop Signals VPN Crackdown](https://chinamediaproject.org/2025/11/13/ai-cop-signals-vpn-crackdown/){target="_blank"} — China Media Project
[^stealth]: [Defeat censorship with Stealth, our new VPN protocol](https://protonvpn.com/blog/stealth-vpn-protocol){target="_blank"} — Proton VPN official
[^pg]: [VPN Services](https://www.privacyguides.org/en/vpn/){target="_blank"} — Privacy Guides (a non-commercial, advertiser-free open-source privacy-tools index)
[^torvpn-about]: [About Tor VPN](https://support.torproject.org/tor-vpn/getting-started/about-tor-vpn/){target="_blank"} — Tor Project official support docs (includes the Beta warning)
[^torvpn-install]: [Download and Install — Tor VPN](https://support.torproject.org/tor-vpn/getting-started/download-and-install/){target="_blank"} — Tor Project official support docs. BSD 3-Clause license: [Tor VPN Beta on F-Droid](https://f-droid.org/en/packages/org.torproject.vpn/){target="_blank"} — F-Droid
[^torvpn-intro]: [Tor VPN Threat Model](https://support.torproject.org/tor-vpn/security/threat-model/){target="_blank"} — Tor Project official support docs (per-app circuit and trust model)
[^torvpn-beta]: [Tor VPN Beta: What we've learned building our own VPN for Android from scratch](https://blog.torproject.org/tor-vpn-beta/){target="_blank"} - The Tor Project blog (2026-09-09)
[^torvpn-orbot]: [What's the difference between TorVPN and Orbot](https://forum.torproject.org/t/whats-the-difference-between-torvpn-and-orbot/21204){target="_blank"} — Tor Project official forum (community discussion). Orbot is built on C-Tor: [orbot-android](https://github.com/guardianproject/orbot-android){target="_blank"} — Guardian Project
[^hk]: Hong Kong blocking cases and legal basis: [Websites blocked in Hong Kong](https://hongkongfp.com/2024/10/12/internet-censorship-in-hong-kong/){target="_blank"} — Hong Kong Free Press. The March 2026 decryption obligation: [Hong Kong introduces new requirement for national security suspects to hand over passwords](https://hongkongfp.com/2026/03/23/hong-kong-introduces-offence-requiring-national-security-suspects-to-hand-over-passwords/){target="_blank"} — HKFP. The 2024 Safeguarding National Security Ordinance (Article 23 legislation): [Hong Kong: New Security Law a Full-Scale Assault on Rights](https://www.hrw.org/news/2024/03/19/hong-kong-new-security-law-full-scale-assault-rights){target="_blank"} — Human Rights Watch. Freedom rating: [Hong Kong: Freedom in the World 2026](https://freedomhouse.org/country/hong-kong/freedom-world/2026){target="_blank"} — Freedom House (Freedom on the Net does not assess Hong Kong separately; internet freedom is folded into this report)
[^macau]: [Prepaid card users should complete the Real Name Registration](https://www.gov.mo/en/news/123913/){target="_blank"} — Macao SAR Government. One-year ISP retention of mapping records: [Amendments to Macau's law combating cyber crime](https://www.ibanet.org/article/66791638-131e-4bac-8077-4301eb0d6fcf){target="_blank"} — International Bar Association
[^ios-tor]: iOS official recommendation of Onion Browser: [Tor Project download page](https://www.torproject.org/download/){target="_blank"} — Tor Project. The recommendation to pair with Orbot to harden against leaks: [Onion Browser Review](https://www.privacyguides.org/articles/2024/09/18/onion-browser-review/){target="_blank"} — Privacy Guides
[^android-leak]: [Any app on recent Android versions can leak certain traffic](https://mullvad.net/en/blog/any-app-on-recent-android-versions-can-leak-certain-traffic){target="_blank"} - Mullvad, 2026-05-12, and [Another way to leak traffic on Android has been discovered](https://mullvad.net/en/blog/another-way-to-leak-traffic-on-android-has-been-discovered){target="_blank"} - Mullvad, 2026-09-10. GrapheneOS has patched the first flaw.
[^mullvad-cn]: [Connecting to Mullvad VPN from restrictive locations](https://mullvad.net/en/help/connecting-to-mullvad-vpn-from-restrictive-locations){target="_blank"} - Mullvad help page, checked December 2026.
[^riseup]: [Riseup VPN](https://riseup.net/en/vpn){target="_blank"} - Riseup, checked December 2026.
[^calyx]: [CalyxOS progress update](https://calyxos.org/news/2026/05/04/calyxos-progress-update-4/){target="_blank"} - CalyxOS, 2026-05-04.
