---
title: How to choose encrypted DNS, and how to check it actually works
description: Typing 1.1.1.1 into Wi-Fi settings does not guarantee encrypted DNS — it swaps which server answers while the query may still go out in plaintext. DoH, DoT and DoQ; how to judge a resolver operator; what each platform's field accepts; which defaults silently fall back to plaintext; and how to test.
icon: material/dns
---

# :material-dns: How to choose encrypted DNS, and how to check it actually works

Filling `1.1.1.1` into the DNS field of your phone's Wi-Fi settings is, for many people, the first privacy setting they ever change. It swaps which server answers you. Whether the query is encrypted depends on what your system and that resolver both support. When they do not match up, the query still leaves your device in plaintext, and every device along the path still reads the full domain name. Private DNS on Android 9 and later defaults to automatic mode, which upgrades to encryption if the resolver supports DoT[^android-dot]. iOS 16 and macOS 13 and later can upgrade only if the resolver advertises its encrypted endpoints through DDR (Discovery of Designated Resolvers)[^ddr]; when tested in December 2026, Cloudflare and Quad9 did and Quad101 did not. DDR does not apply when the DNS address is a private IP, such as a home router's `192.168.x.x`[^ddr]. Whether an IP alone gets you encryption depends on those conditions, so it is no guarantee.

Whether you should do this at all depends on what you are solving. To stop your ISP seeing which domains you look up, encrypted DNS works, at the price of handing that record to a different company. To get around blocking, first find out which layer the blocking sits at. To become anonymous, this is the wrong tool — it does not hide your IP from anything you connect to.

This page does not walk through per-platform setup screens; those steps change with system versions and reposted instructions go stale quietly. What it gives instead is portable across platforms: what shape each field accepts, which defaults silently fall back to plaintext, and how to test once you are done.

!!! tip "No time to read it all? Start here."

    - To be sure of encryption, specify a hostname or a URL. Most platforms' ordinary DNS field only takes an IP, and an IP does not guarantee encryption. Windows 11 also takes an IP, but lets you turn on DoH separately
    - After encryption, the party seeing your queries moves from your ISP to the resolver operator. It gets smaller, not zero
    - Choosing a resolver means choosing whose logs you are comfortable being in: jurisdiction, retention, independent audit, and whether it filters
    - **"Enabled" in the UI does not mean encrypted right now**: Windows with fallback to plaintext on, Firefox mode `2` and Chrome's automatic mode all fall back to plaintext on failure, usually without telling you
    - System-level and browser-level are separate settings. Changing one leaves the other alone
    - Test after you set it. Looking at what you typed cannot detect a silent fallback

## What the path sees, and can change, without encryption

DNS queries default to plaintext on port 53. Every time your device asks "what is the IP for this domain", the home router, your ISP, and everything in between reads the full domain name. The accumulated query log alone reconstructs which sites you visited and when, regardless of whether the connections themselves were encrypted. Where domain queries sit among the rest of what you leak is covered in [what metadata is and why it matters](../basics/metadata.md).

Anyone on the path can also rewrite the answer, not just read the question. Ordinary DNS-layer blocking works exactly that way: return a wrong address for a specific domain, or claim it does not exist, and the connection simply fails. The filtering resolvers and the measurement contamination discussed below all rest on that same mechanism.

## DoH, DoT and DoQ

All three encrypt the query. What differs is the protocol wrapped around it, which directly determines whether it survives on a restricted network.

| Protocol | Spec | Carried over | What it looks like on the wire |
|---|---|---|---|
| **DoH** (DNS over HTTPS) | `RFC 8484` | HTTPS, usually port 443 | Shares a port with ordinary web traffic; a blanket port block does not catch it |
| **DoT** (DNS over TLS) | `RFC 7858` | TLS on port 853 | Dedicated port, identifiable at a glance, easy to allow or block |
| **DoQ** (DNS over QUIC) | `RFC 9250` | QUIC, UDP port 853 | Uses QUIC but on its own UDP port 853, so it can be told apart from ordinary HTTP/3 (UDP 443) by port |

DoQ was only finalised in 2022 and OS and resolver support is still thin.

DoH gets described as the censorship-resistant option, and that claim needs narrowing. What it defeats is the blanket port block, and nothing more: a DoH connection's own TLS handshake carries the resolver's hostname, so blocking by SNI or by the resolver's IP works fine. On a network that specifically targets encrypted DNS, do not count on DoH getting through.

There is also ODoH (Oblivious DoH, `RFC 9230`, still an experimental spec), aimed squarely at the problem in the next section. It puts a proxy between the two halves so that knowing *who you are* and knowing *what you asked* land on different servers; the spec's phrasing is that no single server entity is aware of both the client IP address and the content of the queries[^odoh]. Deployment is still thin, the best-known case being Apple's iCloud Private Relay, which uses ODoH for DNS queries[^private-relay], but it is the direction worth watching.

