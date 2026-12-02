---
title: Anti-Censorship Transports Changelog
description: "English summaries of Snowflake, WebTunnel, and lyrebird releases: what each update means for getting past blocking, and which transport suits which situation."
icon: material/shield-key-outline
digest:
  name: Anti-censorship transports
  devices: [windows, mac, linux, android, relay]
---

# :material-shield-key-outline: Anti-Censorship Transports Changelog

Release summaries for the pluggable transports you switch to when you cannot reach the Tor network directly. Most updates here adjust how traffic disguises itself, which is an ongoing back-and-forth with whoever is doing the blocking, so the thing to watch is whether the disguise keeps up rather than whether a security hole got patched. For how to use them, see [Tor Browser advanced settings](../tools/tor-browser-advanced.md) and [Snowflake](../tools/tor-snowflake.md).

Newest at the top.

## Which transport suits which situation

- **Snowflake**: needs no bridge address in advance. Pick it in Tor Browser and it works, relaying through volunteers' browsers around the world. Good where blocking is not especially thorough, or when you need a connection right now. Unstable speed is normal for it.
- **WebTunnel**: wraps Tor traffic to look like ordinary HTTPS web traffic, which gives it the best odds on networks that only allow port 443 and run deep packet inspection. Requires a bridge address in advance.
- **obfs4**: the long-standing option, turning traffic into featureless random bytes. Success rates drop in regions that have built up signatures for it. The program that runs it is now lyrebird.

All three are in Tor Browser's connection settings, with nothing extra to install. Bridge addresses come from [bridges.torproject.org](https://bridges.torproject.org/){target="_blank"} or automatically via Moat.

## lyrebird 0.10.1

