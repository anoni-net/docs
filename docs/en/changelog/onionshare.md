---
title: OnionShare Changelog
description: English summaries of OnionShare releases translated from upstream changelogs and security advisories, with notes on security fixes and new features.
icon: material/share-variant
digest:
  name: OnionShare
  devices: [windows, mac, linux]
  basis: any security fix is rated Soon
---

# :material-share-variant: OnionShare Changelog

Release summaries for [OnionShare](../tools/onionshare.md), condensed from upstream changelogs and security advisories. Newest at the top.

OnionShare ships far less often than Tor Browser or Tails: fifteen months passed between 2.6.3 and 2.6.4. A long gap between releases is normal here, so the thing to watch is whether a given release fixes something that affects how you use it.

## How we rate urgency

- <span class="urg-tag urg-tag--soon">Soon</span>The release contains security fixes. An OnionShare service is reachable from outside while it runs, so its fixes usually govern who can read what you share.
- <span class="urg-tag urg-tag--routine">Routine</span>Features, dependencies, and packaging.

"Soon" on this page covers every security fix regardless of category or severity, a wider net than the [operating systems and browsers](os-browsers.md) page casts. When you see it, read the entry itself to judge how much weight it carries.

Releases are infrequent and none so far has warranted same-day installation, so this page has no "Now" entries yet.

## OnionShare 2.7.3