## The resolver is your new observer

Once queries are encrypted, one company receives all of them and knows who asked, what, and when.

### Jurisdiction

Who can compel the operator to hand over data or to block a domain depends on where it is incorporated and where the servers sit. There is a real test case here: Quad9 has faced several European actions demanding it block domains — the German case brought by Sony Music ran until a favourable result in December 2023, and in December 2024 Canal+ won a ruling in Paris, after which Quad9 at the time blocked the listed sites for every user, since it does not tell users apart by location[^quad9-press]. Then the sports rights holder beIN demanded blocks in France; the courts sided with beIN and fined Quad9, which stopped serving users in France on 24 November 2026. It refuses queries by IP geolocation, which it admits is imprecise and will both overblock and miss some users[^quad9-france]. Cloudflare, also facing a court order to block domains, has announced it will stop offering `1.1.1.1` in Belgium from 9 January 2027[^cf-belgium]. Being registered in Switzerland does not confer immunity from another country's court order.

### What is logged and for how long

The specifics matter more than the phrase "we don't log". Cloudflare's stated commitments for `1.1.1.1` include not selling or sharing users' personal data, not using it to target advertising, not storing the user's IP address in non-volatile storage, and deleting the relevant logs within 25 hours. The exception is randomly sampled network packets, at most 0.05% of all traffic, used solely for network troubleshooting and denial-of-service mitigation[^cf-privacy].

### Whether anyone independent checked

A claim and an audited claim differ. Cloudflare states it retained one of the top four accounting firms to audit the practice and publish a report[^cf-privacy]. Reports of that kind assess practice over a past period; they are not a continuing guarantee.

### Whether it filters

See below.

### Filtering resolvers cut both ways

A filtering resolver returns a dead address for blocked domains, says they do not exist, or redirects to a notice page: Cloudflare returns `0.0.0.0`[^cf-ip], Quad9 answers NXDOMAIN[^quad9-faq], and Quad101's terms say it redirects to a landing page[^quad101-terms]. That does stop a share of malicious domains, and for a household or small organisation it is cheap protection. It is also the same technical action as DNS-layer censorship, differing in who decides.

The blocklist and the classification method are usually unpublished, so you cannot know in advance what is covered, and a false positive usually begins as an unexplained "why won't this site load". Quad9's site does let you look up whether a given domain is blocked[^quad9-privacy]. The second cost lands on measurement: run OONI Probe behind a filtering resolver and blocked domains get recorded as anomalies that came from your own resolver rather than the network.

If you are protecting people in a household, a filtering resolver is reasonable. If the same device is also meant to tell you whether a network is being interfered with, turn it off before measuring.

<!-- 舊錨點：2026-12 小標題從四家改為三家，保留給外部連結 -->
<a id="Four-operators-checked-line-by-line"></a>

### Three operators checked line by line

Only three, because these are the ones whose addresses, encrypted endpoints and policies were checked against their own documentation. Checked `2026-12`. Mullvad used to be listed here too; it shut down its public encrypted DNS on 2 November 2026 and now sponsors Quad9 instead, so any device still set to `dns.mullvad.net`, one of its other hostnames, or a `194.242.2.x` address needs a new resolver[^mullvad].

| Service | Jurisdiction | Retention | Independent audit | Non-filtering address and endpoints | Filtering options |
|---|---|---|---|---|---|
| **Cloudflare** | United States; stops serving Belgium from 9 January 2027[^cf-belgium] | User IP not written to non-volatile storage, except in randomly sampled packets; logs deleted within 25 hours[^cf-privacy] | Yes, a top-four firm[^cf-privacy] | `1.1.1.1`, `1.0.0.1`, `2606:4700:4700::1111` | `1.1.1.2` blocks malware, `1.1.1.3` adds adult content; encrypted endpoints `security.cloudflare-dns.com`, `family.cloudflare-dns.com`; for DoH, add `/dns-query` after the hostname[^cf-families] |
| **Quad9** | Switzerland, foundation based in Zürich; has been sued in Germany and France over domain blocking[^quad9-press]; stopped serving France from November 2026[^quad9-france] | Under normal conditions does not collect or record user IP addresses; an IP is held in memory only until the reply is sent or the connection closes, and a separate policy applies to suspected attacks. The statistics it keeps may include queried domain names and counts, with the source no finer than an IPv4 /24 or IPv6 /56 prefix and its ASN[^quad9-privacy] | Not stated on the pages checked | `9.9.9.10`, `149.112.112.10`, `dns10.quad9.net`, `https://dns10.quad9.net/dns-query` | `9.9.9.9` (the headline address) blocks malware, `9.9.9.11` adds ECS[^quad9]; since 15 June 2026 every address validates DNSSEC, `9.9.9.10` included[^quad9-dnssec] |
| **Quad101** | Taiwan, operated by TWNIC | Temporary records kept up to 30 days, longer where legal obligations or incident investigations require, including source and destination IPs, queried domains and timestamps[^quad101-privacy] | Not stated on the pages checked | No non-filtering option. `101.101.101.101`, `101.102.103.104`, `2001:de4::101`, `2001:de4::102`; the site states DoH and DoT are supported but publishes no endpoint[^quad101] | Filters phishing, malware, botnet C&C, and "domains in violation of applicable law" by default[^quad101-terms] |

