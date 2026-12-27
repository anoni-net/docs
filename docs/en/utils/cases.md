---
title: Browser tools in practice
description: Nine concrete situations, each walking through the utilities in order from start to finish. They cover an advertising profile, a job application, a secondhand listing, a suspicious link, a new colleague's device review, a list for an outside partner, a workshop, a file from a source, and screenshots for a submission.
icon: material/transit-connection-variant
---

# :material-transit-connection-variant: Browser tools in practice { #Utilities-in-practice }

Each utility covers one action, and one thing on your plate usually runs through two or three of them. The nine situations below each walk one of those paths from start to finish. The everyday cases assume no particular role or threat. The cases at work are written against the kinds of work this site serves. For a short table of which tools go with which task, see [How the tools connect](index.md#How-the-tools-connect).

Every tool used in these cases runs in your browser, and neither the files nor anything you paste in leaves your device. Once the pages are saved to your device they work without a network connection. See [offline reading](../offline.md).

## Everyday cases {#everyday}

### The ads seem to know what you are thinking {#profile}

#### Accurate to an uncomfortable degree

Last week you mentioned a brand of shoes to a friend, and for the past few days your feed has kept showing them. You did not search for them and you did not open a single related page.

The first thought is usually that the phone is listening. That explanation is intuitive, and it is also the one with the least evidence behind it. What the research actually found, and what putting your attention on the microphone costs you, is set out in [how platforms collect your data](../basics/platform-tracking.md). The short version: none of this requires a microphone, and the alternatives are far cheaper to run.

Rather than guessing whether anyone is listening, open a page and see for yourself what they actually receive.

#### Handed over on page load, without a prompt

Open [What your browser gives away](leaks.md). Every item listed there reaches a website the moment you open a page, without asking you and without needing your consent. Every website receives the same things.

The list holds your operating system, browser version, screen dimensions, time zone, language, graphics card model, which fonts are installed, and battery status. Individually none of it stands out, and hundreds of millions of people share your operating system.

#### Together they identify a person

Look at the eight-character short code at the top. It is computed from several of the stable values above.

The same browser produces the same code every time you open the page. Without logging in and without accepting a single cookie, those values already give you an identifier that follows you. That is the skeleton of a profile, and your behaviour across different sites can be strung onto the same code.

An identifier that connects "the person who looked at shoes last week" with "the person reading this feed now" is what holds a profile together. Your name plays no part in it.

#### Open it again in a different browser

Open the same page in another browser and see whether the short code changes. To find out which value moved, each item has a reference line underneath stating what Tor Browser reports instead.

Open it in [Tor Browser](../tools/what-is-tor.md) and the time zone becomes UTC, the language becomes en-US, the graphics card becomes a generic string, and the font list narrows to one fixed set. Its approach is to make every user look identical so sites cannot tell them apart. That works better than switching features off one by one, because switching something off is itself a distinguishing trait, and the more you disable the more recognisable you become.

For how it all works, see [browser fingerprinting](../basics/browser-fingerprinting.md).

#### Links carry identifiers too

The other half of a profile lives in URLs.

Paste any link you received recently into the [URL cleaner](clean-url.md) and it pulls out the tracking parameters, naming who does the tracking in each case. Links copied out of social platforms are the clearest example, often trailing a long string of identifiers.

That string records who handed the link to whom. Clean it before forwarding, otherwise passing it on adds your own hand to the chain.

#### What the list cannot prove

The list covers what a website can receive, not who actually took it or what they did with it. Reading it does not mean you are being tracked, and it does not mean you are not.

That page collects none of the values it lists. The computation happens in your browser and nothing survives closing the tab.

For what to adjust once you know what is available, see [what an ordinary person should actually do](../scenarios/everyday-baseline.md), which ranks measures by real effect and names the ones that are overrated.

#### The same path applies well beyond advertising

The same order works for any "how did it know" moment:

- A new device where the login page claims to recognise you
- Recommendations about you appearing while logged out
- Two accounts that never added each other being linked by a platform
- Simply wanting to know how identifiable you are on a given site

### Sending out a job application {#resume}

#### The deadline is midnight tonight

The CV is an edit of the version you wrote three months ago. The portfolio is three separate PDFs, and page 4 of one of them shows internal work your previous employer has not published. The two certificates you photographed with your phone came out sideways. The employer wants one file, not three attachments.

Search for "merge PDF" and the first page of results is almost entirely free online services. You upload your CV and portfolio to an unfamiliar server and get a merged file back. One of those services states in its privacy policy that files are deleted within two hours of processing. That sentence is clear, and it also means your complete file sits on someone else's server for those two hours.

#### Three things, all on one page

Use [PDF page tidy-up](pdf-pages.md). All three happen in the same place.

1. Drag all three files in and use "move up" and "move down" to order the CV, portfolio, and certificates.
2. To drop the internal page, type `1-3, 5-` into the page range box for that file. Page 4 is skipped.
3. Rotate the two certificate pages.

After you generate the output, the page reads the result back in and compares the page count, rotation, and dimensions against what you selected. If they do not match, the download is not offered. A wrong output looks exactly like a correct one, most people do not open it to check, and by the time the recipient notices a missing page the file has already been sent.

#### The author field names a different company

PDFs exported from a word processor or presentation tool usually carry document-level fields: the account name on your computer, a company name, an operating system version, and a creation timestamp down to the second. Applying to company A with an attachment whose author field names company B is an easy mistake to make, and the recipient sees it in the document properties.

The file you generate here is newly built. Title, author, subject, keywords, producer, and creation date are all left empty. The filename is always `pages.pdf`, because an original name like `CV_final_v3_edited.pdf` carries information of its own. Rename it to what you want before sending.

#### Text under a black box is still in the file

If a client name in the portfolio was covered with a black rectangle in a presentation tool and then exported to PDF, that text is still in the file. Anyone who receives it can select and copy it out. This is the most common way redaction fails.

The "see what is inside" section on the same page has a search box. Paste in the client name, a case number, or anything you believe you covered up, and the result shows which page that text is still on. If it is still there, go back to the original presentation, delete those pages, and rebuild them. Do not cover it a second time in the PDF.

#### Photo metadata has to be handled earlier

Whether EXIF data and GPS coordinates from your photos survive into a PDF depends on which software you use to export. To be sure, run the images through the [File metadata remover](strip-metadata.md) before you place them in the presentation. After the PDF exists, that step is too late.

The same applies to what is visible on screen. If a portfolio screenshot shows a colleague's name or a client's internal system, use [Screenshot redaction](redact.md) to fill it with solid black before placing it.

#### The same path applies well beyond job applications

Any PDF you hand over follows the same order: arrange the pages, search to confirm, rename, then send.

- Attachments for a complaint or an appeal, where the recipient wants one file and you have several separate scans
- Expense claims, where receipt scans need to be merged in order and the sideways ones rotated
- A contract where the other side only needs annex three, and the remaining pages have no reason to travel with it
- A submission or application, where the portfolio should drop the pages that are not public yet

### Selling things on a secondhand marketplace {#secondhand}

#### Fourteen photos ready to list

The moving date is set. The table, the cabinet, and a refrigerator need to go. You took fourteen photos on your phone and plan to list all of them.

The photos contain things you did not pay attention to. The one of the front door shows the house number. The refrigerator shot has a window behind it and the sign on the building opposite is perfectly readable. On the table in another shot lies a utility bill, addressee name facing up. Each file also records the GPS coordinates where it was taken, a timestamp down to the second, and the phone model.

Whether a marketplace strips capture data for you varies between platforms and changes between app versions. Handle it once yourself and you do not have to track what they do.

#### Two tools, and usually you only need one

Two tools on the site cover this, and they handle different things.

[Screenshot redaction](redact.md) handles what is visible on screen: the house number, the sign, the name on the bill, a neighbour's face. These are in the picture itself, so removing capture data from the file does nothing for them.

[File metadata remover](strip-metadata.md) handles what is not visible: GPS coordinates, capture time, phone model, the name of any software that edited the file.

For the photos that need something covered, screenshot redaction alone is enough. Its output is a newly encoded file, and neither the original metadata nor the original filename carries over, so there is no need to run the remover afterwards. For photos with nothing to cover, where you only want the capture data gone, the remover on its own does the job.

#### Drawing fewer boxes

Drag the image into [Screenshot redaction](redact.md) and press "find faces automatically" first. Detected faces are outlined in blue, and at that point nothing has been covered yet. Click any blue box that does not need covering to remove it, then press "redact all" for the rest.

Add what the detector missed yourself: press and drag a box over the house number or the name on the bill, and it fills with black when you release.

The boxes are filled with solid black. Pixelation averages a region into large blocks and blurring mixes each pixel with its neighbours. Both preserve statistical features of the original content, and text is especially recoverable. Open source tools that reverse pixelated text have been public since 2020.

While blue boxes remain, "generate redacted image" stays disabled. That is deliberate. The detector found something and you have not decided about it yet, and an image handed over in that state is an unredacted image.

#### What stays and what goes

Drop the photos with nothing to cover into the [File metadata remover](strip-metadata.md). Not a single bit of the image compression data is touched. The EXIF, GPS, and device model segments come off, and the picture itself is unchanged. When it finishes, it lists segment by segment what was kept and what was removed.

#### When a buyer asks you for ID

A common message after listing is that the buyer, to confirm you are not a scammer, would like a photo of your ID card or driving licence first.

The safer answer is no. A secondhand sale does not require either side to produce identity documents, and the platform itself will not ask you to send them to another user. If you are genuinely asked, switch to the platform's own verification instead, so the platform does the confirming and no identity images pass between you and the other person.

If you already sent something, read [personal data exposed or published](../help/index.md#Personal-data-exposed-or-published-doxxing).

#### The same path applies well beyond secondhand sales

Any situation where photos leave your hands works the same way. Look at the picture first, then at the file.

- Photos from a flat viewing, to discuss with the people you will live with
- Event photos for a submission or a social media post
- Conversation screenshots for a platform report or for a lawyer
- Damage photos for an insurance claim or a repair quote

### A link forwarded into a group chat {#link}

#### What the message looks like

The neighbourhood group chat lit up this morning with a forward: a subsidy programme is open for registration, places are limited, complete it today. Below it a URL, and next to that a QR code image with a note saying scanning is faster.

The person who forwarded it is a neighbour you know. Where the message came from before that is several hands back. The URL looks like a government site, and the domain does contain those familiar letters.

Opening it is the worst available option. The moment you do, whoever is on the other end has your IP address, your device, and your browser details, and you still have not worked out what the thing is.

#### Start with what is in the QR code

Save the image and drop it into the [QR code reader](qr-read.md). The image is decoded in your browser and is not uploaded.

When the result is a URL, the host appears on its own line, and there is deliberately no button to open it. That missing button is the design. During a check, the button is exactly where a hand slips.

A QR code offers no clues of its own. Printed on paper, stuck to a pole, or attached to a message, they all look the same and none of them reveals its destination. An app that scans and jumps straight there removes the moment of judgement entirely.

#### The real destination is the registered domain

Paste the decoded URL into the [URL cleaner](clean-url.md). It does two things.

First, it isolates the registered domain. Nearly every impersonation plays with this position: putting an agency name in a subdomain (`gov-tw.example.com` actually lands on `example.com`), adding words alongside it (`gov-tw-service.com`), or swapping in a letter that looks like another one. Those familiar letters in the message may not appear anywhere in the registered domain.

Second, it pulls out tracking parameters and removes them, naming who is doing the tracking in each case. A URL forwarded through several hands often carries an identifier from each of them. If you want to forward the link to someone else to ask about it, clean it first, otherwise you add your own hand to the chain as you pass it on.

Google and Facebook redirect wrappers are unpacked too. Those URLs hide the real destination inside a parameter.

#### The text of the message is worth a look as well

Paste the whole message into the [Invisible character detector](invisible.md). It marks the positions of zero-width characters, direction controls, tag characters, and homoglyphs, and explains what each category is.

Homoglyphs matter most here. Replace the Latin `a` with the Cyrillic `а` and the two look identical on screen while the domain is an entirely different one. Direction control characters can make a string display in the opposite order to the one it is stored in.

The detector can prove presence, not absence. A clean result means none of these known categories are present, and it does not mean the link is safe. It is one step in a check.

#### After the checks

If the registered domain does not match the agency named in the message, or the text uses homoglyphs, the forward can stop with you.

If you want to explain it to the group, screenshot the part of the [URL cleaner](clean-url.md) that isolates the registered domain. That works far better than saying the link looks odd. Run the screenshot through [Screenshot redaction](redact.md) before sending it, because group chat screenshots usually carry other members' names and profile pictures.

If you genuinely need to do the thing, navigate to the agency's own site yourself. Searching for the official site runs into fake ones that bought the keywords, so your own existing bookmark is the most reliable route.

#### One ordering problem if you use Tor Browser

Setting [Tor Browser's security level](../tools/tor-browser-advanced.md) to Safest disables JavaScript entirely, and these three tools stop responding.

Keep the two activities separate. Open the suspicious site at the high security level, copy out the text or image you want to check, switch back to Standard, check it, then set the level back. These three tools make no outbound connections, so opening them at Standard adds nothing to your exposure on that suspicious site.

#### The same path applies well beyond group chat forwards

The same order works for anything that arrives without a clear provenance.

- A text message saying a delivery failed, please tap the link to reschedule
- An email saying your account has a problem, with a link to a login page
- A QR code on a pole, a flyer, or a restaurant table sticker
- A form URL inside a job posting that wants you to fill it in first

## Cases at work {#work}

### Walking a new colleague through a device review {#onboarding}

#### One hour on their first day

Someone starts next week. Their shared drive access is provisioned and they have been added to the group chats. Nobody has talked to them about the laptop and phone in their hands, or about what the work they are about to touch actually requires.

The moment for this is before access is granted rather than after. Starting the conversation once they have already been reading three weeks of discussion means three weeks of exposure has already happened.

Book an hour, sit down together, and work through the [Threat model checklist](threat-model.md).

#### The three questions need a second person asking

The checklist asks three things: what you are protecting, who you are protecting it from, and how much you are willing to spend.

Filled in alone, the answers come out generic. "Protect personal data", "keep hackers out", "as much as I can": all three are correct, and none of them leads to a next step. With someone asking follow-ups it goes differently. The "what" becomes which specific files on which machine. The "who" becomes whether it is a passing stranger or somebody who knows you. The "how much" becomes five extra minutes a day or a separate work machine.

The person asking does not need to be a security specialist. They need to be willing to ask "which one specifically" after each answer.

#### The mismatch list is the useful part

Each of the three answers looks reasonable on its own, and together they often do not hold up. The checklist flags where they fail to line up.

The most common one is picking law enforcement or a state-level adversary while setting the cost to the lowest option. Several others recur too:

- Protecting against someone in an intimate relationship, without listing devices among the things to protect
- Defending only against passing strangers, while planning to overhaul an entire workflow
- Protecting a source's identity, without counting who contacts whom

Answering one question at a time hides the conflict. Laid out side by side, the gap surfaces on its own. The hour produces that mismatch list. The answers themselves matter less.

#### Pick what the next three months hold

From the review, move to [My preparation checklist](checklist.md), which collects the site's recommended actions into something you can tick off.

Do not tick everything. Pick three to five items that address the gaps the mismatch list surfaced, which is roughly what three months can absorb. The rest stays on the list for a later pass.

Your new colleague should leave that hour holding specific things to do rather than a reading list.

#### The progress stays on their device

Once the list is ticked, build a passkey for this site with [Passkey as your key](passkey.md) and use it to encrypt what they selected. A fingerprint gets them back to their progress next time.

Say this part plainly: there is no account, there is no server, and the site stores nothing. The organisation cannot see what they ticked, and neither can you. It is their list, not an audit form to hand back.

Store the passkey in their own password manager or keychain. [Local file encryption](age.md) can use the same key later, so there is no separate passphrase to remember.

#### What that hour does not do

A review is not an audit and it produces nothing to report upward. Compliance documentation is a separate exercise. This one is for them.

The list is alive. Changing jobs, picking up a new project, or a change at home all move the threat model, and answers left untouched for three years are not answers. Sit down again six months later and it usually takes fifteen minutes.

#### The same path applies well beyond onboarding

Any situation where you help someone else establish a starting point works the same way:

- A briefing before a volunteer joins
- A collaborator before you start exchanging material
- Family or friends asking where to begin
- Yourself, redoing it after a gap

### Handing a list to an outside partner {#roster}

#### Three hundred rows in a spreadsheet

The filing deadline is close and the accountant wants the donation records. The file is on your computer: three hundred or so rows, each with a name, a phone number, an address, and an amount.

In previous years it went out as an email attachment. That file then exists in several places at once: their mailbox, your sent folder, the mail servers at both ends, and whatever automatic backup either side runs. The list itself is not encrypted, so anyone with access to those mailboxes has the list.

The annual filing comes round once a year, and accountants are not the only recipients. Contracted designers, collaborating researchers, and partners on a joint application all end up needing a list from you.

#### Draw a passphrase first

Go to the [Passphrase and password generator](passphrase.md) and draw one. The page shows how much entropy it has, which is roughly how many attempts guessing it would take.

Draw rather than invent, because people rarely come up with anything random enough. A birthday, the organisation's initials, or last year's passphrase with a digit appended all rank early in a dictionary attack.

#### Encrypt before it leaves

Drag the spreadsheet into [Local file encryption](age.md), set the key type to passphrase, and paste in the one you just drew.

Once it finishes, the page decrypts the result with the same passphrase and compares it before offering the download. That step catches a mistyped or truncated passphrase, an error that looks like nothing at all at the time and surfaces days later when the other side cannot open the file.

The output is the age format, which any computer with the age command line tool can open. You do not have to come back to this site. If your accountant works on the command line, what you send is no different from what they usually receive.

#### The passphrase takes a different route

Send the ciphertext by email and hand over the passphrase some other way: say it in person, read it out on a call, or use a different messaging app.

Putting both in the same email is the same as not encrypting it. Whoever reaches that email has both halves.

To keep the passphrase, store it in your password manager with a note saying which file it belongs to. The filing comes round again next year.

#### An encrypted file still gets a hash

[Local file encryption](age.md) stops the contents being read. [File hash comparison](hash.md) confirms the contents have not changed. The two are independent of each other.

Compute the SHA-256 of the encrypted file and give that string to the recipient separately from the passphrase. They hash what arrives, compare, and only then decrypt.

This buys you the ability to tell two failures apart. If they cannot open it and the hash matches, the problem is the passphrase, so read it out again. If the hash does not match, the file was damaged or swapped in transit and resending is the only thing that helps. Without this step, two completely different problems look identical.

#### A recipient with an age public key needs no passphrase

For a long-term partner, ask them to generate an age key and send you the public half. Switch the key type to "public key", paste theirs in, and they decrypt with their own private key. No passphrase to arrange.

Frequently used public keys can be named and stored in the recipient book, so next time you pick one from a list. The recipient book lives in the same passkey-encrypted store as [My preparation checklist](checklist.md).

When you encrypt only to someone else's public key, you have nothing locally that can decrypt it to verify. On a first exchange, send a test file and ask them to confirm it opens before you send the real one. To keep a copy you can open yourself, add your own public key on its own line.

Your own public key must be the same kind as theirs; the tool blocks a mix of the two. If they gave you a post-quantum key starting with `age1pq1`, use the post-quantum key the tool generates by default. If theirs is an X25519 key starting with `age1`, ask them to generate a new one with age 1.4.0 or later (post-quantum is the default there), or tick "Generate an X25519 key instead" to match them.

#### The same path applies well beyond annual filings

Any list or spreadsheet leaving the organisation works the same way:

- A roster for a contracted designer, or an address list for mailing labels
- Raw survey responses for a collaborating researcher
- Participant lists exchanged when applying for something jointly
- Event registrations going to a venue or an insurer

### Handing things out at a workshop {#workshop}

#### Twenty people, one afternoon

The room is booked and the projector works. Participants bring their own devices: phones, laptops, tablets, at least three operating systems between them.

Several things have to reach them. A URL for the materials, a line of Tor bridge configuration, a configuration file of a few kilobytes, and a PDF of the materials that runs to forty-odd megabytes.

The venue Wi-Fi belongs to the host and the password is on the wall. Whether it can move files is one question. Whether you want twenty devices joining a network you do not control just to collect a file is another.

Anything that requires installing software is expensive here. Published training preparation guidance puts the budget at 90 minutes to get a room of learners through installing one new tool, and the whole afternoon is three hours.

#### Long strings go on a printed QR code

The materials URL, an onion address, and bridge configuration have one thing in common: they are long, easy to mistype, and nobody gets one right the first time.

Use the [QR code generator](qrcode.md) to turn the string into a QR code and download it as SVG. SVG scales without going fuzzy, so it is legible both projected on the screen and printed on A4 taped to the wall.

Nothing passes through a server along the way. A printed copy works in a venue with no connectivity, and the same sheet works again at the next session.

Bridge lines of eighty-odd characters especially deserve this treatment. Reading one out character by character goes wrong easily, and the people who mistype it conclude the bridge is dead.

#### Files of a few kilobytes travel by screen and camera

Configuration files, keys, and signatures in the range of a few to a few tens of kilobytes go through the [QR code frame stream](qr-stream.md). The file is split into a series of QR codes that cycle on your screen, and the other device reads them back with its camera and reassembles the original.

There is no pairing between the two devices, no shared network, and no server. Your laptop holds up its screen and the participant points a phone at it.

The channel is slow, roughly one to three kilobytes per second, and files over 512 KB are rejected. That number measures human patience rather than a technical ceiling: 512 KB at default settings plays for four minutes twenty, and one pass is usually not enough.

No separate hash check is needed afterwards. The sending side puts the original file's SHA-256 into the first frame, the receiving side computes it again once the pieces are assembled, and the screen tells you directly whether they match.

#### Large files still need a USB stick

A forty-megabyte PDF is out of range for the frame stream, and forcing it would leave twenty people holding up phones for ten minutes.

If usable connectivity exists, [OnionShare](../tools/onionshare.md) is built for exactly this. Without connectivity, a USB stick going device to device is what is left.

That route adds a step. On your own machine, use [File hash comparison](hash.md) to compute the SHA-256 of the materials and project that string on the screen. Participants compute it again after copying and compare against what is on the wall.

This catches copy errors, and it also catches a stick whose contents were swapped somewhere along the way. Twenty people take turns with the same stick and you will not see what happens in between. Computing a hash requires no installation, [File hash comparison](hash.md) opens in a venue with no connectivity, and it handles files of several gigabytes.

#### Practising with files before sharing them

If the workshop also covers preparing files before sharing them, Gears, the community's file workbench, has a [practice page](https://anoni.net/gears/en/practice/){target="_blank"} that chains a few tools into three exercises: removing a photo's location, blacking out names and phone numbers on a screenshot, and encrypting a photo for the person next to you. Each exercise lists the steps and the buttons to press, so you can lead the room through it and participants can redo it on their own afterwards.

The first two exercises need no model download and work offline once Gears has been opened. Ask participants to photograph the table in front of them and screenshot the About page in their phone's settings rather than pick old photos from their gallery, since people nearby and the projector may see their screens. Anyone without a phone, or who would rather not use their own device, can switch to an example file for each exercise, and the page has a printable checklist for ticking off finished exercises on paper (see the [tools overview](index.md#Gears) for how Gears differs from this section).

#### The same path applies well beyond workshops

Any setting where things go to the people in front of you works the same way:

- A club or reading group exchanging settings and links in the room
- A stall handing out an address to whoever walks up, with a printed QR code on the table
- Two people swapping keys in a café without going through the venue's Wi-Fi
- A venue losing connectivity, turning an online handout into an in-person one

Save the tool pages to your device beforehand and they work on the day without a network connection (see [offline reading](../offline.md)).

### A file from a source {#source-file}

#### An internal deck arrives

Someone you have been talking to for three weeks sends a PDF today. Twenty-odd pages, apparently exported from an internal presentation.

Three things follow, and the order matters. Confirm the file arrived exactly as they sent it, work out what it carries, and then decide how the story quotes from it.

The third is the one that counts. When the same document goes to different people inside an organisation, each copy may differ, and the differences are far too fine to see. Handing the original on, or publishing it, points straight back at who gave it to you.

#### Confirm both sides hold the same file

Ask the source to compute the file's SHA-256 on their end. Compute it on yours with [File hash comparison](hash.md) and compare the two strings.

The command line has always done this, and `sha256sum`, `shasum -a 256`, and `Get-FileHash` produce the same value as [File hash comparison](hash.md). When the other person is not comfortable on a command line, sending them a link to that page is faster than teaching them to open a terminal.

A match means the transfer was complete. A mismatch means something was lost along the way, so ask for it again. With this step done, anything you find afterwards definitely belongs to the original itself.

#### See what the file carries

For a PDF, use "see what is inside" on [PDF page tidy-up](pdf-pages.md). It extracts the text of each page and counts attachments, annotations and form fields. For Office files and images, the [File metadata remover](strip-metadata.md) lists what each segment contains.

What turns up regularly: the author's account name, a company domain, the user name on a machine, creation and modification timestamps down to the second, and every piece of software that has touched the file. Those fields alone can narrow the field to a handful of people.

Annotations and revision history deserve the same attention. Speaker notes deleted from a deck but not actually removed, and passages in a PDF sitting under a black rectangle with the text layer intact, both count. Use the search box on the same page to look for text you believe is not visible, and the result shows which page it is still on.

#### How document leak tracking works

Send the same document to twenty people with each copy differing slightly, and the copy that surfaces later identifies which one leaked. This takes several forms, and invisible characters are one of them.

Zero-width characters sit between letters, show nothing at all on screen, and survive copy and paste. Homoglyphs swap in letters from another alphabet that look identical. Direction controls and tag characters can encode information too.

Paste the text into the [Invisible character detector](invisible.md) and it marks where these categories appear and explains what each one is.

The detector can prove presence, not absence. A clean result means none of these known categories are present. Markers built from word spacing, line break positions, or a handful of pixels inside an image are invisible to it, and those techniques are in use.

So the conclusion of a check is never "this file is safe to publish".

#### Quoting means retyping and redacting

Since absence cannot be proven, the story should not carry the original file onward.

When quoting text, retype it rather than copying and pasting from the original. Retyping carries none of the embedded characters into your copy, and it is both the simplest and the most reliable step available.

When an image of the document is genuinely necessary, screenshot it and run it through [Screenshot redaction](redact.md) to fill what should not appear with solid black. The output is newly encoded, and neither the original metadata nor the original filename carries over.

Before handing material to an editor, a lawyer, or a collaborating reporter, ask whether that person needs the original at all. Usually what they need is the content, and every extra hand the original passes through adds another chance of identification.

#### Keeping the original

Keep the original, because verification and any later dispute depend on it. Keep it encrypted on your own device.

Draw a passphrase from the [Passphrase and password generator](passphrase.md) and seal the file with [Local file encryption](age.md). The output is the age format, which any computer with the age command line tool can open, so changing equipment later does not tie you to this site.

#### The same path applies well beyond internal documents

Any file you did not produce but intend to use works the same way:

- Photos, recordings and screenshots from readers or members of the public
- Records and minutes obtained through a freedom of information request
- Attachments arriving at an anonymous inbox
- Material from a collaborator that you will pass on again

### Turning conversation screenshots into a submission {#evidence}

#### Dozens of screenshots

The client sends over the conversation screenshots from their phone. Forty-odd of them, spanning several months. They have to become one attachment for the handling agency or the lawyer assisting.

The frames hold more than the client and the other party. Names and avatars of everyone else in a group chat, forwarded messages from third parties, and the client's own phone number and account handle are all in the same picture. None of those people agreed to appear in a document that gets submitted.

The order is the picture first, then the file, then a confirmation. All three happen in your browser and the screenshots are never uploaded. A client's conversations cannot be recalled once they leave the device, which is what makes where the processing happens matter so much here.

#### Cover what should not appear

Drag a screenshot into [Screenshot redaction](redact.md). Press "find faces automatically" first: detected faces get a hollow blue outline, and at that point nothing is covered. Click any blue box that does not need covering to remove it, then press "redact all" for the rest.

The detector only looks for faces. Names, phone numbers, account handles and the status bar are yours to add: press and drag a box over each one and it fills with black on release.

The boxes fill with solid black, and neither pixelation nor blur is offered. Pixelation averages a region into large blocks and blurring mixes each pixel with its neighbours, and both preserve statistical features of the original. Open source tools that reverse pixelated text have been public since 2020, and with the right guess at font and size they map the blocks back to characters.

While blue boxes remain, "generate redacted image" stays disabled. That is deliberate: the detector found something you have not ruled on, and an image handed over in that state is an unredacted image.

Before offering the download, the page decodes its own output and checks every box pixel by pixel for pure black. If the check fails, there is no download. The output filename is always `redacted.png`, because original screenshot filenames tend to carry an app name and a timestamp down to the second.

#### Merge into one file in date order

The redacted images have to become a PDF. Place them in a document, export to PDF, then use [PDF page tidy-up](pdf-pages.md) to merge, order, and rotate whatever came out sideways.

Handling agencies generally want one file rather than forty-odd attachments, and getting the chronology right saves whoever reads it from cross-referencing repeatedly.

The file you generate is newly built. Title, author, subject, keywords, producer and creation date are all left empty, and those fields routinely carry your organisation's name, the account name on your computer, and a timestamp down to the second.

#### The last check before it goes

Press "see what is inside" and use the search box underneath.

Paste in the names, phone numbers and handles you already covered, and the result shows which page each is still on. A black box on screen does not mean the text left the file. If any step along the way involved drawing a black rectangle in a document editor and exporting, the text layer is untouched and whoever receives it can select and copy it.

If something is still there, redo that page by filling solid black on the image in [Screenshot redaction](redact.md). Do not cover it a second time in the PDF.

#### The originals stay

Only the processed version gets submitted, and the original screenshots stay intact, because any later dispute or request for further material depends on them.

Keep them encrypted on the device. Draw a passphrase from the [Passphrase and password generator](passphrase.md) and seal them with [Local file encryption](age.md). The output is the age format, which any computer with the age command line tool can open.

Store the originals and the processed version in separate folders. Attaching the wrong file at submission is a thing that genuinely happens.

#### The same path applies well beyond submissions

Any document assembled from someone else's screen and destined for a third party works the same way:

- Conversation records attached to a platform report
- Message threads for a lawyer to read
- Screens attached to an insurance claim or a repair request
- Supporting material for an internal investigation

For the full preparation around the person concerned, see [domestic violence and tech-enabled abuse](../scenarios/domestic-violence.md) and [stalking and online harassment](../help/index.md#Stalking-and-online-harassment).