> 2026-11-23 · [Upstream release](https://github.com/onionshare/onionshare/releases/tag/v2.7.3){target="_blank"} · [GHSA-c2xx-7wjr-f25x](https://github.com/onionshare/onionshare/security/advisories/GHSA-c2xx-7wjr-f25x){target="_blank"}

- <span class="urg-tag urg-tag--soon">Soon</span>Fixes one security issue in Receive mode, covered by advisory GHSA-c2xx-7wjr-f25x, with no CVE identifier and a moderate severity rating, affecting 2.6.4 through 2.7.2. The advisory includes reproduction steps verified against a real running instance and does not mention active exploitation.
- The issue arises when Receive mode is set to accept text messages only. Before refusing a file upload, OnionShare read the entire request body into memory, and the upload size limit defaults to no limit, so a sender with the receive address could make the computer running Receive mode use a large amount of memory. The release notes put the impact per request at a maximum of 1 GB. This release rejects the upload without reading the whole body. In the advisory's tests, a service with an upload size limit set (added in 2.7) answered with an error (HTTP 413) without reading the whole body into memory.
- Other bug fixes transliterate non-ASCII characters in filenames received in Receive mode so the files keep a proper name, and stop the automatic Tor controller port fallback from looping. The Tails URL, translations for Persian, Albanian, French and Simplified Chinese, and dependencies are also updated.
- Tails ships Debian's 2.6.3, which falls outside the advisory's range. Tails 7.18 on 24 November separately fixed chat not working in Tails (see the [Tails changelog](./tails.md)).

## OnionShare 2.7.2

> 2026-11-07 · [Upstream release](https://github.com/onionshare/onionshare/releases/tag/v2.7.2){target="_blank"} · [GHSA-vc3q-8pwp-9hw6](https://github.com/onionshare/onionshare/security/advisories/GHSA-vc3q-8pwp-9hw6){target="_blank"}

- <span class="urg-tag urg-tag--soon">Soon</span>Fixes two security issues, covered by a single advisory, GHSA-vc3q-8pwp-9hw6, with no CVE identifier and a low severity rating. The advisory says the issues were found through automated code analysis and AI review, then confirmed by reading the code by hand; the proof of concept was never actually run, and the advisory does not mention active exploitation.
- The first affects only the command-line `onionshare-cli`, versions 2.6.1 through 2.7.1; the desktop app is not affected. Share mode stops sharing by default once the files have been downloaded for the first time, and the command-line version prints "Stopped because transfer is complete", yet the server and onion service stayed up, so anyone holding the address (and private key) could download again. If you rely on auto-stop to end a share, you may believe it is closed when it is still open.
- The second is in chat mode and affects 2.6.2 through 2.7.1. Usernames were checked against a sanitised version, but the raw input was what got stored and broadcast. A name containing non-ASCII lookalike letters or bidirectional text control characters (invisible characters that switch text direction) could therefore let one participant appear in the chat under someone else's name, which is exactly what the 2022 fix for CVE-2022-21696 was meant to prevent. Names are escaped on display, so there is no HTML injection. The advisory only rules out the desktop app for the first issue; the chat mode code lives in the web module shared by the desktop and command-line versions.
- The rest are build fixes (extracting GeoIP data from the Tor archive during packaging, and a timer test for reproducible builds), a switch to scoped PySide6 enums, a new Hungarian translation, and dependency updates.

## OnionShare 2.7.1

> 2026-10-29 · [Upstream release](https://github.com/onionshare/onionshare/releases/tag/v2.7.1){target="_blank"}

- <span class="urg-tag urg-tag--routine">Routine</span>Bug fixes and dependency updates. This release has no security fixes of its own, so the question of exploitation does not arise. If you are still on 2.6.5 or earlier, treat this as "Soon": moving up brings the security fix from 2.7 (GHSA-2pj7-hh2q-hjrh) with it, and you can install 2.7.1 directly.
- Fixes freezes, most common on Windows, caused by tor output overloading subprocess pipes. Single-file shares are no longer compressed and can be resumed after an interrupted download (a range request issue).
- Three more crash and error fixes: reporting an exception with no message no longer crashes with a KeyError, `is_authenticated()` is now correctly called as a method, and the Flatpak build no longer crashes after the drag-and-drop alert and can start again without a lock-file problem.

## OnionShare 2.7

> 2026-10-16 · [Upstream release](https://github.com/onionshare/onionshare/releases/tag/v2.7){target="_blank"} · [GHSA-2pj7-hh2q-hjrh](https://github.com/onionshare/onionshare/security/advisories/GHSA-2pj7-hh2q-hjrh){target="_blank"}

- <span class="urg-tag urg-tag--soon">Soon</span>Closes a path that the symlink fix in 2.6.4 missed. 2.6.4 and 2.6.5 are affected, in both the desktop app and `onionshare-cli`. The advisory includes only a proof of concept and does not mention active exploitation.
- GHSA-2pj7-hh2q-hjrh has no CVE identifier and is rated medium severity (CVSS 4.8). CVE-2026-54706 in 2.6.4 blocked symlinks inside a shared directory, but sharing a single file uses a different download path that had no such check. If the shared file is itself a symlink pointing elsewhere, whoever has the onion address can read any local file readable by the OnionShare process. The developers note that this requires the user to share the wrong file, or a computer that is already compromised.
- A new Download mode lets you fetch files someone else is sharing with OnionShare directly inside OnionShare, without opening Tor Browser.
- Connection settings now support WebTunnel bridges (the differences between the transports are covered in [Tor Browser advanced settings](../tools/tor-browser-advanced.md)). The bundled meek-azure is renamed meek, following upstream.
- Receive mode can cap upload size, either per upload or across the whole time the service runs. When you leave Receive mode open for submissions from strangers, this keeps the disk from filling up.
- On Linux and macOS the local web server now listens on a UNIX socket instead of opening a TCP port. The release notes do not explain the reason for the change. The bundled Tor and OnionShare caches move from `~/.config` to `XDG_CACHE_HOME`.
- The bundled tor moves to 0.4.9.14, and the signing key used to verify Tor downloads is updated as well. Fixes include an exception thrown when Receive mode's auto-stop timer runs out while a large file is still uploading, and an overflow in the compression progress bar for large files.
- Supported platforms are unchanged: Windows, macOS, Flatpak and Snap.

## OnionShare 2.6.5

> 2026-07-28 · [Upstream release](https://github.com/onionshare/onionshare/releases/tag/v2.6.5){target="_blank"}

- <span class="urg-tag urg-tag--routine">Routine</span>Dependency updates covering the bundled tor, Python packages, and web-side dependencies. This rating is for people already on 2.6.4.The advisories mention no active exploitation.
- No new features or behaviour changes. If you are still on 2.6.3 or earlier, treat this as "Soon": moving up brings the two security fixes from 2.6.4 with it, and you can install 2.6.5 directly.

## OnionShare 2.6.4

> 2026-06-09 · [Upstream release](https://github.com/onionshare/onionshare/releases/tag/v2.6.4){target="_blank"}

- <span class="urg-tag urg-tag--soon">Soon</span>Fixes two security issues affecting 2.6.3 and earlier. Both the desktop app and `onionshare-cli` are affected, since they share the same web module.
- CVE-2026-54706 ([GHSA-22p9-r2f5-22mf](https://github.com/onionshare/onionshare/security/advisories/GHSA-22p9-r2f5-22mf){target="_blank"}): Share mode and Website mode followed symlinks inside the selected directory and served the link target instead of restricting access to files physically inside that directory. If the shared directory contains attacker-supplied or otherwise untrusted symlinks, whoever has the onion address can read other local files readable by the OnionShare process. Rated medium severity — exploiting it requires getting a symlink into the directory you share.
- CVE-2026-54707 ([GHSA-v833-3823-cmhp](https://github.com/onionshare/onionshare/security/advisories/GHSA-v833-3823-cmhp){target="_blank"}): With "Disable uploading files" enabled in Receive mode, the restriction was not enforced at the write sink. A crafted multipart request still wrote the uploaded bytes to disk; the route handler merely skipped the upload accounting. A service configured as a text-message-only endpoint could therefore be made to write unexpected files. The same release also stops an empty POST payload from creating an empty folder.
- Dependency updates, including the bundled tor and the flatpak runtime.
- Tor connection now shows indeterminate progress and warns the user while it waits, instead of looking unresponsive.

## OnionShare 2.6.3

> 2025-02-25 · [Upstream release](https://github.com/onionshare/onionshare/releases/tag/v2.6.3){target="_blank"}

- <span class="urg-tag urg-tag--routine">Routine</span>The CLI gained `--log-filenames`, showing which URLs are visited in Share and Website mode.This release contains no security fixes.
- A saved persistent onion tab can now start automatically once OnionShare launches and Tor connects.
- Fixed bridge requests and meek as a pluggable transport, plus a fatal error when censorship circumvention returned no bridges.
- Fixed a thread race segfault on CLI shutdown, and the auto-stop timer failing in Share mode after someone had visited the share.
- Added Irish, Slovak, and Tamil interface translations, with improvements across existing languages.
- Documentation now covers every config file parameter, and includes a systemd unit example for persistent onions.
- Packaging: the snap builds for Ubuntu 24.04 and later, ARM64 flatpak packaging was fixed, and armhf support was dropped for now because PySide6 packages are unavailable for that architecture.

## OnionShare 2.6.2

> 2024-03-21 · [Upstream release](https://github.com/onionshare/onionshare/releases/tag/v2.6.2){target="_blank"} · [Upstream security advisories](https://github.com/onionshare/onionshare/security/advisories){target="_blank"}

- <span class="urg-tag urg-tag--soon">Soon</span>An all-security release, concentrated on input handling in Receive mode and Chat mode. The advisories mention no active exploitation.
- Newlines are stripped from History item paths.
- Text messages in Receive mode are capped at 524288 characters.
- Usernames are restricted to specific ASCII characters with control characters removed, and username validation exceptions are handled so users can no longer join silently.
- Users are forcefully disconnected from chat on a `disconnect` event.
- On 23 November 2026 upstream published five advisories for this release's security fixes, which came from a Cure53 security audit (report code TTP-03); none has a CVE identifier. Two are rated high: a chat participant could fake a disconnect event and keep sending and receiving messages under the same name (GHSA-wh24-f3hg-r3h2), and someone could join a chat room to listen in without appearing in the user list or broadcasting a join message (GHSA-r78w-rpvr-g57q). One is rated moderate: control characters in usernames allowed impersonating others (GHSA-9mxm-qp84-xgx6). Two are rated low: a denial of service from unlimited text message length in Receive mode, and newline handling in History. If you still run chat rooms on 2.6.1 or earlier, the participant list may be incomplete.
