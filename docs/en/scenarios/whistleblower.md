---
title: Digital preparation for insider whistleblowers
description: What to do before, during, and after disclosing wrongdoing inside your own agency or company, the digital traces a disclosure leaves, and where anonymous channels stop protecting you.
icon: material/account-voice
region: [tw]
---

# :material-account-voice: Digital preparation for insider whistleblowers

For someone who finds wrongdoing inside their own agency or company and wants to disclose it, the risk often arrives before any legal process begins. Downloading evidence on the office network, sending it from a work email account, photographing a screen in the office on a personal phone: each leaves a record that can let the organization identify the source internally first. The law protects a whistleblower's position after being identified. Not being identified during the act depends on preparation the whistleblower does beforehand.

This page covers the whistleblower's own side. The journalist's side, receiving and protecting a source, is in [Journalists and source protection](./journalist.md), and the two pages are meant to be read together. This is not legal advice. For a specific case, talk to a lawyer.

## Where the law stands

Taiwan's Public Interest Whistleblower Protection Act came into force in July 2025. It covers employees of the public sector, state-owned enterprises and government-controlled entities, along with contractors providing paid services to them and the contractors' employees. Only named disclosures enter the protection process. To be sure of protection, report first to a designated receiving body (your own agency, prosecutors, the Control Yuan, an ethics unit, and others). If it does not confirm acceptance within 20 days or report the investigation result within six months, and a follow-up gets no response within 10 days, you can then go to legislators, the media, or public-interest groups.

If you go to them first, protection depends on the case being passed to a receiving body and the disclosure being found true. Where the material involves classified national secrets, only disclosure to the bodies the Act designates is protected. Employees of purely private companies are outside the Act and should speak to a lawyer familiar with labour and trade secrets law before acting. Fully anonymous disclosure is not protected either, which leaves the technical preparation below as the only safeguard.

The conditions for protection, the tiers of disclosure channels, and the gaps in the regime are set out on the community site's [Taiwan's Whistleblower Protection Act, from a Technical Angle](https://anoni.net/en/join/privacy-guide/whistleblower/){target="_blank"}.

## The digital traces a disclosure leaves

From the decision to disclose through to sending the material, traces accumulate at several layers:

- **Corporate network**: data loss prevention (DLP) alerts on outbound files, proxy logs, firewall packet records, employee browsing history
- **Endpoints**: USB insertion records, printer logs, cloud clipboards, screenshot tool history
- **Messaging metadata**: send times, recipients, attachment names, and IP addresses across Slack, Teams, and email
- **Company-issued devices**: location history on phones and laptops, SIM binding, and everything mobile device management (MDM) monitors
- **Account and identity logs**: login times, source IP, device fingerprints, and the cross-service linkage single sign-on (SSO) produces
- **Cloud services**: download, sharing, and external access records in Google Workspace and Microsoft 365
- **Money**: transfer records for subsidies or disclosure rewards (see [Why anonymous payments matter](../basics/payments-anonymity.md))
- **Cross-institutional correlation**: everything done outside work on the same phone, the same credit card, or the same account can be linked back

The list is there so you know which records will exist before you act, not to talk anyone out of disclosing.

## Anonymous channels and their limits

Where a disclosure falls outside legal protection, or you choose to stay anonymous, the common options are:

- **SecureDrop**: the anonymous intake system news organizations deploy, running as a Tor onion service, reachable only over Tor and with the server's location hidden
- **Signal and Wire**: the baseline for encrypted messaging, keeping in mind that Signal still leaves metadata about who contacted whom and when
- **Onion intake boxes**: `.onion` channels run by an organization or by individual journalists
- **Encrypted email (PGP)**: high autonomy, high difficulty, with key management the hardest part
- **A disposable device with [Tails](../tools/what-is-tails.md)**: a common approach in sensitive situations, where the whole working environment runs from a USB stick and leaves nothing after shutdown

Each has a boundary (see [Threat modeling](../basics/threat-model.md)). SecureDrop addresses the network in between and leaks inside the news organization, and does nothing about the records left when you downloaded the material on the corporate network. Signal addresses the content being read, while the fact that you contacted a journalist remains observable. Tor addresses identification at the IP layer, and does nothing about the writing style, word choices, and metadata in the documents themselves.

## Before

- **Establish which protections apply to you**: public sector employees, government contractors and their employees in Taiwan follow the Public Interest Whistleblower Protection Act. Employees of purely private companies need a lawyer familiar with labour law and trade secrets law
- **Separate work and personal devices**: do no related research on the corporate network, corporate equipment, or corporate accounts, including looking up the law, searching for a journalist's contact details, or downloading anonymity tools
- **Build an external channel**: a personal device, ideally a newly purchased disposable phone, on a home network or an assessed public Wi-Fi, with Tor and Tails
- **Leave no trail of deliberation**: do not discuss it on corporate messaging, do not tell colleagues, do not post in groups connected to the disclosure
- **Line up support early**: lawyers and advisory NGOs (in Taiwan, the Humanistic Education Foundation, the Taiwan Association for Human Rights, and Citizen Congress Watch, among others) have limited capacity, so make contact before acting

## During

- **Prepare the files**: Remove author, revision and location details and rename the files, following [before you hand over files and photos](../tools/share-files.md). An organization may give each recipient a differently marked copy, which metadata removal does not fix, so ask a lawyer or the journalist how to provide it
- **Avoid filenames that point to you**: personal habits like `Doc1.docx` or `Final2.pdf`
- **Choose the channel**: for first contact, prefer SecureDrop or a journalist's published PGP key over a work email account or a personal messaging app
- **Mind the time and place**: do not access the material on work devices during work hours, and do not upload from the corporate network
- **Keep the money separate**: avoid receiving subsidies or rewards into an account in your own name. The options in [Why anonymous payments matter](../basics/payments-anonymity.md) apply

## After

- **Clean up locally**: once the material is out, clear browsing history, clipboard, temporary files, and recent-documents lists
- **Keep a record of the process**: if the Act's procedure is triggered, contact a lawyer in parallel and note when and how the receiving agency responded, which you will need for a possible move to second-tier external disclosure
- **Prepare for the length of it**: from report to investigation to closure runs months to years, with workplace pressure, litigation, and media exposure along the way, so arrange a support system beforehand

## Next steps

- [Journalists and source protection](./journalist.md): the receiving end, including secure channel deployment, file handling, and cleanup on both sides after publication
- [Threat modeling](../basics/threat-model.md): who the adversary is and which records they can reach
- [Metadata, and why it matters](../basics/metadata.md): the record of who contacted whom and when, beyond encrypted content
- [What Is Tails?](../tools/what-is-tails.md): a portable operating system that leaves no trace
- [Taiwan's Whistleblower Protection Act, from a Technical Angle](https://anoni.net/en/join/privacy-guide/whistleblower/){target="_blank"}: who is covered, the tiers of disclosure, and the gaps in the regime
