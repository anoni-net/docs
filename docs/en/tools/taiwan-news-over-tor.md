---
title: Taiwanese news sites you can read over Tor
description: Which of the Taiwanese news sites blocked in China open in Tor Browser. Twenty sites we tested, and what to do when you hit a verification page or a refusal.
icon: material/newspaper-variant-outline
---

# :material-newspaper-variant-outline: Taiwanese news sites you can read over Tor

Many Taiwanese news sites cannot be reached directly from China. Connecting through Tor gets you past that blocking, but some sites turn away visitors who arrive from Tor, leaving you at a verification page or an access-denied message.

We tested the 20 sites below over Tor on 13 December 2026, and both their front pages and their articles loaded. Open Tor Browser and follow the links. Unless noted otherwise, the sites are in Traditional Chinese.

If you don't have Tor Browser yet, start with [What is Tor?](./what-is-tor.md). If Tor itself won't connect where you are, you need a bridge (see [bridges in Tor Browser](./tor-browser-advanced.md#Bridges-for-where-Tor-is-blocked)).

!!! warning "If you are in mainland China"

    People have been fined for using circumvention tools, and your network provider can tell that you are using Tor. Read [Risks of circumvention](../basics/network-censorship.md#Risks-of-circumvention) first.

## In English

- [Taipei Times](https://www.taipeitimes.com/){target="_blank"}

## General news

- [Liberty Times (自由時報)](https://www.ltn.com.tw/){target="_blank"}
- [United Daily News (聯合新聞網)](https://udn.com/){target="_blank"}
- [TVBS News (TVBS 新聞網)](https://news.tvbs.com.tw/){target="_blank"}
- [SET News (三立新聞網)](https://www.setn.com/){target="_blank"}
- [Storm Media (風傳媒)](https://www.storm.mg/){target="_blank"}
- [Up Media (上報)](https://www.upmedia.mg/){target="_blank"}
- [Newtalk (Newtalk 新聞)](https://newtalk.tw/){target="_blank"}
- [NOWnews (NOWnews 今日新聞)](https://www.nownews.com/){target="_blank"}

## In-depth reporting and commentary

- [The Reporter (報導者)](https://www.twreporter.org/){target="_blank"}: a nonprofit outlet focused on investigations and long-form features
- [Civil Media (公民行動影音紀錄資料庫)](https://www.civilmedia.tw/){target="_blank"}: video documentation of social movements and civic action
- [Formosa e-paper (美麗島電子報)](https://my-formosa.com.tw/){target="_blank"}: political commentary and polling
- [Guava Anthropology (芭樂人類學)](https://guavanthropology.tw/){target="_blank"}: anthropologists writing for general readers

## Environment and Hakka affairs

- [Taiwan Environmental Information Center (環境資訊中心)](https://e-info.org.tw/){target="_blank"}
- [Hakka News (客新聞)](https://hakkanews.tw/){target="_blank"}

## Business and technology

- [Business Next (數位時代)](https://www.bnext.com.tw/){target="_blank"}
- [Business Weekly (商業周刊)](https://www.businessweekly.com.tw/){target="_blank"}
- [Wealth Magazine (財訊)](https://www.wealth.com.tw/){target="_blank"}
- [CM Media (信傳媒)](https://www.cmmedia.com.tw/){target="_blank"}

## Fact-checking

- [Taiwan FactCheck Center (台灣事實查核中心)](https://tfc-taiwan.org.tw/){target="_blank"}

## When a site won't open

Some sites block only part of the Tor exit relays, so a different exit may get you in. Try these in order:

1. **Let the verification page finish**: if it says "Just a moment..." or "One moment, please...", wait ten or fifteen seconds. Some sites let you through without a click.
2. **Switch circuits**: use **New Tor Circuit for this Site** to reload the page through another exit, and repeat a few times if needed (see [New Identity and New Circuit](./tor-browser-advanced.md#New-Identity-and-New-Circuit)).
3. **Check your security level**: Safest turns JavaScript off, which leaves some sites blank and keeps verification pages from ever completing. Read about [the security-level slider](./tor-browser-advanced.md#The-security-level-slider) before you lower it.
4. **Try another site**: major stories are usually covered by several outlets, so search for keywords from the headline on the other sites above.

Don't log in to an account just to get past a verification page. Once you log in, the site knows who you are, and the only thing Tor still hides is where you are.

## Where this list comes from

Using public measurements from [OONI](https://anoni.net/en/projects/asn-coverage/what-is-ooni/){target="_blank"}, we identified 81 sites blocked in China that belong to Taiwanese media, civil society groups, government bodies, and political parties. We then tested each one over Tor: 43 opened, 16 opened only some of the time, and 22 did not open.

The tests used several different Tor circuits, loading each front page with both a script and a browser and then opening an article. The 20 above are the ones, among those that opened, that mainly publish news, commentary, or fact-checks. Being listed is not an endorsement of a site's views, and a site missing from the list may still open.

Sites change their settings, so we retest the list regularly. If a link stops working or you want to suggest another site, [let us know](https://anoni.net/en/contact/){target="_blank"}.

If you run a website that does not open over Tor, [Opening your website to Tor readers](https://anoni.net/en/join/allow-tor-readers/){target="_blank"} explains how to let readers see your articles while keeping logins and the admin area protected.

Tested 13 December 2026.

## Where to go from here

- [How network blocking works and how to get around it](../basics/network-censorship.md): where blocking happens, and when a VPN or Tor fits
- [Tor Browser advanced settings](./tor-browser-advanced.md): bridges, security levels, and switching circuits
- [Tor on a phone](./tor-browser-mobile.md): installing on Android and iPhone
- [Following sites with RSS](./rss.md): keeping up with new articles without opening each site
