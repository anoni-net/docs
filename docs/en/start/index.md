---
title: Start by role
subtitle: Reading paths by role
description: Five reading paths, one for each role we most often work with — general readers, civil society, newsrooms, independent journalists, and open-source developers. Each path points at pages that already exist on this site.
icon: material/sign-direction
# 公民團體、新聞媒體、獨立記者三條路徑 2026-12 併進本頁（toomore/anoni-net-ws#544），
# 各自一個 ## 小節。hooks/offline_index.py 依這份清單從小節裡的連結解析出「把一條
# 路徑存進裝置」要存的頁面，caution 決定按鈕旁的敏感提醒（三條都含場景頁）。
# id 對到小標的 {#id}，卡片連結與 redirect_maps 也用同一組。
offline_paths:
  - id: civil-society
    caution: true
  - id: media
    caution: true
  - id: independent-journalist
    caution: true
---

# :material-sign-direction: Start by role

This site has a lot of pages, and it is hard to tell on a first visit which ones apply to you. This page gives each role one starting path: three pages for a twenty-minute pass, roughly ten more for a week. The civil society, newsroom, and independent journalist paths are on this page, the general reader path has a page of its own, and the developer card leads to the community site's Take part page, which splits into four routes by what you already have.

Every link points at a page that already exists here. Nothing in these paths is new material.