Two traps in that table. First, Quad9's headline `9.9.9.9` is the **filtering** one, so unfiltered means `9.9.9.10` — the opposite default to Cloudflare. Second, the ECS on `9.9.9.11` (EDNS Client Subnet) attaches a prefix of your IP address to queries sent onward to authoritative servers so a CDN can pick a closer node; the cost is that information previously known only to the resolver reaches the upstream too. In privacy terms that is a subtraction.

Quad101 is the only regionally-operated option among these three; see the regional section below. Other operators include AdGuard, NextDNS, Control D and DNS4EU — take addresses and endpoints from their own documentation, because reposted lists go stale silently. Google's `8.8.8.8` is heavily used across the region and also offers DoH (`https://dns.google/dns-query`)[^google-doh] and DoT (`dns.google`)[^google-dot]; it is absent from the table because its policies were not checked line by line this round, not because it was judged unsuitable.

## Self-hosting is not free either

Running your own recursive resolver — the kind that walks the root, TLD and authoritative servers itself, such as Unbound or Knot Resolver — genuinely means no operator receives your queries. It carries two costs, and the second is both less obvious and more serious.

Your queries now reach each authoritative server from your own IP, making you the only source on the internet sending that particular set of lookups. On a public resolver they sit inside millions of other people's.

More importantly, **the queries a recursive resolver sends outward are still overwhelmingly plaintext on port 53**. Authoritative servers largely do not support encrypted transport (in RIPE Labs' 2026 measurement, fewer than 1% of domains had authoritative servers accepting encrypted queries[^adox]), so after self-hosting your ISP can once again see the vast majority of domains you look up — the counterparty simply changed from one resolver to a whole row of authoritative servers. If your ISP is the adversary you care most about, self-hosting a recursive resolver exposes more than using one trustworthy operator's DoH.

To decide which fits, start from [building a threat model](../basics/threat-model.md). If the goal is to trust no single operator *and* keep your ISP out of it, the direction to look at is something like the ODoH design above, not self-hosted recursion.

(dnscrypt-proxy often gets mentioned alongside Unbound, but it is a local forwarding proxy: it encrypts queries and hands them to an upstream public resolver, so an operator still receives them. That is a different thing from the self-hosting discussed here. It does support ODoH and Anonymized DNS relays, which makes it a ready-made client for the split approach above[^dnscrypt-proxy].)

## What encrypted DNS does not cover

Encrypted DNS covers the query, and only the query. When you then open a TLS connection, the SNI field (Server Name Indication, which carries the destination hostname in plaintext during the handshake) still exposes the domain to anyone on the path. Even with SNI solved, the destination IP address is still in the packets.

Encrypted Client Hello (ECH) is designed for that leg, and was published as `RFC 9849` in March 2026[^ech]. It needs server-side support, it can be blocked by middleboxes, and you should not assume every connection's SNI is protected. Conversely, ECH needs the server's published configuration to work, and that configuration is usually fetched over DNS — so encrypted DNS is a prerequisite for ECH rather than an alternative to it; the spec itself says ECH needs encrypted DNS to be an effective privacy protection[^ech].

Tor Browser does not use your system DNS at all. Tor's SOCKS interface takes hostnames and resolves them inside the Tor network; the specification is explicit that if clients do their own DNS lookup, the DNS server learns which addresses the client wants to reach[^tor-socks]. Changing your system DNS for Tor's sake accomplishes nothing, because Tor Browser's traffic never touched that setting — only the other apps on the device are affected. This holds for Tor Browser specifically; Orbot's VPN mode, Tails and Whonix each resolve differently and need checking against their own documentation.

## What each platform takes, and what happens when it fails

The shape the field accepts decides whether you can specify encryption directly. Whether it falls back on failure decides whether you can trust the "on" indicator.

| Platform | What encrypted DNS takes | On failure |
|---|---|---|
| **Android Private DNS** (hostname) | A hostname, over DoT, supported from Android 9[^android][^google-dot]; from Android 11, Google and Cloudflare are on the supported list and can use DoH3 instead[^android-doh3] | Marks the network as having no internet rather than falling back to plaintext[^android-dot] |
| **Android Private DNS** (automatic) | Nothing to enter | Upgrades to encryption only when the network's resolver supports it, otherwise stays plaintext[^android-dot] |
| **iOS** | The built-in Wi-Fi DNS field takes only an IP and does not apply to cellular; it can upgrade automatically only if the resolver publishes DDR[^ddr]. Guaranteed encryption requires the operator's app or a configuration profile[^cf-ios]; Apple marks the DNSSettings profile format deprecated from iOS 27 in favour of a new declarative configuration[^apple-dns] | Depends on the app installed; an IP alone that is not upgraded stays plaintext |
| **macOS** | The network settings DNS field likewise takes an IP and can upgrade automatically only if the resolver publishes DDR[^ddr]; guaranteed encryption is handled separately[^cf-macos] | Depends on the method; an IP alone that is not upgraded stays plaintext |
| **Windows** | An IP, then turn on DoH; Windows 10 has no such setting[^win11-dns]. In Windows 11 the automatic template uses default settings or tries to discover them, while the manual template takes a DoH URL you enter yourself[^win11-dns] | With "Fallback to plaintext" on, a query that cannot go over HTTPS is sent unencrypted[^win11-dns], and Microsoft's Windows Server documentation states plainly that you get no notification[^ms-doh] |
| **Firefox** | A resolver plus a resolution mode | Mode `2` falls back to the native resolver when resolution fails; mode `3` uses encryption only[^mozilla-trr] |
| **Chrome** | Current provider or a custom provider | Automatic mode reverts to unencrypted on trouble; a custom provider does not fall back[^chrome-dns] |

**Windows 11 lets you specify encryption even with an IP**, through the DoH menu's automatic template or a template you enter; Windows 10 has no such setting. **iOS has no built-in encrypted DNS field at all**, so typing an IP into Wi-Fi settings does not guarantee encryption; it can upgrade only when that resolver publishes DDR records[^ddr] (when tested, Cloudflare and Quad9 did and Quad101 did not), and cellular is not covered in any case. **Many settings fall back silently**: Windows with fallback to plaintext on, Firefox mode `2` and Chrome's automatic mode all do, while Android's hostname mode is the unusual one that fails closed instead.

Firefox also has a mechanism by which a network can signal it to disable encrypted DNS through a particular query response; the diagnostic codes call it the canary heuristic[^firefox-trr-skip]. Enterprise networks use it, and the cost is that your browser may drop back to plaintext without your knowing. This only affects DoH that Firefox turned on for you by default; once you change the mode or provider yourself, these heuristics are disabled[^mozilla-trr].

## How to check you got it right

### Look at the shape of what you entered

Check the table above: does your field take a hostname, a URL, or an IP? A hostname or URL specifies encryption directly; an IP alone does not guarantee it. On Windows 11, what matters is whether DoH is on and fallback to plaintext is off.

### Look at which layer you changed

System and browser settings are independent — a browser with DoH on leaves every other app on the system resolver. The home router and DHCP are a third layer, and putting `9.9.9.9` into a router usually gives no encryption for the queries it forwards, because most consumer routers will not do DoT or DoH on your behalf and the LAN hop to the router was never encrypted anyway. Covering a whole home or office means confirming that the device itself supports an encrypted upstream.

### Test it once

The first two checks tell you what you typed; they cannot catch a silent fallback, a browser running its own resolver, or an app with one hardcoded. Cloudflare and Quad9 both offer a check, and each can confirm encryption only for its own service. Cloudflare's [one.one.one.one/help](https://one.one.one.one/help){target="_blank"} shows whether you are using `1.1.1.1` and whether over DoH or DoT. Quad9's [on.quad9.net](https://on.quad9.net/){target="_blank"} only answers whether you are using Quad9; for encryption, look up the TXT record `proto.on.quad9.net`, for example with `Resolve-DnsName -Type TXT proto.on.quad9.net` in Windows PowerShell, where `doh` means DoH[^quad9-win11]. The reported resolver and encryption status should match the operator you configured. Test once in your everyday browser and once outside it, since the two can differ.

## When it breaks

### Enterprise and campus networks

Internal domains only resolve against internal DNS, so sending queries outside makes internal resources vanish. Most operating systems allow disabling encrypted DNS per network or routing specific domains to an internal resolver; at organisational scale the right answer is conditional forwarding or split-horizon resolution, not telling everyone to switch it off.

### Captive portals

Hotel and airport Wi-Fi that requires a login page relies on the network blocking outbound traffic before you authenticate, so encrypted DNS cannot resolve and the login page never appears. Most operating systems now detect and handle this. If you do have to turn it off manually, remember two things: while it is off your queries are fully readable to that network, so avoid anything sensitive during that window, and confirm you turned it back on the moment you are through — this step is easy to forget.

### Encrypted DNS blocked outright

DoT's port 853 is trivially blocked. DoH is harder to block by port, but a network operator can still block a specific resolver's IPs and domains.

## Regional context on measurement in the Asia-Pacific

Across the region the common reasons for changing DNS are speed and reachability — some domain does not resolve on the ISP's resolver. That second motive depends on which layer the blocking sits at: DNS-layer blocking is defeated by changing resolver, blocking at the IP or SNI layer is not, whoever answers you.

It is also worth knowing what you give up. In Taiwan, Chunghwa Telecom's HiNet content filter (an opt-in subscription; its own FAQ says it stops filtering once you switch to a non-HiNet DNS[^hinet-filter]) and the blocking that TWNIC coordinates among providers through DNS RPZ, on orders issued under laws such as Article 42 of the Fraud Crime Hazard Prevention Act[^fraud-law][^twnic-rpz] both operate at the DNS layer. Moving to an overseas resolver disables both, so you lose the blocking of fraud domains and unsuitable content they provided. You also escape their mistakes: on 23 December 2026, many sites that rely on CloudFront became unreachable together (see [Taiwan's blocking page](../basics/network-censorship.md)). You gain queries your ISP cannot see only if you also use encryption. For a household with children or older relatives that trade needs weighing, and a filtering resolver is one middle path.

