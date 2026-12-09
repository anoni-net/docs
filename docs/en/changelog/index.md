---
title: Software Changelog
description: Concise English summaries of Tor Browser, Tails, OnionShare and messaging app releases, plus actively exploited flaws in operating systems and browsers, translated from upstream announcements.
icon: material/history
changelog_digest:
  days: 45
  date_format: "{y}-{m}-{d}"
  asof: Data as of {date}, refreshed each time the site is rebuilt
  filter_label: Filter by device and role
  all: All
  latest: "Latest: {title} · {date}"
  pinned: tor
  pinned_note: Nearly every release carries security fixes, so update whenever prompted
  empty_now: Nothing rated Now or Soon in the past 45 days.
  empty_recent: No new entries in the past 45 days.
  empty_filtered: No entries for this option in this period.
  subscribe: Subscribe to "{label}"
  subscribe_urgent: Subscribe to Now and Soon only
  feed_label: "RSS: "
  feed_title: "anoni.net Software Changelog: {label}"
  feed_description: Release and security updates for anonymity tools and operating systems, summarised from upstream announcements. Each item links to the explanation on the anoni.net docs site.
  feed_urgent: Now and Soon
  filters:
    - id: iphone
      label: iPhone and iPad
    - id: mac
      label: Mac
    - id: windows
      label: Windows
    - id: linux
      label: Linux
    - id: android
      label: Android
    - id: tails
      label: Tails
  # These two filters were retired in 2026-12 along with the tor daemon, Arti and OONI pages.
  # People already subscribe to the feeds, so they are still built, each holding one notice
  retired_feeds:
    - id: relay
      label: Running relays or onion services
      date: 2026-12-08
      title: This feed is no longer updated
      notice: "From December 2026 the anoni.net docs software changelog no longer covers tor daemon or Arti releases. Those pages were read mainly by people running relays and onion services, and the docs site now focuses on privacy steps individuals can follow themselves. If you run a relay or onion service, follow upstream directly: the tor daemon ChangeLog at https://gitlab.torproject.org/tpo/core/tor/-/blob/main/ChangeLog and the Arti CHANGELOG at https://gitlab.torproject.org/tpo/core/arti/-/blob/main/CHANGELOG.md."
    - id: ooni
      label: Censorship measurement
      date: 2026-12-08
      title: This feed is no longer updated
      notice: "From December 2026 the anoni.net docs software changelog no longer covers OONI Probe releases, as the docs site now focuses on privacy steps individuals can follow themselves. If you do censorship measurement, follow the GitHub releases upstream: https://github.com/ooni/probe-multiplatform/releases for the cross-platform app and https://github.com/ooni/probe-cli/releases for the measurement engine and command-line tool."
---

# :material-history: Software Changelog

