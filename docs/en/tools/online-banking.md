---
title: Protecting your online banking from unauthorized transfers
description: The bank account thefts and attacks reported in Taiwan in late 2026 fall into three kinds, and what you can do differs for each. This page covers how banks are replacing SMS codes, the rules for changing passwords and moving to a new phone, settings to change now, and what to do about a transfer you did not make.
icon: material/bank-outline
reviewed:
  date: 2026-12
  scope: Bank procedures
---

# :material-bank-outline: Protecting your online banking from unauthorized transfers

Since September 2026, people in Taiwan have been reporting money moved out of their online banking accounts without their involvement. On some of the victims' phones, police found a trojan that can control the phone remotely and read SMS verification codes. Taiwan's Financial Supervisory Commission (FSC) expects SMS codes to be gradually retired for transfers to non-designated accounts by the end of the first quarter of 2027, and several banks have already started replacing them.

That plan covers only transfers to accounts you have not registered with the bank in advance. Current rules still allow SMS codes for changing your online banking password and username, and no end date has been announced. This page is about banks in Taiwan. If you bank elsewhere, the settings and the questions to ask your bank still apply, but the rules, deadlines, and phone numbers do not.

!!! tip "Short on time? Do these four things"

    - Do not install apps sent through links or group chats, and do not follow someone else's instructions to turn on an accessibility permission, which lets an app read the screen and operate the phone for you. If an app you do not recognize already has it, go to [if something looks wrong](#if-something-looks-wrong) first
    - If you only ever send money to accounts registered in advance, turn off transfers to non-designated accounts and lower your transfer limit
    - Turn on transfer alerts through a second channel besides SMS, such as email
    - If a verification code arrives when you did nothing, do not give the number to anyone, and open the bank's app yourself to check the login history

## Three kinds of incident

### A remotely controlled phone

On some victims' phones, Taiwan's Criminal Investigation Bureau found an Android trojan disguised as a short-drama app. Once the user follows the on-screen instructions and grants the accessibility permission, the attacker can operate the phone remotely, record passwords, and read and delete text messages. Most of the people who mentioned installing an unknown app or tapping an ad were on Android. By 21 November 2026 the bureau had received more than 100 reports with losses above NT$17.42 million. In some of them the account was accessed from another, unknown device. The notice does not say how many cases were confirmed to involve the trojan[^cib].