For anyone who wants a public resolver run by a Taiwanese institution, there is TWNIC's Quad101, at `101.101.101.101` and `101.102.103.104`, with DNSSEC validation enabled[^quad101]. Switching to Quad101 does not help you avoid those mistakes, because its terms say it blocks domains that law enforcement or the competent authorities identify[^quad101-terms]. When we tested a blocked domain on 28 December 2026, Quad101 returned the address of the blocking notice page and Cloudflare returned the normal one.

Run Quad101 past the four criteria above and a few more things stand out.

It has no non-filtering variant, and the published scope covers phishing, malware and botnet C&C plus a fourth category, "domains in violation of applicable law"[^quad101-terms]. That last one is considerably broader than the other three and the list itself is unpublished, so you cannot know in advance what it covers. If the device is also meant to tell you whether a network is being interfered with, or to run OONI Probe, that property changes the results directly.

Retention also runs longer than the overseas two: the stated policy is to keep only minimal query data, with temporary records held up to 30 days (longer where legal obligations or incident investigations require) covering source and destination IPs, ports, query types, domain names, timestamps and response data, while what is kept long-term is a sample stripped of personal information[^quad101-privacy]. Set against Cloudflare's commitment to delete within 25 hours for `1.1.1.1`, that is the gap.

The encrypted endpoints are not listed on its site, which states DoH and DoT are supported without giving a hostname or a URL[^quad101-terms]. By this page's own logic, entering only the IP `101.101.101.101` does not guarantee encryption. Tested in December 2026, it publishes no DDR records, so Apple systems will not upgrade automatically and the queries stay in plaintext. Android's automatic Private DNS mode upgrades if the resolver supports DoT[^android-dot]. The same tests found working DoH and DoT endpoints, but the current site does not list them, so they are not listed here either; check with TWNIC before relying on encryption.