> 2026-12-01 · [ChangeLog](https://gitlab.torproject.org/tpo/anti-censorship/pluggable-transports/lyrebird/-/blob/main/ChangeLog){target="_blank"}

- The ChangeLog has a single line: the dependency updates carry security fixes. Comparing the dependency lists of the two releases, the bundled Snowflake library moves to 2.15.4, and the one marked as a security update is pion/dtls, from 3.1.5 to 3.1.13. DTLS is TLS encryption running over UDP, and the Snowflake client uses it to encrypt its WebRTC connection to a volunteer proxy. Upstream does not explain what these pion/dtls security issues mean in practice for Snowflake clients, and does not mention active exploitation.
- pion/dtls published six security advisories on 16 October, and 3.1.13 covers four of them. The Critical one is that the signature algorithm in the handshake (the step where the two sides exchange certificates and keys to set up an encrypted connection) was not checked against the certificate's key type, so an attacker able to intercept the handshake could impersonate the other side of the connection without its private key (CVE-2026-135388); the advisory states that comparing certificate fingerprints in WebRTC does not stop it either. The other three let an attacker exhaust CPU or memory during the handshake (CVE-2026-135391, CVE-2026-135392, CVE-2026-135393).
- The remaining two are client authentication bypasses (CVE-2026-135389, Critical, and CVE-2026-135390, High), fixed in pion/dtls 3.1.14, which lyrebird 0.10.1 does not yet include. Snowflake is designed not to trust the volunteer proxies in the middle in the first place, and what travels over WebRTC is traffic already encrypted by Tor.
- As of 2 December, Tor Browser has not picked up this release. Stable 16.0.3 on 24 November still bundles lyrebird 0.10.0, which uses pion/dtls 3.1.5. Snowflake's own development branch was also still on 3.1.5 as of the same day, so people running their own Snowflake proxy have no new release to upgrade to yet.

## Snowflake 2.15.4

> 2026-11-18 · [ChangeLog](https://gitlab.torproject.org/tpo/anti-censorship/pluggable-transports/snowflake/-/blob/main/ChangeLog){target="_blank"}

- Both fixes are on the server side, the bridge where Snowflake traffic ends up. People using the Snowflake built into Tor Browser do not need to do anything. Tor Browser 16.0.3 still bundles Snowflake 2.15.3, and this release only arrives with lyrebird 0.10.1 on 1 December. Upstream does not mention active exploitation.
- The first fix removes a way to crash the bridge remotely, caused by how old entries were evicted from the client ID (ClientID) map (issue 40556). The second bounds the creation of smux streams (smux is the library that multiplexes several streams over one connection) (issue 40552). The bridge is run by the Tor Project, and the ChangeLog does not say when the server side switched to the new release.
- The ChangeLog also notes that the dependency updates include security fixes. Comparing the commits between the two releases, four are marked as security updates: the compression libraries brotli (1.2.7) and klauspost/compress (1.20.2), and Go's golang.org/x/text and golang.org/x/crypto (0.59.0).

## lyrebird 0.10.0

> 2026-11-04 · [ChangeLog](https://gitlab.torproject.org/tpo/anti-censorship/pluggable-transports/lyrebird/-/blob/main/ChangeLog){target="_blank"}

- The ChangeLog lists only two changes: the bundled Snowflake library jumps from 2.14.1 straight to 2.15.3, and a test fix. The required Go version also rises from 1.26.0 to 1.26.10. The security issues fixed in Snowflake 2.15.x are all in the Broker and on the proxy side, while lyrebird uses the client. This release has no security issues, so the question of exploitation does not arise.
- What actually reaches the client side are two changes from 2.15.0. First, NAT matching moves to three categories, open, moderate and strict, and the client now supports the new split (issue 40077), so clients behind a port-restricted NAT are less likely to be paired with a proxy they cannot actually reach (details in the Snowflake 2.15.0, 2.15.1 entry below). Second, the client and proxy go back to SDP munging (rewriting WebRTC connection parameters directly) (issue 40561); the ChangeLog does not say why.
- Tor Browser has bundled this release since stable 16.0.1 on 10 November; 16.0 on 29 October still had 0.9.0. Neither the 16.0.1 announcement nor its change list mentions the upgrade; the bundled version was confirmed from the tor-browser-build configuration (tor-browser-build#41911) and the actual binary in the Linux build. This entry originally said 16.0.1 bundled 0.9.0 and was corrected on 2 December.

## Snowflake 2.15.3

> 2026-10-28 · [ChangeLog](https://gitlab.torproject.org/tpo/anti-censorship/pluggable-transports/snowflake/-/blob/main/ChangeLog){target="_blank"}

- Two fixes, one in the Broker and one on the proxy side, so people using the Snowflake built into Tor Browser have nothing to do. Upstream does not mention exploitation in the wild.
- The Broker fix addresses an issue rated High in an external security audit (issue 40553). The `/answer` endpoint that receives proxy answers needs no authentication, and it only checked that the session ID existed, without confirming that a client was actually waiting for the answer. An attacker could keep registering IDs and immediately submitting answers, leaving request handlers blocked indefinitely until the Broker ran out of memory and Snowflake matching stalled. The Broker is run by the Tor Project, and the ChangeLog does not say when the server side was updated.
- The proxy fix removes a deadlock. Proxies that cap concurrent clients with `-capacity` stopped accepting new clients after running for a while, with nothing further in the logs (issue 40557). The reporter first saw it in 2.14.1; if you run a proxy with a cap, upgrade.

## Snowflake 2.15.2

> 2026-10-20 · [ChangeLog](https://gitlab.torproject.org/tpo/anti-censorship/pluggable-transports/snowflake/-/blob/main/ChangeLog){target="_blank"}

- Only the proxy side changes, so people using the Snowflake built into Tor Browser have nothing to do. This release has no security issues, so the question of exploitation does not arise.
- When a proxy set its outbound address with `-outbound-address`, only the WebRTC host candidate was replaced; the server reflexive (srflx) candidate obtained via STUN still carried a different outbound address. Both now use the specified address (issue 40380), so for proxies with several network interfaces or several public IPs, the address clients see matches the configuration.
- The minimum Go version rises to 1.26.10, and the file permissions of the man page are fixed.

## Snowflake 2.15.0, 2.15.1

> 2026-10-07 · [ChangeLog](https://gitlab.torproject.org/tpo/anti-censorship/pluggable-transports/snowflake/-/blob/main/ChangeLog){target="_blank"}

- Most of the 2.15.0 changes are on the broker (the server that matches clients with proxies) and the proxy side. The Tor Project runs the broker, so people using the Snowflake built into Tor Browser have nothing to do; people running their own Snowflake proxy should update. Upstream does not mention exploitation in the wild.
- The broker again rate-limits proxy polls per IP (issue 40506). Rate limiting had been removed entirely because it applied to every endpoint and was suspected of slowing client matching. Without it, a malicious proxy could poll often, get assigned a disproportionate share of clients, and then drop or throttle their connections.
- An external security audit found a Medium-severity issue: a proxy could spoof its source IP with a self-supplied Forwarded header, bypassing that rate limit and skewing the proxy counts and location statistics published on Tor Metrics (issue 40564). The broker now trusts only the X-Forwarded-For value added by its reverse proxy.
- NAT matching moves from two categories to three (issue 40077): open (no NAT, full cone or restricted cone NAT), moderate (port-restricted cone NAT) and strict (symmetric NAT). The old split could pair a client behind a port-restricted NAT with a proxy behind a symmetric NAT that it cannot actually reach. With more proxies running on phones and IPv4 addresses getting scarcer, those failed pairings would keep growing.
- The proxy and Probetest now accept only the first data channel opened (issues 40554, 40563). The proxy gains an `-interface` option to restrict which network interface outbound connections use (issue 40380).
- Releases now build Debian packages with goreleaser (issue 40409), and the Go toolchain moves to 1.25. 2.15.1 only fixes the tarball build image used for releases; functionally it matches 2.15.0.

## lyrebird 0.9.0

> 2026-10-06 · [ChangeLog](https://gitlab.torproject.org/tpo/anti-censorship/pluggable-transports/lyrebird/-/blob/main/ChangeLog){target="_blank"}

- Fixes Snowflake ignoring proxy settings. When an upstream proxy was configured in Tor (for example the proxy option in Tor Browser's connection settings), Snowflake running through lyrebird did not go through it, so it could not connect on networks that only allow traffic via a proxy.
- Releases now build packages with goreleaser, and dependencies were updated. This release has no security issues, so the question of exploitation does not arise.
- The ChangeLog dates this release 21 September, the day the fix was merged; the version tag was only created on 6 October. As of 8 October, Tor Browser had not shipped a release with it. Alpha 16.0a14 on 15 October and stable 16.0 on 29 October have since both brought it in.

## WebTunnel 0.0.7

> 2026-09-15 · [Project page](https://gitlab.torproject.org/tpo/anti-censorship/pluggable-transports/webtunnel){target="_blank"}

- Only affects people running their own WebTunnel bridge; ordinary users are unaffected. There are just three commits since 0.0.6, all in packaging and builds: adjustments to the deb build and upload flow, and arm64 support in the container image, so bridge operators on arm64 hosts can now pull the image directly.
- No security fixes in this release, and no change to how traffic disguises itself. WebTunnel does not maintain a separate changelog, so entries here are assembled from version tags and commit messages and carry less detail than Snowflake or lyrebird.

## WebTunnel 0.0.6

> 2026-07-23 · [Project page](https://gitlab.torproject.org/tpo/anti-censorship/pluggable-transports/webtunnel){target="_blank"}

- Only affects people running their own WebTunnel bridge; ordinary users are unaffected. Adds Debian packages, so bridge operators no longer have to build it themselves.
- WebTunnel does not maintain a separate changelog. Entries here are assembled from version tags and commit messages, so they carry less detail than the other two projects.

## WebTunnel 0.0.5

> 2026-07-02 · [Project page](https://gitlab.torproject.org/tpo/anti-censorship/pluggable-transports/webtunnel){target="_blank"}

- Only affects people running their own bridge: adds a Trusted Proxy Hops setting. When a bridge sits behind a CDN or reverse proxy, this decides how many layers of forwarding headers to trust, which determines whether the client address you record is the real one.

## Snowflake 2.14.1

> 2026-06-25 · [ChangeLog](https://gitlab.torproject.org/tpo/anti-censorship/pluggable-transports/snowflake/-/blob/main/ChangeLog){target="_blank"}

- Checks type assertions and validates incoming WebRTC offers and answers (issue 40546). That input arrives from the peer, and processing it unvalidated gave a path to crashing the proxy. Reported by Bogdan Barchuk and Alexander Kucher.
- Probetest gains a SOCKS5-based interactive connectivity test for diagnosing proxies that cannot connect.

## Snowflake 2.14.0

> 2026-06-09 · [ChangeLog](https://gitlab.torproject.org/tpo/anti-censorship/pluggable-transports/snowflake/-/blob/main/ChangeLog){target="_blank"}

- Updates covert-dtls and tidies its public API. covert-dtls makes the DTLS handshake look like an ordinary WebRTC application, which is central to how Snowflake avoids signature detection.
- covert-dtls configuration gains a `none` option so a proxy can turn the disguise off.
- Broker poll intervals can now be loaded from a file and are expressed in milliseconds, so proxies no longer need rebuilding to change how often they report.
- Fixes a potential nil-pointer dereference in the broker, and a missing listen-error report when metrics fail to start.

## Snowflake 2.13.0

> 2026-04-08 · [ChangeLog](https://gitlab.torproject.org/tpo/anti-censorship/pluggable-transports/snowflake/-/blob/main/ChangeLog){target="_blank"}

- Proxy covert-dtls now defaults to `randomizemimic` (issue 40530), so the DTLS handshake looks different every time. That is harder to build a signature against than consistently imitating one implementation.
- The broker gains a poll interval field and a `NextPoll` message, telling proxies when to report next.

## Snowflake 2.13.1, 2.12.1

> 2026-03-10 · [ChangeLog](https://gitlab.torproject.org/tpo/anti-censorship/pluggable-transports/snowflake/-/blob/main/ChangeLog){target="_blank"}

- Both releases only update the Go version used by the release pipeline (1.24 and 1.23 respectively). No functional changes.

## lyrebird 0.8.1

> 2026-01-14 · [ChangeLog](https://gitlab.torproject.org/tpo/anti-censorship/pluggable-transports/lyrebird/-/blob/main/ChangeLog){target="_blank"}

- Fixes the chrome120 imitation profile. lyrebird uses uTLS to imitate a specific browser's TLS fingerprint, and once the profile drifts from what real Chrome sends, it becomes a distinguishing feature instead of cover.
- lyrebird is the single binary behind obfs4, meek, WebTunnel, and Snowflake, and is what ships inside Tor Browser. 0.7.0 added certificate hash chain pinning, multiple server names, and an SNI imitation option for WebTunnel; 0.8.0 let meek use multiple url/front pairs.
