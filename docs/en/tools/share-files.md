---
title: Before you hand over files and photos
description: What to check in a photo, screenshot, PDF or Word file before you share it, how to remove location and author details, which originals to keep, and how to choose a way to send it.
icon: material/file-send-outline
region: [tw]
reviewed:
  date: 2026-12
  scope: iPhone and Word for Windows steps
---

# :material-file-send-outline: Before you hand over files and photos

A photo carries the place and time it was taken. Word files and PDFs often hold the author's name and edit history, and text you covered may still be in the file. You cannot take a copy back, so deal with these things before you post, submit or forward anything.

!!! danger "Files to leave alone for now"

    - **Anything that may become evidence**: do not delete, crop or edit the originals of messages and photos about harassment, fraud, domestic violence or a workplace dispute. Read [records kept as evidence](#Records-kept-as-evidence) first
    - **Internal documents from a company or public body**: do not copy, open or print them with the organization's computers, accounts or network, because that leaves records. Read [digital preparation for whistleblowers](../scenarios/whistleblower.md) and talk to a lawyer or journalist first

## Records kept as evidence

If the other side disputes a screenshot, it is checked against the original conversation on the phone. Until a case is over, keep the phone and its messages, and ask a lawyer or the police before you replace, repair or reset it.

- **Sexual images of minors**: do not open, screenshot, download, copy or forward them, even to keep evidence, because these acts can be crimes. Do not delete what is already on the phone either, and keep the image out of any screenshot of the conversation. Write down the account, web address and time, and ask the police or [Taiwan's center for sexual images](../scenarios/parents-youth.md#Getting-help-in-Taiwan) how to preserve the evidence
- **What to capture**: the other person's account name, the date and time, and the messages before and after
- **What to cover**: leave the other person's name, account and times visible, and cover only uninvolved people. Ask the police, lawyer or social worker whether they need the untouched original
- **Matching copies to originals**: the [screenshot redaction](../utils/redact.md) tool gives every output the same name and no time. Rename each one in order, such as `01` and `02`, and note which original it came from. For many screenshots, follow [turning conversation screenshots into a submission](../utils/cases.md#evidence)
- **Where to keep them**: hold a backup where the other person cannot reach it, and never in a cloud account you share with them

## Preparing a copy

The tools on this site create new files and leave your originals untouched. They also work in a phone browser.

1. **Look at the picture** at full size. Faces, badges, tattoos, licence plates, signs, window views and reflections can identify a person or place. In screenshots, check the status bar, other people in the group and your own account
2. **Cover with solid black** using [screenshot redaction](../utils/redact.md), because blurring can sometimes be reversed[^ssd-protest]. Crop only a copy. The redacted picture is a new file without the original location and time. The tools here do not handle faces or voices in video
3. **Remove metadata** from files that need no redaction, using the table below
4. **Rename the file** to something that does not show its source, such as `photo-1.jpg`
5. **Check the result**: open the file again. Put photos through the metadata stripper once more to see what is left, and search a PDF for names you removed with [Look inside](../utils/pdf-pages.md#Look-inside)

| File | What it may carry | What to do |
|---|---|---|
| Photo | Location, time, phone model | Use the [file metadata stripper](../utils/strip-metadata.md), or [Gears](https://anoni.net/gears/en/strip-metadata/){target="_blank"} for iPhone HEIC photos |
| Video and audio | Location, device model, recording software | Use the same [stripper](../utils/strip-metadata.md). MP4, MOV and M4A files may still hold the recording time |
| Word, Excel, PowerPoint | Author, company, comments, tracked changes | On Windows, save a copy, then in that copy choose File > Info > Check for Issues > Inspect Document[^office], and run the stripper |
| PDF | Author, software, text under black boxes | Delete the text in a copy of the source file and export again, or redact with [Gears](https://anoni.net/gears/en/redact/){target="_blank"}, which turns each page into an image. Then run the stripper |

When you share a photo from an iPhone, you can tap Options and turn off Location[^apple-location]. The time and phone model may remain, and picking a photo from inside another app skips this option.

An organization may also give each recipient a copy with slightly different wording, spacing or invisible characters to trace leaks. Neither metadata removal nor turning pages into images fixes that. Paraphrase where you can, and see [a file from a source](../utils/cases.md#source-file).

## Choosing how to send it

If you know the recipient, [confirm it is really them](./contact-plan.md#Confirming-it-is-really-them). For a lawyer, journalist or official you have not met, call a number from the organization's own website. If a news outlet publishes a submission channel, use that first.

| Method | Good for | Watch for |
|---|---|---|
| Signal | Both sides already have it | Both phones keep a copy. Do not set disappearing messages if the conversation may become evidence |
| [Send](https://send.anoni.net/){target="_blank"} | A recipient who will not install anything | Run by this community and open to anyone. Set a password and a single download, and share the link and password separately. The server cannot read the content but still handles your IP address and the time |
| [OnionShare](./onionshare.md) | Neither side should reveal its IP address | Both sides need Tor, and your computer has to stay online |
| [CryptPad](./what-is-cryptpad.md) | Documents edited together | Anyone with the link can open it, so guard it like a password |
| A USB stick in person | Large files, or leaving no network record | Encrypt it first, for example with [age](./what-is-age.md) |

Messaging apps such as LINE and Messenger, ordinary email attachments and cloud-drive links leave content or records with the provider. Email is fine for a CV once you have cleaned it. Send identity documents, medical records, case files and material from sources another way.

## After you send it

- Remove a share link once you know the recipient has the file
- Clear temporary copies only when they have nothing to do with a case. If something may become evidence, keep the original, the messages, the version you handed over and your notes
- If you have been summoned, or know you are involved in a case, delete nothing and ask a lawyer first

## Files you receive

Do not open files from strangers. If the sender claims to be someone you know or an organization, check through another channel. Even then the file may be harmful, so open it on a device without important data (see [recognizing and preventing phishing](./phishing.md)).

Keep one untouched original, whose metadata may help verify it, and work on a copy. Ask the person who gave it to you before passing it on, since pictures, wording and file names can all identify them.

## Sources and checks

The advice on photos and video follows EFF and the Freedom of the Press Foundation[^ssd-protest][^fpf]. We checked the iPhone and Word for Windows steps against Apple and Microsoft support pages in December 2026, without testing them on devices. The point about original messages draws on an article by a Taiwan High Court judge about photographed chats in criminal cases[^judicial], which we extend to screenshots. This is not legal advice.

## Where to go from here

- [Metadata, and why it matters](../basics/metadata.md): what the details around a file or message reveal
- [Preparing for a device to be searched or taken](./device-checks.md): moving files off your phone before you go out
- [Election observation](../scenarios/activist.md#Location-and-time-in-your-records): when to keep metadata as proof

[^ssd-protest]: [Attending a Protest](https://ssd.eff.org/module/attending-protest){target="_blank"}, EFF Surveillance Self-Defense, reviewed 26 June 2026.
[^fpf]: [Everything you wanted to know about media metadata, but were afraid to ask](https://freedom.press/digisec/blog/everything-you-wanted-know-about-media-metadata-were-afraid-ask/){target="_blank"}, Freedom of the Press Foundation.
[^apple-location]: [Manage location metadata in Photos](https://support.apple.com/guide/personal-safety/ips0d7a5df82/web){target="_blank"}, Apple Personal Safety User Guide, September 2026.
[^office]: [Remove hidden data and personal information by inspecting documents, presentations, or workbooks](https://support.microsoft.com/en-us/office/356b7b5d-77af-44fe-a07f-9aa4d085966f){target="_blank"}, Microsoft Support.
[^judicial]: [Judicial Weekly, issue 2115](https://www.judicial.gov.tw/tw/dl-160510-a157544f4f7c46de8e03e1e001112dac.html){target="_blank"} (PDF, in Chinese), 22 July 2022.
