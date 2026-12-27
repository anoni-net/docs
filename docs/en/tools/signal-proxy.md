---
title: Signal Proxy
description: Signal is blocked in Iran, China, and Russia. A proxy routes local users back to the service. How it works, how users apply one, and what the operator can see.
icon: material/transit-connection-variant
---
# :material-transit-connection-variant: Signal Proxy

A Signal Proxy is a relay host that sits in a place without blocking. A user in a censored region enters it into the Signal app, the app's connection goes to that host first, and the host passes it on to Signal's real servers. On the local network, this connection looks much like a visit to an ordinary HTTPS website, but the ISP may still be able to tell that you use Signal. See [What to know before using one](#What-to-know-before-using-one).

This page is for people who need a proxy to connect. If you want to run one for people in censored regions, the requirements, steps and risk assessment are in the [Signal Proxy setup guide](https://anoni.net/en/join/setup-signal-proxy/){target="_blank"} on the community site.

## Why Signal stops working in some places

Signal's server addresses are fixed, which makes it straightforward to block. The usual methods are dropping Signal's domains from DNS responses, blacklisting the server IPs, or reading the SNI field during the TLS handshake to identify the destination and cutting the connection. From the app's side, it just sits on "connecting" and messages never send.

Known blocking milestones:

- **Iran** — blocked at scale from February 2021. Signal responded by [asking the community to run proxies](https://signal.org/blog/help-iran-reconnect/){target="_blank"}.
- **China** — needs a proxy or other circumvention since March 2021. In April 2024 the app was also pulled from the China App Store at the regulator's request.
- **Russia** — restricted by the regulator from August 2024.

A proxy addresses the connection, nothing else. Registration needs an SMS code that travels over the mobile network, which a proxy cannot help with. The main case is someone who already has an account and needs to reach the service again from a censored network.

## How it works

Signal's approach is a TLS proxy, and it differs from an ordinary HTTP proxy in one important way. Connecting through a standard HTTP proxy starts with a plaintext `CONNECT` request naming the destination, which tells any censorship system watching that a proxy is in use. Signal TLS Proxy has no such step: the whole connection is encrypted HTTPS from the first packet, and every proxy carries a valid TLS certificate, so on the wire it is hard to tell apart from ordinary web browsing.

The server side only forwards traffic to Signal's servers, and non-Signal traffic is rejected. This is not a general-purpose circumvention proxy — you cannot use it to reach other blocked sites.

End-to-end encryption is untouched throughout. Messages are encrypted on your device and decrypted on your contact's device; what passes through the proxy is TLS traffic it cannot read.

### Which kinds of blocking it defeats

A TLS proxy answers the "Signal's server addresses are blocked" family of censorship. When censors identify destinations through DNS, IP blacklists, or SNI filtering, pointing the connection at a host that isn't on any list yet is enough to get around it.

Stronger censorship needs a separate assessment. China's Great Firewall performs active probing — connecting to suspicious hosts to test whether they are proxies — and its DPI is more capable than most. A Signal Proxy is not guaranteed to work there, and users in that situation need fallbacks: see [WebTunnel bridges](https://anoni.net/en/join/setup-tor-webtunnel/){target="_blank"}, [bridges in Tor Browser](./tor-browser-advanced.md#Bridges-for-where-Tor-is-blocked), and the obfuscation-protocol section of [VPN: risks and how to choose](./vpn-guide.md).

## How users apply a proxy

### One-tap setup with a share link

Signal for Android and iOS both register to handle links on the `signal.tube` domain. An operator's share link looks like this:

```
https://signal.tube/#proxy.example.com
```

Tapping that link on a phone hands off to the Signal app, which fills the hostname after the `#` into its proxy setting. This is the least error-prone route, and it saves anyone from having to find the right menu.

### Entering it by hand

If what you have is a hostname rather than a link, find the proxy field in Signal's settings and enter it. On Android it lives under Data and Storage; on iOS, under Privacy then Advanced. Menu locations shift between app versions, so treat Signal's own [Proxy Support article](https://support.signal.org/hc/en-us/articles/360056052052-Proxy-Support){target="_blank"} as authoritative if you cannot find it.

Enter the hostname alone (`proxy.example.com`), with no `https://` and no port. After saving, the app attempts a connection, and once it is up an indicator appears at the top of the main screen.

### After you have a link

A proxy's IP goes on a blacklist once censors find it, so it is worth holding two or three addresses from different sources. When an operator changes IP or rebuilds the service, old links stop working and you need a fresh one.

## What to know before using one

- **The operator can see your IP and connection times**: They cannot see message content, who you talk to, or group membership — all of that is inside end-to-end encryption. Whose proxy you use decides who holds the record that "this IP connected to Signal at this time."
- **A proxy does not hide that you use Signal**: The connection to the proxy looks like an ordinary website, but Signal still sends some domain lookups through the phone's usual DNS, so your ISP may see Signal's domains[^signal-dns]. If the proxy's address is public, the connection itself can also be recognized. Where using Signal at all is the risk, a proxy does not solve that problem. Hiding the behaviour itself calls for [Tor Browser](./tor-browser-advanced.md) or Orbot on mobile.
- **Publicly posted links have short lives**: Signal's own advice is to announce publicly that you run a proxy and hand out the address by direct message. An address that circulates widely on social platforms usually gets blocked quickly.
- **Provenance matters**: Anyone can run a proxy, so an address should come from an organization or person you recognize rather than an anonymous list.

## The anoni.net community proxy

!!! warning "Planned, not yet running"

    The community is evaluating running a public Signal Proxy. Once the service is up, this section will carry the share link, how to obtain the address, and how changes get announced. Until then this page is documentation only, with no address to hand out.

If you need a proxy now, community member Toomore runs a public [Signal Proxy](https://toomore.net/signal-proxy.html){target="_blank"} as a personal service. That page has the address, the setup steps and what the proxy records. It is not run by the community, and because its address is public, it may be blocked in some places.

## Running one yourself

Signal maintains [Signal-TLS-Proxy](https://github.com/signalapp/Signal-TLS-Proxy){target="_blank"}, packaged with Docker Compose. How to run one is covered in the [Signal Proxy setup guide](https://anoni.net/en/join/setup-signal-proxy/){target="_blank"} on the community site, written for readers whose own connectivity is open and unfiltered. Each item below points to the matching section there.

### What you need

The VPS, domain, and Docker requirements are under [What You Need](https://anoni.net/en/join/setup-signal-proxy/#What-You-Need){target="_blank"}.

### Setup

The commands from cloning the repository to getting a share link are under [Setup](https://anoni.net/en/join/setup-signal-proxy/#Setup){target="_blank"}.

### Operational discipline

Signal's stability policy and how to update are under [Updates and Monitoring](https://anoni.net/en/join/setup-signal-proxy/#Updates-and-Monitoring){target="_blank"}.

### Distribution strategy

Handing out the address without getting it blocked quickly is under [Distributing the Address](https://anoni.net/en/join/setup-signal-proxy/#Distributing-the-Address){target="_blank"}.

### Assessing the risk of running one

Legal exposure and hosting terms are under [Legal and Hosting Risk](https://anoni.net/en/join/setup-signal-proxy/#Legal-and-Hosting-Risk){target="_blank"}.

## Common questions

??? question "How is this different from a VPN?"

    A VPN carries every application's traffic on the device; a Signal Proxy serves connections from one app. The narrower scope brings two advantages: configuration happens inside the app without touching anything else, and the traffic profile is simple enough to be harder to identify than a VPN's. When what you need to route around applies to your whole network access, [VPN: risks and how to choose](./vpn-guide.md) is the more relevant page.

## :material-chat-question: Related reading

<div class="grid cards" markdown>

- [:material-chat-question: Secure messaging compared](./messaging-comparison.md)
- [:material-chat-question: Why networked freedom matters](https://anoni.net/en/about/internet-freedom/){target="_blank"}
- [:material-chat-question: The scope of end-to-end encryption](../basics/e2ee.md)

</div>

## :fontawesome-solid-diagram-project: Projects to join next

<div class="grid cards" markdown>

- [:material-transit-connection-variant: Signal Proxy Setup Guide](https://anoni.net/en/join/setup-signal-proxy/){target="_blank"}
- [:material-snowflake: Tor Snowflake bridge](https://anoni.net/en/join/tor-snowflake/){target="_blank"}
- [:material-tunnel-outline: Tor WebTunnel Bridge Setup Guide](https://anoni.net/en/join/setup-tor-webtunnel/){target="_blank"}
- [:material-server-network: Tor Relay Setup Guide](https://anoni.net/en/join/setup-tor-relay/){target="_blank"}

</div>

[^signal-dns]: Based on Signal's source code as read on 2026-12-28, not tested on a phone. [Android](https://github.com/signalapp/Signal-Android/blob/c05596c69b6af86bd7383ff32c30090f6d80d0d2/app/src/main/java/org/thoughtcrime/securesms/push/SignalServiceNetworkAccess.kt#L46){target="_blank"} looks up server names with the system DNS first, even when a proxy is set. [iOS](https://github.com/signalapp/Signal-iOS/blob/8bbac7867195482f5f91d51aa5f2d93d323adeda/SignalServiceKit/Network/OutageDetection.swift){target="_blank"} normally hands names to the proxy, but looks up `uptime.signal.org` while it cannot connect to Signal.
