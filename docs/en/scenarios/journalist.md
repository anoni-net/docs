---
title: Journalists and source protection
description: Safe first contact, levels of attribution and consent, handling files, keeping sources apart, and which records you can delete after publication and when to ask a lawyer first. Includes Taiwan, Hong Kong and mainland China, with links to FPF and EFF guides.
icon: material/newspaper-variant-outline
region: [tw, hk, cn]
---

# :material-newspaper-variant-outline: Journalists and source protection

When a source is identified, the source usually bears the consequences, often without an editor or lawyer behind them. This page follows the order of a story and shows how to leave fewer records that lead back to them.

For tool-by-tool instructions, use the [Freedom of the Press Foundation's guides](https://freedom.press/digisec/guides/){target="_blank"} and EFF's [Journalist on the Move](https://ssd.eff.org/playlist/journalist-move){target="_blank"}. This page adds what changes in Taiwan, Hong Kong and mainland China.

!!! tip "If you are short of time"

    - Publish a safe way to reach you. If a source writes from work email or a messenger such as LINE, ask them in your first reply to switch
    - Agree on the level of attribution before you discuss content, and confirm it passage by passage
    - Store real names and code names separately, and never put two sources in one group or file
    - Set a deletion schedule in advance, and stop deleting once there is a lawsuit or investigation

## Records that lead back to a source { #The-metadata-problem-comes-first }

Encrypting a conversation does not hide who contacted whom and when. If company logs show that an employee messaged a known reporter the week before a story ran, the content hardly matters. At each step, ask whether someone holding access logs, call records, a cloud backup or your phone could find the source in them. For the background, see [why metadata matters](../basics/metadata.md).

## From first contact to publication { #The-source-protection-lifecycle }

### First contact

Publish contact details on your page or at the end of stories, and choose by what a source can use:

| Channel | Suits | Keep in mind |
|---|---|---|
| [Signal](../tools/signal-guide.md) | Most individual reporters | Publish a username, not a phone number. The conversation stays on the source's phone |
| [OnionShare](../tools/onionshare.md) in receive mode | Receiving files | Your computer must stay on, and the source needs Tor Browser. If you publish the address, turn off the private key requirement |
| [SecureDrop](https://securedrop.org/){target="_blank"} | Newsrooms with technical staff | Needs dedicated equipment and long-term upkeep |
| [An email alias](../tools/email-alias.md) | The easiest way in | The forwarder and both mail providers can see that you are in contact. Switch before you discuss anything sensitive |

If a source reaches you through work email or a messenger such as LINE or Facebook Messenger, do not discuss details there. Your reply also stays in the company's system, so reach them another way if you can. Otherwise reply only "Received. Please contact me this way instead." Do not forward or screenshot their message for colleagues, and ask them not to use work devices or networks to reach you.

You do not have to answer at once. Check whether the message fits the job they claim and which details can be verified. Ask yourself what an impostor would want, such as finding your other sources or getting you to publish something false. If you ask a senior colleague, describe the content and not the person.

### Verifying identity without creating evidence

- Look for public confirmation of the person's role, on a company site or in past interviews. Search while signed out, and do not open their profile on a professional network, because it may show them who looked
- Check whether documents match the organization's format, wording and naming
- Ask them to explain how the work is done, or a recent internal event, and compare it with what you have

Do not ask for an ID card, badge or pay slip, and do not write down a home address or relatives' names that the story does not need. If someone obtains those records, they point straight at the source. If you must see proof, look at it in person and do not photograph it.

### Consent, and what the source actually agreed to

Agree on the level before you discuss content, and confirm it passage by passage. Afterwards, neither of you will remember which sentence belonged where:

| Level | Meaning | What appears in the story |
|---|---|---|
| On the record | You may use name and title | Name, title and quotes |
| Anonymous quote | You may quote under a description | "An engineer who worked on the project said" |
| Background | Only to understand and to guide checking | Nothing is quoted or mentioned |
| Not for use | Stays out of the story | Nothing |

Anonymous quotes go wrong most often, because the description itself may identify someone. If only three people fit "an engineer on that project", use a broader description or move to background.

The source decides how their words are used, and the newsroom decides whether to publish, so say this at the start. If a source asks you not to publish, ask what worries them. It is usually being recognized. Go through the passages about them together and adjust the description.

Do not promise that nobody will know, or that you will never hand over records. Taiwan's Code of Criminal Procedure lists the professions that may refuse to testify, and journalists are not among them[^tw-testify]. Your phone and computer can also be searched. Promise what you can do, such as using only code names in your notes, encrypting the list of real names separately, not mentioning them outside the newsroom, and calling a lawyer if records are demanded.

If a source withdraws before publication, confirm the point elsewhere or drop it. If they withdraw after publication, stop quoting them in later stories. What is already public cannot usually be taken back, so say so at the start. If they suddenly change their mind or do not sound like themselves, first check that they are safe and that it is really them (see [confirming it is really them](../tools/contact-plan.md#Confirming-it-is-really-them)).

If a source is more anxious than you expected, ask what has happened. An investigation may already have begun. If they are not worried at all, tell them what records they may leave (see [preparation for insider whistleblowers](./whistleblower.md)). A source may give you only what suits them, so protect who they are and still check what they say.

### Sources who don't use these tools

Do not push new tools on sources who are older, have poor sight or hearing, or do not use a smartphone. Handle the technical side yourself.

- Ask what they normally use, who set up the phone, and who knows the passcode. If a relative looks after the phone, avoid discussing content on it
- Meet in person where you can, somewhere quiet and familiar that is easy for them to reach. Write down names, dates and figures for them to check, and take the paper with you. Leave no business card or instructions behind
- Landline calls and texts leave records. If you only need to avoid an internal company inquiry, use the source's home landline or personal phone, never a company phone. If the case could reach the courts, meet in person from the start, because earlier call records can still be obtained
- Remove metadata yourself. Before a source deletes originals from their phone, ask a lawyer whether a case may need them. Then follow the order in [a few days before](../tools/device-checks.md#A-few-days-before), and check the phone, the cloud, backups and Recently Deleted separately, because deleting only on the phone after pausing sync leaves the cloud copy in place. Let them handle their own phone while you explain
- Explain that the story will be public, may be republished, and can be seen by family and neighbors. Ask them to tell you in their own words what they understood

### Exchanging files

1. Keep an untouched original, and have the source confirm it with [file hash comparison](../utils/hash.md) or by page count and date, without sending the file back. Copy it by USB stick to a computer that is offline and holds nothing important, and open it there
2. Look for the author, location, revisions and marks that could trace it. Do not remove anything yet, or you cannot check it later
3. Remove metadata only from a copy, when you quote or pass it on (see [before you hand over files and photos](../tools/share-files.md)). For many files, [mat2](https://0xacab.org/jvoisin/mat2){target="_blank"} works in batches
4. Do not publish the original document, because each copy may have different wording, spacing or watermarks. Describe it in your own words. Retyping removes only invisible characters, and a difference in wording can still point to the source

Keep originals and copies encrypted, for example with [local file encryption](../utils/age.md), VeraCrypt or [Tails](../tools/what-is-tails.md) Persistent Storage, and turn on [full-disk encryption](../tools/device-encryption.md). Do not store them in a folder that syncs. To pass files to an editor or lawyer, see [choosing how to send it](../tools/share-files.md#Choosing-how-to-send-it). Do not use ordinary email attachments, cloud share links or messengers such as LINE.

### Interview records

Record audio only if the source clearly agrees and you need direct quotes. Type or write notes in most cases. If the risk is high, or the source does not want notes taken, write it down from memory afterwards.

Use a recorder with no network connection, not a phone, which may back up to the cloud and keeps the recording next to your accounts and location. Move the file to encrypted storage and delete it from the card. An ordinary deletion may be recoverable, so destroy the card when the risk is high.

Keep notes on an encrypted computer or in [CryptPad](../tools/what-is-cryptpad.md), not in Google Docs or Notion. AI transcription or summaries hand the content to a provider, so read [using AI without leaking data](../tools/ai-privacy.md) first. Use code names, and leave out the full company name and any relatives or colleagues who do not matter to the story. Encrypt the list of real names separately, for those who need it only.

### Keeping multiple sources apart

If sources do not know about each other, one who is questioned cannot name the rest.

- Use a different group, file and code list for each source, with no master list
- Decide who in the team handles which source. Others do not need to know
- If someone asks whether there are other sources, always answer that you do not discuss them
- If you take A's detail to B, B may guess who told you. Start from public information or procedure, such as "How does this normally work?", and do not repeat A's wording. It counts as confirmation only if B brings up the same detail unprompted
- Before you file, ask how many people in the organization could know each detail. If it is only a few, change the description, widen the time, or confirm it from public records

### Post-publication cleanup

Tell the source before publication:

- The company may check mailboxes and access logs. Do not bring up the story, and do not keep opening the page
- Agree on a period without contact, and on who will get in touch afterwards and how
- If called in for questioning, they can speak to a lawyer first. They should not lie
- If they have reported to an authority, been called in for questioning, received notice of an investigation or court case, or know that one is likely, they should not delete the conversation. They should turn off disappearing messages and ask a lawyer. Other sources should not clear everything at once after publication either

Set your own schedule before the reporting begins, with the newsroom's lawyer, because you need proof of checking if you are sued:

| Record | What to do |
|---|---|
| Checks against public sources, documents you quoted | Keep, for as long as the lawyer decides |
| Signal conversations with the source | First ask whether they have reported to an authority, been questioned, or may be under investigation. Turn on disappearing messages only if none applies |
| The list of real names | Destroy once you no longer need it for contact or checking |
| Recordings and original files | The lawyer decides, by the risk of a lawsuit |

!!! danger "If you or the source are already sued, investigated or summoned"

    Stop all deletion. Turn off disappearing messages, ask the source to do the same, and then ask a lawyer. Deleting records at that point can be treated as destroying evidence.

### When you are the target

Someone may copy your account to reach your sources. Anthropic's September 2026 abuse report describes one case, in which a real activist's Telegram account was cloned to hold live conversations with their contacts[^anthropic].

- Agree on a question only the two of you can answer, a different one for each source (see [confirming it is really them](../tools/contact-plan.md#Confirming-it-is-really-them))
- Tell sources to check first if a message suddenly asks for new files, a move to another platform, or an immediate reply
- Every few months, search for your name, handle and outlet. If you find a fake account, take a screenshot, warn sources and colleagues, then report it to the platform
- In private groups for cross-border work, know who vouched for each member, and keep code lists and full contact lists out

## Taiwan, Hong Kong and mainland China { #The-regional-angle-that-changes-the-advice }

### Taiwan

- **Call records**: investigators normally need a court order for call and traffic records. For offences with a minimum sentence of ten years, and listed ones that include fraud, computer crime, the National Security Act and the Anti-Infiltration Act, a prosecutor can obtain them directly. Subscriber details need no court order for any offence[^tw-ccsa]. For certain offences, calls and texts can also be intercepted
- **Whistleblowers**: staff and contractors of the public sector and of state-owned or government-controlled enterprises are protected when they report by name to a receiving body. If they come by name to a registered media company, they are protected only if it passes the case to a receiving body within 10 days and the report is found true. An independent reporter may not qualify. Different conditions apply if they reported to a receiving body first, so talk to a lawyer and the source as soon as you receive anything
- **Help**: your newsroom's lawyer, the [Taiwan Association for Human Rights](https://www.tahr.org.tw/){target="_blank"} or the [Judicial Reform Foundation](https://www.jrf.org.tw/){target="_blank"}

### Hong Kong

The 2024 Safeguarding National Security Ordinance has offences covering state secrets and external interference[^hk-snso]. If a document is a state secret, both the source who provides it and the reporter who receives it may break the law. Under the implementation rules for Article 43 of the National Security Law, amended in March 2026, police investigating a national security case can require the person under investigation, anyone who owns or uses a device, or anyone who knows its password to provide that password, usually with a court warrant. Refusing is a crime[^hk-decrypt]. Do not keep a source's identity on your devices.

The Hong Kong Journalists Association still operates, but has been under pressure for years, so contact an international organization first.

### Mainland China

The law gives wide grounds to pursue people who speak to foreign media. The 2023 revision of the Counter-Espionage Law broadened the definition of espionage, and the 2024 revision of the state secrets law brought in "work secrets". Assume that WeChat content can be obtained, that phone numbers and accounts lead to a real person, and that Signal, WhatsApp and Telegram are blocked, with some risk for anyone using a VPN. A source's phone may also be checked at security points, at the border or at work.

- Translators, drivers and people who made introductions face similar risks and still live there after you leave. Explain the risk, let them decide, and use code names for them too. Consider what record a payment leaves
- State security officers can inspect phones and computers, and since 15 September 2026, entry and exit checks can require electronic data (see [the travel page](./asia-travel.md#Mainland-China)). Take [a separate phone](./asia-travel.md#The-clean-device-strategy). Do not bring a source's identity or files with you, or connect to them from there. Your press card or visa can be cancelled, so plan for that with your newsroom
- The risk to people on the ground begins once you have left and the story is out. Agree on a date to stop contact, do not write first, and do not thank anyone publicly. If they contact you, first confirm that it is really them. Leave any decision about someone leaving the country to an experienced organization

## International help

- [Access Now Digital Security Helpline](https://www.accessnow.org/help/){target="_blank"}: attacked accounts or suspicious devices, 24 hours a day
- [Reporters Without Borders](https://rsf.org/en){target="_blank"} and the [Committee to Protect Journalists](https://cpj.org/){target="_blank"}: threats, detention or prosecution
- [Citizen Lab](https://citizenlab.ca/){target="_blank"}: suspected spyware

## Where to go from here

- [Preparation for insider whistleblowers](./whistleblower.md): ask a source to read it before they give you documents
- [Before you hand over files and photos](../tools/share-files.md): authors, locations and marks inside files
- [Preparing for a device to be searched or taken](../tools/device-checks.md): when your phone may be checked on the job
- [Maintaining multiple online identities](../basics/multiple-identities.md): separating the account for sources from your byline
- [Preparing for a network shutdown](./shutdown.md): when you still have to file

[^tw-testify]: [Code of Criminal Procedure, Article 182](https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=C0010001&flno=182){target="_blank"} (in Chinese) — Laws & Regulations Database, checked December 2026.
[^tw-ccsa]: [Communication Security and Surveillance Act, Article 11-1](https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=K0060044&flno=11-1){target="_blank"} (in Chinese) — Laws & Regulations Database, checked December 2026.
[^anthropic]: Page 70 of the report. For page notes, see [our summary](https://anoni.net/en/articles/anthropic-threat-report-taiwan/){target="_blank"}.
[^hk-snso]: [Article 23: Hong Kong's 2024 security law](https://hongkongfp.com/article23-security-law/){target="_blank"} — Hong Kong Free Press, checked December 2026.
[^hk-decrypt]: [Department of Justice paper to the Legislative Council](https://www.doj.gov.hk/tc/legco/pdf/ajls20260324c1.pdf){target="_blank"} (in Chinese) — Hong Kong, March 2026.
