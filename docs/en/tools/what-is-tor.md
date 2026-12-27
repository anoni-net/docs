---
title: What Is Tor?
description: Tor is a free anonymity network that hides your IP address, and most people reach it through Tor Browser. What Tor means and how it works, how it differs from Tor Browser, the dark web, and a VPN, what the risks are, and when not to use it.
icon: simple/torproject
---

# :simple-torproject: What Is Tor?

[Tor](https://www.torproject.org/){target="_blank"} (onion routing network) is a free, open source anonymity network that hides your IP address, the number that tells a website where a connection comes from. Most people reach it through a browser called Tor Browser. The connection passes through three nodes, servers run by volunteers and organizations around the world, before it gets to the website. The site receives the address of the last node. Your internet provider knows that you are using Tor, but not which site you are visiting.

The name was short for The Onion Routing and comes from a project at the U.S. Naval Research Laboratory[^tor-name]. Data travels wrapped in layers of encryption, like the layers of an onion.

<figure markdown="span">
    <a target="_blank"
       href="../../assets/images/tor_diagram.original.webp">
        <img src="../../assets/images/tor_diagram.original.webp"
            alt="How a Tor circuit works"
            title="How a Tor circuit works"
        >
    </a>
    <figcaption>How a Tor circuit works</figcaption>
</figure>

## First questions about Tor

### Tor and Tor Browser

Tor is the network, and Tor Browser is the browser that connects to it. It is based on Firefox, with added protection against tracking and browser fingerprinting (recognizing a browser by traits such as screen size and fonts), and it keeps no browsing history by default[^tor-browser]. If all you want is to read websites anonymously, installing Tor Browser is enough, with no separate Tor setup.

### Tor and the dark web

The dark web usually means `.onion` sites, which open only through Tor. Most people use Tor for ordinary websites. A study of data from late 2018 to August 2019 estimated that about 6.7% of users connected to `.onion` sites on an average day[^onion-share]. These sites have everyday uses too. This site has an `.onion` version, so you can read it in Tor Browser without leaving the Tor network.

### Tor and VPNs

A VPN concentrates your traffic at one trusted provider. You trust that provider not to log and not to hand data over, and the provider is a single point. Tor distributes the trust: no node sees the full path, so anonymity does not require trusting any one of them. For the fuller comparison and how to choose, read [what is an anonymity network](https://anoni.net/en/about/anonymity-network/){target="_blank"} and [how to build a threat model](../basics/threat-model.md). For the specific risks of a VPN, how to pick one worth trusting, and when a VPN suffices without reaching for Tor, see [VPN: risks and how to choose](./vpn-guide.md).

### Risks and legality

Tor is lawful in Taiwan. Mainland China blocks public Tor nodes, and using Tor there carries legal risk, so read [the risks of circumvention](../basics/network-censorship.md#Risks-of-circumvention) before you go. The [regional notes below](#What-this-looks-like-across-the-region) cover Hong Kong, Singapore, and Malaysia.

Most other risks come from how Tor is used, such as downloading a fake Tor Browser, opening documents you downloaded over Tor, or logging in to an account tied to your identity (see [things to keep in mind with Tor Browser](#Things-to-keep-in-mind-with-Tor-Browser)). Administrators of company and school networks can tell that you are using Tor, and their rules may not allow it.

## How onion routing works

For each request, the Tor client picks a random path through three nodes. The data is encrypted in the innermost layer first, then the middle, then the outer. Each node it passes peels off one layer, like an onion, and only at the exit node does the original connection become visible.

The design point is that **each node only sees one hop in each direction**:

- The **guard relay** knows your real IP address and sees only that you want to reach the next Tor node. It does not know your final destination.
- The **middle relay** knows nothing. Tor nodes sit on both sides of it, and it cannot even see your IP address.
- The **exit relay** sees the site you are reaching, and the source IP it sees is the middle relay, not you.

Identifying you requires putting all three segments together, which means controlling the guard and the exit at the same time and running timing analysis. The Tor network has more than 8,000 nodes spread across countries and operators, including universities, non-profits, hosting companies, and individual volunteers. The cost of that attack is itself where Tor's security comes from. Current node counts are on [Tor Metrics](https://metrics.torproject.org/networksize.html){target="_blank"}.

<figure markdown="span">
    <a target="_blank"
       href="../../assets/images/tor_relays.svg">
        <img src="../../assets/images/tor_relays.svg"
            alt="Types of Tor relay"
            title="Types of Tor relay"
        >
    </a>
    <figcaption>Types of Tor relay</figcaption>
</figure>

## Relays and bridges

Tor nodes come in two kinds: public relays and unlisted bridges.

The relay list is public, and that is deliberate. Anyone can verify which nodes are on the network, who runs them, and for how long. Being publicly auditable is a layer of trust that a private anonymity network, such as a commercial VPN, does not offer.

A public list is also a blocking target. In heavily censored environments, local ISPs block the IP addresses of all public Tor relays outright. For people in those places, the community designed **bridges**: nodes whose addresses are not published, distributed through the official website, email, and messaging channels to people who need them.

Bridges combine with **pluggable transports** to disguise the traffic itself:

- **obfs4** makes Tor traffic look like random noise, defeating direct signature matching by deep packet inspection
- **meek** wraps traffic to look like an HTTPS connection to a large CDN. Google, Amazon, and Azure were used in earlier years until they shut down domain fronting. The censor's choice becomes blocking everything or allowing it
- **[Snowflake](./tor-browser-advanced.md#Bridges-for-where-Tor-is-blocked)** wraps traffic as WebRTC, the protocol video calls use, with volunteers' browser tabs around the world serving as temporary bridges

### What this looks like across the region

- **Mainland China**: public relays are blocked, so a direct connection generally fails. Bridges with obfs4, Snowflake, or WebTunnel are the working configurations, and which one works shifts over time as detection changes
- **Taiwan**: no bridge needed, since public relays connect directly. Opening a [Snowflake browser tab](https://anoni.net/en/join/tor-snowflake/){target="_blank"} to serve as a bridge for people in censored regions is the lowest-effort contribution to networked freedom available
- **Hong Kong**: connections are technically unfiltered and running Snowflake is feasible, though anyone considering it should weigh the national security monitoring environment first. The note for Hong Kong readers on [Tor Snowflake](https://anoni.net/en/join/tor-snowflake/){target="_blank"} covers this
- **Singapore and Malaysia**: Tor is reachable, and the questions that matter are about what is linked to a verified identity rather than about whether the connection works

## What Tor is good for, and what it is not

Tor is not a general-purpose anonymity switch. Used in the wrong situation, it costs performance without delivering the protection you assumed. Align expectations against [how to build a threat model](../basics/threat-model.md) first.

**Good for**:

- Reading and researching sensitive subjects (health, sexuality, politics, financial trouble) without the browsing being collected by ad networks or your ISP
- Cross-border access and getting around regional blocking, including geo-restricted content
- First contact with journalists, whistleblowers, or cross-border collaborators, alongside [onion services](./tor-browser-advanced.md) or [OnionShare](./onionshare.md)
- A single task that needs to be cut off from you completely, which works best combined with [Tails](./what-is-tails.md)

**Not good for**:

- Logging into services already bound to your identity (online banking, your main email, government services). Tor does not make you more anonymous there, and it may trigger fraud controls and additional verification
- Financial services requiring a local IP address, which many banks and government services enforce
- High-bandwidth real-time applications (4K video, gaming, video calls). Layered encryption over multiple hops makes the latency obvious
- Peer-to-peer file sharing such as BitTorrent. Exit bandwidth is limited, this traffic damages capacity for everyone else, and it readily exposes your real IP anyway
- The expectation that routing everything through Tor makes everything safer. Tor addresses anonymity at the connection layer, which is a different problem from browser fingerprinting, logged-in identity, and file [metadata](../basics/metadata.md)

## Things to keep in mind with Tor Browser

Perfect anonymity is generally out of reach, and knowing Tor's limits avoids most surprises[^ssd-tor]:

- **Only browsing inside Tor Browser is anonymized**: other browsers and apps on the same computer still connect directly
- **Downloaded documents**: files downloaded over Tor can contain internet-connected resources that load when you open them outside Tor, revealing your IP address. Be especially careful while Tor Browser is running
- **Logging in and filling in forms**: a site can identify you, and may know you use Tor, once you log in or enter identifying details
- **Others can see that you use Tor**: anyone who can watch your network traffic cannot see where you go, but can see that you use Tor. Use a bridge if that matters (see [Tor Browser advanced settings](./tor-browser-advanced.md))
- **Do not add extensions**: Tor Browser already ships privacy protections, so ad or tracker blockers are unnecessary and extra extensions can make you stand out

Download Tor Browser only from the [official site](https://www.torproject.org/download/){target="_blank"}, checking the address if you found it through a search engine, and stop if you are asked to accept a different HTTPS certificate. If you are unsure whether a download is genuine, [verify Tor Browser's signature](https://support.torproject.org/tbb/how-to-verify-signature/){target="_blank"}[^ssd-tor]. For phones, see [Tor on a phone](./tor-browser-mobile.md).

This section is adapted from EFF Surveillance Self-Defense's [How to: Use Tor](https://ssd.eff.org/module/how-to-use-tor){target="_blank"} (last reviewed 2025-01-28, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/){target="_blank"}). anoni.net is responsible for any differences from the original, and this section does not represent EFF's views.

## Common questions

??? question "Is Tor or a VPN more anonymous?"

    Tor. A VPN concentrates trust in one provider: a claim not to log is not the same as an inability to log, and the provider is exposed the moment it receives a legal demand. Tor distributes trust across three independent nodes, where no single party knows both your real IP address and your destination, so no party has to be assumed honest. A VPN's advantages are speed and compatibility, including geo-unblocking and streaming. Tor's advantage is that it is structurally trust-free.

??? question "Can't the exit node see my traffic in the clear?"

    Yes, which is why Tor has to be used with HTTPS. The exit node sees the destination site and any unencrypted content, and does not see your real IP address. With HTTPS, the exit node sees only that someone connected to `example.com`, not what was transferred. Tor Browser ships HTTPS-Only mode and warns on sites without it.

??? question "Is it safe to use Tor for my email account?"

    Technically fine, and worth thinking through. Logging into an existing account means the provider sees that account arriving from a Tor exit node, which may trigger fraud controls and additional verification. The connection is secure, and the provider already knows who you are. For anonymous mail, consider [Proton Mail's onion site](https://proton.me/tor){target="_blank"} or [Tuta](https://tuta.com/){target="_blank"}, with a separate account registered over Tor from the start.

??? question "Can my ISP see that I am using Tor?"

    Without a bridge, yes. Your ISP sees your IP address connecting to the IP address of a public Tor guard node, which is on a public list, so it knows you are using Tor while not seeing what you reach afterwards. That technical visibility is the same everywhere. Whether being seen using Tor has consequences depends on where you are. In Taiwan, Tor is lawful and carries no practical pressure. In Hong Kong, monitoring and chilling effects rose after the 2020 National Security Law, and while using Tor is not unlawful, journalists and activists observed doing so may attract additional attention. Work it through with [how to build a threat model](../basics/threat-model.md) and the Hong Kong section of [VPN: risks and how to choose](./vpn-guide.md). If that layer of exposure matters to you, a bridge with pluggable transports hides it.

??? question "Why is Tor so slow?"

    Three layers of encryption, three hops, and limited exit bandwidth are structural and will not improve dramatically. Two adjustments help the experience: use [New Tor Circuit for this Site](./tor-browser-advanced.md#New-Identity-and-New-Circuit) when a site is especially slow to get a fresh path (Tor picks new middle and exit relays at random, and Tor Browser has no option to choose the exit region), and avoid high-bandwidth content, since streaming in 8K is not what Tor is designed for. A new circuit keeps the same guard relay, so it won't help when the slowdown is at the entry. Bandwidth in Taiwan is plentiful, which is part of why the community works on [getting Tor relays onto campuses](https://anoni.net/en/join/relay-on-campus/){target="_blank"}, so local capacity becomes part of the global network.

??? question "Has Tor ever been broken?"

    Nothing is absolutely secure. Known attack surfaces include timing correlation by an adversary controlling both guard and exit (studied academically, requiring very large scale), browser fingerprinting (hardened in Tor Browser, not eliminated), and user error, where logging into an identity-bound account inside Tor defeats the whole thing. For most connection-layer anonymity needs Tor is the widely adopted tool, and whether it is sufficient still depends on your own threat model. [How to build a threat model](../basics/threat-model.md) is where that discussion starts.

## Next steps

Downloading Tor Browser is the starting point. The [official download page](https://www.torproject.org/download/){target="_blank"} covers Windows, macOS, Linux, and Android. On iOS, platform restrictions mean the Tor Project recommends Onion Browser, but read about the [iOS IP leak](./tor-browser-mobile.md#iOS-means-Onion-Browser) before any sensitive browsing. Once installed, read [Tor Browser advanced settings](./tor-browser-advanced.md) for bridges, security levels, and isolation, then [Tor Snowflake](https://anoni.net/en/join/tor-snowflake/){target="_blank"} to learn how to contribute a bridge from one browser tab.

If you want to go further, [how to run a Tor relay](https://anoni.net/en/join/setup-tor-relay/){target="_blank"} and [Tor relays on campus](https://anoni.net/en/join/relay-on-campus/){target="_blank"} connect local bandwidth to the global network.

## :material-chat-question: Related concepts

<div class="grid cards" markdown>

- [:material-chat-question: How to build a threat model](../basics/threat-model.md)
- [:material-chat-question: Anonymity and privacy are not the same thing](../basics/anonymity-vs-privacy.md)
- [:material-chat-question: What is an anonymity network](https://anoni.net/en/about/anonymity-network/){target="_blank"}

</div>

## :fontawesome-solid-diagram-project: Tracks you can join

<div class="grid cards" markdown>

- [:material-snowflake: Run a Tor Snowflake bridge](https://anoni.net/en/join/tor-snowflake/){target="_blank"}
- [:material-school-outline: Tor relays on campus](https://anoni.net/en/join/relay-on-campus/){target="_blank"}
- [:material-server-network: Tor Relay Setup Guide](https://anoni.net/en/join/setup-tor-relay/){target="_blank"}

</div>

[^tor-name]: [History](https://www.torproject.org/about/history/){target="_blank"} - Tor Project. For the spelling, see [Why is it called Tor?](https://support.torproject.org/about/why-is-it-called-tor/){target="_blank"}
[^tor-browser]: [About Tor Browser](https://support.torproject.org/tor-browser/getting-started/about-tor-browser/){target="_blank"} - Tor Project Support.
[^onion-share]: [The potential harms of the Tor anonymity network cluster disproportionately in free countries](https://pmc.ncbi.nlm.nih.gov/articles/PMC7749358/){target="_blank"} - Jardine, Lindner, Owenson, PNAS 2020. The figure averages daily shares by country, estimated from about 1% of entry nodes, and leaves out people using bridges.
[^ssd-tor]: [How to: Use Tor](https://ssd.eff.org/module/how-to-use-tor){target="_blank"} - EFF Surveillance Self-Defense, last reviewed 2025-01-28.