Choosing Quad101 means leaving the records with a Taiwanese institution; its site says it also runs service nodes overseas[^quad101] and does not promise the data stays in Taiwan. The price is accepting a filtering set that includes legal compliance and a longer retention window than the overseas two. There is no single right answer to that trade, but it is not the same kind of product as the other two in the table, and it is worth knowing where the difference sits before choosing.

If you run OONI Probe, this matters for the data. Under the `ts-017` specification, Web Connectivity resolves the domain with the system resolver, then compares against a test helper, counting it consistent only when addresses or ASNs line up[^ooni-wc].

Any third-party resolver on the device skews the result, in two different directions. A filtering resolver makes blocked domains resolve to `0.0.0.0` or a notice page's address, or come back as nonexistent, so the measurement reads as local interference — a false positive, which at least someone will investigate. A non-filtering overseas encrypted resolver is worse: it bypasses the ISP's DNS-layer blocking that is actually there, the measurement may look clean, and what was missed is hard to notice. So when measuring, use the resolver handed out by that network's DHCP and turn off every third-party encrypted DNS, filtering or not.

Three easy misses: Android's Private DNS is a system-wide setting that applies across Wi-Fi and cellular alike. A Pi-hole or AdGuard Home at home filters resolution even though nothing is configured on the device. A clean laptop says nothing about the phone.

