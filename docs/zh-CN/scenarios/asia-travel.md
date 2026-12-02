---
title: 出差与研讨会的数字准备（东亚与东南亚）
description: 整理东亚与东南亚十四个常见出差与研讨会地点的网络审查、VPN 与 Tor 可达性、SIM 实名与入境查机现况，加上干净机与跨境号码的取舍，帮华语读者在出发前安排对应的数字准备。
icon: material/bag-suitcase-outline
---

# :material-bag-suitcase-outline: 出差与研讨会的数字准备（东亚与东南亚）

带着平常的手机与笔电出国，多数时候不会有事。问题出在你去的地方，网络环境可能跟你熟悉的差很多。同一支手机、同一套工具，换个地方就可能无法使用：有的地方 Signal 要挂 VPN 才连得上，有的地方在社交平台上按个赞，就可能遇到当地刑法。出差或参加研讨会时，先知道目的地的网络审查与监控到什么程度，才能在出发前做对准备，而不是落地才发现工具无法使用、或不小心让自己暴露在法律风险里。

这篇整理东亚与东南亚十四个常见地点的现况，做成一张对照表，再给出依风险分层的准备清单。无论你从中国大陆、港澳、新马、台湾或其他华语环境出发，都可以拿这张表当行前依据。

!!! warning "查证日与时效"
    审查现况变动很快，VPN 能不能用、哪个服务被封，可能几个月就翻一次。本表整体查证日为 **2026 年 12 月**，逐地注记末尾括号里的月份是该地来源最近一次查证的时间。出发前请以 [OONI Explorer](https://explorer.ooni.org/){target="_blank"} 查目的地的最新观测、以各地官方公告查 SIM 与入境规定，不要把静态表格当成当下的保证。每地的[逐地注记](#逐地注记)末尾都附了该地的 OONI Explorer 直达链接。想知道每一版改了什么，看页尾的[更新记录](#更新记录)。

## 如何读这张表

- **审查强度**用 Freedom House 的 [Freedom on the Net](https://freedomhouse.org/report/freedom-net){target="_blank"}（FOTN，年度网络自由评比，满分 100，分数越高越自由）的分数与分级。2026 年版只评比 38 国，十二地里只有台湾、印尼、中国大陆与缅甸在内，用 2026 年版分数，其余八地沿用 2025 年版并在分数后注明年份。香港、澳门不在 FOTN 单独评分范围，改用质性描述标注。表格以区域内最开放的台湾（2026 年版评比的亚太地区里分数最高）为参照基准，方便对照其他地点的落差。
- **分数高不代表没有风险**。香港、澳门主流服务都连得上，表面像自由网，真正的代价在实名登记、通讯记录长期留存与法律追究，香港自 2026 年 3 月起还多了国安调查下的装置解密义务。读的时候要把「能不能连上」跟「连上之后会不会被究责」分开看。
- **VPN 与 Tor 两栏**呈现工具的技术可达性与合法性。Tor 是把连接经过多个中继转送、隐藏你来源位置的免费匿名工具（详见 [什么是 Tor](../tools/what-is-tor.md)），不熟的人可以先看 VPN 栏，把 Tor 栏当进阶参考。即使工具能用，发表特定内容仍可能触法，这部分看逐地注记与最后的研讨会提醒。
- 先看下一节的「出发前通用准备」，每个地点都适用，再依目的地落在哪个风险层补上加码准备。到了当地遇到工具连不上、号码办不成或被要求解锁，看后面的[出状况时的应对](#出状况时的应对)。

## 东亚与东南亚网络监控对照表

| 地区 | 审查强度（FOTN） | VPN | Tor | SIM 实名 | 入境装置检查 |
|---|---|---|---|---|---|
| 台湾（参照） | 78（自由） | 合法 | 可直连 | 护照、第二证件 | 低 |
| 日本 | 78（自由，2025） | 合法 | 可直连 | 语音号码实名，数据 SIM 纳管预定 2027/4 施行 | 低 |
| 南韩 | 65（部分自由，2025） | 合法 | 可直连 | 护照实名 | 低 |
| 菲律宾 | 61（部分自由，2025） | 合法 | 可直连 | 护照实名，旅客卡 30 天 | 低 |
| 马来西亚 | 60（部分自由，2025） | 合法 | 可直连 | 护照正本与人脸比对，旅客卡 3 个月 | 中 |
| 新加坡 | 53（部分自由，2025） | 合法 | 可直连 | 护照实名，30 天有效 | 中（搜查授权强） |
| 印尼 | 46（部分自由） | 合法 | 一般可直连 | 护照实名、IMEI 登录 | 中 |
| 香港 | 未单独评分（FiW 41，部分自由） | 合法 | 一般可直连 | 护照实名（2023 起） | **高**（2026/3 起国安调查可要求解锁，含转机） |
| 澳门 | 未涵盖 | 合法 | 一般可直连 | 护照实名、通讯记录留存一年 | 中（数据少） |
| 柬埔寨 | 42（部分自由，2025） | 合法 | 一般可直连 | 须出示证件，2026 年加严查核 | 低 |
| 泰国 | 39（不自由，2025） | 合法 | 建议备网桥 | 护照、脸部辨识，每业者上限 3 张 | 中高 |
| 越南 | 22（不自由，2025） | 合法（受网安法规范） | 建议备网桥 | 护照实名 | 中（数据少） |
| 中国大陆 | 9（不自由） | 灰色，须强混淆 | 重度封锁 | 护照、人脸 | 高（2026/9 起新规可要求提供电子数据）|
| 缅甸 | 9（不自由） | 提供服务入罪（2025 网安法） | 重度封锁 | 护照或 NRC、拦截设备 | 高（入境手机须申报 IMEI） |

香港、澳门未列入 FOTN 单独评分，香港的 FiW（Freedom in the World）2026 年为 41 分（部分自由）仅供质性对照。FOTN 2026 年版在 2026 年 10 月 22 日发布，涵盖 2025 年 6 月到 2026 年 5 月。台湾从 79 分降到 78 分，扣分的项目是小红书封锁，印尼从 48 分降到 46 分，中国大陆与缅甸维持 9 分，四地的分级都没有变。这一版暂停评比 34 国，日本、南韩、菲律宾、马来西亚、新加坡、柬埔寨、泰国、越南都不在 2026 年版的 38 国里，表上的分数是 2025 年版。SIM 与入境规定为 2026 年 12 月查证，细节以出发前官方公告为准。

自上一版（2026 年 11 月）以来，各地的分级与风险分层都没有变。行程含中国大陆的人要多留意，台湾陆委会 11 月证实今年已有 3 件台湾科技业人士赴陆后被限制返台，并建议带干净手机。越南的 Tor 除了 VNPT，Viettel 10 月下旬起也有部分量测异常。台湾对小红书的封锁在原命令到期前宣布续行，日本数据 SIM 纳管的施行日在政令草案里定为 2027 年 4 月 1 日。澳门的数据留存原本写成浏览记录，这一版依法条更正为通讯记录。逐条改动列在页尾的[更新记录](#更新记录)。

## 出发前的通用准备（每个地点都适用）

这几项不分地点都建议做，风险越高的目的地越要做满。出发前逐项勾在[我的准备清单](../utils/checklist.md)，这一节的八项都在里面。

- **带最简化的装置**。出差用的手机、笔电里，跟这趟无关的数据越少越好。高风险地建议准备一支只装必要 App 的干净机，敏感数据留在云端或家里，需要时再透过加密连接取用。要不要另外准备一台机器、能不能在外地买、带回来会发生什么，展开在下方的 [干净机与 burner 手机的取舍](#干净机与-burner-手机的取舍)。
- **出发前装好并测试规避工具**。VPN、Tor Browser 与网桥都要在家里先装好、连一次确认可用。到了审查严的地方，App 商店与工具官网本身就连不上，落地才想下载通常来不及。Tor 的网桥设定见 [Tor Snowflake 网桥](../tools/tor-snowflake.md) 与 [Tor Browser 进阶设定](../tools/tor-browser-advanced.md)，自架网桥见 [如何架设 Tor WebTunnel](https://anoni.net/zh-cn/join/setup-tor-webtunnel/){target="_blank"}。
- **准备两种以上的连接方式**。单一 VPN 协议常被封，多带一两款备援。多数目的地用一般 VPN 就够，只有中国、缅甸这种强封锁地，标准的 WireGuard、OpenVPN 几秒内就被封，要改用有混淆（obfuscation，把 VPN 流量伪装成一般 HTTPS）功能的方案。具备这类混淆的服务，例如 Proton VPN（Stealth 协议）、Mullvad（混淆、Shadowsocks 网桥）、ExpressVPN（自动混淆，Lightway 协议）、NordVPN（NordWhisper）、Surfshark（Camouflage Mode）、Astrill（StealthVPN）。哪些「现在能用」会随封锁更新而变，出发前查当地最新回报并先测试一次。怎么挑一个值得信任的 VPN（审计、所有权、匿名付款）见 [VPN 的风险与选择](../tools/vpn-guide.md)。
- **敏感通讯改用端对端加密工具**。Signal 是常见选择，但部分地区会封锁，出发前确认目的地能不能连，连不上时改走 Tor 或 VPN。团队出差可事先约好主要与备用管道。
- **账号分流**。研讨会社交、商务联络与个人账号分开，减少一个被盯上时牵连到其他身份。每一层要准备哪些独立的 email、浏览器 profile 与两阶段验证，见 [怎么维持多个网络身分](../basics/multiple-identities.md)。
- **SIM 用漫游或纯数据 eSIM**。三种方式都会留下某种身份记录，差别在这份记录落在谁手上、当地政府能不能直接把号码对应到你本人：
    - **落地办实名卡**：护照（部分地区还加人脸）与这个本地号码，直接登进当地电信商与政府的数据库，当地执法即查即得，且常长期留存。
    - **本国号码漫游**：登记你身份的是家乡的电信商，当地只看到一个外国漫游号码的连接与位置，要对应到本人通常得走跨境调取。
    - **纯数据 eSIM（无本地号码）**：连本地号码这层都省掉，身份留在 eSIM 卖家的账号与付款记录里。代价是流量常从第三国出去，经手的运营商也比较多，卖家多半不会说明。

    对「目的地监控」这个威胁来说，漫游与 eSIM 把对应留在境外，比较难被当场对应到本人。需要本地号码收验证码时，再评估是否落地办卡。实名要求正在往 eSIM 延伸，日本已修法把数据 SIM 与 eSIM 纳入本人确认义务（主管机关倾向只管能收发短信的款式），政令草案把施行日定在 2027 年 4 月 1 日，境外供应商是否纳管也尚未明确。各地规则不同而且都在变，出发前查目的地的当下规定，不要默认 eSIM 一定匿名。

    三种方式的流量各自从哪里出去、当地网络看得到什么，以及双卡手机的两个号码、酒店 Wi-Fi 与旅行路由器的取舍，见 [出国的手机号与网络连接](./travel-connectivity.md)。

- **开启全盘加密、设好开机密码**。入境查机风险高的地方，关机状态加上强密码，比解锁状态安全。要分清楚这道防护挡的是什么，加密挡的是装置被拿去离线取出数据，挡不掉「当场要求你解锁」。香港 2026 年 3 月起，涉国安调查时拒绝交出密码本身就是刑事罪。中国自 2026 年 9 月 15 日起，查验身份与来意时可以要求提供电子数据，缅甸则有街头与检查哨的临检。在这几个地方，真正有效的是装置里本来就没有敏感内容。
- **留好离线备份与紧急联络方式**。遇到断网或装置被扣，至少还能联络上同事或家人。报平安的频率、失联多久要启动求助，出发前就要跟对方谈好，做法见[网络中断时的准备与应对](./shutdown.md#跟人事先约好的事)。

## 依风险分层的加码准备

先做完上一节的通用准备，再依目的地落在哪一层补上加码项。这节给的是跨地的准备强度，每地更细的被封服务与查证来源见后面的逐地注记。

<figure markdown="span">
    <img class="diagram-tall" src="https://assets.anoni.net/diagrams/travel-prep-tiers-v4.zh-CN.svg"
        alt="五层由下往上收窄的叠加图。最下面一层是每个地点都适用的通用准备：简化装置、行前把规避工具装好测好、准备两种以上连线方式、帐号分流、全盘加密。往上第二层是低风险的台湾、日本与南韩，用平常的工具即可，办 SIM 记得带护照。第三层是中风险的菲律宾、马来西亚、新加坡、印尼与澳门，公共 Wi-Fi 一律走 VPN，对外发表前先看当地内容法规。第四层是高风险的香港、泰国、越南、柬埔寨与中国大陆，混淆型 VPN 与 Tor 网桥要先在家测好，带干净机，敏感工作不在当地网络做。最上面一层是极高风险的缅甸，带最简化的干净装置，避免落地办卡，全程假设受监控。">
    <figcaption>准备是往上加码，不是换一套做法。香港被放进高风险层的理由跟另外四地不同。它的连线环境接近中风险，门槛在入境检查站：2026 年 3 月起涉及国安调查时， 拒绝交出装置密码本身即构成犯罪，适用所有国籍，包含只在机场转机通关的旅客。装置内容成为主要暴露面，准备强度就要拉到干净机这一层。分层与逐地细节都会变。出发前查一次目的地当下的规定，页面后半的逐地注记列了各地的查证来源。</figcaption>
</figure>

四层的关系是叠加。上一节的通用准备是底座，每一层在它之上再补几项，越往上做得越多。香港放在高风险层的理由跟另外四地不同，它的门槛在入境检查站而不是连线环境，详情见下面那一段。

### 低风险：台湾（参照）、日本、南韩

台湾、日本、南韩接近完全开放的网络环境，用平常的工具即可。主要记得办 SIM 要带护照，日本把数据 SIM 纳入实名的修法已完成，政令草案定在 2027 年 4 月 1 日施行。南韩有内容过滤与较强的通讯拦截法制，2026 年起又把封锁推进到 CDN 层，过度封锁波及正常网站的机会变高，处理敏感数据或遇到连不上的网站时自备 VPN。同年 7 月上路的虚假操作信息修法与图片事前过滤义务，把规范从能不能连上延伸到发了什么、上传了什么，要在当地平台发文的人先看逐地注记。

### 中风险：菲律宾、马来西亚、新加坡、印尼、澳门

主流服务大致可用，VPN 可连，Tor 多半也能直连，但各有针对性封锁与较强的法律工具。这里真正要顾的是你发表了什么、以及实名登记留下的记录，连接本身通常不成问题。落地办卡带齐证件，公共与会场 Wi-Fi 一律走 VPN，对外发表前先了解当地的诽谤与内容法规。

### 高风险：香港、泰国、越南、柬埔寨、中国大陆

系统性封锁规模大，法律对线上言论的追诉力道强。出发前务必装好混淆型 VPN 与 Tor 网桥并测试，带干净机，敏感工作不要在当地网络上做。中国要假设所有连接都受监看、境外服务都连不到，2026 年 9 月起入境时还可能被要求提供电子数据。泰国、越南建议默认 Tor 网桥，因为近年封锁规模大增、直连可能受阻。连接层的混淆准备对应的是泰国、越南、柬埔寨与中国大陆，香港的准备重点在装置本身，见下一段。

香港的连接环境接近中风险，Google、社区与通讯服务照常可达，VPN 合法、Tor 一般也可直连，真正的门槛在入境检查站。2026 年 3 月起，涉及国安调查时可要求交出装置密码或解密方法，适用所有国籍，包含只在香港机场转机并通关的旅客，拒绝本身即构成犯罪。这个风险型态与其他四地不同，也是香港被放进这一层的原因。装置内容成为主要暴露面之后，准备强度就要拉到干净机这一层，带最少的东西过关比事后解释有用。

### 极高风险：缅甸

数字环境是亚洲最危险的之一。2025 年网络安全法把未经授权的 VPN 服务入罪化，街头与检查哨会临检手机、搜查 VPN App 与社交媒体帖文，冲突区随时可能全面断网。2026 年 7 月起入境要在海关申报手机的 IMEI，每人最多带两支。携带最简化的干净装置、避免落地办卡绑定身份、全程假设受监控。涉及敏感主题者面临人身与数据双重风险，行前应做完整的威胁评估，必要时咨询有当地经验的组织。

## 干净机与 burner 手机的取舍

通用准备里的「带最简化的装置」这一条，展开来就是要不要另外准备一台机器。以下处理有没有必要、能不能在外地买、带回来之后会发生什么。

### 先把「装置」与「号码」分开

burner 这个俗称把两件事混在一起，风险来源并不相同：

- **装置**：手机本体有 IMEI（每台机器的硬件识别码），换 SIM 不换机，电信商仍然看得到是同一台机器
- **号码**：SIM 卡的实名登记把号码绑到你本人

分开之后，多数出差情境的答案是一台可重复使用的干净机，搭配依地点取得的号码。整套用完就丢的做法成本高，实际需要的人不多。

### 谁需要

| 情境 | 建议 |
|---|---|
| 一般商务出差、研讨会参加者 | 多数不需要另外准备。把主力手机的数据清干净、关掉自动同步就够 |
| 前往中国大陆、缅甸，或工作涉及当地敏感议题 | 准备干净机，主力手机留在家 |
| 记者、NGO 工作者到高风险地采访 | 干净机，并且评估要不要在当地留下任何号码记录 |
| 已被告知特定风险的个人 | 见 [社运行动者的数字准备](./activist.md) 的一次性手机一节，那里有动员场景的完整判断与事前准备步骤 |

干净机的基本设定跟动员场景一样，二手机重装、不登录本名账号、只装这趟会用到的 app。

### 在境外买不见得比较匿名

「在外地买一张没人知道是我的卡」在东亚与东南亚几乎做不到。上面对照表的「SIM 实名」栏就是答案，十四地里十四地都有 SIM 实名的规定，柬埔寨过去执行松散，2026 年也开始加严查核。日本的纯数据 SIM 目前也还没有本人确认义务，但纳管的法律已经公布，政令草案定在 2027 年 4 月 1 日施行，空隙有期限。

- 落地办实名卡等于把护照送进当地电信商与政府的数据库
- 中国大陆与泰国另外要求人脸，泰国自 2025 年 8 月起导入脸部活体检测
- 旅客卡多半有效期短，新加坡 30 天、泰国 60 天、马来西亚 3 个月

降低当地政府当场把号码对应到你的风险，做法在上面的通用准备已经给过（漫游或纯数据 eSIM，把对应留在境外）。境外购买本身不提供匿名。

### 带回中国境内会发生什么

以下以带回中国境内为准。港澳、新马、台湾的读者请对照自身法域，几条结论会明显不同，见本节最后。繁体中文版的同一节以带回台湾为准。

- **境外号码在境内漫游**：一个外国漫游号码长期出现在你住处附近，在境内不但不低调，反而显眼，也一样落在监控范围内。跨境调取的门槛不构成保护
- **入境时装置本身可能被查**：2024 年 7 月起新规授权国安人员查验手机、电脑等电子设备，公开的旅客回报集中在手机被翻查。2026 年 9 月 15 日起再加上出境入境新规的电子数据提供义务，本表把中国大陆的入境查机风险列为最高一级
- **预付卡有效期**：旅客卡多为 30 到 60 天，带回来很快就失效，之后要靠原发卡地充值或换卡
- **换插境内 SIM**：境内办卡自 2019 年底起强制实名加人脸，机器就跟你的实名身份绑在一起，干净机的意义同时消失
- **IMEI 会把两个号码串起来**：同一台机器先用境外卡、回来再用境内卡，电信商侧看到的是同一个 IMEI 底下换过两个号码
- **海关**：携带多支手机本身不违法，但在入境查机风险高的地方会增加被询问的机会

在境内平台发表内容的风险与既有实践，见 [在中国大陆的公开平台传播信息](./mainland-speech.md)。

!!! note "带回港澳、新马或台湾时"

    这几个法域的入境查机风险低得多，境外漫游号码要对应到本人通常得走跨境调取，那一层确实构成一定程度的保护。预付卡实名的要求各地不同，见下方逐地注记。

### 比较实际的做法

- 装置留着重复使用，每趟出发前重设，回来后不要拿它处理日常事务
- 不要在同一台机器上混用境外与本地号码
- 回到常住地真的需要另一个号码时，在当地取得。实名这一层多数法域都避不掉，各地的登记要求见下方逐地注记
- 装置确实涉入高风险、需要彻底退役时，再评估物理销毁，做法见 [社运行动者的数字准备](./activist.md)

### burner 帮不上忙的地方

换机器不会换掉行为。以下情况再干净的装置都无效：

- 在干净机上登录日常的 email、社区或云端账号
- 联系同一批人、维持同样的作息、出现在同样的位置
- 两台机器同时开机带在身上，基地台讯号会把它们配对起来

装置只是其中一层，账号层要怎么分见 [怎么维持多个网络身分](../basics/multiple-identities.md)。

## 逐地注记

每地列出主要被封服务、SIM 与入境重点，以及该段时间的查证来源。

### 中国大陆

防火长城（Great Firewall）长期完整封锁 Google、YouTube、Facebook、Instagram、WhatsApp、Signal、Telegram、X 与全语系 Wikipedia，外媒多数被封。手法含 DNS 污染、SNI 过滤与深度封包检测（DPI，逐笔分析连接判断是否放行的技术）。个人翻墙属违法灰色地带，2025 年底国安部公开警告会究责。VPN 要选有强混淆的方案、入境前装好至少两款。Tor 直连在中国无法使用，obfs4 网桥长期被封。Tor Project 对中国目前建议优先用 WebTunnel，Snowflake、meek 作为备选，但可用性会随封锁更新大幅波动，出发前务必先测试，并多备几种网桥。SIM 自 2019 年底起强制实名加人脸，外籍旅客同样适用。2024 年 7 月起《国家安全机关行政执法程序规定》授权国安人员查验手机、电脑等电子设备，官方说法是查验的前提、对象与流程都要明确、不查一般人。实际被翻查的公开案例集中在手机，深圳福田口岸与上海机场都有旅客回报，笔电当场被查验则没有查到对应案例。海基会的行前建议是先检查手机与个人电脑里的内容，或改用新的装备与号码。

2026 年 7 月 31 日公布、9 月 15 日施行的《国务院关于出境入境管理的规定》把查验授权写得更明确。全文 19 条，第三条写明移民管理机构与签证机关核实出境入境人员的身份与申请事由时，可以询问相关情况并要求出示、提供有关文件、资料、电子数据等信息。第四条前两款把不准出境的期间定为 6 个月至 3 年，第三款针对违反出口管制、技术进出口管理而可能危害产业安全与技术安全的情形，只写不准出境、没有期间上限。第六条在可能影响国家安全、刑事案件侦查等情形下可以不告知当事人。逐一检查所有旅客的装置并没有写进条文，截至 2026 年 12 月初，还查不到施行后因这条被要求提供电子数据的公开个案。实际影响在于官方要调取手机或云端内容时有了明文依据，而构成要件宽、裁量权在执法一方。条文只写「中国公民」与「外国人」，没有提到台湾居民或台胞证。

台湾陆委会的提醒分几次发布。主委邱垂正 2026 年 8 月 5 日请当地民众赴陆前审慎评估风险，副主委梁文杰 8 月 6 日点名科技业与半导体业相关人士，理由是可能在不知情中误触出口管制与技术进出口的规定，对应的正是第四条第三款。8 月 17 日邱垂正把台商与台企干部一并列入，副主委沈有忠另外提到相关产业链、公务员与宗教人士。行前清理装置里的敏感内容是海基会《大陆旅行安全手册》长期就有的一般建议，不是这波新规才新增。

被点名的科技业已经出现实际案例，邱垂正 11 月 12 日在立法院证实，今年 2 月以来有 3 件台湾高科技人才赴陆后被限制返台，建议高科技人员带干净手机，或改用视频沟通。海基会秘书长罗文嘉 11 月 13 日补充，这几件大约发生在 8、9 月，其中一人只是代同事去短期出差，当事人没有参与政治活动。罗文嘉认定这些案件跟新规有关，公开的说明里没有提到当事人被要求提供电子数据，所以还不能算是第三条的案例。

在境内平台发表内容的风险与既有实践，见 [在中国大陆的公开平台传播信息](./mainland-speech.md)。

最新观测：[OONI Explorer 中国大陆](https://explorer.ooni.org/zh-CN/country/CN){target="_blank"}。

??? note "查证来源（2026-12），10 笔"

    - [FOTN 2026 China](https://freedomhouse.org/country/china/freedom-net/2026){target="_blank"}
    - [Tor 对中国的连接指引](https://support.torproject.org/tor-browser/circumvention/connecting-from-censored-regions/){target="_blank"}
    - [《国务院关于出境入境管理的规定》全文](https://www.gov.cn/zhengce/content/202607/content_7077172.htm){target="_blank"} - 中国政府网
    - [陆委会提醒赴陆应审慎评估风险](https://www.seftb.org/cp-1021-2753-732f6-1.html){target="_blank"} - 海基会两岸经贸网
    - [陆委会点名科技业与半导体业风险较高](https://www.cna.com.tw/news/acn/202608060280.aspx){target="_blank"} - 中央社
    - [陆委会再提相关产业链、公务员与宗教人士](https://www.ettoday.net/news/20260817/3220711.htm){target="_blank"} - ETtoday
    - [陆委会证实今年 3 件高科技人才赴陆遭限制返台](https://news.ltn.com.tw/news/politics/breakingnews/5638161){target="_blank"} - 自由时报
    - [海基会说明案件时间点与当事人样态](https://udn.com/news/story/7331/9877426){target="_blank"} - 联合报
    - [深圳福田口岸与上海机场旅客手机被翻查的回报](https://news.tvbs.com.tw/world/2479452){target="_blank"} - TVBS
    - [入境中国大陆你的手机很可能会被查](https://www.sef.org.tw/article-1-204-16295){target="_blank"} - 海基会交流杂志

### 香港

不适用防火长城，Google、社区与通讯服务一般正常可达。但《国安法》下出现选择性封锁，2021 年起有 ISP 依法封锁 HKChronicles 等网站，2024 年通过的《维护国家安全条例》（基本法 23 条立法）扩大调查与下架权限。SIM 自 2023 年 2 月起全面实名，旅客可用护照登记。2024 年已有外国企业赴港改用抛弃式（burner）手机的报导。

2026 年 3 月 23 日刊宪并即日生效的《国安法》第 43 条实施细则修订，把装置内容变成赴港的主要暴露面。修订要求受国安调查的人交出电子装置密码或解密方法，范围还及于被指定为知悉密码的其他人，法律分析指出这可能涵盖同住家人与配偶。个人拒绝最高可判监禁一年并罚款 10 万港元，明知而提供虚假或误导数据最高三年与 50 万港元。美国国务院说明这项修订适用于所有人，包含只在香港国际机场转机并通关的旅客，美国驻港澳总领事馆于 3 月 26 日发出安全警示。

这条的前提是国安调查，适用时机不等同入境时的无差别搜查，一般商务旅客日常过关被要求解锁的机率不高。真正棘手的地方在国安条文的认定范围宽、裁量权在当局，而且一旦被要求，拒绝本身就构成犯罪，少了「不配合、顶多被拒绝入境」这个相对轻的选项。另有说法称同年 3 月底还生效一套不以国安嫌疑为前提的边境解锁权，这个说法只见于旅游信息网站，各家对生效日与罚则的描述互相矛盾，官方公报与第一线媒体都查不到对应文本，本文不予采信，读者在别处看到时也建议回头查官方公告。

实务上要把准备从「连接加密」移到「装置内容最小化」，敏感数据留在境外、用干净机过关，比到了柜台再考虑要不要配合有用。主流服务连得上不等于安全，敏感讨论用端对端加密工具，并避免留存在本地装置。

最新观测：[OONI Explorer 香港](https://explorer.ooni.org/zh-CN/country/HK){target="_blank"}。

??? note "查证来源（2026-12），6 笔"

    - [Internet censorship in Hong Kong](https://hongkongfp.com/2024/10/12/internet-censorship-in-hong-kong/){target="_blank"} - HKFP
    - [2026 年第 43 条实施细则修订刊宪](https://www.info.gov.hk/gia/general/202603/23/P2026032300310.htm){target="_blank"} - 香港政府新闻公报
    - [香港引入国安嫌疑人交出密码的罪行](https://hongkongfp.com/2026/03/23/hong-kong-introduces-offence-requiring-national-security-suspects-to-hand-over-passwords/){target="_blank"} - HKFP
    - [修订扩大警方权力的法律分析](https://eusee.hivos.org/alert/hong-kong-amends-national-security-law-implementation-rules-to-expand-police-powers/){target="_blank"} - Hivos EU SEE
    - [Security Alert：拒绝交出移动装置密码在香港已入罪](https://hk.usconsulate.gov/security-alert-2026032601/){target="_blank"} - 美国驻港澳总领事馆
    - [FiW 2026 Hong Kong](https://freedomhouse.org/country/hong-kong/freedom-world/2026){target="_blank"}

### 澳门

无防火长城，Google、Facebook、YouTube、X、WhatsApp、Telegram、LINE 通常正常运作。代价在实名与记录留存，《网络安全法》（第 13/2019 号法律）要求电信实名，SIM 自 2019 年底起须登记，旅客以护照办理。2022 年的《通讯截取及保障法律制度》再要求电信运营者与网络通讯服务提供者，把在澳门产生的通讯记录保存至少一年，范围包括电话号码、通讯时间与时长、IP 地址、服务类型与位置信息，另有 2020 年修正的打击电脑犯罪法要求 ISP 留存把连接追溯到用户的对应记录。留存的是谁在什么时候、从哪里连接，不包括通讯内容，但足以把你在澳门的上网时段与位置对应到实名号码。SIM 用漫游或纯数据 eSIM 可以让这些记录不直接挂在你的护照上，敏感连接再走 VPN。澳门的 Tor 可达性与入境查机公开数据较少，属证据不足，敏感任务仍采干净装置原则。香港 2026 年 3 月的装置解密义务只适用于香港，澳门目前未见同类公开规定，但港澳常排在同一趟行程，只要途中经过香港，整趟就按香港的标准准备。

最新观测：[OONI Explorer 澳门](https://explorer.ooni.org/zh-CN/country/MO){target="_blank"}。

??? note "查证来源（2026-12），4 笔"

    - [FOTN 2025 报告](https://freedomhouse.org/report/freedom-net/2025/uncertain-future-global-internet){target="_blank"}（未含澳门，说明覆盖范围）
    - [《网络安全法》的电信实名登记](https://www.gov.mo/en/news/123913/){target="_blank"} - 澳门特别行政区政府入口网站
    - [《通讯截取及保障法律制度》第 9 条的通讯记录留存](https://cms.um.edu.mo/wp-content/uploads/2024/12/2024_112_澳門刑事電子數據的留存、通訊截取與在線搜索制度研究──基於對歐盟法和德國法的考察_李哲_羅伯特‧埃塞爾（Robert-Esser）_歐陽楚欣.pdf){target="_blank"} - 澳门大学法学院学者的论文（照录条文）
    - [打击电脑犯罪法修正与 ISP 的连接对应记录](https://www.ibanet.org/article/66791638-131e-4bac-8077-4301eb0d6fcf){target="_blank"} - International Bar Association

### 日本

无系统性封锁，一般旅客连接完全开放。唯一的灰色地带是盗版网站的著作权执法走法院途径，不影响日常上网。VPN 完全合法，Tor 直连可用，日本本身就是 Tor 中继与出口节点的重要所在地。SIM 实名规定正在分两阶段收紧，两者容易被混为一谈。2026 年 4 月起生效的省令，强化的是既有规范对象（语音号码与可收短信的 SIM、eSIM）的验证方式，废止上传证件照片，改以读取 IC 芯片核对身份。把纯数据 SIM 与 eSIM 一并纳入本人确认义务的则是另一部法律修正案，2026 年 5 月 29 日公布，施行日由政令另订。总务省 2026 年 11 月 20 日起就配套的政令草案征求意见（到 12 月 21 日），草案把修正法的施行日定在 2027 年 4 月 1 日，政令本身截至 12 月初还没公布，总务省省令的范围也还没定案。总务省工作小组 2026 年 7 月以后的整理，倾向只纳入能收发短信的数据 SIM，没有短信功能的排除，短期停留的外国人可以只凭护照完成本人确认，范围要等省令定案。修法动机是诈骗集团以盗用的账号密码大量取得数据 SIM。境外 eSIM 供应商是否纳入规范，法律事务所的解说指出法案文件并未写明，留待后续省令厘清，出发前不要把「境外买的 eSIM 一定不受规范」当成确定前提。语音号码一向要验证身份、短期旅客多半办不到，本国号码保留收银行验证码。

最新观测：[OONI Explorer 日本](https://explorer.ooni.org/zh-CN/country/JP){target="_blank"}。

??? note "查证来源（2026-12），5 笔"

    - [FOTN 2025 Japan](https://freedomhouse.org/country/japan/freedom-net/2025){target="_blank"}
    - [本人确认义务扩大至数据 SIM 的修法解说](https://www.morihamada.com/ja/insights/newsletters/138336){target="_blank"} - 森・滨田松本法律事务所
    - [配套政令草案（附则载明 2027 年 4 月 1 日施行）](https://www.soumu.go.jp/main_content/001102149.pdf){target="_blank"} - 总务省
    - [政令草案的意见征集到 12 月 21 日](https://k-tai.watch.impress.co.jp/docs/news/2158692.html){target="_blank"} - ケータイ Watch
    - [数据 SIM 纳管范围与短期停留外国人的护照确认](https://www.soumu.go.jp/main_content/001085220.pdf){target="_blank"} - 总务省工作小组

### 南韩

主流外站不封锁，旅客一般浏览不受影响。但有系统性的内容过滤，审议机关（原 KCSC，2025 年 10 月改组为방송미디어통신심의위원회）对色情、赌博、北韩宣传等类别封锁，官方统计的年度通讯审议案件从 2008 年的 2 万 9 千余件增至 2024 年的 35 万 6 千余件，其中实际下架或封锁的数量另计。技术上采 SNI 过滤（监看 HTTPS 连接中未加密的域名字段来比对黑名单），等于 ISP 拿得到你造访的域名清单。VPN 合法，常被用来绕过过滤。Tor 直连一般可用。SIM 须出示护照实名，观光 eSIM 较宽松但仍绑护照。南韩通讯拦截法制偏强，《通讯秘密保护法》授权即时拦截，处理敏感数据者宜纳入威胁模型。

依 2025 年 5 月施行的非法信息接取阻断技术义务化规定，主管机关于 2025 年 9 月行文要求 Cloudflare 配合封锁指定域名，2026 年 5 月 1 日起经 Cloudflare 代管的目标网站对韩国连接直接回 HTTP `451`，封锁层级从 ISP 端推进到全球 CDN 业者端。同年 5 月 11 日再上路著作权侵害网站的紧急阻断制度，由文化体育观光部长先命令 ISP 封锁、著作权保护审议委员会五日内事后审议，首日就对 34 个网站发出命令。CDN 端执行的封锁改 DNS 规避不了，有报导指出过去在 ISP 端有效的规避工具也一并失效，这点目前缺少公开的实测验证。对商务旅客而言真正的风险是误封，已有二次元同人站、烟品经销这类与色情赌博无关的合法网站被一并封锁的用户回报，行程仰赖特定服务时先备好 VPN。

2026 年 7 月另有两件事上路，两者的适用门槛不同，容易被混为一谈。7 月 1 日起电信事业法施行令把不法拍摄物流通防止的技术措施对象从视频扩大到图片。负有事前措置义务的业者（前一年度增值电信服务营收 10 亿韩元以上，或前一年底起算前三个月的单日平均用户数 10 万人以上）要在上传时比对政府的违法影像数据库，辅导期到 2026 年底。官方与业界的说法是比对对象限于已确认违法的内容、不构成审查，Open Net Korea 的立场相反，认为由行政机关主导、即时监看私人通讯的比对系统本质上就是宪法禁止的事前审查，扩大到静止图片会让误判变多也在他们的反对理由里。7 月 7 日起信息通信网法修正案生效，门槛是单日平均用户数 100 万人以上的信息中介服务，收到标记后须移除或阻断「虚假操作信息」、停权账号并每半年至少公布一次透明度报告，法院最高可判被害金额五倍的损害赔偿，经法院确定为虚假操作信息的内容再流通两次以上，最高可处 10 亿韩元罚款，国会请愿要求废止的联署超过 14 万人。针对这部修正案的两件宪法诉愿在 7 月被宪法裁判所以侵害尚未具体发生为由驳回，条文是否合宪还没有实体判断。对外国访客的意义在于，在南韩平台发文与上传图片都进了规范范围，敏感题材改用境外平台或端对端加密工具。

最新观测：[OONI Explorer 南韩](https://explorer.ooni.org/zh-CN/country/KR){target="_blank"}。

??? note "查证来源（2026-12），12 笔"

    - [FOTN 2025 South Korea](https://freedomhouse.org/country/south-korea/freedom-net/2025){target="_blank"}
    - [South Korea SNI filtering](https://www.bleepingcomputer.com/news/security/south-korea-is-censoring-the-internet-by-snooping-on-sni-traffic/){target="_blank"} - BleepingComputer
    - [行政审查统计与制度批评](https://www.opennetkorea.org/en/wp/5153){target="_blank"} - Open Net Korea
    - [主管机关要求 Cloudflare 封锁的原始通知](https://lumendatabase.org/notices/73101162){target="_blank"} - Lumen Database
    - [文化体育观光部依新法对 34 站发出紧急阻断命令](https://www.koreatimes.co.kr/entertainment/20260511/culture-minister-blocks-access-to-illegal-sites-under-new-anti-piracy-law){target="_blank"} - Korea Times
    - [图片事前过滤义务与反对意见](https://www.opennetkorea.org/en/wp/7683){target="_blank"} - Open Net Korea
    - [7 月 7 日生效的虚假操作信息修法](https://www.koreajoongangdaily.com/korea/free-speech-fears-grow-ahead-of-koreas-new-online-content-law/12754694){target="_blank"} - Korea JoongAng Daily
    - [事前措置义务业者的门槛（施行令第 30 条之 6）](https://www.law.go.kr/%EB%B2%95%EB%A0%B9/%EC%A0%84%EA%B8%B0%ED%86%B5%EC%8B%A0%EC%82%AC%EC%97%85%EB%B2%95%EC%8B%9C%ED%96%89%EB%A0%B9){target="_blank"} - 国家法令情报中心
    - [7 月 7 日修正案的 100 万人门槛与义务内容](https://www.bkl.co.kr/law/insight/newsletter/6642){target="_blank"} - Bae, Kim & Lee
    - [虚假操作信息再流通的 10 亿韩元罚款](https://www.lawtimes.co.kr/news/articleView.html?idxno=215607){target="_blank"} - 法律新闻
    - [宪法裁判所驳回两件宪法诉愿](https://www.newsis.com/view/NISX20260722_0003718348){target="_blank"} - 纽西斯
    - [Cloudflare 自 5 月 1 日起对韩国封锁](https://www.mimint.co.kr/bbs/view/news/S1N12/5374412){target="_blank"} - 国际新闻

### 台湾（参照）

区域内最开放的网络环境之一，FOTN 2026 为 78 分，在 2026 年版评比的亚太地区里分数最高，主流的国际服务都不封锁，作为本表的最开放参照点。例外是中国的社交 App 小红书，台湾内政部 2025 年 12 月 4 日依《诈欺犯罪危害防制条例》第 42 条发出停止解析与限制接入命令，暂定一年，FOTN 2026 从前一年的 79 分扣掉的 1 分就是这项封锁。原命令在 2026 年 12 月 3 日到期，到期前已宣布续行，理由是小红书仍未回应内政部发函、也没有在台设置法律代表。续行多久，各方说法不同，11 月中的报道写内政部研拟再停一年，TaiwanPlus 12 月 1 日的报道则写不设期限，内政部的正式公告还没查到。刑事局的统计是封锁前后各 11 个月比较，涉及小红书的诈骗受理件数减少 77.2%、财损减少 71.5%。Freedom House 点出的疑虑在制度层面：TWNIC 透明度报告显示 2025 上半年逾 5 万个域名被列入 RPZ 屏蔽，多数透过紧急请求（RPZ 1.5）、未经事前司法审查，属治理透明度问题，非旅客日常会遇到的广泛封锁。TWNIC 已上线到 2026 上半年的报告，半年内 38,417 件请求，八成以上依诈骗防制的规定提出，要引用数字时以该站当期公布为准。VPN 合法、Tor 直连可用。SIM 预付卡须出示护照（含入境章），通常还要第二证件，机场购买多半只需护照。

最新观测：[OONI Explorer 台湾](https://explorer.ooni.org/zh-CN/country/TW){target="_blank"}。

??? note "查证来源（2026-12），6 笔"

    - [FOTN 2026 Taiwan](https://freedomhouse.org/country/taiwan/freedom-net/2026){target="_blank"}
    - [TWNIC RPZ 透明度报告](https://rpz.twnic.tw/){target="_blank"}
    - [台湾内政部对小红书发出停止解析与限制接入命令](https://www.bnext.com.tw/article/85407/interior-ministry-cracks-down-on-xiaohongshu-involved-in-1706-fraud-cases-in-a-year){target="_blank"} - 数位时代
    - [内政部研拟 12 月 3 日起再停止解析一年与刑事局统计](https://news.ltn.com.tw/news/society/breakingnews/5640352){target="_blank"} - 自由时报
    - [内政部延长小红书封锁、不设期限](https://www.taiwanplus.com/news/taiwan-news/taiwan-china-relations/261201006/chinese-social-media-app-xiaohongshu-blocked-indefinitely-amid-fraud-concerns){target="_blank"} - TaiwanPlus
    - [TWNIC 2026 上半年透明度报告](https://rpz.twnic.tw/pdf/RPZTransparencyReport2026H1_en.pdf){target="_blank"}

### 菲律宾

东南亚中相对开放的一个，无系统性封锁。最受关注的事件是 NTC 在 2022 年依《反恐法》要求封锁含独立媒体 Bulatlat、Pinoy Weekly 在内的 27 个网站，该封锁令已于 2025 年 11 月经法院判违宪撤销。一度传出要封 Telegram，2026 年 2 月政府与平台达成内容防制协议后不予封锁。2026 年 9 月南部接连发生校园枪击之后，网络犯罪调查协调中心（CICC）9 月 21 日去函要求 Reddit 与 Discord 在 24 小时内指定当地代表，9 月 22 日下达指令，NTC 9 月 23 日发出备忘录要求业者封锁 Discord 15 天，Globe、DITO 等业者的用户连 Discord 只看到封锁页面。Discord 承诺加强儿少保护之后，封锁在 9 月 24 日解除，Reddit 没被封锁。10 月 1 日有科技从业者向最高法院声请撤销这两份指令，截至 12 月初还没有法院裁定的报道，Discord 在 10 月表示愿意委任菲律宾的律师事务所担任当地代表。参议院 9 月 30 日批准的儿少保护法案 Batang Ligtas Act 要求平台指定可以接收下架与封锁命令的当地法律代表，截至 11 月下旬还待总统签署。封锁由行政指令直接执行、一天内就生效，团队在菲律宾依赖单一平台联络时，要先约好备用渠道（做法见[出状况时的应对](#出状况时的应对)）。VPN 与 Tor 可正常使用。SIM 依 2022 年《SIM Registration Act》（RA 11934）强制实名，旅客以护照、当地地址与回程机票登记，卡片 30 天有效。主要法律风险是网络诽谤（cyberlibel），公开发表留意用词。

最新观测：[OONI Explorer 菲律宾](https://explorer.ooni.org/zh-CN/country/PH){target="_blank"}。

??? note "查证来源（2026-12），9 笔"

    - [FOTN 2025 Philippines](https://freedomhouse.org/country/philippines/freedom-net/2025){target="_blank"}
    - [Court voids NTC blocking order](https://www.bulatlat.com/2025/11/25/bulatlat-wins-censorship-case-court-voids-memo-blocking-27-websites/){target="_blank"} - Bulatlat
    - [Discord 被封、Reddit 维持可用](https://www.manilatimes.net/2026/09/24/news/discord-banned-in-ph-reddit-allowed-to-continue/2431946){target="_blank"} - The Manila Times
    - [Discord 封锁解除](https://www.philstar.com/headlines/2026/09/24/2558634/cybersecurity-body-lifts-ban-discord){target="_blank"} - Philstar
    - [向最高法院声请撤销封锁指令](https://newsbytes.ph/2026/10/02/sc-asked-to-curb-dict-cicc-ntc-powers-to-block-online-platforms/){target="_blank"} - Newsbytes.PH
    - [Discord 愿意委任当地律师事务所](https://newsbytes.ph/?p=112567){target="_blank"} - Newsbytes.PH
    - [Batang Ligtas Act 要求平台指定当地法律代表](https://technology.inquirer.net/149574/batang-ligtas-act-tightens-rules-for-online-platforms){target="_blank"} - Inquirer Technology
    - [Batang Ligtas Act 尚待总统签署](https://www.manilatimes.net/2026/11/22/opinion/columns/new-laws-to-protect-children-from-online-sexual-abuse/2475504){target="_blank"} - The Manila Times
    - [SIM Registration Act 的旅客登记文件](https://lawphil.net/statutes/repacts/ra2022/ra_11934_2022.html){target="_blank"} - Lawphil

### 马来西亚

有封锁，但以线上赌博、色情、侵权为大宗，2018 至 2024 年累计封逾 24,000 个网站。政治动机封锁过 Sarawak Report、Medium，两者已于 2025 年 3 月前解封。2024 年底两项新法扩权：《通讯与多媒体法》修正案，以及《线上安全法》（Online Safety Act 2025，2024 年 12 月国会通过），赋予 MCMC 更广的内容移除与监控权。《线上安全法》已于 2026 年 1 月 1 日生效，在马用户数达 800 万以上的社区与通讯平台自动视为持牌，须配合内容处置要求，儿少保护守则自 2026 年 6 月 1 日生效，这些平台不得让未满 16 岁的人开账号，须以政府核发的证件验证年龄。截至 12 月初仍在过渡期，副通讯部长 11 月 11 日在国会表示，预期平台在 2027 年 1 月初实施年龄验证。法规对象是平台业者，一般使用者不在直接规范范围，实际影响落在内容被移除的速度变快。2025 年对 Telegram 取得针对特定公开频道的法院禁制令。WhatsApp、Telegram、Signal 一般可用，VPN 与 Tor 可用。SIM 自 2018 年起强制实名，旅客须出示护照正本（不接受影本）加在马住宿地址。2026 年 2 月 26 日登录的预付卡登记强制标准再规定，非公民要以护照做人脸比对、每家业者最多 2 张，旅客卡最长 3 个月后自动终止。2025 年底起本地新卡登记须绑 MyDigital ID（限马国公民，外国旅客不适用，仍以护照登记）。真正的红线是涉及王室、煽动、宗教与种族的内容。

最新观测：[OONI Explorer 马来西亚](https://explorer.ooni.org/zh-CN/country/MY){target="_blank"}。

??? note "查证来源（2026-12），6 笔"

    - [FOTN 2025 Malaysia](https://freedomhouse.org/country/malaysia/freedom-net/2025){target="_blank"}
    - [MCMC SIM 登记 FAQ](https://www.mcmc.gov.my/en/faqs/prepaid-registration/what-type-of-documents-can-be-used-for-the-registr){target="_blank"}
    - [预付卡登记强制标准的非公民规定](https://www.thestar.com.my/news/nation/2026/02/26/mcmc-introduces-mandatory-standard-to-tighten-prepaid-sim-card-registration){target="_blank"} - The Star
    - [外国人以护照做人脸比对、旅客卡 3 个月](https://www.lowyat.net/2026/384391/mcmc-enforces-prepaid-sim-registration-rules/){target="_blank"} - Lowyat.NET
    - [未满 16 岁的社交账号限制与年龄验证](https://www.lowyat.net/2026/394545/malaysia-under-16-social-media-restriction/){target="_blank"} - Lowyat.NET
    - [过渡期与 2027 年 1 月初的年龄验证](https://theedgemalaysia.com/node/825343){target="_blank"} - The Edge Malaysia

### 新加坡

封锁范围窄但法律工具强。2024 年 10 月封锁 10 个被指可用于对新加坡发动敌意信息行动的网站，2026 年 4 月再以同样理由封锁 6 个。新闻网站受 IMDA 牌照与 POFMA（防止网络假信息与操纵法）约束，政府可对被认定不实的陈述发更正指令，对方不配合时可以升级成封锁，2025 年 11 月马来西亚新闻网站 MalaysiaNow 就因为不遵守更正指令，被下令封锁在新加坡的访问。VPN 与 Tor 合法可用，主流服务日常可达。SIM 须以护照登记，以护照登记的非居民卡自 2024 年 7 月 15 日起有效期仅 30 天。2024 年《刑事诉讼修正法》扩大无搜查令的搜查权，侦办可逮捕罪行时，警方有理由相信文件或物品在涉嫌者持有或控制中即可搜查，另可在逮捕现场搜身取走危险物品。实务上一般旅客少见随机解锁，但法律门槛低。

2026 年 6 月 29 日起，依《线上安全（救济与问责）法》成立的线上安全委员会（Online Safety Commission）开始受理案件，首阶段受理的五类线上伤害是网络骚扰、网络跟踪、起底、未经同意散布私密影像，以及儿少影像性剥削。开始受理的前两个月收到 500 件以上通报，已对一个论坛发出停止存取指令。委员会可对发文者、群组或页面管理者与平台发出指令，要求停止存取特定内容或某一类内容。平台不配合指令时，委员会可以另外下命令封锁存取或要求下架 App，网络接取服务与 App 商店在法律上分开规范。这条升级路径让新加坡的工具箱从 POFMA 的个案更正指令扩大到服务层级。最大风险仍在你发表了什么（POFMA、诽谤、FICA）。

最新观测：[OONI Explorer 新加坡](https://explorer.ooni.org/zh-CN/country/SG){target="_blank"}。

??? note "查证来源（2026-12），8 笔"

    - [FOTN 2025 Singapore](https://freedomhouse.org/country/singapore/freedom-net/2025){target="_blank"}
    - [2026 年 4 月再封锁 6 个网站](https://www.mha.gov.sg/media-room/newsroom/six-inauthentic-websites-blocked-for-potential-threat-of-being-used-to-mount-hostile-information-campaigns-against-singapore/){target="_blank"} - 新加坡内政部
    - [MalaysiaNow 不遵守更正指令后的访问封锁命令](https://isomer-user-content.by.gov.sg/501/59356623-1882-4ded-8877-1bf601fa7cb2/pofma_pr_mha_mddi_17Nov2025.pdf){target="_blank"} - 新加坡内政部与数码发展及新闻部
    - [Criminal Procedure Amendments Act 2024](https://sso.agc.gov.sg/Acts-Supp/5-2024/Published/20240318?DocDate=20240318){target="_blank"}
    - [线上安全委员会与《线上安全（救济与问责）法》自 2026 年 6 月 29 日施行](https://www.mlaw.gov.sg/online-safety-commission-and-online-safety-relief-and-accountability-act-2025-to-start-on-29-june-2026/){target="_blank"} - 新加坡律政部
    - [OSRA 的存取封锁与 App 下架命令](https://www.squirepattonboggs.com/en/insights/publications/2025/12/singapores-online-safety-relief-and-accountability-bill-key-insights){target="_blank"} - Squire Patton Boggs
    - [《刑事诉讼修正法》的搜查权说明](https://www.mha.gov.sg/media-room/newsroom/criminal-procedure-miscellaneous-amendments-bill-2024/){target="_blank"} - 新加坡内政部
    - [线上安全委员会前两个月的通报与首批指令](https://mothership.sg/2026/09/over-500-reports-online-safety-commission-2-months/){target="_blank"} - Mothership

### 印尼

中度且大致可预测的审查，FOTN 2026 从 48 分降到 46 分，扣分理由包括 2025 年 8、9 月抗议期间拘押线上串连的运动者，以及未满 16 岁社交禁令的年龄验证带来的隐私疑虑。封锁集中在色情与赌博，透过 Trust Positif 黑名单以 DNS 窜改执行，也有直接封 IP 的做法。2026 年 11 月 6 日 GitHub 在印尼中断约 4 小时，原因是 GitHub 使用的一个 IP 被列进 Komdigi 的封锁系统，那笔封锁原本针对的是被指用来攻击某政府机关的 IP，共用同一个 IP 的主流服务跟着被挡。另有 PSE 平台注册制，未注册就封锁：2022 年曾封 PayPal、Steam、Epic Games 等，2024 年 7 月封 DuckDuckGo，2026 年 2 月 25 日到 4 月 30 日封锁 Wikimedia 的登录域名 `auth.wikimedia.org`，同样以未完成注册为由，该期间读者浏览条目不受影响，受阻的是登录与编辑。2026 年 5 月 22 日以线上赌博为由封锁预测市场平台 Polymarket。同一套机制也会反向解封，2026 年 7 月初 Komdigi 在 Reddit 完成地区封锁、移除赌博与色情内容并承诺登记 PSE 之后，解除了 2015 年起长达 11 年的封锁。儿少数字空间保护规则（PP Tunas，`PP Nomor 17 Tahun 2025`）于 2025 年 3 月公告，未满 16 岁不得在高风险平台持有账号，平台须配合验证年龄。实施细则（`Permenkomdigi Nomor 9 Tahun 2026`）自 2026 年 3 月 28 日起要求平台分阶段停用未满 16 岁的账号，官方说法是到 8 月约有 500 万个儿童账号被停用或限制。WhatsApp 多为可达，VPN 普及合法。Tor 一般可以直连。2026 年 10 月 27 日到 11 月 4 日，Telkom 与 Telkomsel 两家业者的 OONI Tor 测试异常一度升到六成左右，其他业者约一成，11 月 5 日起回到平常的水平。失败的多半是连往 Tor 目录权威（directory authority，发布中继列表的几台服务器）的连接超时。同一段时间 Tor 0.4.9.15 停止支持旧版客户端，旧版客户端反复重新下载中继列表，目录权威的负载升高，各地的 OONI Tor 测试异常也跟着上升。Telkom 与 Telkomsel 的异常比邻近地区早几天开始，幅度也大得多，目前查不到原因的说明。经常使用 Tor 的人，仍建议把 Snowflake 或 WebTunnel 装好备用。SIM 依 `Permenkomdigi Nomor 7 Tahun 2026` 自 2026 年 7 月 1 日起新办号码须做人脸生物特征验证，外国人以护照或有效居留文件加人脸验证办理，每个身份在每家业者最多 3 个预付号码。另自 2020 年起手机须登录 IMEI，用本地 SIM 时需在入境向海关登录装置。整体对一般商务旅客风险可控，行前确认常用服务是否在封锁名单上，需要登录编辑维基或使用小众服务的人尤其要先测。

最新观测：[OONI Explorer 印尼](https://explorer.ooni.org/zh-CN/country/ID){target="_blank"}。

??? note "查证来源（2026-12），10 笔"

    - [FOTN 2026 Indonesia](https://freedomhouse.org/country/indonesia/freedom-net/2026){target="_blank"}
    - [iMAP Indonesia 2024](https://imap.sinarproject.org/reports/2024/imap-indonesia-2024-internet-censorship-report){target="_blank"} - Sinar Project
    - [Reddit 解封与 PSE 登记条件](https://en.antaranews.com/news/421473/indonesia-lifts-11-year-reddit-ban-after-regulatory-compliance){target="_blank"} - ANTARA News
    - [新办号码自 7 月 1 日起须人脸生物特征验证](https://www.lightreading.com/regulatory-politics/indonesia-s-new-sim-rule-facial-biometrics-mandatory-from-july-1){target="_blank"} - Light Reading
    - [外国人以护照或居留文件加人脸验证办卡](https://teknologi.bisnis.com/read/20260701/101/1984663/registrasi-sim-card-baru-wajib-pakai-biometrik-mulai-hari-ini-berikut-ketentuannya){target="_blank"} - Bisnis.com
    - [每个身份每家业者最多 3 个预付号码](https://jakartaglobe.id/news/new-indonesian-sim-card-rules-mandate-biometrics-for-locals-passports-for-foreigners){target="_blank"} - Jakarta Globe
    - [0.4.9.15 之后全球目录请求暴增的追踪记录](https://gitlab.torproject.org/tpo/network-health/analysis/-/work_items/116){target="_blank"} - Tor Project 网络健康团队
    - [PP Tunas 的实施细则与 3 月 28 日起停用未满 16 岁账号](https://www.setneg.go.id/baca/index/lindungi_anak_di_ranah_digital_kemkomdigi_terbitkan_aturan_teknis_pp_tunas){target="_blank"} - 印尼国务秘书处
    - [PP Tunas 实施后约 500 万个儿童账号被停用或限制](https://infopublik.id/kategori/siaran-pers/982216/siaran-pers-implementasi-pp-tunas-berdampak-lima-juta-akun-anak-diturunkan){target="_blank"} - Komdigi 新闻稿
    - [GitHub 因 IP 封锁中断约 4 小时](https://infopublik.id/kategori/siaran-pers/996529/siaran-pers-komdigi-pastikan-akses-github-kembali-normal-setelah-penyesuaian-pemblokiran-ip){target="_blank"} - Komdigi 新闻稿

### 柬埔寨

采选择性 DNS 封锁独立媒体，非全国性大断网。Voice of Democracy 于 2023 年被关闭，2023 年大选前封锁 Cambodia Daily、Radio Free Asia 等。OONI 量测显示被封站多为新闻与人权类，由多家 ISP 以 DNS 执行。VPN 与 Tor 合法可用，是绕过被封新闻站的常见手段，边境一般不查手机。SIM 依 2023 年 2 月的法律须登记在邮电部的全国数据库，过去执行松散，约 1,300 万名用户里有 500 万人用的是别人名下的卡。主管机关近来加严查核，邮电部长原订在 2026 年 8 月前清除冒名登记的卡，截至 12 月初查不到执行结果的公开报道，未收证件就卖卡的个人最高罚 5,000 美元，业者也曾被罚到 100 万美元，办卡要准备护照。发文的风险集中在军队与泰柬边境冲突，记者 Luot Sophal 在个人 Facebook 发布谈军人缺水的视频，2026 年 7 月被以打击军队士气与煽动罪判刑 2 年。需留意 National Internet Gateway（国家网关）计划在 2025 年复活、规划 2026 年起建设单一对外网关，一旦上线会大幅增加集中式审查与监控能力。这项计划自 2022 年原定启用日起多次延期，截至 2026 年 12 月仍未见上线的公开确认，出发前值得再查一次状态。

最新观测：[OONI Explorer 柬埔寨](https://explorer.ooni.org/zh-CN/country/KH){target="_blank"}。国家网关若上线，断网样态会先变，可用 [IODA 柬埔寨](https://ioda.inetintel.cc.gatech.edu/country/KH){target="_blank"} 追连接中断的状况，这跟 OONI 的封锁观测是不同信号。

??? note "查证来源（2026-12），5 笔"

    - [FOTN 2025 Cambodia](https://freedomhouse.org/country/cambodia/freedom-net/2025){target="_blank"}
    - [记者因 Facebook 视频被判刑 2 年](https://cpj.org/2026/07/cambodia-jails-journalist-luot-sophal-for-2-years-over-report-on-soldiers-water-shortages/){target="_blank"} - CPJ
    - [2023 年法律要求 SIM 登记在全国数据库](https://developingtelecoms.com/telecom-business/telecom-regulation/16689-cambodian-regulator-cracks-down-on-unregistered-sim-cards.html){target="_blank"} - Developing Telecoms
    - [主管机关加严查核冒名登记的 SIM](https://cambodianess.com/article/trc-targets-illegal-sim-registrations-after-fraud-case-exposes-security-gaps){target="_blank"} - Cambodianess
    - [Cambodia resurrects internet gateway plan](https://asia.nikkei.com/business/telecommunication/cambodia-resurrects-plan-for-controversial-internet-gateway){target="_blank"} - Nikkei Asia

### 泰国

东南亚主要商旅目的地中审查最受关注的一个，FOTN 列为不自由（与越南、缅甸同列）。法源是《电脑犯罪法》与刑法第 112 条（冒犯王室，lèse-majesté，刑期 3 至 15 年）。法院下令、数位经济与社会部执行 URL 封锁，该部统计 2026 会计年度（2025 年 10 月到 2026 年 9 月）封锁 945,075 个赌博相关 URL，其中 835,207 个出自法院命令。LINE 为主流，WhatsApp、Telegram、Signal 目前可用。VPN 合法普遍，但近年封锁规模大增，建议旅客默认 Tor 网桥以防直连受阻。

NBTC 于 2026 年 5 月 15 日公报、5 月 16 日生效的科技犯罪防制公告修订了 2025 年 8 月版，外国人在每一家业者最多只能登记 3 张 SIM，护照为主要登记文件、须本人到场并通过含生物特征的查验，插满四张卡以上的多卡设备会被业者阻断。有两个都成立、意义却不同的 60 天要分清楚，一是旅客卡本身的使用有效期上限为 60 天，逾期不能靠储值延长、须重新以护照验证身份才能续用，二是 2026 年新增的规定，登记后 60 天内未启用就要重新验证才能开通。实际贩售的旅客方案（8 天、15 天、30 天等）有效期通常远短于这个上限。

第 112 条与电脑犯罪法适用境内任何人、不分国籍，2025 年一位美籍学者因冒犯王室罪名被捕、护照遭扣，后来检方决定不起诉。2021 年也有长住泰国、常嘲讽政府的法国人被以危害社会为由拒绝再入境。按赞与转发都可能担责。2026 年 7 月 18 日起，依电脑犯罪法第 20 条发布的紧急必要公告让主管官员不必先经部长核准，就能直接向法院声请移除内容，事后再向部长报告。触发条件是延迟处理可能危害国家安全、宗教、王室、公共道德或公共秩序，可移除的类别也扩大到仇恨言论、电子烟、大麻等。下架的速度因此变快，被移除的是贴文本身，发文的法律风险没有跟着降低。绝不公开评论王室。

最新观测：[OONI Explorer 泰国](https://explorer.ooni.org/zh-CN/country/TH){target="_blank"}。

??? note "查证来源（2026-12），9 笔"

    - [FOTN 2025 Thailand](https://freedomhouse.org/country/thailand/freedom-net/2025){target="_blank"}
    - [Thailand biometric SIM registration](https://www.biometricupdate.com/202508/thailand-mandates-biometric-liveness-detection-for-sim-registration){target="_blank"} - Biometric Update
    - [NBTC 收紧电信登记与 IP 地址规则](https://www.tilleke.com/insights/thailand-tightens-telecom-registration-data-and-ip-address-rules-to-combat-tech-crime/){target="_blank"} - Tilleke & Gibbins
    - [泰国 2026 年 SIM 卡新规](https://lexbangkok.com/thailand-sim-card-rules-2026/){target="_blank"} - Lex Bangkok
    - [数位经济与社会部 2026 会计年度的赌博 URL 封锁统计](https://www.igamingtoday.com/thailand-blocks-945075-gambling-related-urls-in-fiscal-2026/){target="_blank"} - iGaming Today
    - [电脑犯罪法第 20 条紧急下架公告的程序与类别](https://www.bakermckenzie.com/en/insight/publications/2026/08/thailand-urgent-content-takedown-scope-expanded){target="_blank"} - Baker McKenzie
    - [True Tourist SIM（60 天有效期上限、护照登记）](https://www.true.th/en/prepaid/sim/tourist){target="_blank"}
    - [美籍学者的冒犯王室案不起诉](https://www.nbcnews.com/world/asia/thailand-drops-royal-insult-case-american-academic-rcna209897){target="_blank"} - NBC News
    - [嘲讽政府的法国人被拒绝再入境](https://www.euronews.com/2021/11/28/us-thailand-politics){target="_blank"} - Euronews

### 越南

高审查环境，FOTN 22 分。2025 年 5 月电信局下令 ISP 封锁 Telegram，OONI 量测的异常集中在 2025 年 5 到 7 月，8 月起多数量测已可直连，2026 年 11 月的量测几乎全数正常，官方至今没有解封公告，能否直连可能依业者与时期而变。Decree 53/2022 要求外国业者数据在地化、留存数据至少 24 个月。Decree 147/2024 要求大型平台以越南手机号或身份证实名、24 小时内移除违法内容，Facebook 受影响最大。另有数万人规模的「47 部队」网军以检举与带风向压制异议。

修订版《网络安全法》（Law 116/2025/QH15）自 2026 年 7 月 1 日生效，取代 2018 年网安法与 2015 年网络信息安全法，整并成单一框架，维持数据在地化与留存要求，并把下架时限写进法律，一般违法内容 24 小时、紧急案件 6 小时内须依公安部要求移除。《个人数据保护法》（Law 91/2025/QH15）也于 2026 年 1 月 1 日生效。这几部法的规范对象都是业者，对旅客的意义在境内平台的下架速度更快、连接与账号记录留在越南境内的量更大。新法与子法没有处罚个人使用 VPN，个人使用在观光与商务旅客层级实务上几乎不见执法。2026 年 8 月 19 日发布即生效的行政处罚子法 Decree 330/2026 则开始处罚教人或分享进入受限网站的方法，个人罚 1,000 万至 2,000 万越南盾，在当地公开发文教人翻墙属于可被处罚的行为。2026 年 8 月 19 日同日发布的七部子法（327 至 333）里，Decree 331/2026、332/2026 与 333/2026 三部把要留在越南境内的数据类型列得更细，账号名称、使用时间、付费信息、最近的登入登出 IP 地址与账号绑定的电话号码都在内，一般留存期自主管机关要求日起至少 24 个月，系统日志与 IP 分配记录至少 12 个月。境外业者原则上不强制在地化，公安部另行决定要求时给 12 个月的遵循期。

VPN 使用合法但受网安法规范，建议行前装好设定。Tor 能否直连要看业者，2026 年 7 月以来的 OONI 量测里，VNPT 的 Tor 测试几乎全数异常，FPT 多数可以直连。Viettel 到 10 月中旬也多数可以直连，10 月下旬起每周有两到四成的量测异常，持续到 12 月初，跟同期全球 Tor 测试的波动相比明显偏高，目前查不到原因的说明。全国 11 月的异常率约四分之一，随各期量测落在哪家业者而起伏。用 VNPT 或 Viettel 的网络，或不确定自己连的是哪一家时，建议备妥 WebTunnel 或 Snowflake 网桥。SIM 强制护照实名。2026 年 4 月 15 日施行的 Circular 08/2026 要求新办号码以人脸特征比对身份，外国人以护照办卡时，条文列出的做法之一是把个人识别号码、姓名、出生日期与人脸影像跟国家出入境数据库做电子比对。同一份通函的第 8 条自 6 月 15 日起施行，号码换到另一支手机时，电信业者要在两小时内限制拨出，30 天内没完成人脸验证就停机。在当地办卡的人避免把同一张卡换插到不同手机。会场与饭店 Wi-Fi 不应视为可信，敏感通讯改用 Signal 并先确认可达。

最新观测：[OONI Explorer 越南](https://explorer.ooni.org/zh-CN/country/VN){target="_blank"}。

??? note "查证来源（2026-12），9 笔"

    - [FOTN 2025 Vietnam](https://freedomhouse.org/country/vietnam/freedom-net/2025){target="_blank"}
    - [Vietnam orders Telegram ban](https://www.aljazeera.com/news/2025/5/24/vietnam-orders-ban-on-popular-messaging-app){target="_blank"} - Al Jazeera
    - [Telegram 部分网络恢复连接、官方未公告解封（2025 年 7 月）](https://24hmoney.vn/news/telegram-bat-ngo-truy-cap-duoc-tro-lai-tai-viet-nam-c2a2606341.html){target="_blank"} - 24hMoney
    - [新办号码与换机的人脸比对（Circular 08/2026）](https://www.biometricupdate.com/202604/vietnam-mandates-face-biometrics-for-mobile-device-registration){target="_blank"} - Biometric Update
    - [Circular 08/2026 全文，第 6 条外国人的验证与第 9 条的施行日](https://luatvietnam.vn/dan-su/thong-tu-08-2026-tt-bkhcn-huong-dan-xac-thuc-thong-tin-thue-bao-di-dong-mat-dat-430575-d1.html){target="_blank"} - LuatVietnam
    - [三部子法的数据在地化与留存要求](https://blogs.duanemorris.com/vietnam/2026/08/27/vietnams-cybersecurity-reset-three-new-decrees-redefine-compliance-for-foreign-investors-and-fies/){target="_blank"} - Duane Morris
    - [Decree 330/2026 处罚分享翻墙方法](https://thevietnamese.org/2026/08/20-million-dong-fine-for-teaching-how-to-circumvent-viet-nams-internet-firewalls/){target="_blank"} - The Vietnamese Magazine
    - [Decree 330/2026 的发布与生效日](https://www.tilleke.com/insights/vietnam-issues-cybersecurity-and-personal-data-protection-sanctions-decree/){target="_blank"} - Tilleke & Gibbins
    - [8 月 19 日同日发布的七部子法](https://monitor.civicus.org/explore/vietnam-transnational-repression-persists-with-abduction-of-activists-critics-targeted-and-new-decrees-that-will-increase-digital-rights-violations/){target="_blank"} - CIVICUS Monitor

### 缅甸

与中国、伊朗并列全球最差，FOTN 2026 为 9 分。2025 年底到 2026 年初的选举期间，新闻网站、社交平台与翻墙工具的封锁增加，军方实施局部断网，2025 年 11 月到 2026 年 1 月至少 49 人因网络发言被捕，其中 29 人依选举相关法律起诉。选后的国会在 2026 年 3 月开议，军方保留四分之一席次，军方支持的政党拿下其余席次的多数，前军政府首长敏昂莱 4 月当选总统，网络管制没有因此放宽。政变后封锁 Facebook、X、Instagram、WhatsApp，2024 年中封锁 Signal 与主要 VPN，2026 年 9 月底起 TikTok 也要挂 VPN 才能使用，军方与平台都没有公开说明。2024 年起以中国 Geedge Networks 的 DPI 技术全国封锁 VPN，《Cybersecurity Law No. 1/2025》于 2025 年 7 月 30 日生效，未经授权提供 VPN 服务可判 1 至 6 个月徒刑或并科 100 万至 1,000 万缅元罚款，且具域外效力。这部法律的规范对象是未经授权的 VPN 服务提供者，定稿版把早期草案中针对个人使用的刑责拿掉了，条文在这点上并不含糊。剩下的不确定性在执法与解读，对旅客来说实际风险来自临检时手机里被搜出 VPN App 与社交内容。Tor 与 Psiphon 都被当作非法目标封锁，旅客不应假设默认 Tor 或一般网桥能连上。SIM 强制实名，军方已令电信商安装拦截设备，SIM 与国民登记卡关联。城市出入口、道路检查哨与桥梁都以人员审查监控系统（Person Scrutinization and Monitoring System，PSMS，部分报导作 Public Security Management System）核对身份，旅馆与客栈须把住客名单送交当局，观光部的住客名单系统（GLIS）把本国与外国旅客分开回报，2026 年 7 月起 PSMS 也扩及长途特快列车的乘客。街头与检查哨会搜查手机里的 VPN 与社交内容。2026 年 7 月中公布的规定要求经国际机场、陆路口岸与海港入境的旅客每人最多带两支手机（含正在用的那支），自第一次申报起一年内每人最多登记两支，未登记的手机要在海关的旅客申报单（PD Form）列出 IMEI，申报后 30 天内向中央设备识别登记（CEIR）申请并缴税，逾期加罚。手机的硬件识别码在入境时就跟护照资料连在一起，干净机也一样会留下这笔记录。2026 年通过的反线上诈骗法第 17 条再要求电信业者保存用户位置数据与通话明细供当局取用。冲突区频繁全面断网，Access Now 记录缅甸 2024 年至少 85 次、2025 年至少 95 次断网，连两年居全球之冠。2025 年全球至少 313 次、遍及 52 国，是该组织有记录以来最高，缅甸一国就占了约三成。涉敏感主题者面临人身与数据双重风险。

最新观测：[OONI Explorer 缅甸](https://explorer.ooni.org/zh-CN/country/MM){target="_blank"}。断网状态：[IODA 缅甸](https://ioda.inetintel.cc.gatech.edu/country/MM){target="_blank"}，这个站检测的是连接中断，与 OONI 的封锁观测是不同信号。断网时的应对见[网络中断时的准备与应对](./shutdown.md)。

??? note "查证来源（2026-12），14 笔"

    - [FOTN 2026 Myanmar](https://freedomhouse.org/country/myanmar/freedom-net/2026){target="_blank"}
    - [选后国会开议与席次分配](https://www.aljazeera.com/news/2026/3/16/myanmar-parliament-dominated-by-pro-military-party-convenes-after-5-years){target="_blank"} - Al Jazeera
    - [敏昂莱由国会选为总统](https://aa.com.tr/en/asia-pacific/myanmar-s-former-junta-chief-elected-president-by-parliament/3890153){target="_blank"} - Anadolu Agency
    - [9 月底起 TikTok 须挂 VPN](https://www.bnionline.net/en/news/myanmar-junta-appears-block-tiktok-amid-broader-digital-crackdown){target="_blank"} - Burma News International
    - [2026 年 8 到 10 月季报，TikTok 再度遭封锁](https://www.myanmarinternet.info/post/quartely_report_aug_oct_2026){target="_blank"} - Myanmar Internet Project
    - [选举期间至少 49 人因网络发言被捕](https://www.bnionline.net/en/news/nearly-50-arrested-over-online-expression-three-months-says-mip){target="_blank"} - Burma News International
    - [Myanmar cybersecurity law restricts VPNs](https://www.rfa.org/english/myanmar/2025/01/02/cybersecurity-law-vpn/){target="_blank"} - RFA
    - [internet shutdowns in 2025](https://www.accessnow.org/internet-shutdowns-2025/){target="_blank"} - Access Now
    - [PSMS 扩及长途列车与反线上诈骗法第 17 条（2026 年 5 至 7 月）](https://www.myanmarinternet.info/post/quarterly_may_july_2026){target="_blank"} - Myanmar Internet Project
    - [PSMS 在城市出入口、检查哨、桥梁与旅馆的部署](https://www.bnionline.net/en/news/mon-state-sees-tighter-enforcement-psms-surveillance-system){target="_blank"} - Burma News International
    - [政变五年后的数字威权样态与 PSMS 全称](https://www.techpolicy.press/five-years-after-coup-myanmars-digital-authoritarianism-enters-new-phase/){target="_blank"} - Tech Policy Press
    - [入境旅客的手机 CEIR 登记流程与文件](https://www.dfdl.com/insights/legal-and-tax-updates/myanmar-mobile-phone-registration-for-travelers-entering-myanmar/){target="_blank"} - DFDL
    - [入境每人限带两支手机，涵盖陆路与海港](https://www.thestar.com.my/aseanplus/aseanplus-news/2026/07/17/passengers-entering-myanmar-limited-to-two-mobile-phones-each){target="_blank"} - The Star
    - [观光部住客名单系统](https://glis.tourism.gov.mm/){target="_blank"} - GLIS

## 研讨会场景的特别提醒

研讨会跟单纯出差不同，下面几项要另外准备。

- **报到实名与议程数据**。不少研讨会报名要绑实名与单位，到了现场领的识别证、签到系统都会留下出席记录。涉及敏感议题的活动，评估用哪个身份报名、要不要公开出席。
- **经香港转机也算通关**。区域研讨会常把香港排成转机点或主办地，2026 年 3 月起的解密义务涵盖只在香港机场转机并通关的旅客，带着整台工作机与未发表的会议数据过关，暴露程度高过在会场连 Wi-Fi。行程含香港时，把装置最小化排进准备清单。
- **行程含中国大陆时，把装置最小化排在报名之前**。2026 年 9 月 15 日起的出境入境新规让官方在核实身份与来意时可以要求提供电子数据，带着整台工作机与未发表的研究数据入境，暴露面落在装置内容上，连接加密帮不上忙。台湾陆委会 2026 年 11 月也建议科技业人士带干净手机，或改用视频。
- **会场与饭店 Wi-Fi 一律视为不可信**。公共网络有假热点与窃听风险，连接一律走 VPN 加密。在中国、越南、缅甸这类地方，更要假设场馆网络本身受监控。
- **公开发表的法律风险才是大宗**。多数地点连得上网，真正会出事的是你发表了什么、分享了什么。泰国的刑法第 112 条、新加坡的 POFMA 与诽谤法、马来西亚涉王室与宗教的内容、越南与中国的政治言论，都可能让外国与会者被追诉。南韩自 2026 年 7 月起也把虚假操作信息的移除与损害赔偿写进法律。发表涉当地政治、王室、宗教、种族的内容前先查清楚规范。
- **团队出差约好通讯管道**。主要与备用管道各一，遇到断网或单一工具被封时还能联络。缅甸这类随时可能断网的地方尤其要先约好。出事时各种情况的应对见下一节。

## 出状况时的应对

准备做得再完整，到了当地还是可能遇到工具连不上、号码办不成，或在入境柜台被要求交出手机。以下依情况排列，每一种先写当下要做的事，细节链接到站上处理那件事的页面。出发前照[紧急求救](../help/index.md)页的步骤把文档站装成离线 App，断网时才能读到这一节与求救页。

### 某个 App 或网站连不上

先分清楚是单一服务被挡，还是整条连接都有问题。其他网站可以打开、只有特定 App 停在「连接中」，多半是针对性封锁，打开事先装好的 VPN 或 Tor 网桥就能处理，Signal 另外可以改走 proxy（见 [Signal Proxy](../tools/signal-proxy.md)）。想确认是不是当地封锁，用 OONI Probe 测一次，或打开逐地注记末尾的 OONI Explorer 链接看最近的量测。一般 VPN 也连不上时，换成有混淆功能的协议，或改用 WebTunnel、Snowflake 网桥（设定见 [Tor Browser 进阶设定](../tools/tor-browser-advanced.md)）。只有酒店或会场的网络连不上、移动网络正常时，问题多半在场地的网络，改用移动网络比反复调整 VPN 快。

### 整个地区断网

在缅甸的冲突区可能整区断线，VPN 与网桥都派不上用场，能依靠的是出发前跟同事或家人约好的事：多久报一次平安、失联多久算异常、改用哪个渠道联络。断网的四种等级、中断当下如何工作、恢复连接时哪些东西不该自动同步，见[网络中断时的准备与应对](./shutdown.md)。

### 当地号码办不成或被停机

越南的号码换到另一支手机后，30 天内没完成人脸验证就会停机，马来西亚与印尼的新号码要做人脸比对，泰国的外国人在每家业者最多办 3 张。办不成或被停机时，改用原号码漫游或旅游 eSIM 上网。要收验证码的账号事先绑好原号码或验证 App，不要让当地号码成为唯一的找回渠道。三种号码的流量如何走、双卡手机如何分配，见[出国的手机号与网络连接](./travel-connectivity.md)。

### 入境时被要求解锁或交出设备

拒绝的后果依地点而不同，多数地方是被拒绝入境或设备被暂扣。香港在国安调查下拒绝交出密码本身就是刑事罪，中国大陆 2026 年 9 月起可在查验时要求提供电子数据。不论在哪里，都不要提供假密码或不实的说明，香港对明知而提供虚假资料的罚则比拒绝更重。

设备被拿走、离开视线一段时间之后，就当成可能被动过。回到住处先从另一台信任的设备登录重要账号，检查登录记录、登出其他设备并更换密码（步骤见[紧急求救的账号被盗一节](../help/index.md#账号被盗或被异常登录)），设备回到家之前不要拿来处理敏感工作，必要时整台重置。过关前停用生物识别、改用字母数字混合的密码、完整关机，事前的设定见[社运行动者的数字准备](./activist.md#出门前的装置锁定设定)。

### 设备遗失或被扣

从另一台设备远程锁定并标记遗失，向电信业者挂失 SIM，再从信任的设备更换所有已登录服务的密码，步骤见[紧急求救的装置遗失一节](../help/index.md#装置遗失或被偷)。被当地执法单位扣留时，另外联络驻外使领馆与律师。

### 人被留置、失联，或因发文被约谈

先联络驻外使领馆，出发前查好自己所持证件对应的驻外使领馆与领事保护热线，抄在纸上，断网与手机被扣时才用得上。台湾国民可拨外交部紧急联络中心（境外拨 `+886-800-085-095`），在中国大陆发生的人身安全事件可拨海基会 24 小时的急难服务专线（在大陆拨 `+886-2-2533-9995`）。账号被攻击、设备可疑等数字安全事件，记者、人权工作者与公民团体成员可以找 [Access Now Digital Security Helpline](https://www.accessnow.org/help/){target="_blank"}，24 小时受理。团队出差时，事先约好谁负责对外联络、失联多久就启动这些渠道。

## 更新记录

只记会改变准备动作的变更，错字、排版与翻译润稿不列。更早的修订看 [GitHub 上这一页的修订记录](https://github.com/anoni-net/docs/commits/main/docs/zh-CN/scenarios/asia-travel.md){target="_blank"}。

- **2026/12/02：**查证日更新至 2026 年 12 月，各地分级与风险分层都没有变。中国大陆补上台湾陆委会 11 月证实今年 3 件科技业人士赴陆后被限制返台、建议带干净手机，研讨会提醒同步加注。越南的 Tor 除了 VNPT，补上 Viettel 10 月下旬起每周两到四成量测异常，建议备网桥的范围扩大到 Viettel，补上 Circular 08/2026 第 6 条对外国人办卡的验证方式，换机限制拨出的施行日更正为 6 月 15 日。澳门原写 ISP 须保留浏览记录，依法条更正为通讯记录（号码、时间、IP 地址、位置），不含浏览内容。台湾补上小红书封锁在原命令到期前宣布续行，日本补上政令草案定在 2027 年 4 月 1 日施行。缅甸补上 9 月底起 TikTok 须挂 VPN 与选后的政府组成，印尼补上 11 月 GitHub 因 IP 封锁中断，新加坡补上 POFMA 升级成封锁的案例，柬埔寨补上记者因 Facebook 视频被判刑，马来西亚的年龄验证改成预期 2027 年 1 月初实施，菲律宾补上待签署的平台当地代表法案。
- **2026/11/15：**印尼的 Tor 栏改回一般可直连。11 月 5 日依 Telkom 与 Telkomsel 的 OONI Tor 测试异常改成部分业者受阻，后续的测量里，异常只出现在 10 月 27 日到 11 月 4 日，11 月 5 日起回到平常的水平。同一段时间全球的 Tor 测试都受 Tor 0.4.9.15 停止支持旧版客户端的影响，原本用来佐证的网桥用户增加也发生在这段期间，一并从注记移除。
- **2026/11/05：**查证日更新至 2026 年 11 月。审查强度栏改用 FOTN 2026，这一版只评比 38 国，台湾（78）、印尼（46）、中国大陆与缅甸（9）换成新分数，其余八地沿用 2025 年版并注明年份，各地分级与风险分层都没有变。印尼的 Tor 栏改成建议备网桥，依据是 10 月底起 Telkom 与 Telkomsel 的 OONI Tor 测试多数异常，另补外国人办卡的人脸验证与每家业者 3 个号码的上限。越南的 Tor 改写成依业者说明（VNPT 几乎全数异常，Viettel 与 FPT 多数可直连），并补上处罚分享翻墙方法的 Decree 330/2026。缅甸补上一年内最多登记两支手机，以及选举期间的封锁与逮捕。泰国原写外国人因贴文被「驱逐并终身禁入」查无出处，改写成两个有来源的案例。菲律宾的 SIM 登记补上回程机票，马来西亚补上 6 月起的未满 16 岁账号限制，南韩补上虚假操作信息的罚款与宪法诉愿被驳回，柬埔寨的 SIM 查核改照来源的写法。
- **2026/10/13：**查证日更新至 2026 年 10 月。缅甸补上入境手机的 IMEI 申报与 CEIR 登记，对照表的入境装置检查栏加注。SIM 栏修正两地，柬埔寨原写「无强制法」不正确，2023 年起就有登记法规，马来西亚补上旅客卡的人脸比对与 3 个月上限。日本的数据 SIM 纳管范围补上总务省倾向只管能收发短信的款式。菲律宾补 9 月的 Discord 封锁，越南的 Telegram 依 OONI 量测改为多数可直连，另补 Tor 异常率上升与新办号码的人脸比对。泰国补电脑犯罪法第 20 条的紧急下架公告，台湾补小红书封锁，印尼补新办号码的人脸生物特征验证。FOTN 2026 年版预定 10 月 22 日发布，分数栏位到时再更新。另新增「出状况时的应对」一节，依连不上、整区断网、号码问题、入境被要求解锁、设备遗失、人身事件六种情况，写出当下要做的事并链接到站上对应的页面。
- **2026/10/05：**通用准备的 SIM 一项修正纯数据 eSIM 的说法，卖家手上的数据不只付款记录，流量也常从第三国出去。号码与酒店网络的技术面另写成 [出国的手机号与网络连接](./travel-connectivity.md)。
- **2026/09/08：**查证日更新至 2026 年 9 月。中国大陆新增《国务院关于出境入境管理的规定》（2026 年 9 月 15 日施行），对照表的入境装置检查栏加注可要求提供电子数据，研讨会提醒多一条行程含中国大陆的准备项。南韩补 7 月 1 日的图片事前过滤义务与 7 月 7 日的虚假操作信息修法。印尼补 Reddit 解封。越南补 8 月 19 日生效的三部子法。缅甸补 PSMS 的查验范围与反线上诈骗法。同日的事实查核另修正四处：南韩图片过滤义务的适用门槛（10 万人，原误写百万）、陆委会三次提醒的日期归属、印尼 PP Tunas 与实施细则的生效日归属、新加坡线上安全委员会的命令层级。另把中国海关查验的公开案例收敛到手机，笔电当场被查没有对应案例，并标出缅甸 PSMS 全称在来源间的歧异。
- **2026/08/10：**逐地注记末尾补上各地的 OONI Explorer 直达链接，柬埔寨与缅甸另附 IODA 的断网观测。
- **2026/08/05：**查证日更新至 2026 年 8 月。香港的入境装置检查从「中」升到「高」，理由是 3 月生效的国安装置解密义务。泰国的 SIM 新规、南韩的 CDN 层封锁、新加坡的线上安全委员会一并补上，同时撤回三处查无实据的叙述。
- **2026/08/04：**新增「干净机与 burner 手机的取舍」一节，处理要不要另备一台机器、能不能在外地买、带回来会发生什么。
- **2026/06/07：**首次发布，十四地对照表与依风险分层的准备清单。

## 回报过时信息

审查现况变动快，本表难免有落后现实的地方。如果你发现某地的封锁、VPN、SIM 或入境规定已经跟表上不同，欢迎到 [社区 Matrix 公开 room](https://anoni.net/zh-cn/services/){target="_blank"} 回报，或匿名寄到 [whisper@anoni.net](mailto:whisper@anoni.net)，我们会查证后更新。有当地第一手经验、愿意补充逐地注记的人，也欢迎一起参与。

## 相关阅读

- [一般人平常该做到什么](./everyday-baseline.md)：不分身分的共同基线，这一页假设你已经做到
- [网络中断时的准备与应对](./shutdown.md)：断网的四种等级、事前要跟人约好的事，以及中断当下与恢复连接时的做法
- [紧急求救](../help/index.md)：账号被盗、设备遗失与人身事件的步骤清单与求助热线
- [出国的手机号与网络连接](./travel-connectivity.md)：漫游、旅游 eSIM、当地 SIM 卡的流量各自怎么走，以及酒店 Wi-Fi 与旅行路由器
- [出国前数字安全：用 AI 自助生成目的地概况](./travel-ai-briefing.md)：本表没收录的目的地，用这一页的 prompt 问你自己的 AI，自己生成对照。
- [威胁模型](../basics/threat-model.md)：先想清楚对手是谁、能取得什么，才知道每地要做到哪种程度。
- [Metadata 为什么重要](../basics/metadata.md)：连接与装置留下的记录，是出差时最容易忽略的暴露面。
- [LGBTQ+ 与性少数的匿名社交](./lgbtq.md)：其中的跨国旅行装置准备一节，可搭配本文的干净机建议。
- [社运行动者的数字准备](./activist.md)：一次性手机在动员场景的判断与事前准备步骤，跟本文的干净机是同一套装置思路。
- [怎么维持多个网络身分](../basics/multiple-identities.md)：换装置挡不掉账号层的关联，这页处理账号怎么分层。
- [Tor Browser 进阶设定](../tools/tor-browser-advanced.md) 与 [什么是 Tor](../tools/what-is-tor.md)：网桥与规避设定的操作细节。
- [我的准备清单](../utils/checklist.md)：出发前的通用准备收成可勾的清单，连同平常该做到的那些，用 passkey 加密存在你的设备上。