Release-by-release summaries of the anonymity tools our community follows, plus the operating systems people run them on. Routine point releases accumulate here as compact entries. Major events (security audits, architectural shifts, region-specific implications) are covered in [anoni.net News](https://anoni.net/news/en/){target="_blank"}, and full posts written before December 2026 are now in [Articles](https://anoni.net/en/articles/){target="_blank"} on the community homepage.

## Recent updates

<!-- changelog-digest:filter -->

### Needs action

The latest entry from each page with urgency ratings (one per product where a page covers several), listing only Now and Soon. Each page rates urgency on a different basis, noted after the date on every item.

Tor Browser has no urgency rating. Its current stable release is pinned at the top instead; compare it with the version shown under Help → About Tor Browser in the browser menu (in Settings on Android) to see whether you are behind.

<!-- changelog-digest:now -->

### Last 45 days

Every entry from all pages in this period, newest first.

<!-- changelog-digest:recent -->

## Where to start

Most people need two pages: the [Tor changelog](./tor.md) and [actively exploited flaws in operating systems and browsers](./os-browsers.md). If you use Tails, OnionShare, WhatsApp or Signal, add the matching page.

Pages marked "with urgency ratings" use three-colour tags to answer how fast to act. The basis for those ratings is not identical across pages and is explained at the top of each one.

From December 2026 the tor daemon, Arti, OONI, anti-censorship transport and GrapheneOS pages are no longer kept. If you run a relay or onion service, follow the upstream [tor ChangeLog](https://gitlab.torproject.org/tpo/core/tor/-/blob/main/ChangeLog){target="_blank"} and [Arti CHANGELOG](https://gitlab.torproject.org/tpo/core/arti/-/blob/main/CHANGELOG.md){target="_blank"} directly; for censorship measurement, see the OONI Probe [GitHub releases](https://github.com/ooni/probe-multiplatform/releases){target="_blank"}. Anti-censorship transport updates reach you bundled with Tor Browser, and GrapheneOS updates itself, so neither needs separate tracking.

Most of our release translations begin life in zh-TW and reach English on a rolling basis, so these English pages carry fewer entries than the Chinese versions. Every entry links back to the upstream announcement.

## Security contacts in organisations

In NGOs, newsrooms, community groups and small teams, one person often ends up reminding everyone to update. Upstream announcements are scattered across many vendor and project sites, each with its own vocabulary. This page puts them on one rating scale, so that person can turn them into reminders the team understands in a few minutes a month.

Start by listing the devices and tools your team actually uses. Find the matching options under [Recent updates](#Recent-updates), subscribe to those :material-rss-box:{ .rss-icon } RSS feeds, and add "Subscribe to Now and Soon only". A feed reader or a subscription bot in your team chat will both work, and new entries arrive as soon as they are published. The inventory only needs device types and system versions. Do not record who uses Tor or other anonymity tools; a leak of that list does more harm than a missed reminder.

When something is rated Now, pass it on to the people affected the same day. Say which devices and versions are affected, which version to update to and where to check the installed version, and include the link to the entry (every entry heading has its own URL). Linking beats restating numbers: Microsoft and Apple keep revising their advisories after release, and the entries here are updated to match. Before forwarding, check the basis and audience after each item. A Now on Tails, for example, reflects how the project shipped the release rather than evidence of attacks, and only concerns people who use Tails.

Soon ratings and untagged updates can wait for a regular slot, such as a weekly meeting or a monthly internal newsletter. Tor Browser stable now ships roughly every two weeks, so asking people to accept the update prompt whenever it appears works better than relaying each release.

To confirm updates are done, ask members to check their own version numbers rather than report to a central spreadsheet. Where to look is covered in [Check your own version first](./os-browsers.md#Check-your-own-version-first) on the operating systems and browsers page. Flag devices that no longer receive security updates during the inventory and plan to replace them, as no future Now update will cover them.

When briefing managers or partner organisations, cite the upstream announcement each entry links to. The content here is a summary, and upstream numbers take precedence.

## Browsers and messaging apps

The two kinds of software that handle unfamiliar content all day, focused on whether anything is being exploited and which version to update to. Exploited flaws in Chrome and Firefox are on the same page as the operating systems below.

- :material-message-lock-outline: [Messaging app security updates](./messaging.md) — WhatsApp and Signal, with urgency ratings <!-- changelog-latest:messaging -->

## Anonymity tools

Condensed release-by-release from upstream changelogs, keeping version numbers and issue references.

- :simple-torbrowser: [Tor changelog](./tor.md) — Tor Browser stable and alpha channels <!-- changelog-latest:tor -->
- :material-share-variant: [OnionShare changelog](./onionshare.md) — OnionShare file sharing and onion sites (with urgency ratings) <!-- changelog-latest:onionshare -->

## Operating systems

Your device is part of the attack surface. Tails is summarised release by release. Fixes for iPhone, Mac, Windows, Android and the browsers mostly install fine through automatic updates, so they share one page that lists only flaws someone is already exploiting.

- :material-usb-flash-drive-outline: [Tails changelog](./tails.md) — Tails operating system (with urgency ratings) <!-- changelog-latest:tails -->
- :material-shield-alert-outline: [Actively exploited flaws in operating systems and browsers](./os-browsers.md) — iOS, macOS, Windows, Android, Chrome and Firefox, listing only items the vendor flags as exploited or that are in the CISA catalog <!-- changelog-latest:os-browsers -->