## The checklist to take away

Run these three after setting up; all three have to answer cleanly.

1. Does the field I filled take a hostname or URL? (An IP alone does not guarantee encryption; on Windows 11, check that DoH is on and fallback to plaintext is off)
2. Have I checked all three layers: system, browser, router?
3. Does the check page report the resolver and encryption status I configured?

Before running OONI Probe, run them in reverse: turn off every third-party resolver, on the phone as well as the laptop, and confirm nothing at the router is filtering.

## FAQ

??? question "Is my ISP's resolver the worst option?"

    Not necessarily. Your ISP already sees every destination IP you connect to, so changing DNS does not stop it knowing where you went. With encrypted DNS, what it loses is the DNS queries; the SNI on most connections still carries the domain name. Moving to an overseas resolver adds a party that previously saw nothing about you. Which is better depends on who you would rather not be legible to.

??? question "What happens if I run encrypted DNS and a VPN together?"

    Usually the VPN wins. Most VPN clients take over the device's DNS and send queries down the tunnel to their own resolver, so the encrypted DNS you configured may not take effect at all. That is not necessarily bad — the queries are inside the tunnel — but the party you are trusting becomes the VPN provider. The exceptions are a browser's own DoH and Android's Private DNS, which can bypass the VPN's DNS, in which case the operator you configured separately still sees the queries. Mullvad's Android guide says to turn both off if you want to use the DNS settings in its app[^mullvad-android]. To find out what is actually happening, load one of the check pages above with the VPN on and see who it reports. The trade-offs are in [VPN: risks and how to choose](./vpn-guide.md).

??? question "Will it be slower?"

    Encryption adds a handshake, so the first query is usually slower and subsequent ones reuse the connection. What you actually feel depends more on how far that resolver sits from you on this particular line, and an overseas operator is not automatically faster than your ISP. Measuring it yourself beats reading benchmarks; the same line varies by time of day.

??? question "How should an organisation deploy this?"

    Decide the layer first. Per-device is the most reliable and the most work, though mobile device management (MDM) can push the settings for you; Apple's DNSSettings profile, when installed from an MDM, applies only to managed Wi-Fi networks[^apple-dns]. The router is the least work, provided that device supports an encrypted upstream — otherwise the leg that matters stays plaintext. You also need a plan for internal domains, where conditional forwarding or split-horizon resolution is the right answer. Think about failover too: adding a second operator means splitting your queries between two companies, which discounts whatever privacy commitment you chose the first one for.

??? question "Why are these resolvers free?"

    The positions differ. Cloudflare is an infrastructure company that gets network performance measurement out of it, and gives APNIC limited access to query anonymised logs under a research agreement[^cf-privacy]. Quad9 is a Swiss non-profit foundation funded by donations and sponsorship, and it sometimes licenses aggregate data without personal information for a fee[^quad9-privacy]. Mullvad, whose business is a paid VPN, used to offer a free public resolver too; it shut that down in November 2026 and funds Quad9 instead. Read the retention policy and the funding model rather than judging by price.

??? question "Is DNSSEC the same thing as encrypted DNS?"

    No. Encrypted DNS keeps the query from being read in transit; DNSSEC uses signatures to prove the answer was not tampered with. Two caveats: validation normally happens at the resolver, so what reaches your device is a "validated" flag, and without encrypted transport that flag can itself be forged by someone on the path. DNSSEC also only protects signed domains, and plenty of common domains are unsigned (APNIC counted about 9.4% of the top million domains validly signed in 2024[^apnic-dnssec]), so for those it does nothing at all.

## :material-chat-question: Related reading

<div class="grid cards" markdown>

- [:material-incognito-off: Networks mistaken for anonymity](../basics/mistaken-for-anonymity.md)
- [:material-file-tree: What metadata is and why it matters](../basics/metadata.md)
- [:material-vpn: VPN: risks and how to choose](./vpn-guide.md)
- [:material-chat-question: Building a threat model](../basics/threat-model.md)

</div>

## :fontawesome-solid-diagram-project: Get involved

<div class="grid cards" markdown>

