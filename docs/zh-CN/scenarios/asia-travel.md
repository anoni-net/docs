---
title: 出差与研讨会的数字准备（东亚与东南亚）
description: 东亚与东南亚十四个出差与研讨会地点的网络审查、VPN 与 Tor、SIM 实名与入境查机对照，出发前要做的准备，以及在当地连不上、手机号停机或被要求解锁时的处理。表上没有的目的地，附一组问 AI 的提问。
icon: material/bag-suitcase-outline
---

# :material-bag-suitcase-outline: 出差与研讨会的数字准备（东亚与东南亚）

平常用的手机到了另一个地方，可能连不上通讯 App，也可能在过关时被要求解锁，在当地点的一个赞还可能触法。出发前就要做好准备，有些工具到了当地可能无法下载。

本页适合从中国大陆、港澳、新马、台湾或其他华语环境出发的人。手机的清理、另一支手机的设置与手机号的选择写在各自的页面，这里只写目的地不同时要改变的准备。

!!! tip "时间有限时的重点"

    - 查[对照表](#东亚与东南亚网络监控对照表)里目的地的「入境设备检查」与 VPN 两栏，再看[加码准备](#依风险分层的加码准备)
    - 在家里装好 [VPN](../tools/vpn-guide.md#怎么选一个值得信任的-VPN)，并实际连接一次。去中国大陆要准备至少两款有混淆功能的 VPN，去缅甸的人先看[该地的注记](#缅甸)再决定要不要装
    - 照[设备被检查或拿走时的准备](../tools/device-checks.md)清理手机与笔记本电脑，过关前完整关机
    - 把[紧急求助电话](#人被留置失联或因发文被约谈)、律师与公司联系人的电话抄在纸上

!!! warning "查证日为 2026 年 12 月"

    封锁与入境规定可能几个月就改变，出发前查 [OONI Explorer](https://explorer.ooni.org/){target="_blank"} 的最新测量，SIM 卡与入境规定以各地官方公告为准。每一地的依据与每月的更新，见社区首页的[逐地注记完整版](https://anoni.net/zh-cn/join/privacy-guide/asia-travel-notes/){target="_blank"}。

## 东亚与东南亚网络监控对照表

| 地区 | 审查强度（FOTN） | VPN | Tor | SIM 实名 | 入境设备检查 |
|---|---|---|---|---|---|
| 台湾（参照） | 78（自由） | 合法 | 可直连 | 护照、第二证件 | 低 |
| 日本 | 78（自由，2025） | 合法 | 可直连 | 语音手机号实名，数据 SIM 纳入监管预定 2027/4 施行 | 低 |
| 南韩 | 65（部分自由，2025） | 合法 | 可直连 | 护照实名 | 低 |
| 菲律宾 | 61（部分自由，2025） | 合法 | 可直连 | 护照实名，旅客卡 30 天 | 低 |
| 马来西亚 | 60（部分自由，2025） | 合法 | 可直连 | 护照正本与人脸比对，旅客卡 3 个月 | 中 |
| 新加坡 | 53（部分自由，2025） | 合法 | 可直连 | 护照实名，30 天有效期 | 中（搜查授权强） |
| 印尼 | 46（部分自由） | 合法 | 一般可直连 | 护照与人脸验证、IMEI 登记 | 中 |
| 香港 | 未单独评分（FiW 41，部分自由） | 合法 | 一般可直连 | 护照实名（2023 起） | **高**（2026/3 起国安调查可要求解锁，含转机） |
| 澳门 | 未涵盖 | 没有查到限制 | 资料少 | 护照实名、通讯记录留存至少一年 | 中（资料少） |
| 柬埔寨 | 42（部分自由，2025） | 合法 | 一般可直连 | 须出示证件，2026 年加强核查 | 低 |
| 泰国 | 39（不自由，2025） | 合法 | 建议备网桥 | 护照、人脸识别，每家运营商上限 3 张 | 中（资料少） |
| 越南 | 22（不自由，2025） | 合法（受网安法规范） | 建议备网桥 | 护照实名、人脸比对 | 中（资料少） |
| 中国大陆 | 9（不自由） | 灰色，要有混淆功能 | 重度封锁 | 护照、人脸 | 高（2026/9 起新规可要求提供电子数据）|
| 缅甸 | 9（不自由） | 提供服务入罪（2025 网安法） | 重度封锁 | 护照实名，运营商配合监听 | 高（入境手机须申报 IMEI） |

<span class="moved-anchor" id="如何读这张表"></span>审查强度是 Freedom House 的 [Freedom on the Net](https://freedomhouse.org/report/freedom-net){target="_blank"} 分数，满分 100，分数越高越自由。2026 年版没有评比的地方沿用 2025 年版，并注明年份。香港没有这项分数，改列同一机构的 Freedom in the World（FiW）。

分数只反映网络环境，可以连接不代表发表的内容没有法律风险。「入境设备检查」依法规与公开的案例判断，「资料少」表示没有查到足够的公开信息，不能当成不会被检查。表上的「网桥」是 Tor 直接连接被封锁时改走的入口，「混淆」是把 VPN 流量伪装成一般网页浏览。

## 出发前的通用准备（每个地点都适用） { #出发前的通用准备每个地点都适用 }

- **设备**：照[设备被检查或拿走时的准备](../tools/device-checks.md)依序备份、暂停同步，再退出用不到的账号、删除用不到的文件。出门前换成长密码，关闭面部与指纹解锁，通过检查站之前完整关机。公司的设备先问 IT 部门能否清理，或借用出差专用的笔记本电脑
- **连接工具**：在家里装好 VPN 并实际连接一次。VPN 被封锁时的备用是 Tor Browser，去泰国、越南、柬埔寨与中国大陆时，先设置好 [Tor 网桥](../tools/tor-browser-advanced.md#连线Connection-Assist-与桥接)。从中国大陆出发的人，在当地下载与使用 VPN 本身受限制，先评估风险。去中国大陆要准备至少两款有[混淆功能](../tools/vpn-guide.md#混淆能力为什么越来越重要)的 VPN。去缅甸的人先看[该地的注记](#缅甸)，再决定要不要装
- **通讯**：敏感的对话用 Signal 这类端对端加密工具，并跟同事约好连不上时改用哪一个。Signal 在中国大陆与缅甸被封锁
- **账号**：研讨会社交、商务联系与个人账号分开（见[怎么维持多个网络身份](../basics/multiple-identities.md)）
- **手机号**：需要当地号码时才办当地 SIM 卡，因为多数地方会把手机号连到你的护照，部分还要人脸比对。漫游与境外买的旅游 eSIM 目前多半不必在当地登记，不过规定正在改变，当地运营商也仍然知道手机的位置与识别码（见[出国的手机号与网络连接](./travel-connectivity.md)）
- **验证码与备用码**：重要账号的验证码改用验证 App 或原本的手机号，备用码抄在纸上，否则当地手机号停机或手机被拿走时会无法登录
- **约定**：跟家人或同事谈好多久报一次平安、失联多久开始找人（见[亲友与伙伴的联系约定](../tools/contact-plan.md)）

逐项勾选可以用[我的准备清单](../utils/checklist.md)，并先把[文档站装成离线 App](../help/index.md)，断网时仍可以阅读。

## 依风险分层的加码准备

| 目的地 | 通用准备之外 |
|---|---|
| <span class="moved-anchor" id="低风险台湾参照日本南韩"></span>台湾、日本、南韩 | 平常的工具即可。去南韩要用特定网站时备好 VPN |
| <span class="moved-anchor" id="中风险菲律宾马来西亚新加坡印尼澳门"></span>菲律宾、马来西亚、新加坡、印尼、澳门 | 发表之前先看[该地的注记](#逐地注记) |
| <span class="moved-anchor" id="高风险香港泰国越南柬埔寨中国大陆"></span>泰国、越南、柬埔寨 | 备妥 [Tor 网桥](../tools/tor-browser-advanced.md#连线Connection-Assist-与桥接)，柬埔寨虽然可以直接连接，仍先备好。不要公开评论王室、军队与政府 |
| 香港 | 改带另一支手机，敏感资料留在境外 |
| 中国大陆 | 改带另一支手机，准备至少两款有混淆功能的 VPN，当作所有连接都受监控 |
| <span class="moved-anchor" id="极高风险缅甸"></span>缅甸 | 改带另一支手机，当作所有通讯都受监控，出发前咨询有当地经验的组织，避免办当地 SIM 卡，并准备断网时的联系方式 |

<span class="moved-anchor" id="谁需要"></span>「入境设备检查」标为「高」的香港、中国大陆与缅甸，建议改带另一支手机，日常的手机留在家里。前往其他地方时，多数人整理日常的手机即可。工作或身份在目的地有风险的人，例如去采访敏感议题的记者、与当地行动者见面的 NGO 工作者，即使目的地不在这三地，也建议改带另一支手机。另一支手机插入你原本的号码漫游时，同样会连到你的实名手机号，可以改用另外买的旅游 eSIM。设置的步骤见[另一支手机的准备](../tools/device-checks.md#另一支手机的准备)。

### 境外购买的手机与 SIM 卡 { #干净机与-burner-手机的取舍 }

<span class="moved-anchor" id="先把装置与号码分开"></span><span class="moved-anchor" id="在境外买不见得比较匿名"></span>在当地买手机或 SIM 卡，不会因此变得匿名，因为当地 SIM 卡多半要用护照登记，而且手机有自己的识别码（IMEI），更换 SIM 卡之后，运营商仍然可以认出是同一支手机。<span class="moved-anchor" id="burner-帮不上忙的地方"></span>在另一支手机登录日常的账号，或把两支手机一起开机带在身上，别人也能把这支手机跟你连在一起。

<span class="moved-anchor" id="带回中国境内会发生什么"></span><span class="moved-anchor" id="比较实际的做法"></span>回程之后，把另一支手机恢复出厂设置，收好下次再用。不要插入常住地的实名 SIM 卡，否则这支手机会连到你的实名手机号。旅客卡的有效期多半只有 30 天到 3 个月，不适合当成长期的第二个手机号。

回到中国大陆时，入境可能再查验一次手机，境外手机号在境内长期漫游也容易被注意。回程之前同样要照[设备被检查或拿走时的准备](../tools/device-checks.md)清理，不要只在出发前做。

## 逐地注记

各地的依据与细节，见段末的完整注记。

### 中国大陆

Google、WhatsApp、Signal、Telegram、X 与 Wikipedia 都被封锁，LINE 在当地的网络也无法正常使用[^cn-line]。个人翻墙属于法律灰色地带，2025 年底国安部公开警告会追责。出发前装好至少两款有混淆功能的 VPN，Tor 优先用 WebTunnel 网桥。2024 年 7 月起国安人员可以查验手机与电脑，官方说法是不查一般人，公开的案例集中在手机。2026 年 9 月 15 日起出入境查验也可以要求提供电子数据，施行后还没有查到旅客依这项规定被要求提供的公开案例。陆委会证实 2026 年有 3 件台湾高科技人才赴陆后被限制回台，建议高科技人员带干净的手机，或改用视频沟通。在科技业工作的台湾读者，出发前先跟公司法务确认行程。

用境外的手机号漫游时，流量通常从号码所属的地方出去，多半不受当地封锁影响，LINE 也可以使用，可以当成 VPN 失效时的备用（见[原号码漫游](./travel-connectivity.md#原号码漫游)）。要在境内平台发文，先读[在中国大陆的公开平台传播信息](./mainland-speech.md)。

本站在当地的网络很可能打不开，需要带着看的页面要在出发前存好（做法见[离线阅读](../offline.md)）。手机被查验时，存下来的页面也可能被看到。网站会自动存下核心章节，只想带几页的话，先在离线阅读页按「清除所有离线内容」，再自行勾选。

最新测量：[OONI Explorer](https://explorer.ooni.org/zh-CN/country/CN){target="_blank"}，依据与细节：[中国大陆的完整注记](https://anoni.net/zh-cn/join/privacy-guide/asia-travel-notes/#中国大陆){target="_blank"}

### 香港

主流服务多半可以连接，主要的风险是设备检查。受国安调查的人，以及被认为知道密码的人，要交出设备密码或解密方法，拒绝最高监禁一年，明知而提供虚假资料最高三年。美国国务院的旅游建议写明，任何国籍都适用，只在香港机场转机的人也包含在内[^hk-transit]。

这项规定的前提是国安调查，一般旅客过关时被要求解锁的几率不高。不过一旦被要求，拒绝本身就是犯罪，所以出发前就改带另一支手机，敏感资料留在境外。

最新测量：[OONI Explorer](https://explorer.ooni.org/zh-CN/country/HK){target="_blank"}，依据与细节：[香港的完整注记](https://anoni.net/zh-cn/join/privacy-guide/asia-travel-notes/#香港){target="_blank"}

### 澳门

主流服务通常可以连接，不过运营商要把通讯记录（号码、时间、IP 地址与位置，不含内容）保存至少一年，当地 SIM 卡的记录会连到你的护照。行程途中经过香港时，整趟按香港的标准准备。

最新测量：[OONI Explorer](https://explorer.ooni.org/zh-CN/country/MO){target="_blank"}，依据与细节：[澳门的完整注记](https://anoni.net/zh-cn/join/privacy-guide/asia-travel-notes/#澳门){target="_blank"}

### 日本

没有系统性封锁，短期旅客多半无法申办语音手机号，原本的手机号要保留来收验证码。数据 SIM 与 eSIM 纳入身份确认的修法已经公布，政令草案定在 2027 年 4 月 1 日施行，范围还没有确定。

最新测量：[OONI Explorer](https://explorer.ooni.org/zh-CN/country/JP){target="_blank"}，依据与细节：[日本的完整注记](https://anoni.net/zh-cn/join/privacy-guide/asia-travel-notes/#日本){target="_blank"}

### 南韩

主流服务不封锁，色情、赌博与北韩宣传等类别会被过滤，也有用户回报无关的合法网站被一并封锁，要用特定服务时先备好 VPN。2026 年 7 月起，大型平台要处理被标记的「虚假操纵信息」，部分平台会比对上传的图片是否为已知的违法影像。

最新测量：[OONI Explorer](https://explorer.ooni.org/zh-CN/country/KR){target="_blank"}，依据与细节：[南韩的完整注记](https://anoni.net/zh-cn/join/privacy-guide/asia-travel-notes/#南韩){target="_blank"}

### 台湾（参照）

主流的国际服务不封锁，例外是小红书。预付卡要出示护照，通常还要第二证件，机场购买多半只需护照。

最新测量：[OONI Explorer](https://explorer.ooni.org/zh-CN/country/TW){target="_blank"}，依据与细节：[台湾的完整注记](https://anoni.net/zh-cn/join/privacy-guide/asia-travel-notes/#台湾参照){target="_blank"}

### 菲律宾

没有系统性封锁，但政府可以用行政指令封锁平台，2026 年 9 月封锁 Discord 时一天内就生效，次日才解除，团队要先约好备用的联系工具。公开发表时留意网络诽谤罪。

最新测量：[OONI Explorer](https://explorer.ooni.org/zh-CN/country/PH){target="_blank"}，依据与细节：[菲律宾的完整注记](https://anoni.net/zh-cn/join/privacy-guide/asia-travel-notes/#菲律宾){target="_blank"}

### 马来西亚

封锁以赌博、色情与侵权网站为主，通讯 App 一般可以使用。涉及王室、宗教、种族与煽动的内容可能触法。同性性行为在当地入罪，见[LGBTQ+ 与性少数的匿名社交](./lgbtq.md#跨国旅行去到不友善法域的准备)。

最新测量：[OONI Explorer](https://explorer.ooni.org/zh-CN/country/MY){target="_blank"}，依据与细节：[马来西亚的完整注记](https://anoni.net/zh-cn/join/privacy-guide/asia-travel-notes/#马来西亚){target="_blank"}

### 新加坡

封锁范围窄，不过警方侦查部分罪行时不需要搜查令就能搜查，一般旅客少见被要求解锁。政府可以依 POFMA（防止网络假消息与操纵法）要求更正或封锁被认定不实的内容，批评当地政府或官员时，另外要留意诽谤与防范外国干预的法律（FICA）。

最新测量：[OONI Explorer](https://explorer.ooni.org/zh-CN/country/SG){target="_blank"}，依据与细节：[新加坡的完整注记](https://anoni.net/zh-cn/join/privacy-guide/asia-travel-notes/#新加坡){target="_blank"}

### 印尼

没有完成注册的平台会被封锁，PayPal、Steam 与 DuckDuckGo 都曾被封，Wikimedia 被封的是登录域名，出发前先查常用的服务。新办手机号要做人脸验证，用当地 SIM 卡时，手机要在入境时向海关登记 IMEI。

最新测量：[OONI Explorer](https://explorer.ooni.org/zh-CN/country/ID){target="_blank"}，依据与细节：[印尼的完整注记](https://anoni.net/zh-cn/join/privacy-guide/asia-travel-notes/#印尼){target="_blank"}

### 柬埔寨

独立媒体与人权网站会被封锁，VPN 与 Tor 合法可用，没有查到边境例行检查手机的记录。2026 年 7 月有记者因为 Facebook 视频被判刑 2 年，军队与泰柬边境冲突的内容不要公开发表。连接中断看 [IODA](https://ioda.inetintel.cc.gatech.edu/country/KH){target="_blank"}。

最新测量：[OONI Explorer](https://explorer.ooni.org/zh-CN/country/KH){target="_blank"}，依据与细节：[柬埔寨的完整注记](https://anoni.net/zh-cn/join/privacy-guide/asia-travel-notes/#柬埔寨){target="_blank"}

### 泰国

冒犯王室罪（刑期 3 到 15 年）与《计算机犯罪法》都适用外国人，点赞与转发也可能被追究，不要公开评论王室。通讯 App 目前可用，近年封锁的规模增加，先设置好 [Tor 网桥](../tools/tor-browser-advanced.md#连线Connection-Assist-与桥接)。没有查到入境时例行要求解锁手机的记录。

最新测量：[OONI Explorer](https://explorer.ooni.org/zh-CN/country/TH){target="_blank"}，依据与细节：[泰国的完整注记](https://anoni.net/zh-cn/join/privacy-guide/asia-travel-notes/#泰国){target="_blank"}

### 越南

Telegram 在 2025 年被下令封锁，近期多数可以直接连接，但是没有官方公告解封。Tor 能否直接连接依运营商而不同，使用 VNPT、Viettel 或不确定是哪一家时，先备好网桥。2026 年 8 月起，在当地公开教人翻墙可以被处罚。

当地 SIM 卡不要换插到另一支手机，因为换机后，运营商会在两小时内限制呼出，30 天内没有完成人脸验证就会停机。没有查到入境时例行检查手机的记录，公开资料也少。

最新测量：[OONI Explorer](https://explorer.ooni.org/zh-CN/country/VN){target="_blank"}，依据与细节：[越南的完整注记](https://anoni.net/zh-cn/join/privacy-guide/asia-travel-notes/#越南){target="_blank"}

### 缅甸

Facebook、WhatsApp、Signal 与主要的 VPN 都被封锁，一般的 Tor 网桥也不一定可以连接。街头与检查站会搜查手机里的 VPN 与社交媒体内容。法律处罚的是未经授权提供 VPN 的服务商，旅客的风险是手机被搜出 VPN。会经过检查站的人不要在手机里留 VPN，改靠事先约好的报平安时间与联系人。

每人最多带两支手机入境，未登记的手机要在海关申报 IMEI，30 天内完成登记并交税，所以另一支手机也会连到你的护照。冲突区经常断网，见[网络中断时的准备与应对](./shutdown.md)。连接中断看 [IODA](https://ioda.inetintel.cc.gatech.edu/country/MM){target="_blank"}。

最新测量：[OONI Explorer](https://explorer.ooni.org/zh-CN/country/MM){target="_blank"}，依据与细节：[缅甸的完整注记](https://anoni.net/zh-cn/join/privacy-guide/asia-travel-notes/#缅甸){target="_blank"}

## 表上没有的目的地 { #ai-briefing }

对照表只收东亚与东南亚十四地。要去的地方不在表上时，把下面的提问（prompt）贴进你自己使用的 AI，请它按同样的项目整理目的地的网络审查、法律风险、号码与紧急联络，再拿本节最后的一手来源逐项核对。整理出来的结果，照前面的通用准备与风险分层补上对应的准备。

!!! note "只提供 prompt、不做成在线查询的原因"
    「我要去哪里、做什么工作、何时出发」这组查询本身就是敏感信息，放上任何服务器都会留下记录，可能被调阅或泄漏。由你复制提问、问自己使用的 AI，你的目的地与身份就不会经过我们。贴进 ChatGPT、Claude、Gemini 这类云端服务时，那家供应商仍然看得到内容。目的地敏感时改用本地模型，或用下方的低数据版，只写到国家层级，不写名字、组织与精确日期（各家服务如何处理输入内容见[用 AI 工作时怎么避免数据外泄](../tools/ai-privacy.md)）。

!!! warning "AI 会编造电话、法条与资费"
    语言模型常用肯定的语气给出错误的答案，紧急电话、法条编号、签证规则与资费最容易出错。目的地越冷门，公开数据越少，AI 越容易编造，偏偏这些地方最需要可靠的信息。把 AI 的回答当成待查证的清单，逐项对照本节最后的一手来源。

### 开场 prompt

先贴这一段，设定 AI 的角色与目的地，只需要填一次。把大括号里的出发地、目的地与停留天数换成你的信息，日期与工作性质可以留空。

=== "完整版（自架、本地 AI）"

    ```text
    你是一位协助公民社会工作者（记者、人权工作者、NGO 成员、研究者、社运参与者）
    做出国前数字与人身安全评估的助理。

    我即将从 {出发地} 前往 {目的地}，停留约 {停留天数} 天。
    （可选）期间大约是 {日期区间}；我的工作性质是 {可留白}。

    接下来我会逐项贴上问题。问题里不会再重复目的地与出发地，一律以上面这段为准。
    每一项请：
    1. 尽量引用可查证的一手来源（OONI、Tor Metrics／Onionoo、Access Now、双方
       外交部、RSF、Freedom House、CIVICUS 等），附上链接与资料时间。
    2. 明确区分「有来源的事实」与「你的研判推测」。
    3. 不确定就说不确定，不要编造电话号码、法条编号或资费。
    4. 每一项结尾用一句话总结「所以我该做什么」。
    ```

=== "低数据版（云端 AI）"

    ```text
    你是一位协助公民社会工作者做出国前数字与人身安全评估的助理。
    我要前往 {目的地}（国家层级即可），停留时间以「短期停留」为准。
    我不会提供姓名、组织或精确日期。

    接下来我会逐项贴问题。问题里不会再重复目的地，一律以上面这段为准。
    每一项请引用可查证的一手来源并附链接、区分事实与研判、
    不确定就说不确定、结尾给一句行动建议。
    ```

### 调查项目

每个区块是一题，问题里不必再写目的地，AI 会沿用开场的设定。一次贴一题，看完回答、对照来源再贴下一题。整批贴上时，AI 容易把问题合在一起，给出笼统、难以逐项查证的回答。

??? example "一、数字环境：审查、Tor、VPN、设备搜查"

    ```text
    【数字环境 1／审查与封锁】请查 OONI Explorer 关于目的地最近 6–12 个月的
    测量：Tor、Signal、WhatsApp、Telegram、主流 VPN（如 ProtonVPN）、独立新闻
    与人权网站，是否出现 DNS／TCP／HTTP 封锁或 anomaly？列出 confirmed／anomaly
    与发生时间，并附 OONI Explorer 链接。
    ```

    ```text
    【数字环境 2／Tor 可达性】目的地目前有多少运作中的 Tor relay 与 bridge、
    总带宽大约多少（参考 Tor Metrics／Onionoo）？据此判断 Tor 能否直接连线，
    或需要 obfs4／Snowflake／WebTunnel 等 pluggable transport。给我落地后的
    连线策略与备援顺序。
    ```

    !!! note "（进阶）想让 AI 查到真实的 Tor 节点数字，可接上社区的 AI 助手 Tor 节点查询"
        这题问的 relay、bridge 数量与带宽，AI 若没有外部数据来源，很可能凭记忆编一个给你（就是上面提醒的那种错）。如果你用的是 claude.ai 这类支持 MCP（让 AI 连到外部实时数据源的标准接口）的助理，可以接上社区自架的 [AI 助手的 Tor 节点查询](https://anoni.net/zh-cn/projects/onionoo-mcp/){target="_blank"}（onionoo MCP），它把 Tor Project 的 Onionoo 公开数据接成一个网址，AI 就能查到当下、可引用的真实数字。只用 ChatGPT 网页版的话，跳过这段即可，记得拿 AI 的回答去对照本节最后的 Tor Metrics。

    ```text
    【数字环境 3／VPN 合法性与可用性】在目的地使用 VPN 是否合法？WireGuard、
    OpenVPN 等协议是否被封锁或限速？是否只允许政府核可的 VPN？出发前该先装好
    哪些、并准备哪些备援？
    ```

    ```text
    【数字环境 4／边境与设备搜查】入境目的地时，海关是否可能搜查手机、笔电，
    或要求登录社交账号？当地是否有强制交出密码或加密密钥的法律？持有或使用
    加密通讯 app 是否违法？是否有记者或人权工作者被拒入境、被拘留的纪录？
    ```

    ```text
    【数字环境 5／网络关闭风险】目的地过去是否发生过 internet shutdown 或
    带宽限速（参考 Access Now #KeepItOn）？若我停留期间与选举、抗议或敏感
    纪念日重叠，封锁升高的风险如何？我该预先准备哪些离线备援？
    ```

??? example "二、法律与政治风险"

    ```text
    【法律与政治 6／旅游警示】我出发地的外交部目前对目的地发布的旅游警示灯号
    是什么？对照美国国务院、英国 FCDO 的 advisory 现况。近期是否有政治动荡、
    抗议或冲突？附官方链接与更新日期。
    ```

    ```text
    【法律与政治 7／对我角色的法律风险】针对记者／NGO／行动者，目的地的法律
    环境如何？请参考 RSF 新闻自由指数、Freedom House「Freedom on the Net」、
    CIVICUS Monitor 评级。是否有 foreign-agent／NGO 注册法、诽谤或冒犯王室／
    亵渎宗教罪、集会限制？哪些我习以为常的活动在当地可能触法？
    ```

    ```text
    【法律与政治 8／入境与身分】持我出发地的护照入境目的地，签证或电子旅行
    许可（ETA／ETIAS 等）要求为何？以我的停留天数计算，是否在免签额度内？
    出发地与目的地的外交关系是否会影响我能得到的领务协助？
    ```

??? example "三、连线与通讯（SIM、eSIM）"

    ```text
    【连线与通讯 9／SIM 与 eSIM】在目的地购买实体 SIM 是否需要实名登记
    （护照／生物辨识）？依我的停留天数与出发地，建议用区域型或单国 eSIM
    （如 Airalo）还是原号漫游？请列几个方案、大概价格与接取的当地电信，并
    提醒：语音尽量走 Signal／WhatsApp 等 VoIP，少用传统漫游通话。
    ```

??? example "四、紧急联络与支持网络"

    ```text
    【紧急联络 10／领务代表处】我出发地在目的地的代表处／大使馆的「急难救助」
    24 小时电话、一般联络电话、地址与上班时间为何？若目的地没有设馆，最近的
    兼辖馆处是哪一个？请整理成可抄写的格式。
    ```

    ```text
    【紧急联络 11／数字安全与在地支持】请列出 Access Now Digital Security Helpline
    的联络方式（24/7、多语、help@accessnow.org，会在两小时内回复）。目的地有
    哪些在地的数字人权、记者保护或法律支持组织？设备被扣或账号被攻击时该找谁？
    ```

    ```text
    【紧急联络 12／当地紧急号码与法律援助】目的地的报案、救护、消防号码各是
    什么？若被拦查或拘留，有哪些当地的法律援助或律师热线可即时联络？
    ```

??? example "五、实体与监控环境（选用）"

    ```text
    【实体环境 13／监控与治安（选用）】目的地的公共监控程度如何（CCTV、
    人脸辨识）？警方对集会、街头拍摄的态度为何？哪些区域或行为对我这类工作者
    风险较高、应该避免？
    ```

### 随身紧急卡

把第四组「紧急联络与支持网络」问到的联络方式抄成卡片，打印出来过塑，钱包与行李各放一张，手机的离线笔记也存一份。

```text
【数字安全事件】Access Now Digital Security Helpline（24/7・多语）
  help@accessnow.org

【领务｜{目的地}】{出发地} 驻 {目的地} 代表处
  急难 24h：________________（限车祸／抢劫／生命安危）
  一般：    ________________（上班时间 ______）
  地址：    ________________

【{出发地} 外交部 24h 紧急联络中心】
  ________________

【当地 报案／救护／消防】________ ／ ________ ／ ________

【在地数字／法律支持】________________________
```

### 核对用的一手来源

- [OONI Explorer](https://explorer.ooni.org/){target="_blank"}：各地网络审查与封锁的测量
- [Tor Metrics](https://metrics.torproject.org/){target="_blank"}：各地的 Tor 中继、网桥与连接数，社区的 [Tor 中继节点观测](https://anoni.net/zh-cn/projects/pulse/){target="_blank"} 用的是同一套 Onionoo 数据
- [Access Now Digital Security Helpline](https://www.accessnow.org/help/){target="_blank"}：24 小时受理的数字安全求助
- [Access Now #KeepItOn](https://www.accessnow.org/keepiton/){target="_blank"}：各地断网事件的追踪
- 出发地的外交部或领事机关：旅游警示与驻外馆处的急难电话
- [RSF 新闻自由指数](https://rsf.org/en/index){target="_blank"}、[Freedom on the Net](https://freedomhouse.org/report/freedom-net){target="_blank"}、[CIVICUS Monitor](https://monitor.civicus.org/){target="_blank"}：新闻自由、网络自由与公民社会空间的评级
- [EFF Surveillance Self-Defense](https://ssd.eff.org/){target="_blank"}、[Front Line Defenders](https://www.frontlinedefenders.org/){target="_blank"}：数字安全指南与人权工作者的支持

## 研讨会场景的特别提醒

- **报名与出席**：报名资料、胸牌与签到都会留下出席记录。活动涉及敏感议题时，先决定用哪个身份报名、是否公开出席
- **会议资料**：不要把存有未发表研究的工作电脑带进香港、中国大陆或缅甸。改借一台清空的笔记本电脑，只放这场要用的文件
- **经香港转机**：没有入境、只在机场转机的人，也照[香港](#香港)的标准准备。还没有订机票时，优先选择其他转机点
- **会场与酒店的 Wi-Fi**：处理工作时用 VPN，或改用移动网络（见[酒店与会场的 Wi-Fi](./travel-connectivity.md#酒店与会场的-Wi-Fi)）。在缅甸使用 VPN 另有风险，先看[该地的注记](#缅甸)。会场的投影电脑与借来的电脑不要登录自己的账号
- **发表与社交媒体帖文**：演讲、演示文稿与帖文都可能适用当地的法律。内容涉及当地的政治、王室、宗教或种族时，先跟主办单位确认

## 出状况时的应对

### 某个 App 或网站连不上

其他网站可以开启、只有一个 App 连不上时，多半是该服务被封锁，开启事先装好的 VPN。打不开的是网站时，也可以改用 Tor Browser，需要时接上网桥，不过 Tor Browser 不会替其他 App 连接。Signal 可以改用 [Signal Proxy](../tools/signal-proxy.md)。VPN 也连不上时，换成有混淆功能的协议，或改用 WebTunnel、Snowflake 网桥。只有酒店或会场的网络连不上时，先改用移动网络。

### 整个地区断网

VPN 与网桥在断网时没有作用，要照出发前约好的时间与方式联系，做法见[网络中断时的准备与应对](./shutdown.md)。

### 当地手机号办不成或被停机 { #当地号码办不成或被停机 }

改用旅游 eSIM 或原号码漫游上网。中国大陆的号码漫游时，原有的网站过滤仍然适用（见[原号码漫游](./travel-connectivity.md#原号码漫游)）。验证码已经绑在当地手机号时，从仍登录的设备改成验证 App 或原本的手机号，无法登录时使用备用码。

### 入境时被要求解锁或交出设备

外国旅客入境时拒绝解锁，常见的后果是不能入境，或设备被暂时扣留，依地点而不同。香港在国安调查下拒绝交出密码是刑事罪，中国大陆可以在查验时要求提供电子数据。无论在哪里，都不要提供假密码或说谎，并记下时间、地点与对方的单位，做法见[被要求解锁时](../tools/device-checks.md#被要求解锁时)。

设备还给你之后，先不要用它登录账号，照[已经还给你时](../tools/device-checks.md#已经还给你时)处理。

### 设备遗失或被扣

遗失或被偷时，尽快远程锁定、挂失 SIM 卡并更换密码，步骤见[设备遗失或被偷](../help/index.md#装置遗失或被偷)。设备被当地执法单位扣留时，先问过律师再远程锁定、抹除或更换密码，因为这些动作在部分地方可能被追究妨碍侦查，见[还被扣留时](../tools/device-checks.md#被扣留之后)。

### 人被留置、限制出境或失联 { #人被留置失联或因发文被约谈 }

先联系使领馆或驻外单位与律师，不要签下看不懂的文件。在当地发文而被约谈时，做法相同。风险来自本国当局的人，先找律师、信任的亲友或支持组织。以下电话在出发前抄在纸上：

- **中国公民在境外**：中国外交部全球领事保护与服务应急热线 `+86-10-12308`
- **台湾国民在多数国家**：台湾外交部紧急联络中心 `+886-800-085-095`，各地驻外馆处的电话见[领事事务局](https://www.boca.gov.tw/){target="_blank"}[^boca]
- **台湾国民在中国大陆**：海基会紧急服务专线 `+886-2-2533-9995`[^sef]
- **台湾国民在香港**：台北经济文化办事处急难救助电话 `+852-6143-9012`[^teco-hk]
- **台湾国民在澳门**：陆委会澳门办事处紧急联系电话 `+853-6687-2557`[^boca]

持其他证件的人，出发前先查好自己的驻外使领馆电话。

记者、人权工作者与公民团体的账号被攻击或设备可疑时，可以联系 [Access Now 数字安全热线](https://www.accessnow.org/help/){target="_blank"}，24 小时受理。

## 查证与回报 { #更新记录 }

<span class="moved-anchor" id="回报过时信息"></span>每月查证时更改的内容，记在社区首页的[逐地注记更新记录](https://anoni.net/zh-cn/join/privacy-guide/asia-travel-notes/#更新记录){target="_blank"}。发现内容过时，或有当地的第一手经验，欢迎到[社区 Matrix 公开 room](https://anoni.net/zh-cn/services/){target="_blank"} 告诉我们，或寄到 [whisper@anoni.net](mailto:whisper@anoni.net)。

## 相关阅读

- [设备被检查或拿走时的准备](../tools/device-checks.md)：清理手机、另一支手机的设置，以及拿回设备之后的处理
- [出国的手机号与网络连接](./travel-connectivity.md)：漫游、旅游 eSIM 与当地 SIM 卡的差别，以及酒店 Wi-Fi
- [网络中断时的准备与应对](./shutdown.md)：断网之前的约定与断网期间的联系
- [紧急求救](../help/index.md)：账号被盗、设备遗失与求助专线

[^boca]: [旅外国人急难救助服务专线](https://www.boca.gov.tw/cp-87-2121-7a5da-1.html){target="_blank"} - 外交部领事事务局，查证日 2026-12。
[^sef]: [海峡交流基金会](https://www.sef.org.tw/){target="_blank"} - 首页的紧急服务专线，查证日 2026-12。
[^teco-hk]: [台北经济文化办事处（香港）](https://www.teco-hk.org/Default.aspx){target="_blank"} - 急难救助电话，查证日 2026-12。
[^cn-line]: [【错误】网传「中国/台湾网络开始清理整顿LINE，所有族群都不要发图片和链接」？](https://tfc-taiwan.org.tw/fact-check-reports/migration-752/){target="_blank"} - 台湾事实查核中心，2019-08-21。报告里写明 LINE 自 2015 年起在中国被封锁，使用跨国漫游仍可连接。
[^hk-transit]: [Hong Kong Travel Advisory](https://travel.state.gov/en/international-travel/travel-advisories/hong-kong.html){target="_blank"} - 美国国务院，查证日 2026-12。
