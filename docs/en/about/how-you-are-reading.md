---
title: How you are reading this
description: The site is published three ways at once — as a standard website, a Tor onion service, and an IPFS mirror. The content is identical; the path it takes to reach you, and who can see what along the way, are not.
icon: material/routes
---

# :material-routes: How you are reading this

The site is published three times over, with identical content. What differs is how that content reaches you and who can see what along the way. The chip in the top right of the header tells you which edition you are on; the standard site carries no chip.

## The three editions side by side

| | Standard site | Onion | IPFS mirror |
|---|---|---|---|
| Address | `anoni.net/docs` | `docs.…onion` | `ipfs.anoni.net/docs` or another gateway |
| Who sees your IP address | our CDN and host | nobody | the gateway operator you connect to |
| Who knows which pages you read | same as above | nobody | same as above |
| What your ISP sees | that you reached anoni.net | that you are using Tor | that you reached that gateway |
| If the site is taken down | unreachable | unaffected | unaffected |
| What you need | an ordinary browser | Tor Browser | an ordinary browser |
| Offline reading | available | not offered | not offered |
| Traffic analytics | yes | no | no |

## Standard site

An ordinary connection to `anoni.net`. Fastest, most complete, and the only edition that offers [offline reading](../offline.md).

The cost is that our CDN and host see your IP address, and the site keeps traffic statistics that do not record personal identity. When the domain is blocked or taken down, this edition becomes unreachable.

## Onion

The site runs inside the Tor network. Visitor and site cannot see each other's IP addresses, no DNS is involved, and there is no certificate authority. Your ISP sees that you are using Tor and nothing about which site you reached or which page you read.

An `.onion` address carries no certificate authority endorsement, so checking the address itself is the only verification available. Type `anoni.net/docs/en` into the Tor Browser address bar yourself, take the address after "Tor:" in the footer of that HTTPS edition, compare it with the onion edition's address bar character by character, and bookmark it. Do not check against the footer of the onion page itself, because a fake site can print its own address there. That habit is worth forming, because look-alike phishing addresses are a real technique.

This edition loads no analytics and registers no background Service Worker, which is why offline reading is absent. Latency is higher than the standard site, as it is for Tor generally.

Which app to use on a phone, how to install it, and why iOS has no official Tor Browser are in [Tor on a phone](../tools/tor-browser-mobile.md).

## IPFS mirror

Content is addressed by fingerprint (CID), so any node can serve the same copy and there is no single location to take down. Community members can help keep a copy alive, described in [pin the IPFS mirror](https://anoni.net/en/join/pin-ipfs-mirror/){target="_blank"}.

Note that reading over IPFS does not make the connection anonymous. You are using an ordinary browser to reach a gateway, that gateway sees your IP address and every address you request, and on the network you look like an ordinary HTTPS client. To get takedown resistance and connection anonymity together, open the onion edition in Tor Browser.

`ipfs.anoni.net` shares the `anoni.net` domain with the main site, so a place that blocks one may block both. In tests from networks in mainland China in January 2027, neither address could be reached. Readers there should use the onion edition; Tor is blocked there too, so set up a [bridge](../tools/tor-browser-advanced.md#Bridges-for-where-Tor-is-blocked) first.

The full exposure picture is in [networks mistaken for anonymity](../basics/mistaken-for-anonymity.md), and the publisher-side trade-offs are in [decentralized website publishing](https://anoni.net/en/articles/dweb-ipfs-onion/){target="_blank"}.

## Which one to use

For everyday reading, the standard site is fine.

When it matters that the connection stays unseen, or you are on a network that is monitored, use the onion edition.

When the standard site is down or has been taken down and Tor Browser is not at hand, read the IPFS mirror instead. Do not treat it as an anonymity measure.

In mainland China the IPFS mirror is unreachable as well. Use the onion edition, or prepare [offline reading](../offline.md) while you can still connect.

## :fontawesome-solid-diagram-project: Related reading

<div class="grid cards" markdown>

- [:material-web-box: Decentralized website publishing](https://anoni.net/en/articles/dweb-ipfs-onion/){target="_blank"}
- [:material-incognito: Networks mistaken for anonymity](../basics/mistaken-for-anonymity.md)
- [:simple-ipfs: Pinning the Docs Site's IPFS Mirror](https://anoni.net/en/join/pin-ipfs-mirror/){target="_blank"}
- [:material-download: Offline reading](../offline.md)

</div>
