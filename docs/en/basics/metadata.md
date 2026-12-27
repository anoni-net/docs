---
title: Metadata, and why it matters
description: End-to-end encryption hides what you said, not who you talked to, when, or from where — and in this region that pattern often ties to a legal identity.
icon: material/file-tree
---

# :material-file-tree: Metadata, and why it matters

Metadata is data that describes other data: who created it, when, and where, but not the content itself. In a photo, the picture is the content, and the time, place, and phone model are metadata, which your phone's gallery shows under the photo's details. In a phone call, the conversation is the content, and who you called, when, and for how long are metadata.

Encryption usually leaves metadata unprotected. Even with end-to-end encryption, where only you and the other person can read the messages, records may remain of who you contact, when, and how often. For many threat models, those records alone are enough to rebuild someone's social circle and daily routine.

This page is a short explainer. EFF's curriculum already covers the topic in depth and in several regional languages, so we keep this tight and route the depth there.

## What "I used encryption" misses

Encryption protects the content from intermediaries. It rarely protects the envelope around it, and even when a tool tries to, the network usually still sees the shape:

- **Who talked to whom**: the sender and recipient sit in email headers and in connection records, plainly.
- **When and how often**: a burst of messages at 2 a.m., a 40-minute call the night before a story runs.
- **How long, how big**: call duration, message size, and timing patterns leak meaning on their own.
- **From where**: the IP address you connect from, and the cell tower your phone registered to, both map closely to location.

A PGP-encrypted email to a lawyer keeps the body unreadable, but "you have an ongoing correspondence with that law firm" is right there in the metadata, and that fact alone can reveal you are dealing with a legal matter. Nobody has to open the letter. The schedule is enough.

This is the depth target for the "confidential is not anonymous" point in [anonymity, privacy, pseudonymity, and confidentiality](./anonymity-vs-privacy.md). A tool can keep your content fully confidential and still expose who you are and who you reach.

<figure markdown="span">
    <img class="diagram-tall" src="https://assets.anoni.net/diagrams/metadata-envelope-v4.en.svg"
        alt="An envelope diagram. On the outside are the sender, the recipient, the time and duration, the message size, the subject line, and how often the two exchange messages, all readable without decrypting anything. Inside is a locked block standing for the end-to-end encrypted letter, which only the recipient can read. To the right are three conclusions drawn from the outside of the envelope alone: that you and a law firm are in regular contact, that you spoke to a reporter for thirty minutes tonight, and that this set of people is your regular circle.">
    <figcaption>Encryption covers what is inside the envelope, and nothing around it</figcaption>
</figure>

The same point drawn out. The ring of fields on the outside is visible to the recipient, to every server along the path, and to whoever controls the link, with no decryption involved. The three conclusions on the right follow from that ring alone.

## The regional sharpener: real-name SIM registration

In much of East and Southeast Asia, buying a SIM card means handing over an ID document. Mandatory SIM-card registration tied to identity is the norm across the region[^1]. That changes what metadata costs you.

When SIM registration is bound to your legal identity, the phone number behind your encrypted messenger often *is* you, on paper. The **call-detail records** held by carriers (who called whom, when, for how long, off which tower) and the **connection logs** that map IP sessions to a subscriber are no longer anonymous traffic statistics. They resolve to a named person, and they are exactly the records that get requested under legal or extralegal pressure. So even a messenger that minimizes its own metadata collection cannot undo the fact that the account was opened against a real-name SIM. In September 2026 Signal began testing a paid, number-free registration called Signal Login in its Android beta, but the payment leaves a trail of its own (see [registering without a phone number](../tools/signal-guide.md#Registering-without-a-phone-number) in the Signal guide).

## What this means in practice

You cannot eliminate metadata, but knowing it exists changes how you reason about a tool. Before trusting "it's encrypted," ask the metadata questions: who can see *that* I'm talking to this person, how often, and from where? Carry that question into your [threat model](./threat-model.md), and use it when you read tool comparisons and the worked examples in [Scenarios](../scenarios/index.md).

## Where to go from here

- [How platforms collect your data](./platform-tracking.md) — the platform-side counterpart: what companies actively collect, rather than what your communications leak
- [Photo metadata remover](../utils/strip-metadata.md) — the one piece of this you can act on in a minute: strip EXIF and GPS from a photo in the browser, with nothing uploaded and every segment listed

- [Why Metadata Matters](https://ssd.eff.org/module/why-metadata-matters){target="_blank"} — EFF Surveillance Self-Defense, the canonical explainer, available in several regional languages.
- [Anonymity, privacy, pseudonymity, and confidentiality](./anonymity-vs-privacy.md) — why confidential content is not the same as an anonymous identity.
- [Your Security Plan](https://ssd.eff.org/module/your-security-plan){target="_blank"} — EFF SSD, to turn "what can the metadata reveal?" into a concrete plan.
- [Scenarios](../scenarios/index.md) — how this plays out for journalists, activists, and others under specific pressure.

[^1]: Mandatory SIM-card registration tied to identity is in force across much of the region, for example Thailand, Vietnam, Indonesia, Malaysia, and the Philippines (under the 2022 SIM Registration Act). See the GSMA overview of [mandatory SIM registration](https://www.gsma.com/public-policy/wp-content/uploads/2021/08/GSMA-Mandatory-Registration-of-Prepaid-SIM-Cards-2021.pdf){target="_blank"} for the regional picture.