- [:material-access-point-network: What is OONI?](https://anoni.net/en/projects/asn-coverage/what-is-ooni/){target="_blank"}
- [:material-help-network: OONI Run v2 for regional measurement](https://anoni.net/en/projects/asn-coverage/ooni-run-v2/){target="_blank"}
- [:material-chart-bar: Tor Relay Watch](https://anoni.net/en/projects/pulse/){target="_blank"}
- [:material-snowflake: Tor Snowflake](https://anoni.net/en/join/tor-snowflake/){target="_blank"}

</div>

[^cf-ip]: [1.1.1.1 IP addresses](https://developers.cloudflare.com/1.1.1.1/ip-addresses/){target="_blank"} and [1.1.1.1 Setup](https://developers.cloudflare.com/1.1.1.1/setup/){target="_blank"} - Cloudflare developer docs; the `0.0.0.0` behaviour is described in the latter.
[^cf-families]: [1.1.1.1 Setup](https://developers.cloudflare.com/1.1.1.1/setup/){target="_blank"} - Cloudflare developer docs; the for Families DoH and DoT endpoints are on this page.
[^cf-privacy]: [1.1.1.1 Public DNS Resolver privacy](https://developers.cloudflare.com/1.1.1.1/privacy/public-dns-resolver/){target="_blank"} - Cloudflare developer docs.
[^cf-belgium]: [Cloudflare's forced withdrawal of 1.1.1.1 from Belgium](https://blog.cloudflare.com/1111-withdrawal-from-belgium/){target="_blank"} - Cloudflare blog (2026-12-10), covering the withdrawal date and the court order.
[^cf-ios]: [Set up 1.1.1.1 on iOS](https://developers.cloudflare.com/1.1.1.1/setup/ios/){target="_blank"} - Cloudflare developer docs; the manual method offers IP addresses only, and encryption requires the app.
[^cf-macos]: [Set up 1.1.1.1 on macOS](https://developers.cloudflare.com/1.1.1.1/setup/macos/){target="_blank"} - Cloudflare developer docs.
[^quad9]: [Service Addresses and Features](https://quad9.net/service/service-addresses-and-features/){target="_blank"} - Quad9.
[^quad9-press]: [Quad9 Faces New DNS Censorship Legal Challenge in France from Canal+](https://quad9.net/news/press/quad9-faces-new-dns-censorship-legal-challenge-in-france-from-canal/){target="_blank"} - Quad9 press release (2024-12-10); the favourable Sony Music result of December 2023, the Paris ruling and the global block are all described here.
[^quad9-privacy]: [Data and Privacy Policy](https://quad9.net/privacy/policy/){target="_blank"} - Quad9 (version 1.1, published 2026-06-24); IP address handling is in sections 1.0 and 2.1.
[^quad9-dnssec]: [Quad9 Enables DNSSEC on All Service Endpoints](https://quad9.net/news/blog/quad9-enables-dnssec-on-all-service-endpoints/){target="_blank"} - Quad9 blog (2026-04-09); DNSSEC validation on `9.9.9.10` from 2026-06-15 is described here.
[^mullvad]: [Shutting down our public encrypted DNS servers and sponsoring Quad9 instead](https://mullvad.net/en/blog/2026/9/3/shutting-down-our-public-encrypted-dns-servers-and-sponsoring-quad9-instead/){target="_blank"} - Mullvad blog (2026-09-03); the shutdown date and the move to Quad9 are on this page.
[^android]: [Manage advanced network settings on your Android phone](https://support.google.com/android/answer/9654714){target="_blank"} - Google Support.
[^android-dot]: [DNS over TLS support in Android P](https://android-developers.googleblog.com/2018/04/dns-over-tls-support-in-android-p.html){target="_blank"} - Android Developers Blog; the difference between automatic upgrade and a specified hostname is described here.
[^google-dot]: [DNS-over-TLS](https://developers.google.com/speed/public-dns/docs/dns-over-tls){target="_blank"} - Google Public DNS docs; Android 9 and later DoT support is noted here.
[^ms-doh]: [Secure DNS Client over HTTPS (DoH)](https://learn.microsoft.com/en-us/windows-server/networking/dns/doh-client-support){target="_blank"} - Microsoft Learn (Windows Server 2022 documentation); the known-DoH-server list, the three encryption settings and the lack of notification are described here.
[^mozilla-trr]: [DNS over HTTPS (Trusted Recursive Resolver)](https://source.firefox.dev/docs/networking/dns/dns-over-https-trr.html){target="_blank"} - Firefox source docs; modes `2` and `3` are defined here.
[^firefox-trr-skip]: [TRR Skip Reasons](https://source.firefox.dev/docs/networking/dns/trr-skip-reasons.html){target="_blank"} - Firefox source docs; the canary heuristic diagnostic code appears here.
[^chrome-dns]: [Use secure DNS in Chrome](https://support.google.com/chrome/answer/10468685){target="_blank"} - Google Chrome Help; the fallback difference between automatic mode and a custom provider is described here.
[^tor-socks]: [SOCKS extensions](https://spec.torproject.org/socks-extensions.html){target="_blank"} - Tor specifications.
[^odoh]: [RFC 9230: Oblivious DNS over HTTPS](https://www.rfc-editor.org/rfc/rfc9230.html){target="_blank"} - IETF.
[^quad101]: [Quad101](https://101.101.101.101/){target="_blank"} - TWNIC's public DNS service.
[^quad101-terms]: [Quad101 terms of service](https://101.101.101.101/ann1.html){target="_blank"} - TWNIC; the four filtering categories are enumerated here.
[^quad101-privacy]: [Quad101 privacy policy](https://101.101.101.101/ann2.html){target="_blank"} - TWNIC; retention periods and DNSSEC validation are described here.
[^ooni-wc]: [ts-017-web-connectivity](https://github.com/ooni/spec/blob/master/nettests/ts-017-web-connectivity.md){target="_blank"} - OONI test specification.
[^ddr]: [RFC 9462: Discovery of Designated Resolvers](https://www.rfc-editor.org/rfc/rfc9462.html){target="_blank"} - IETF, and [Improve DNS security for apps and servers](https://developer.apple.com/videos/play/wwdc2022/10079/){target="_blank"} - Apple WWDC22; automatic encrypted DNS in iOS 16 and macOS Ventura is described in the latter.
[^private-relay]: [iCloud Private Relay Overview](https://www.apple.com/icloud/docs/iCloud_Private_Relay_Overview_Dec2021.pdf){target="_blank"} - Apple (December 2021); the use of ODoH for DNS queries is described here.
[^quad9-france]: [Quad9 Service Deactivation in France](https://quad9.net/news/blog/quad9-service-deactivation-in-france/){target="_blank"} - Quad9 blog (2026-11-24); beIN's demands, the fines and the shutdown are described here.
[^quad9-faq]: [FAQs](https://docs.quad9.net/FAQs/){target="_blank"} - Quad9 documentation; NXDOMAIN for blocked domains is described here.
[^quad9-win11]: [Windows 11 (Encrypted)](https://docs.quad9.net/Setup_Guides/Windows/Windows_11_%28Encrypted%29/){target="_blank"} - Quad9 documentation; the `proto.on.quad9.net` check is described here.
[^google-doh]: [DNS-over-HTTPS (DoH)](https://developers.google.com/speed/public-dns/docs/doh){target="_blank"} - Google Public DNS docs.
[^adox]: [ADoX Deployment in the Wild](https://labs.ripe.net/author/yevheniya-nosyk/adox-deployment-in-the-wild/){target="_blank"} - RIPE Labs (2026-04-24); the share of domains with encrypted authoritative transport is reported here.
[^dnscrypt-proxy]: [dnscrypt-proxy](https://github.com/DNSCrypt/dnscrypt-proxy){target="_blank"} - GitHub; ODoH and Anonymized DNS support are listed in the README.
[^ech]: [RFC 9849: TLS Encrypted Client Hello](https://www.rfc-editor.org/rfc/rfc9849.html){target="_blank"} - IETF (March 2026).
[^android-doh3]: [DNS-over-HTTP/3 in Android](https://security.googleblog.com/2022/07/dns-over-http3-in-android.html){target="_blank"} - Google Security Blog (July 2022).
[^apple-dns]: [DNSSettings](https://developer.apple.com/documentation/devicemanagement/dnssettings){target="_blank"} - Apple developer documentation; deprecation from iOS 27 in favour of `com.apple.configuration.network.dns-settings` is noted here.
[^win11-dns]: [Essential network settings and tasks in Windows](https://support.microsoft.com/en-us/windows/experience/connectivity-networking/essential-network-settings-and-tasks-in-windows){target="_blank"} - Microsoft Support; the Windows 11 automatic and manual templates, the fallback switch, and the note that Windows 10 lacks the setting are all here.
[^hinet-filter]: [FAQ (in Chinese)](https://familycare.hinet.net/faq){target="_blank"} - Chunghwa Telecom content filter; the statement that it cannot filter on a non-HiNet DNS is here.
[^fraud-law]: [Fraud Crime Hazard Prevention Act, Article 42 (in Chinese)](https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0080226&flno=42){target="_blank"} - Laws & Regulations Database of Taiwan.
[^twnic-rpz]: [TWNIC activates DNS RPZ blocking under a lawful order (in Chinese)](https://twnic.tw/blog/contents.php?id=69){target="_blank"} - TWNIC (2025-12-04).
[^mullvad-android]: [Using Mullvad VPN on Android](https://mullvad.net/en/help/using-mullvad-vpn-on-android){target="_blank"} - Mullvad help; the advice to turn off Private DNS and the browser's secure DNS is here.
[^apnic-dnssec]: [Calling time on DNSSEC?](https://blog.apnic.net/2024/05/28/calling-time-on-dnssec/){target="_blank"} - APNIC Blog (2024-05-28); the 9.4% figure for the top million domains is here.