The SMS code and the banking app sit on the same phone, so when the phone is controlled, the password and the code fail together. Our news digest explains [how the trojan works](https://anoni.net/news/en/2026/12/android-drama-trojan/){target="_blank"}.

### A flaw on the bank's side

On 3 November, NT$41.76 million was moved out of the accounts of 418 Bank SinoPac customers, many of whom wrote on social media that they had not opened the app. The bank said outside attackers got in through a supplier's security settings in its new online banking system, and it refunded everyone the same day[^sinopac]. The FSC also pointed to the system's settings and gave no details because of the criminal investigation[^sinopac-fsc].

When the bank's own system fails, your settings may not stop the transfer. Besides turning on alerts, check your transaction history in the app regularly and call the bank as soon as something is off.

### Attempts to log in or reset your password

On 20 December, some Cathay United Bank customers received verification texts without having used online banking, and some found their accounts locked. The bank said the attackers may have held some customer information and tried both to log in and to abuse the password reset offered by its virtual assistant. It said no login succeeded[^cathay]. As of 27 December we have found no published result of the investigation.

A code you did not ask for means someone may be trying to verify with your details. It does not necessarily mean they are in. Open the bank's app yourself and check the login history. If you see a successful login you do not recognize, or your account is locked, call the number on the back of your card. If someone claiming to be the bank then calls and asks for the code, do not give it.

## How banks are replacing SMS codes

Banks differ in method and timing. The table shows the types we found as of 27 December 2026. Your bank's own notices take precedence.

| Method | What it adds | Limits | Announced examples |
|---|---|---|---|
| Fingerprint or face recognition | Makes remote operation harder, with no code to intercept | If the app also accepts a password or pattern, someone who recorded it may still get through. It does not help if you are talked into approving | Android apps of First Commercial Bank, Hua Nan Commercial Bank, and Taiwan Cooperative Bank (fingerprint only)[^state-banks] |
| Shaking the phone | Confirms that someone is holding it | Does not help if you are talked into it | Android app of Chang Hwa Commercial Bank[^state-banks] |
| Confirming web transfers in the phone app | A stolen online banking password is not enough | If the phone itself is controlled, it depends on the check inside the app | CTBC Bank, and optional at Bank SinoPac[^cross-device] |
| Night lock and cross-border lock | Stops transfers in the small hours or from foreign networks | Usually has to be turned on, and does nothing outside its scope | Land Bank of Taiwan, Taiwan Business Bank[^state-banks][^tbb] |

First Commercial Bank warns that when malware controls the phone, unauthorized transfers remain possible if the process does not require you to verify in person[^state-banks]. In November, one customer each at Hua Nan Commercial Bank and Taipei Fubon Commercial Bank denied making transfers that, according to the records, came from their own registered phone and passed two-factor verification. The FSC said at the time that the cause was still unclear[^two-banks].

If your phone has no fingerprint or face recognition, the FSC says that a registered phone plus a transfer password also meets current rules, and the bankers' association is studying codes combined with shaking the phone[^no-biometrics]. Banks differ in what they accept, so ask yours before buying a new phone. We found no guidance for people without a smartphone. Ask your bank what is available at a branch or ATM.

### Who compares your face

"Face recognition" in a banking app can mean two different things, which the rules call indirect and direct verification[^rules].

- **Indirect**: your phone compares your face or fingerprint, and the bank only learns whether it matched. Face ID and Android fingerprint unlock work this way
- **Direct**: the bank compares your facial features, which means enrolling your face with the bank first

If you would rather not give the bank your facial data, check whether the app asks you to enroll your face before you turn the feature on. If it does, ask how long the data is kept and how to have it deleted, or use a method your phone checks itself, such as a fingerprint.

## Changing your password or moving to a new phone

When you forget a password or change phones, the bank has to establish again who you are. If that step is weaker than the one for transfers, an attacker can take the account first and then transfer from a new phone. On 7 December the FSC told financial institutions to review the verification flows of all their external-facing systems, but the announced timetable for retiring SMS codes covers only transfers to non-designated accounts[^fsc].

The security standard banks in Taiwan follow has already lowered its assurance rating for SMS codes from medium to low. Transfers to non-designated accounts and changes to your password or username require medium or above, but SMS codes are listed separately as acceptable, so banks may still use them[^rules].

If a bank lets you register a new phone with only an SMS code and then use it for transfers, the standard requires extra protection, such as checking the SIM card, delaying transactions, or lowering limits. The bank chooses which[^rules]. At CTBC Bank, for example, a phone registered by SMS code alone can only be used for quick login, while one verified through its SIM card can also be used to raise the limit for transfers to non-designated accounts[^ctbc].

The Hong Kong Monetary Authority has expected banks there, from the third quarter of 2025, to use facial recognition or something similarly stringent when a phone is registered or re-registered, rather than rely on SMS codes. High-risk transactions still verified by SMS code need a cooling-off period, so customers have time to notice[^hkma]. As of 27 December we have found no announcement on whether Taiwan will extend its plan to password changes and phone registration.

## Settings to change now

### Your phone

Unknown apps are one of the ways in. The Criminal Investigation Bureau advises against installing apps from websites, links, or groups outside the official stores, and against following someone else's instructions to turn on an accessibility permission[^cib]. On Android, open the accessibility section in Settings and look at what is turned on. Built-in features and tools you installed yourself, such as a screen reader, can stay. If an app you do not remember installing is on, the phone may be compromised. Do not delete it. Follow [if something looks wrong](#if-something-looks-wrong). For other defenses, see [preventing and handling malware](./malware.md).

### Transfers and limits

If you only send money to the same few people, register their accounts with the bank and turn off transfers to non-designated accounts. If you need that feature occasionally, set the daily limit to what you actually use.

How it gets turned back on varies. The Hua Nan Commercial Bank manual, for example, shows it can be done in the app[^hncb]. On a controlled phone, a setting that can be reversed in the app offers limited protection, so ask your bank three things first:

- What verification is needed to turn these transfers back on, or to raise the limit?
- Can it be set so that only a branch, or an ATM with my card, can turn them back on?
- When I register a new phone, what is checked besides an SMS code?

### Alerts

The trojan can delete text messages, so SMS alerts alone may show you nothing. Turn on email alerts if your bank offers them, and receive that mail on another device as well as the phone.

## If something looks wrong { #if-something-looks-wrong }

Follow this order if the phone taps by itself, an app you do not remember installing has the accessibility permission, or there is a transfer you did not make. Disconnecting, contacting the bank, reporting, and leaving the phone as it is are the bureau's advice[^cib].

1. **Disconnect**: turn on airplane mode and turn off Wi-Fi, or power the phone off. If the screen does not respond, take out the SIM card and switch off your home router
2. **Call the bank from another phone**: ask them to suspend online and mobile banking. Take the number from the back of your card or the bank's website
3. **Call `165` right away**: this is Taiwan's anti-fraud hotline. If money has left the account, ask them to have the receiving bank hold it, then file a report at a police station as soon as you can. The hold lapses after 24 hours without a notification from the police. See [money has already gone to a scam](../help/index.md#Money-has-already-gone-to-a-scam)
4. **Leave the phone as it is**: do not delete apps or reset it, since police need the evidence
5. **Change passwords from another device**: online banking and email, and never on the phone that may be compromised
6. **Write down the times**: when you noticed, when you told the bank, and what they said. You will need this if responsibility is disputed

## Who bears the loss

If someone else uses your credentials, losses that occurred before you notified the bank are the bank's responsibility. Online banking contracts in Taiwan have to say so. There are two exceptions: the bank can prove intent or negligence on your part, or you did not report a problem within the contract's deadline, at least 45 days, after the bank sent transaction details or a statement. Damage from a break-in to the bank's own systems falls on the bank[^contract].

The contract terms do not say whether having a trojan on your phone counts as negligence, and the FSC says responsibility is decided case by case[^liability]. If you disagree with the bank, file a complaint with it first. It has 30 days to respond. If you do not accept the answer, or none comes, you have 60 days from the answer or the deadline to apply to the Financial Ombudsman Institution[^fcpa]. By mid-December it had received more than ten complaints about unauthorized transfers, each still to be assessed individually[^foi].

## When this page was checked

This page reflects notices and reports available on 27 December 2026. The bankers' association is due to report on SMS codes in February 2027, and we will update the page then. If your bank's practice has changed, tell us in the community chat ([public Matrix room](https://anoni.net/en/services/){target="_blank"}).

## Where to go from here

- [Preventing and handling malware](./malware.md): defending against unknown apps, and what to do once you find one
- [Recognizing and preventing phishing](./phishing.md): fake support calls, fake login pages, and requests for codes
- [What an ordinary person should actually do](../scenarios/everyday-baseline.md): password managers and two-factor authentication
- [Taiwan's online banking SMS OTP phase-out](https://anoni.net/news/en/2026/12/taiwan-sms-otp-phaseout/){target="_blank"}: our news digest on the scope and the replacements

[^cib]: [假追劇App藏木馬 遙控手機盜轉存款！刑事局拆解手法 籲民眾牢記「防盜三二一」](https://www.moi.gov.tw/News_Content.aspx?n=4&s=343530){target="_blank"} - National Police Agency, Taiwan (in Chinese), 2026-11-26.
[^sinopac]: [永豐銀遭駭懶人包｜4176萬盜轉怎麼發生？錢退了嗎？一次看懂](https://www.storm.mg/lifestyle/11178850){target="_blank"} - Storm Media (in Chinese), 2026-11-05.
[^sinopac-fsc]: [永豐銀遭駭客盜轉 金管會找銀行高層說明、要求全面釐清](https://money.udn.com/money/story/5613/9860200){target="_blank"} - Economic Daily News (in Chinese), 2026-11-05.
[^cathay]: [國泰世華網銀及智能助理服務遭駭客攻擊，銀行確認攻擊者未能成功登入，但實際攻擊規模及手法仍待釐清](https://www.ithome.com.tw/news/181500){target="_blank"} - iThome (in Chinese), 2026-12-21.
[^state-banks]: [非約定轉帳OTP退場倒數　公股銀推生物辨識、搖一搖強化資安](https://www.cna.com.tw/news/afe/202612260025.aspx){target="_blank"} - Central News Agency (in Chinese), 2026-12-26.
[^cross-device]: [防遠端操控盜轉 國銀陸續宣布升級網銀跨裝置驗證](https://tw.news.yahoo.com/%E9%98%B2%E9%81%A0%E7%AB%AF%E6%93%8D%E6%8E%A7%E7%9B%9C%E8%BD%89-%E5%9C%8B%E9%8A%80%E9%99%B8%E7%BA%8C%E5%AE%A3%E5%B8%83%E5%8D%87%E7%B4%9A%E7%B6%B2%E9%8A%80%E8%B7%A8%E8%A3%9D%E7%BD%AE%E9%A9%97%E8%AD%89-122535581.html){target="_blank"} - Radio Taiwan International, via Yahoo News (in Chinese), 2026-12-16.
[^tbb]: [防範網銀盜轉！ 臺企銀推四大轉帳「安全鎖」、助力客戶自設交易防線](https://www.taisounds.com/news/content/75/316714){target="_blank"} - TaiSounds (in Chinese), 2026-12-22.
[^no-biometrics]: [OTP退場　金管會：手機若無生物辨識　研議增搖手機驗證](https://www.cna.com.tw/news/afe/202612080301.aspx){target="_blank"} - Central News Agency (in Chinese), 2026-12-08.
[^rules]: [金融機構辦理電子銀行業務安全控管作業基準](https://www.rootlaw.com.tw/LawArticle.aspx?LawID=A040390051065000-1150107){target="_blank"} - Security control standard for electronic banking, Bankers Association of the Republic of China, revised 2026-01-07, reproduced by Rootlaw (in Chinese). Article 8 and Appendices 3 to 5.
[^two-banks]: [驗證全過錢卻被轉走？華南銀、北富銀爆盜轉疑雲 金管會追查](https://udn.com/news/story/7239/9875332){target="_blank"} - UDN (in Chinese), 2026-11-12.
[^liability]: [網銀盜轉案　金管會：檢討OTP驗證、公會明年首季提報告](https://www.cna.com.tw/news/afe/202611300069.aspx){target="_blank"} - Central News Agency (in Chinese), 2026-11-30.
[^fsc]: [因應近期金融資安事件，金管會督促業者加速檢視防護並加快應變步調](https://www.fsc.gov.tw/ch/home.jsp?id=96&parentpath=0&mcustomize=news_view.jsp&dataserno=202612070004&dtable=News){target="_blank"} - Financial Supervisory Commission (in Chinese), 2026-12-07.
[^ctbc]: [如何申請設備認證功能](https://service.ctbcbank.com/FAQ/Page01?KM=&kmid=4700){target="_blank"} - CTBC Bank, read 2026-12-27 (in Chinese).
[^hkma]: [New Anti-Digital Fraud Measures: "E-Banking Security ABC"](https://brdr.hkma.gov.hk/eng/doc-ldg/docId/getPdf/20250411-3-EN/20250411-3-EN.pdf){target="_blank"} - Hong Kong Monetary Authority, April 2025.
[^hncb]: [網銀非約定轉帳設定操作說明手冊](https://netbank.hncb.com.tw/netbank/pages/images/notice/eCounter_IBNonTrsfSwitch.pdf){target="_blank"} - Hua Nan Bank, February 2025 edition (in Chinese).
[^contract]: [個人網路銀行業務服務定型化契約應記載事項](https://law.fsc.gov.tw/LawContent.aspx?id=GL000597){target="_blank"} - Mandatory terms for personal online banking contracts, Financial Supervisory Commission, 2012-10-08, points 14 and 15 (in Chinese).
[^fcpa]: [金融消費者保護法](https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0380226){target="_blank"} - Financial Consumer Protection Act, Article 13 (in Chinese).
[^foi]: [評議中心前3季收逾1.2萬件申訴　存款盜轉10多件](https://www.cna.com.tw/news/afe/202612150323.aspx){target="_blank"} - Central News Agency (in Chinese), 2026-12-15.
