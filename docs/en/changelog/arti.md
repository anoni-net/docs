---
title: Arti Changelog
description: English summaries of Arti releases, the Rust implementation of Tor under development by the Tor Project, with notes on RPC, relay development, and configuration system progress.
icon: material/code-tags
digest:
  name: Arti
  devices: [relay]
---

# :material-code-tags: Arti Changelog

Arti is the [Tor Project](../tools/what-is-tor.md)'s next-generation Tor implementation written in Rust. This page summarises the upstream release notes, newest at the top.

## c-tor to Rust porting progress

Arti is the Tor Project's effort, started in 2021, to rewrite the original C implementation of Tor (which the community calls c-tor) entirely in Rust, gaining better memory safety, a modular architecture, and embeddability. The plan is to bring the client to parity with c-tor first, then move on to the relay side. The table below is compiled from the upstream [CHANGELOG](https://gitlab.torproject.org/tpo/core/arti/-/blob/main/CHANGELOG.md){target="_blank"} and release notes, with status reflecting features that have actually shipped. Last checked on 3 December 2026.

| Feature area | Status | Landed / in progress |
|---|---|---|
| Client core (SOCKS proxy, `arti-client` embedding library) | ✅ Done, declared stable | 1.0.0 (2022-09) |
| DNS proxy | ✅ Done | 1.0.0 (2022-09) |
| Anti-censorship: bridges and pluggable transports (obfs4, Snowflake, WebTunnel) | ✅ Done | 1.1.0 (2022-11) |
| Connecting to onion services (client) | ✅ Done; connecting to `.onion` addresses allowed by default since 1.3.0 | Core in 1.1.6 (2023-06), on by default in 1.3.0 (2024-10) |
| Hosting onion services (service side, incl. vanguards and restricted discovery) | ✅ Done | Hostable since 1.2.0 (2024-03); vanguards added in 1.2.2; restricted discovery out of experimental in 1.7.0 (2025-10) |
| RPC control interface (replaces c-tor's control port) | ✅ Done, now stable | 1.4.2 (2025-03) |
| HTTP CONNECT proxy | ✅ Done, now stable | 2.2.0 (2026-03) |
| Flow control and congestion control | ✅ Always on since 2.6.0; the `flowctl-cc` flag is gone | Stable in 2.4.0, on by default in 2.5.0, always on in 2.6.0 (2026-09) |
| Counter Galois Onion cryptography (CGO) | ✅ Always on since 2.6.0 | Stable in 2.5.0, always on in 2.6.0 (2026-09) |
| Embedding from non-Rust languages (C FFI) | 🟡 RPC client already has a C-friendly interface; full FFI planned | In progress |
| Relay | 🟡 In development; upstream says explicitly not to point it at the public network. Since 2.9.0 it can relay traffic on a test network | 2.0.0 (2026-02) through 2.9.0 |
| Directory authority | 🟡 In development; since 2.9.0 it can compute a consensus from votes | 2.0.0 (2026-02) through 2.9.0 |
| control-port protocol compatibility | ⬜ Not reimplemented; replaced by RPC | — |

Legend: ✅ Done　🟡 In development　⬜ Not implemented

The status section of the upstream README describes Arti as a full-featured Tor client with support for all the relevant security features, suitable for general client use. It works as a SOCKS proxy, connects to and hosts onion services, and runs over bridges and pluggable transports. The README also says the current work is on relay and directory authority support. As of 2.9.0 the relay code can relay traffic on a test network (upstream tests with chutney, the Tor Project's tool for running a whole test network on one machine), but it does not yet publish itself to the main network's directory authorities, so running a relay on the public Tor network still requires c-tor. Arti replaces c-tor's control port with the RPC interface, a different design approach.

## How far the relay side has got

2.6.0 ships a [`README_relay.md`](https://gitlab.torproject.org/tpo/core/arti/-/blob/main/README_relay.md){target="_blank"} listing what relay and directory authority support still needs, with completion marked. It is the closest thing to an official roadmap right now, and its opening line is not to run `arti-relay` on the public Tor network. The list was last modified on 20 October 2026, when two DNS-related items were ticked off. That change shipped with 2.8.0, and neither 2.9.0 nor the main branch since has touched it.

Per the list on the main branch as of 3 December (counting only the lowest-level items, not group headings):

| Area | Done | To do |
|---|---|---|
| Basic operations (channels, circuits, CREATE2, EXTEND2, ORPort) | 9 | 8 |
| Exit support (DNS, BEGIN, RESOLVE, timeless side-channel defences, exit policies) | 2 | 4 |
| Directory cache (fetching from authorities, serving client requests, expiring documents) | 0 | 11 |
| Self-testing (ORPort reachability, bandwidth, DNS) | 0 | 3 |
| Onion service support (HsDir, introduction, rendezvous) | 0 | 3 |
| Security features (offline identity keys, Maybenot padding, memory and socket DoS defences) | 0 | 4 |
| Performance features (buffer tuning, circuit scheduling, KIST, worker-thread offload, conflux) | 0 | 5 |
| Directory authority (network data collection, vote generation, consensus generation and signing, orchestration, integration) | 0 | 21 |

The nine finished items sit at the lowest layer: accepting incoming channels, bidirectional channel authentication, processing and delivering relay cells, CREATE2 and CREATE\_FAST, EXTEND2, and listening on ORPort. The two ticked items under exit support are basic DNS support and handling RESOLVE requests. The list still opens with the note that the team had not revisited the checkboxes since 11 August 2026, and real progress runs ahead of it. The table below lists items still marked to do on the list for which the CHANGELOG already describes related work. Upstream mostly labels this work as initial or preliminary, or as backend code, so it does not mean the list items are finished.

| Still to do on the list | Related work in the CHANGELOG |
|---|---|
| Publish router descriptors | 2.8.0 adds encoding and publishing of router descriptors; since 2.9.0 they are, for now, never published to the main network's authorities |
| Cap overall bandwidth usage | 2.8.0 implements global bandwidth rate limiting for relay channels |
| DNS caching | 2.8.0 adds a cache to the relay DNS resolver |
| Handle BEGIN requests | 2.9.0 does initial work on handling BEGIN cells and delivering exit traffic and data streams |
| Directory cache: fetch from authorities | In 2.8.0 `tor-dirserver` can bootstrap router descriptors and microdescriptors; 2.9.0 adds initial backend support for operating as a directory mirror |
| Directory authority: consensus generation and signing | 2.8.0 implements the consensus fields one by one; 2.9.0 can compute a consensus from a set of votes and has backend code to sign a vote or consensus |

On the directory authority side there is also an [`authority-plugin.md`](https://gitlab.torproject.org/tpo/core/arti/-/blob/main/crates/arti-dirauth/authority-plugin.md){target="_blank"} describing a plugin program that c-tor directory authorities would invoke to compute microdescriptors and the consensus in Rust, matching the C Tor plugin item under "Integration" on the list. Arti authorities themselves will not use the plugin.

After 2.9.0, the main branch as of 2 December has merged several more relay-side changes, including handling channel-level padding negotiation (PADDING\_NEGOTIATE) and a timeout for incoming channel handshakes. These have not shipped in a release yet. For exact status, the [issue tracker](https://gitlab.torproject.org/tpo/core/arti/-/issues/){target="_blank"} is authoritative.

## Arti 2.9.0

> 2026-12-01 · [Upstream announcement](https://blog.torproject.org/arti_2_9_0_released/){target="_blank"} · [CHANGELOG](https://gitlab.torproject.org/tpo/core/arti/-/blob/main/CHANGELOG.md){target="_blank"}

- Fixes three security issues, which the announcement describes as one medium-severity and two low-severity. Upstream encourages users of `arti` and `arti-client` to upgrade as soon as possible. Upstream does not mention active exploitation.
- The medium one (TROVE-2026-078; TROVE is the Tor Project's own numbering for security issues) is in the elliptic curve crate `curve25519-dalek`. The TROVE list states that curve25519 operations only go wrong when built with non-default CPU target options (for example with AVX512 enabled). The problem dates from 2.8.0, and this release fixes it by upgrading the dependency (RUSTSEC-2026-0620, the security advisory numbering for Rust crates).
- Of the other two, one is that process hardening on Windows (a protection that stops other programs from attaching a debugger or reading Arti's memory) never took effect. The problem has existed since 1.0.0, and this release fixes it by upgrading `secmem-proc` (TROVE-2026-077, listed as Low on the TROVE list). The other (TROVE-2026-073) is that the directory manager could panic (the program aborts outright) when handling the validity times of consensus documents (the consensus is the document listing every relay in the Tor network). On the TROVE list, 073 is marked Medium, which does not match the announcement's "two low-severity" wording, and it is still in reserved status with no details published.
- The built-in directory authority list drops bastet, which the CHANGELOG says may have been compromised, and adds the new sekhmet in its place. maatuska's address and the fallback directory list are updated as well. c-tor already dropped bastet in 0.4.9.17 on 13 November (see the [tor daemon changelog](./tor-daemon.md)). As of 2 December, the change adding sekhmet is still on c-tor's development branch and has not shipped in a release.
- Relay progress: relays start handling BEGIN cells (the message a client sends to ask an exit to open a connection) and forwarding exit traffic and data streams, and the CHANGELOG states that traffic can already be relayed on a test network. Relays publish their configured bandwidth weight and their uptime, and there is an initial backend for acting as a directory mirror. Testing options are always forbidden on the main network, and for now relays do not publish router descriptors to the main network's directory authorities.
- Directory authority progress: a consensus can be computed from a set of votes (the lists each directory authority puts forward of which relays are on the network and which flags each carries), including microdescriptor digests, versions, address and capability fields, and shared random values. Bandwidth weight computation has initial support, and signatures can be generated for votes or consensuses.
- Onion service fixes: replay logs are deleted once they expire, to avoid using too much memory. A small bug in proof-of-work queueing (a defence that makes clients solve a puzzle first when the service is flooded with connections) is also fixed, where a low-effort request could be pushed out by one with even lower effort.
- Other changes: RPC gains a method for looking up the geographic location of an IP address, and timeouts for downloading directory documents are lengthened so connections are not cut off too early. `arti-client` no longer supports reading the old-style relay family lists, which directory authorities no longer produce. The Begin API in `tor-cell` has changed, so developers who implement onion services themselves through `TorClient` need to adjust.
- `README_relay.md` was not updated in this release. See "How far the relay side has got" above for how the list compares with the CHANGELOG.

## Arti 2.8.0

> 2026-11-03 · [Upstream announcement](https://blog.torproject.org/arti_2_8_0_released/){target="_blank"} · [CHANGELOG](https://gitlab.torproject.org/tpo/core/arti/-/blob/main/CHANGELOG.md){target="_blank"}

- Fixes two low-severity issues with TROVE identifiers and upgrades dependencies to address a large batch of RUSTSEC advisories (the security advisory numbering for Rust crates). Upstream encourages users of `arti` and `arti-client` to upgrade as soon as possible, especially anyone running onion services. Upstream does not mention active exploitation.
- TROVE-2026-069 affects onion services with proof-of-work enabled (a defence that makes clients solve a puzzle first when the service is flooded with connections): in some cases they uploaded descriptors far too often, and non-release builds would panic (the program aborts outright). TROVE-2026-070: when configured bridges had conflicting IDs, Arti could enter an inconsistent state and panic; a series of conflicting consensuses without mandatory key ID binding could also trigger it.
- The dependency upgrades cover 14 RUSTSEC advisories, all concerning non-constant-time operations (where execution time varies with the data, which can be used to infer secrets), and the webpki family of root certificate and certificate verification crates is updated as well. `rustls` moves to 0.23.64, addressing another 4 RUSTSEC advisories.
- Onion service fixes: after an identity key was manually deleted from the keystore, the service kept publishing descriptors under the old identity until the blinded key and descriptor signing key expired. The hs_ntor handshake gains a defence-in-depth check. To track down possible bugs in Arti's descriptor encoding or in c-tor's HSDir implementation, a temporary feature saves rejected descriptors to disk.
- Relay progress: the relay DNS resolver gains configuration options and a cache, a nickname and contact information can be configured, encoding and publishing router descriptors (the documents a relay uses to announce itself) is supported, relay channels gain global bandwidth rate limiting, and `tor-dirserver` can bootstrap router descriptors and microdescriptors.
- Directory authority progress: the consensus-from-votes computation is wired into the top-level flow. Flags, the authority section, the preamble's network parameters and software versions, and recommended and required protocol versions are all implemented, the footer has initial support, and voting delays can be computed.
- The `secmem-proc` feature of `arti` is deprecated in favour of `harden`. `arti-client` drops the `accel-sha1-asm` feature, which upstream had deprecated, and the fallback directory list is refreshed.
- `README_relay.md` was updated in this release.

## Arti 2.7.0

> 2026-10-01 · [Upstream announcement](https://blog.torproject.org/arti_2_7_0_released/){target="_blank"} · [CHANGELOG](https://gitlab.torproject.org/tpo/core/arti/-/blob/main/CHANGELOG.md){target="_blank"}

- Twelve security fixes in one release: one High, five Medium and six Low, affecting `arti`, `arti-client`, `arti-ureq` and other crates. Upstream encourages users of those three to upgrade as soon as possible, especially anyone running onion services. Upstream does not mention active exploitation.
- The High one is in the handling of half-streams (streams one side has closed while the other may still be sending). They could be used to exhaust memory and to mount what upstream calls a "dropped cells" side-channel attack (TROVE-2026-047).
- Most of the five Medium fixes concern directory data. Parsing and decompressing the consensus (the document listing every relay in the Tor network) and its diffs could use excessive memory (TROVE-2026-028, 029). The parser was stricter than the directory authorities' and could fail to read the consensus (TROVE-2026-048). A directory mirror could stall Arti on the HTTP headers and keep it from updating the consensus and descriptors (TROVE-2026-046). The last one filters internal addresses out of RESOLVED responses (TROVE-2026-044).
- Upstream moved its security policy into the repository and updated it to state that it does not request CVE identifiers for Arti security issues, flagged in a notice for packagers. The policy also says TROVEs are only published for stable artifacts such as `arti`, RUSTSEC advisories only for High and above, and Medium and lower issues are recorded only in the issue tracker.
- The minimum supported Rust version rises to 1.92. RPC gains support for inspecting and modifying the configuration.
- Relay progress: the temporary `DirMgr`-based directory server backend is enabled, relay circuits can send and receive stream-level SENDMEs (the acknowledgements used for flow control), the relay DNS resolver has an initial implementation (handling RESOLVE for now), and a bandwidth pool utility lays groundwork for future rate limiting.
- Directory authority progress: groundwork for the consensus-from-votes algorithm, and the directory server can now store a consensus in its database.
- On the client side, the pathbias-lite thresholds (the mechanism that flags unusual circuit failures and suspects the guard) for triggering guard restrictions are relaxed, and the fallback relay list is refreshed to a version generated on 8 September.
- `README_relay.md` was not updated in this release.

## Arti 2.6.0

> 2026-09-01 · [CHANGELOG](https://gitlab.torproject.org/tpo/core/arti/-/blob/main/CHANGELOG.md){target="_blank"}

- Congestion control and Counter Galois Onion (CGO) cryptography are now always on, and the `flowctl-cc` and `counter-galois-onion` cargo features have been removed. Projects using `arti-client` or `tor-proto` need to drop those flags when upgrading.
- Relay progress: CREATE2 with `ntor-v3` handshakes, unrecognised circuit IDs no longer treated as a channel protocol violation, no more DESTROY sent back on channels that received one, plus an initial design for the relay DNS resolver and cache.
- Directory authority progress: microdescriptors can now be computed, Extra Info documents have initial support, and `DirMgr` can serve as a `DirServer` backend for now.
- Ships `README_relay.md`, listing what relay and directory authority support still needs. See "How far the relay side has got" above.
- Upstream does not mention active exploitation. This release lists no security fixes.

## Arti 2.5.1

> 2026-08-03 · [Official CHANGELOG](https://gitlab.torproject.org/tpo/core/arti/-/blob/main/CHANGELOG.md){target="_blank"}

- Fixed an important performance bug: `XON` messages were interpreting bytes-per-second as bits-per-second, causing Arti to send 8x less data than allowed. This is now corrected.
- Onion services can now be configured to connect to `AF_UNIX` addresses.
- Clients and onion services can negotiate congestion control and Counter Galois Onion (CGO) encryption with each other when the experimental `hsc-negotiate-extensions` and `hss-negotiate-extensions` features are enabled.
- Continued progress toward "Arti as a Tor relay," adding infrastructure for validating and handling incoming relay messages.

## Arti 2.5.0

> 2026-06-30 · [Upstream announcement](https://blog.torproject.org/arti_2_5_0_released/){target="_blank"}

- Counter Galois Onion (CGO) cryptography is now stable (enable the `counter-galois-onion` feature, or `full`), congestion control (`flowctl-cc`) is now on by default, relay and directory-authority development continues (added encoding/decoding for router descriptors, microdescriptors, and consensuses), and the MSRV moves to Rust 1.91.
- Fixes two medium-severity denial-of-service issues: TROVE-2026-24 (a malicious directory mirror could trigger a `tor-netdoc` parser crash that eventually stalls the `tor-dirmgr` task) and TROVE-2026-27 (an inefficient algorithm could be exploited to stall the CPU); neither has been observed in the wild.

## Arti 2.4.0

> 2026-06-01 · [Upstream announcement](https://blog.torproject.org/arti_2_4_0_released/){target="_blank"}

- Continued development toward running Arti as a relay and as a directory authority, fixes for several onion service client connectivity bugs, flow control and congestion control (flowctl-cc) now stable, and multiple breaking changes to the `arti-client` `TorClient` APIs.

## Arti 2.2.0

> 2026-03-31 · [Upstream announcement](https://blog.torproject.org/arti_2_2_0_released/){target="_blank"}

- HTTP CONNECT included in the full build and enabled by default, stronger RPC management capabilities, continued progress toward making Arti usable as a Tor relay.
- Security fix: one low-severity issue. An application embedding arti that also pulls in `weak-table` with `ahash` enabled becomes somewhat less DoS-resistant on machines without hardware AES support (TROVE-2026-005).

## Arti 2.1.0

> 2026-03-03 · [Upstream announcement](https://blog.torproject.org/arti_2_1_0_released/){target="_blank"}

- Internal groundwork for relay support, a configuration system rebuilt on `derive-deftly` macros that makes new configuration types cheaper to add, continued RPC polishing, and MSRV raised to Rust 1.89.0.
- Three security fixes, all dependency upgrades: `bytes` to 0.11.1, avoiding undefined behavior from an integer overflow in `BytesMut::reserve()` (TROVE-2026-001, RUSTSEC-2026-0007). `keccak` to 0.1.6, avoiding possible undefined behavior from an ARMv8 assembly bug. `time` to 0.3.47, clearing the RUSTSEC-2026-0009 audit warning.

## Arti 1.4.1

> 2025-03-03 · [Upstream announcement](https://blog.torproject.org/arti_1_4_1_released/){target="_blank"} · [CHANGELOG](https://gitlab.torproject.org/tpo/core/arti/-/blob/main/CHANGELOG.md#arti-141--3-march-2025){target="_blank"}

- Client-side implementation of Family IDs (also known as Happy Families, see [proposal 321](https://spec.torproject.org/proposals/321-happy-families.html){target="_blank"}), which will save relay operators time and bandwidth once used everywhere.
- Groundwork for a full Conflux implementation (see [proposal 329](https://spec.torproject.org/proposals/329-traffic-splitting.html){target="_blank"}), which improves performance by sending traffic over multiple paths.

!!! info "Earlier versions"

    The Arti 2.3.0 entry is currently available only in [traditional Chinese](https://anoni.net/docs/changelog/arti/){target="_blank"}. An English version will be added as the community translates it.
