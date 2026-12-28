---
title: What Is Tails?
description: Tails is a portable operating system that boots from USB, routes everything through Tor, and leaves no trace at shutdown. For journalists, researchers, and people working in the field who need a sensitive task cut off from their everyday machine.
icon: simple/tails
---

# :simple-tails: What Is Tails?

[Tails](https://tails.net/){target="_blank"} (The Amnesic Incognito Live System) is an operating system that boots from a USB stick or external drive. It ships Tor, encrypted email, a password manager, and file metadata cleaning tools ready to use, and wipes memory at shutdown so nothing about the session survives.

The situations it fits: a journalist reporting on a sensitive subject who needs to protect a source, a researcher handling files from outside without contaminating their own machine, someone working in the field on an unfamiliar network, or anyone reviewing sensitive documents who does not want them landing on a laptop. In all of these, the accumulated traces on an everyday computer are the weak point. Tails moves the task into a temporary clean environment. When you finish, you shut it down and take the USB stick with you.

Tails is built on Debian Linux. It was developed by an independent non-profit that worked closely with the Tor Project for years, and in September 2024 it merged into the Tor Project, which now develops and maintains it (see the [Tor Project's merger announcement](https://blog.torproject.org/tor-tails-join-forces/){target="_blank"}). In February 2025 the community ran a [pre-RightsCon workshop](https://anoni.net/en/updates/2025/02/rightscon25-tor-tails-ooni/){target="_blank"} in Taipei with the Tails and Tor teams.

## Three design decisions

The value is in the working environment three deliberate choices produce together. Understanding them tells you when Tails is worth using and when it achieves nothing.

### It forgets

<figure markdown="span">
    <a href="../../assets/images/tails-amnesia.svg" target="_blank">
        <img src="../../assets/images/tails-amnesia.svg"
            alt="Tails forgets at shutdown and restarts as a fresh environment leaving no trace"
            title="Tails forgets at shutdown and restarts as a fresh environment leaving no trace"
            style="width: 80%;"
        >
    </a>
    <figcaption>Tails forgets at shutdown and restarts as a fresh environment[^1]</figcaption>
</figure>

Tails runs entirely in memory and does not write to disk. At shutdown, memory is cleared: no usage record, no browsing history, no list of opened files, no temporary data. The next boot is a fresh environment.

An ordinary operating system leaves traces even in private browsing mode, even after deleting files: the Wi-Fi networks you joined, filesystem temporaries, browser cookies and cache, the clipboard, the USB devices you attached. Tails does not write in the first place, so the layer does not exist.

The exception is **Persistent Storage**, an encrypted area on the USB stick for keys, bookmarks, and documents. It is off by default, and you turn it on when you need it.

### Everything goes through Tor

<figure markdown="span">
    <a href="../../assets/images/tails-footprints.svg" target="_blank">
        <img src="../../assets/images/tails-footprints.svg"
            alt="Tails leaves no footprints on the internet"
            title="Tails leaves no footprints on the internet"
            style="height: 350px;"
        >
    </a>
    <figcaption>Tails leaves no footprints on the internet[^1]</figcaption>
</figure>

By default, network traffic in Tails goes through [Tor](./what-is-tor.md), and the firewall blocks any application that tries to reach the network directly. The difference from installing Tor Browser on an ordinary machine is substantial: in Tails, the sites you visit do not learn your real IP address, sending and receiving email does not reveal where you connected from, and the cloud drive you open does not know where you are.

The exception is the Unsafe Browser, which is only for signing in to the login page of a hotel or airport Wi-Fi network. It does not use Tor, and the sites you open in it see your real IP address[^unsafe]. Close it as soon as you have signed in, and do not browse other sites with it. Closing it matters even more if you use the screen keyboard.

If you need to hide that you are using Tor, do not choose to connect automatically. Tails would first try public Tor relays directly and use a bridge only if that fails, and someone monitoring the network could tell from those attempts that Tails is in use[^tor-connection]. Follow this order instead:

1. Before you start Tails, get a [Tor bridge](./what-is-tor.md#Relays-and-bridges) over a different network, and save it on a separate USB stick
2. Start Tails and connect to the network. On hotel or airport Wi-Fi, open the Unsafe Browser yourself to sign in
3. In Tor Connection, choose "Hide to your local network that you are connecting to Tor" and paste in the bridge
4. If it does not connect, first check that the computer's clock is correct

### It boots from USB, separate from the host

<figure markdown="span">
    <a href="../../assets/images/tails-laptop.svg" target="_blank">
        <img src="../../assets/images/tails-laptop.svg"
            alt="Tails runs from a USB stick or external drive"
            title="Tails runs from a USB stick or external drive"
            style="width: 80%;"
        >
    </a>
    <figcaption>Tails runs from a USB stick or external drive[^1]</figcaption>
</figure>

Tails runs from the USB stick, and the host's own drive is neither read nor written. Which means:

- Malware already on the host does not affect the Tails session, provided it has not reached the firmware layer, meaning the code that runs below the operating system and first at boot
- You can borrow someone else's computer, and after you shut down it has no record of what you did (see below for hardware that has been tampered with)

Tails cannot defend against firmware-level attacks (BIOS, Intel ME) or a hardware keylogger. If the computer has been tampered with, the passwords you type may still be recorded. The risk is higher on public computers such as those in internet cafés and libraries. If you have no other choice, use the screen keyboard, which gets around a keylogger. It does not protect against a firmware attack, or against people or cameras that can see the screen[^untrusted]. For highly sensitive tasks, use a computer you keep in your own possession.

Normally, shut down from the system menu. In an emergency you can pull out the USB stick. Memory is still erased, and it may be faster than the menu. If you use Persistent Storage, pulling the stick can damage the data in it, so do this only in an emergency[^shutdown].

Use a finished Tails USB stick only for booting. Shut the computer down before you plug it in, and never plug it in while Windows or macOS is running, because malware on that computer could alter the Tails on the stick[^untrusted]. Use a different USB stick to move files.

## What Tails is good for, and what it is not

Tails is built for specific situations and makes a poor everyday operating system. Align expectations against [how to build a threat model](../basics/threat-model.md) first.

**Good for**:

- High-risk one-off or short-term tasks: reviewing sensitive material from outside, handling suspicious attachments, interview records on sensitive subjects
- Low-sensitivity tasks on a borrowed computer: Tails leaves no record on it, but cannot protect you from hardware that has been tampered with (see above)
- A clean working environment in the field: protests, election observation, cross-border reporting
- First contact and file exchange with journalists or whistleblowers, alongside [OnionShare](./onionshare.md) over Tor
- Trying a strong-privacy-by-default working environment without touching your everyday machine

**Not good for**:

- An everyday operating system. Every boot resets, meaning bookmarks, settings, and Wi-Fi all over again. Using Tails for continuous work is miserable, which follows directly from what it is designed to do
- Macs with an Apple processor (M series). Not supported. Only some older Macs with an Intel processor work
- Phones and tablets. Tails is x86-64 and does not run on ARM, including Raspberry Pi
- Work that needs persistent state: long-running projects, a continuous development environment, or heavy local applications
- Situations already compromised at the firmware or hardware level. Tails' guarantees start when the USB boots, and an intrusion below that is outside its reach

## Compared with Whonix and Qubes

Tails, [Whonix](https://www.whonix.org/){target="_blank"}, and [Qubes OS](https://www.qubes-os.org/){target="_blank"} are the three anonymity operating systems people compare, and their trade-offs differ:

- **Tails**: boots from USB, used and discarded, forgets at shutdown. Suited to short tasks where you do not want to leave traces on the host
- **Whonix**: two virtual machines, a gateway running Tor and a workstation, running inside your everyday operating system. Suited to needing a Tor environment long-term without changing machines
- **Qubes OS**: divides the whole computer into isolated virtual machines, with each group of applications in its own qube. Suited to the highest security requirements, for users willing to pay the learning cost

The full reasoning and who each suits is in [Tails vs Whonix vs Qubes](https://anoni.net/en/articles/tails-vs-whonix-vs-qubes/){target="_blank"}.

## Installing

A Tails USB can be made from Windows, macOS, or Linux, with step-by-step instructions on the [official install page](https://tails.net/install/index.en.html){target="_blank"}. The download is around 1.9 GB. Installation erases everything on the USB stick, so back up anything you want to keep first. Once the USB is ready, most computers need F12 or Esc at power-on to reach the boot menu, or a BIOS change to the boot order. That is the step people get stuck on.

!!! warning "Hardware compatibility"

    Tails runs on most PCs less than 10 years old.

    Tails does not run on:

    - Macs with an Apple processor (M series)
    - Phones and tablets
    - Raspberry Pi, ARM, or 32-bit processors

    Tails may not run on:

    - Older computers with less than 3 GB of memory
    - Older Macs with an Intel processor, where only some models work
    - Machines whose graphics cards lack good Linux support, where Nvidia and AMD Radeon commonly cause problems

    The current [known issues](https://tails.net/support/known_issues/index.en.html){target="_blank"} list has more.

!!! info "Recommended hardware"

    - A USB stick of at least 8 GB
    - A device that can boot from USB
    - A 64-bit x86-64 processor
    - At least 3 GB of memory for smooth operation, below which it may be unstable

## What comes preinstalled

- **Tor Browser** with **uBlock Origin** for browsing
- **Thunderbird** for encrypted email
- **GNOME Secrets** for password management, replacing KeePassXC as of Tails 7.6. See [getting started with password managers](./password-manager.md)
- **LibreOffice** for documents
- **[OnionShare](./onionshare.md)** for sending and receiving files, chatting, and hosting over temporary onion services
- **Metadata Cleaner** for stripping EXIF, document authorship, and other hidden information. Why that matters is in [what metadata is](../basics/metadata.md)
- The full list is on the [Tails features page](https://tails.net/doc/about/features/index.en.html){target="_blank"}

The defaults that come with it: applications attempting to bypass Tor are blocked, Persistent Storage is encrypted automatically, and memory is cleared at shutdown.

## Common questions

??? question "Can I install it on an M-series Mac?"

    Not currently. Tails does not support Macs with an Apple processor (M series). Running Tails on a Mac takes an older model with an Intel processor, and only some of those work. The Tails project does not know of any Mac model that works well with Tails and can also run the latest macOS[^requirements]. Without an Intel Mac, either use another PC or switch to Whonix, which runs as virtual machines inside your existing operating system and has good cross-platform support.

??? question "How is this different from just using Tor Browser?"

    Tor Browser is one more application on your everyday computer. It routes your browsing through Tor while other applications (mail, cloud storage, your editor) still use the ordinary network and still leave traces on the host. Tails puts the entire session in a separate environment, where traffic goes through Tor by default and the record of what you did disappears at shutdown. Protecting a single browsing session calls for Tor Browser. Protecting a whole workflow calls for Tails.

??? question "Is Persistent Storage safe?"

    Persistent Storage is an encrypted area on the USB stick, protected with LUKS full-disk encryption and unlocked with a passphrase. Nobody can read the contents without the passphrase, but anyone holding the stick can tell that Persistent Storage exists, and you could be forced or tricked into giving up the passphrase. Tails recommends a passphrase of 5 to 7 random words[^persistent]. Pick the words with a tool or by rolling dice, and do not make them up yourself. Memorizing it is best. If you write it down, do not keep it with the USB stick, and do not store it only inside Persistent Storage, or you will not be able to unlock it the next time you boot. Persistent Storage is off by default, so turn it on when you need it.

??? question "Does automatic Wi-Fi connection reveal my location?"

    Tails randomizes the MAC address by default, so a Wi-Fi access point sees a different hardware identifier each boot. That helps against identifying where you are. What it cannot protect is connecting to a network already tied to your long-term identity, such as your home or office, where the fact that a Tails connection existed at that location remains. The most anonymous setup uses a network unconnected to you: a café, a library, a mobile hotspot.

??? question "Can I keep two USB sticks, one for work and one personal?"

    Yes, and it is common practice. One stick per working context, each with its own Persistent Storage and its own keys. The only rule is not to mix two sticks within a single boot.

??? question "How often does Tails update?"

    Usually every two weeks[^2]. Updating regularly matters, since each release carries security fixes for Debian, Tor, and the browser. The built-in updater prompts you when connected. If you use Persistent Storage, back it up before you upgrade. If an automatic upgrade fails, follow the official [manual upgrade](https://tails.net/doc/upgrade/){target="_blank"} steps, which keep the data in Persistent Storage[^upgrade]. Do not reinstall instead, because that erases the whole USB stick, including Persistent Storage.

## Next steps

Follow the [Tails installation guide](https://tails.net/install/index.en.html){target="_blank"} to build a USB stick. If you are a journalist, researcher, or field worker, [protecting your sources as a journalist](../scenarios/journalist.md) and [sending us sensitive material](https://anoni.net/en/join/upload-sensitive/){target="_blank"} design the surrounding workflow.

## :material-chat-question: Related concepts

<div class="grid cards" markdown>

- [:material-chat-question: How to build a threat model](../basics/threat-model.md)
- [:material-chat-question: Tails vs Whonix vs Qubes](https://anoni.net/en/articles/tails-vs-whonix-vs-qubes/){target="_blank"}
- [:material-share-variant-outline: OnionShare](./onionshare.md)

</div>

## :fontawesome-solid-diagram-project: Where to go next

<div class="grid cards" markdown>

- [:material-newspaper-variant-outline: Protecting your sources as a journalist](../scenarios/journalist.md)
- [:material-upload-outline: Sending us sensitive material](https://anoni.net/en/join/upload-sensitive/){target="_blank"}
- [:material-list-status: OONI Website Testing List](https://anoni.net/en/join/ooni-test-list/){target="_blank"}

</div>

[^unsafe]: [Signing in to a network using a captive portal](https://tails.net/doc/anonymous_internet/unsafe_browser/){target="_blank"} - Tails.
[^tor-connection]: [Connecting to the Tor network](https://tails.net/doc/anonymous_internet/tor/){target="_blank"} - Tails.
[^untrusted]: [Reducing risks when using untrusted computers](https://tails.net/doc/about/warnings/computer/){target="_blank"} - Tails.
[^shutdown]: [Shutting down Tails](https://tails.net/doc/first_steps/shutdown/){target="_blank"} - Tails.
[^requirements]: [System requirements and recommended USB sticks](https://tails.net/doc/about/requirements/){target="_blank"} - Tails.
[^persistent]: [Persistent Storage](https://tails.net/doc/persistent_storage/){target="_blank"} - Tails.
[^upgrade]: [Upgrading a Tails USB stick](https://tails.net/doc/upgrade/){target="_blank"} - Tails.
[^1]: [Illustrations from tails.net](https://tails.net/){target="_blank"}
[^2]: [Tails release schedule](https://tails.net/contribute/release_schedule/){target="_blank"}, which follows Firefox releases usually every two weeks, with extra emergency releases for serious vulnerabilities.