!!! info "What this site adds, and what it does not"

    For general digital-safety how-to written for a global audience, [EFF Surveillance Self-Defense](https://ssd.eff.org/){target="_blank"} and [Privacy Guides](https://www.privacyguides.org/){target="_blank"} are well-established and we link to them rather than duplicating them. What the paths below add is the regional layer: how a tool behaves across the Sinophone Asia-Pacific and what a local statute changes about your threat model.

    Legal details in these pages are Taiwan-specific unless stated otherwise. Taiwan is the only jurisdiction where this community has first-hand standing. Treat them as worked examples and check your own jurisdiction.

## Five entry points

<div class="grid cards" markdown>

- :material-account-outline:{ .lg .middle } **General readers**

    ---

    No specific adversary, you would just rather not be profiled by platforms and ad networks. Starts with the lowest-cost changes, and is the shared baseline under the other four roles.

    [:octicons-arrow-right-24: General reader path](./everyone.md)

- :material-account-group:{ .lg .middle } **Civil society**

    ---

    Staff and long-term volunteers at advocacy groups, service NGOs, and research organizations. Data inventory, anonymous tip channels, anonymous donations, and data-protection duties.

    [:octicons-arrow-right-24: Civil society path](#civil-society)

- :material-newspaper-variant-outline:{ .lg .middle } **Newsrooms**

    ---

    Organizations with an editorial desk, legal counsel, and IT. Public intake channels, material retention and disclosure requests, verification that does not burn the source.

    [:octicons-arrow-right-24: Newsroom path](#media)

- :material-account-edit-outline:{ .lg .middle } **Independent journalists**

    ---

    Freelancers, one-person outlets, citizen journalists. Compartmentalizing a single device, running an intake channel alone, preparing for border crossings.

    [:octicons-arrow-right-24: Independent journalist path](#independent-journalist)

- :material-console:{ .lg .middle } **Open-source developers**

    ---

    People who run servers, write code, work with data, or write documentation. Running nodes, measurement analysis, campus deployments, and documentation: four lines you can pick up.

    [:octicons-arrow-right-24: Developer path](https://anoni.net/en/join/){target="_blank"}

</div>

## Store a path on your device

Once you know your role, the pages that path links to can be stored on your phone or computer in one go, so they open without a network. Tor Browser and the onion and IPFS editions do not offer offline reading, for the reason given on [Offline reading](../offline.md).

<div id="start-offline"></div>

<script src="../js/offline-library.js"></script>

## Civil society {#civil-society}

For staff and long-term volunteers at advocacy groups, service NGOs, research organizations, and local community groups. An organization's position differs from an individual's: what you are protecting usually belongs to someone else — donors, service users, the employee willing to speak — and they are the ones who carry the consequences.

The twenty-minute pass establishes a basis for deciding; the week fills in enough to actually change how the organization works.

### Three things you are probably dealing with {#civil-society-situations}

#### Organizational data scattered across free services

Shared forms, group chats, files forwarded through members' personal mail. When something goes wrong it is hard to inventory what still exists, who holds it, and whose access was never revoked. Write down what you are protecting and who you are protecting it from before choosing tools.

Fill in the [threat model checklist](../utils/threat-model.md) first. It produces a summary you can take into a meeting.

#### Someone wants to pass you information but will not use a named channel

They may be an employee, a directly affected person, or a witness who does not want to be identified. Ordinary forms and mailboxes leave correlatable records, and the sender has no way to assess the risk. They need a channel they can evaluate for themselves.

See [sending us sensitive material](https://anoni.net/en/join/upload-sensitive/){target="_blank"}, the channel the community uses itself: the file goes to a self-hosted Send instance, the link is set to expire after one download and carries an agreed password.

#### Donors do not want a record, and the organization still has to issue receipts

Charitable-solicitation rules, political-donation law, and anti-money-laundering requirements constrain each other here, and the workable space is narrower than most people expect.

See [anonymous donation channels for advocacy organizations](https://anoni.net/en/join/payments-research/nonprofit-donation/){target="_blank"}, written separately for the organization and for the donor. The legal detail is Taiwan-specific; the structure of the problem is not.

### Three pages for your first twenty minutes {#civil-society-20min}

1. [Threat model checklist](../utils/threat-model.md): three questions, and it flags mismatches in your answers, such as naming a state-level adversary while budgeting the lowest possible effort. What you type is not saved by default and is gone on reload; to keep it, store it encrypted on your device with a passkey
2. [Activists and protest digital safety](../scenarios/activist.md): before, during, and after mobilization, usable as a shared baseline for everyone in the organization
3. [Secure messaging compared](../tools/messaging-comparison.md): read before deciding what the organization uses internally and externally

### Building the foundation over a week {#civil-society-week}

#### Internal collaboration

- [Threat modeling](../basics/threat-model.md): where the three questions come from, which you need when facilitating a team discussion
- [Metadata, and why it matters](../basics/metadata.md): who contacted whom and when, a layer content encryption does not cover
- [What is CryptPad?](../tools/what-is-cryptpad.md): an alternative for shared documents and forms
- [Community services](https://anoni.net/en/services/){target="_blank"}: Matrix, CryptPad, Send, and forms, all community-run and open for use

#### The organization's website

- [Checking and responding to a critical vulnerability on your organisation's website](https://anoni.net/en/join/org-website-vulnerability/){target="_blank"}: which layer of the site is whose to update, what to ask your host or contractor, and the checks after patching

#### Intake and donations

- [Sending us sensitive material](https://anoni.net/en/join/upload-sensitive/){target="_blank"}: the channel the community uses itself, files go through a self-hosted Send instance and links expire on their own
- [File metadata stripper](../utils/strip-metadata.md): clean files in the browser before publishing, nothing is uploaded
- [Anonymous donation channels](https://anoni.net/en/join/payments-research/nonprofit-donation/){target="_blank"}: the full workflow and its legal constraints

#### Regulation, as a worked example {#civil-society-law}

- [Taiwan's 2025 data protection overhaul](https://anoni.net/en/join/privacy-guide/pdpa/){target="_blank"}: what changed for organizations holding personal data
- [Taiwan's whistleblower protection act](https://anoni.net/en/join/privacy-guide/whistleblower/){target="_blank"}: how far the law protects an employee who speaks
- [Governance charter](https://anoni.net/en/about/governance/){target="_blank"}: how this community makes decisions and handles disputes, useful as a reference when drafting your own

### Your own baseline still matters {#civil-society-baseline}

The organisation can have every process in place and still lose the whole thread when one member's account is taken over. The two pages below are role-independent and apply to everyone.

- [What an ordinary person should actually do](../scenarios/everyday-baseline.md): ordered by real-world effect, twenty minutes
- [Networks mistaken for anonymity](../basics/mistaken-for-anonymity.md): why encrypted DNS, IPFS, and similar tools do not make you anonymous, and four questions for judging any tool

### What to take with you {#civil-society-take-away}

- Press "copy summary" after the threat model checklist and paste it into the organization's notes, so the next person does not start over
- Matrix, CryptPad, and Send at [community services](https://anoni.net/en/services/){target="_blank"} are open for use, with nothing to self-host
- Ask in the [public Matrix room](https://anoni.net/en/services/){target="_blank"}, and follow [how to upload sensitive material](https://anoni.net/en/join/upload-sensitive/){target="_blank"} for sensitive files

### What this path does not cover {#civil-society-not-covered}

- **Individual members at a protest**: covered in [activists and protest digital safety](../scenarios/activist.md); the path above lists the organizational layer
- **An account already compromised or a device already lost**: start at [emergency help](../help/index.md)
- **Jurisdictions other than Taiwan**: the regulatory pages above are Taiwan-specific. Hong Kong since the 2020 National Security Law and the 2024 Safeguarding National Security Ordinance, and Mainland China throughout, put advocacy organizations at a risk level Taiwan's material does not model. See [posting on mainland Chinese platforms](../scenarios/mainland-speech.md) and [speaking online from Singapore and Malaysia](../scenarios/singapore-malaysia-speech.md) for the regional differences

## Newsrooms {#media}

For organizations with an editorial desk, legal counsel, and IT. What an organization can do differs from what an individual can: intake channels, material retention, and post-publication cleanup all need cross-team agreement, and no single reporter changing tools will solve them.

For the individual layer, see the [independent journalist path](#independent-journalist).

### Three things you are probably dealing with {#media-situations}

#### The site lists a contact address that no source will use

Ordinary mail leaves a record at both ends, and the sender has no way to assess the risk. People with internal documents generally understand this, which is why they do not write.

See [first contact](../scenarios/journalist.md#First-contact) for what a channel has to offer before it is worth publishing.

#### Material scattered across reporters' personal devices and assorted cloud accounts

Interview audio, photographed documents, message history, spread across personal phones, private cloud storage, and company mail. When a disclosure request arrives, the desk usually cannot say what still exists or who holds it.

See [post-publication cleanup](../scenarios/journalist.md#Post-publication-cleanup), which covers the organizational layer.

#### A leaked document arrives and has to be verified without exposing the source

Verification itself leaves traces. How you phrase a question to a third party, and which details reach print, can narrow the field to a handful of people.

See [keeping multiple sources apart](../scenarios/journalist.md#Keeping-multiple-sources-apart).

### Three pages for your first twenty minutes {#media-20min}

1. [The metadata problem comes first](../scenarios/journalist.md#The-metadata-problem-comes-first): the layer that content encryption does not reach, and the reason the rest of the workflow exists
2. [Threat model checklist](../utils/threat-model.md): three questions producing a summary suitable for an editorial meeting. What you type stays in the browser tab and is never stored
3. [Post-publication cleanup](../scenarios/journalist.md#Post-publication-cleanup): what the organization retains, and for how long, determines what it has to hand over

### Building the process over a week {#media-week}

#### Setting up intake

- [OnionShare](../tools/onionshare.md): a source can send files without registering an account
- [Sending us sensitive material](https://anoni.net/en/join/upload-sensitive/){target="_blank"}: the channel the community uses itself, files go through a self-hosted Send instance and links expire on their own
- [Secure messaging compared](../tools/messaging-comparison.md): what follow-up contact runs on

#### Retention and cleanup

- [Metadata, and why it matters](../basics/metadata.md): what a file carries beyond its contents
- [File metadata stripper](../utils/strip-metadata.md): clean files in the browser before publishing, nothing is uploaded
- [Exchanging files](../scenarios/journalist.md#Exchanging-files): where material lives and who holds the keys

#### Verification and publication

- [Invisible character detector](../utils/invisible.md): includes a section on verifying without burning the source, since invisible markers in a document are a common way to identify who leaked it
- [Keeping multiple sources apart](../scenarios/journalist.md#Keeping-multiple-sources-apart): which details narrow the field once published
- [Interview records](../scenarios/journalist.md#Interview-records): how notes are kept and what to leave out

#### The regional angle {#media-law}

- [The regional angle that changes the advice](../scenarios/journalist.md#The-regional-angle-that-changes-the-advice): how the workflow shifts across the region
- [Taiwan's whistleblower protection act](https://anoni.net/en/join/privacy-guide/whistleblower/){target="_blank"}: how far the law protects an employee who speaks, as a Taiwan-specific worked example
- [Posting on mainland Chinese platforms](../scenarios/mainland-speech.md): relevant when a source or collaborator is inside Mainland China

### Your own baseline still matters {#media-baseline}

The newsroom can have every process in place and still expose a source when one reporter's account is taken over. The two pages below are role-independent and apply to everyone.

- [What an ordinary person should actually do](../scenarios/everyday-baseline.md): ordered by real-world effect, twenty minutes
- [Networks mistaken for anonymity](../basics/mistaken-for-anonymity.md): why encrypted DNS, IPFS, and similar tools do not make you anonymous, and four questions for judging any tool

### What to take with you {#media-take-away}

- Press "copy summary" after the threat model checklist and paste it into the desk's shared notes
- The [invisible character detector](../utils/invisible.md) and [file metadata stripper](../utils/strip-metadata.md) both run in the browser and never send what you process, so they can be recommended to the whole desk as-is
- Ask in the [public Matrix room](https://anoni.net/en/services/){target="_blank"}, and follow [how to upload sensitive material](https://anoni.net/en/join/upload-sensitive/){target="_blank"} for sensitive files

### What this path does not cover {#media-not-covered}

- **Compartmentalizing a reporter's own devices and accounts**: see the [independent journalist path](#independent-journalist)
- **Reporting trips and conferences abroad**: see [device minimization and border crossings in Asia](../scenarios/asia-travel.md)
- **An incident already in progress**: start at [emergency help](../help/index.md)

## Independent journalists {#independent-journalist}

For freelancers, one-person outlets, and citizen journalists. The threats match those facing a staff reporter, while the budget and the available support do not, so the order of priorities has to be rearranged.

If you have an editorial desk, legal counsel, and IT, see the [newsroom path](#media).

### Three things you are probably dealing with {#independent-journalist-situations}

#### One phone and one laptop carrying both the work and the life

The same phone contacts sources, contacts family, and logs into your bank. When a device is lost or seized, what you lose is everything at once, and the source contact history is in there too.

Start with [maintaining multiple online identities](../basics/multiple-identities.md), which covers compartmentalization generally.

#### No institutional address, so sources can only reach you through a personal account

They message your public profile, and both the content and the fact of the connection stay with the platform. You need a channel you can post publicly, one a source can evaluate for themselves.

See [first contact](../scenarios/journalist.md#First-contact). One person can run this.

#### Reporting abroad, with devices to bring through a border

Device inspection at entry is routine in parts of the region, and both unlocking and refusing carry a cost. If source contact history is on the device, the risk lands on the source.

See [device minimization and border crossings in Asia](../scenarios/asia-travel.md), covering fourteen jurisdictions.

### Three pages for your first twenty minutes {#independent-journalist-20min}

1. [Journalists and source protection](../scenarios/journalist.md): first contact through publication, read once end to end for the overall shape
2. [Threat model checklist](../utils/threat-model.md): three questions, and it flags mismatches such as naming a state-level adversary while budgeting the lowest possible effort. What you type is not saved by default and is gone on reload; to keep it, store it encrypted on your device with a passkey
3. [Maintaining multiple online identities](../basics/multiple-identities.md): one person sustaining several identities does it through rules rather than tools

### Building the foundation over a week {#independent-journalist-week}

#### Separate the work from the life

- [Email aliases, and who you hand your trust to](../tools/email-alias.md): a signup address separate from a reporting address, at very low cost
- [Getting started with password managers](../tools/password-manager.md): compartmentalizing multiplies accounts beyond what anyone remembers
- [Passphrase and password generator](../utils/passphrase.md): generated in the browser, nothing is uploaded
- [Secure messaging compared](../tools/messaging-comparison.md): what source contact runs on

#### What one person can still do

- [What is Tor?](../tools/what-is-tor.md): research without showing the subject that you are researching them
- [OnionShare](../tools/onionshare.md): a source can send files without an account, and you do not have to run a server
- [What is Tails?](../tools/what-is-tails.md): a clean working environment for the most sensitive material
- [File metadata stripper](../utils/strip-metadata.md): strip coordinates and device details from photos and documents before filing

#### Going out to report

- [Device minimization and border crossings in Asia](../scenarios/asia-travel.md): censorship, SIM registration, and device inspection across fourteen jurisdictions; when your destination is not on that list, [copy the prompts on the page](../scenarios/asia-travel.md#ai-briefing) and produce your own briefing

#### The regional angle {#independent-journalist-law}

- [The regional angle that changes the advice](../scenarios/journalist.md#The-regional-angle-that-changes-the-advice): how the workflow shifts across the region
- [Taiwan's whistleblower protection act](https://anoni.net/en/join/privacy-guide/whistleblower/){target="_blank"}: a Taiwan-specific worked example of how far the law protects a source
- [Posting on mainland Chinese platforms](../scenarios/mainland-speech.md): relevant when a source or collaborator is inside Mainland China

### Your own baseline still matters {#independent-journalist-baseline}

Working alone, your personal baseline is your work baseline: the same accounts and the same device carry both.

- [What an ordinary person should actually do](../scenarios/everyday-baseline.md): ordered by real-world effect, twenty minutes
- [Networks mistaken for anonymity](../basics/mistaken-for-anonymity.md): why encrypted DNS, IPFS, and similar tools do not make you anonymous, and four questions for judging any tool

### What to take with you {#independent-journalist-take-away}

- Press "copy summary" after the threat model checklist, paste it somewhere you choose, and fill it in again when you change beats
- [Invisible character detector](../utils/invisible.md): scan a document when you receive it, since invisible markers are a common way to identify who leaked it
- Matrix, CryptPad, and Send at [community services](https://anoni.net/en/services/){target="_blank"} are open for use, so a one-person outlet does not have to self-host
- Ask in the [public Matrix room](https://anoni.net/en/services/){target="_blank"}, and follow [how to upload sensitive material](https://anoni.net/en/join/upload-sensitive/){target="_blank"} for sensitive files

### What this path does not cover {#independent-journalist-not-covered}

- **Organizational retention and disclosure requests**: see the [newsroom path](#media)
- **An incident already in progress**: start at [emergency help](../help/index.md)
- **Working inside Mainland China**: the assumptions above do not hold there. [Posting on mainland Chinese platforms](../scenarios/mainland-speech.md) is much closer to that situation

## How this differs from the other entry points

| What you are looking for | Where to go |
|---|---|
| Who I am, and which pages to read first | This page |
| A complete workflow for a specific risk | [Scenarios](../scenarios/index.md) |
| What a tool does, its limits, how to configure it | [Tools](../tools/index.md) |
| What anonymity, privacy, and metadata actually mean | [Concepts](../basics/index.md) |
| Measurement and regulation across the region | [OONI Coverage](https://anoni.net/en/projects/asn-coverage/){target="_blank"} and the [regulatory explainers](https://anoni.net/en/join/privacy-guide/){target="_blank"} on the community site |
| Joining the community | [Community](https://anoni.net/en/join/){target="_blank"} |
| Help right now | [Emergency help](../help/index.md) |

## If none of these fit

These five are the audiences this community works with most often, and plenty of situations fall outside them. Tell us about yours in the [public Matrix room](https://anoni.net/en/services/){target="_blank"} and it helps us decide which entry point to write next. To share practical experience, write to [whisper@anoni.net](mailto:whisper@anoni.net). Email records the sender and the time, so if you need to stay anonymous, send it from a new mailbox through Tor Browser.
