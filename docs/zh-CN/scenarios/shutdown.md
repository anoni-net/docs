---
title: 网络中断时的准备与应对
description: 网络变慢、特定服务被封锁、整个地区断网与停电，各要如何判断、还能使用什么。包含断网之前的准备、不经过互联网的联系方式、断网期间交换文件的工具，以及恢复连接时先做的事。
icon: material/lan-disconnect
---

# :material-lan-disconnect: 网络中断时的准备与应对

手机显示有信号，消息却无法发出时，先判断是哪一种中断，因为只有一个 App 被封锁与整个地区断网，可用的办法完全不同。断网之后就无法下载工具或查电话，所以多数的准备要在有网络的时候完成。

!!! tip "时间有限时的重点"

    - [把这个站存进设备](../offline.md)，断网时仍可以阅读
    - 确认备份在没有网络时可以打开，特别是加密的备份
    - 跟三到五个必须联系上的人约好不经过互联网的联系方式，以及见面的地点与时段（见[亲友与伙伴的联系约定](../tools/contact-plan.md)）
    - 把重要的电话抄在纸上，并备好充电宝

## 中断的等级 { #四种等级 }

| 等级 | 如何判断 | 仍可使用 | 不要做的事 |
|---|---|---|---|
| <span class="moved-anchor" id="第一级降速与间歇中断"></span>一、变慢或时断时续 | 可以发送文字，照片与视频失败 | 文字消息，大文件延后再传 | 反复重启或重装 App |
| <span class="moved-anchor" id="第二级特定服务被挡"></span>二、特定服务被封锁 | 同一条网络上，其他网站可以打开 | 没有被封锁的服务、VPN 或 Tor | 因为一个 App 无法打开，就当成全面断网 |
| <span class="moved-anchor" id="第三级区域全断"></span>三、整个地区断网 | 移动网络与 Wi-Fi 都无法连接，旁边的人也一样 | 已经存好的内容、蓝牙与局域网、当面传递，一般电话与短信可能还能使用 | 一直重试，消耗电力 |
| <span class="moved-anchor" id="第四级连电力一起中断"></span>四、同时停电 | 周围也没有电 | 电池剩下的时间、书面记录与约好的见面 | 把电力用在不急的事 |

怀疑是第二级时，先打开两三个不同的网站确认，再到 OONI Explorer 查同一地区的近期测量（见[封锁的确认方式](../basics/network-censorship.md#封锁的确认方式)）。被封锁时可以使用的工具，见[网络封锁的手法与绕过方式](../basics/network-censorship.md)。

身边没有人可以问时，用自己的手机依序尝试：

1. 关闭 VPN 与 Wi-Fi，只用移动网络打开两三个平常没看过的网站，再反过来只用 Wi-Fi。看过的网站可能已经存在设备里，不能用来判断
2. 两边都无法连接时，中断的范围可能比单一线路大。宽带与手机属于同一家运营商的话，也可能只有那家运营商故障
3. 拨一通电话。可以接通就先用电话与短信联系，短信要等对方回复才能确定送达，iPhone 的 iMessage 需要网络，不算短信
4. 电话也打不通时，换一个号码再试，仍然不通就照约好的地点与时段见面

手机的信号格数只表示信号强弱，不代表基站后面的网络正常。

## 中断之前的准备 { #中断之前要完成的 }

- <span class="moved-anchor" id="设备上要先有的东西"></span>**离线的内容**：存好[这个站](../offline.md)、所在地区的离线地图，以及常用的参考资料。通讯录只存在云端的话，把重要的号码抄在纸上
- **连接与通讯工具**：VPN 与 Tor Browser 在中国大陆等地有法律风险，先看[绕过工具本身的风险](../basics/network-censorship.md#绕过工具本身的风险)，再决定是否安装，装好之后试用一次。Briar 也一样要事先安装
- **交换文件的工具**：到[离线阅读](../offline.md)勾选本机文件加密、文件 metadata 清除器与截图遮蔽，这三页不会自动存进设备。需要的场景页也一并勾选，再关闭网络试用一次
- <span class="moved-anchor" id="备份要离线也拿得到"></span>**备份**：至少留一份在电脑或外置硬盘。关闭网络之后实际打开一次，因为有些服务要连接验证才能解密。用[本机文件加密](../utils/age.md)加密的文件可以离线解开，前提是那一页已经存进设备，密码也另外记好
- <span class="moved-anchor" id="电力"></span>**电力**：备好充满电的充电宝、车载充电器与使用电池的收音机，并先打听附近哪些地方停电时仍有电。收音机只能收听消息，不能用来联系
- <span class="moved-anchor" id="同住的人要先分工"></span>**同住的人**：先谈好谁去接小孩与长辈、接不到时在哪里等。家里有插电的医疗设备、要冷藏的药，或行动不便的人时，先问医院或设备厂商停电时的做法，并决定何时换地方
- **家里的书面记录**：紧急联系人、药名与剂量，以及证件收在哪里，写在纸上放在固定的位置，让同住的人都知道

## 跟人事先约好的事

先照[亲友与伙伴的联系约定](../tools/contact-plan.md)谈好对象、内容、确认本人的方式与书面记录的保管，再补上断网时的部分：

- <span class="moved-anchor" id="一要谈好的六件事"></span>**见面的时段**：写清楚每天几点、在哪里、等多久，以及没有等到时隔天是否再去
- **等多久才开始找人**：有约好见面的，从对方第一次没有在约好的时段出现开始计算。没有约见面的，才从恢复连接之后开始计算，因为断网时经常无法报平安
- <span class="moved-anchor" id="五谈好之后还有三步"></span>**见面的地点**：晚上与节假日各走一次，并假设电梯与公共交通都停驶。示威现场的人不要固定在同一个地点会合，以免成为目标
- <span class="moved-anchor" id="四写下来的取舍"></span>**书面记录**：写下求救暗语以外的约定，手机没电时仍可以查看。可能被搜身的人，身上只写代号与电话，见面的地点与时段记在脑中（见[书面记录的保管](../tools/contact-plan.md#书面记录的保管)）

### 备用的联系方式 { #二备用渠道要走不同的路 }

两个通讯 App 不能互为备用渠道，因为断网时会一起失效。每一种渠道失效的情况不同，至少选一种不经过互联网的：

| 方式 | 要留意 |
|---|---|
| 一般电话与短信 | 依运营商 Telenor 的公告，缅甸 2021 年 2 月切断移动数据时，语音与短信仍然开放[^telenor]。伊朗 2026 年 1 月断网时，移动通讯也一并中断[^iran]，所以不能保证可用。先确认手机已开启 VoLTE，否则网络正常时也可能无法拨打 |
| 固定电话 | 光纤或有线电视的电话要靠家里的调制解调器供电，停电时可能无法使用。台湾 2022 年 3 月的大停电，部分地区的固定电话也不通[^cht]。平时先拔掉电话机与调制解调器的电源试拨一次，确认停电时能否使用 |
| 蓝牙直接连接的 App | [Briar](../tools/messaging-comparison.md) 可以在没有网络时，用蓝牙或 Wi-Fi 跟附近的联系人同步，手机版只有 Android，双方要事先安装，联系人可以当面扫描二维码加入。Bridgefy 靠沿途的手机接力，曾两度被研究人员找出可以读取消息、追踪用户或冒名发送的漏洞[^bridgefy]，不要用来传敏感的内容。两者都联系不到分散在各处的人 |
| 卫星电话或卫星网络 | 要用电，卫星网络也需要对方可以上网。部分国家限制持有，例如印度未经许可不得携入或使用[^satphone] |
| 当面见面 | 不需要电力与网络，前提是事先约好地点与时段 |

## 断网期间 { #中断当下的工作方式 }

- <span class="moved-anchor" id="把工作切成离线做得完的单位"></span>**工作**：先做写作、整理与加注说明这类不需要网络的事，要查的资料列成清单，等恢复连接再查。内容存成设备上的文件，因为云端编辑器的标签页关闭之后，还没有同步的文字可能会遗失
- **电力**：调暗屏幕，固定每天几次查看是否恢复连接，几个人在一起时轮流查看。没有在等电话、短信或蓝牙消息时才开启飞行模式，因为开启之后收不到来电与短信，蓝牙也可能一并关闭
- <span class="moved-anchor" id="所有东西会同时开始同步"></span>**自动同步**：关闭图库与备份的自动同步，因为恢复连接时会同时开始上传，包含你还没有决定要不要传出去的照片
- <span class="moved-anchor" id="排队中的内容可能已经不该发出"></span>**还没有发出的消息**：断网时先逐条看过，因为一有连接就会自动发出。现在不适合发出，或要先确认对方安全的，先删除并另外记下内容。断网期间情况可能已经改变，原本要公开的内容可能让人暴露位置或受到伤害
- <span class="moved-anchor" id="中断拖过几天之后"></span>**持续几天时**：先安排食物、饮水与睡眠，再安排联系。克什米尔 2019 年断网之后，每天有数千人坐火车到有网络的城镇，填写求职申请或发电子邮件[^kashmir]，乌克兰政府在长时间停电时开放提供电力、暖气与网络的据点[^ukraine]。先留意政府或邻里是否公布类似的地点，出发之前把去向告诉家人

### 跟身边的人交换文件 { #跟眼前的人交换东西 }

以下的浏览器工具存进设备之后，没有网络也能使用，内容不会送出设备：

| 要做的事 | 工具 |
|---|---|
| 把文件传到另一台设备 | [QR code 影格串流](../utils/qr-stream.md)，一台播放、另一台用相机读取，适合小文件 |
| 交给对方一串网址或文字 | [QR code 生成器](../utils/qrcode.md)与 [QR code 读取器](../utils/qr-read.md) |
| 用 U 盘托人带走文件 | 先用[本机文件加密](../utils/age.md)，密码事先跟收件人约好或打电话告诉对方，不要交给带文件的人。收件人也要先存好解密的工具 |
| <span class="moved-anchor" id="恢复连线之前先把要发的东西整理好"></span>先处理好要发出的照片与截图 | [文件 metadata 清除器](../utils/strip-metadata.md)与[截图遮蔽](../utils/redact.md) |

iPhone 默认的 HEIC 照片无法用站内的清除器处理，拍摄前先到「设置」>「相机」>「格式」选「最兼容」。屏幕与相机很耗电，<span class="moved-anchor" id="工具帮不上的地方"></span>电量不多时改用纸笔或当面说明。

## 恢复连接之后 { #恢复连线的那一刻 }

排队的消息与照片可能在恢复连接的当下就发出，所以自动同步与还没有发出的消息，要在断网期间就处理好（见上一节）。恢复之后依以下顺序：

1. <span class="moved-anchor" id="先确认对方的状况再传输"></span><span class="moved-anchor" id="三验证的人必须先知道答案"></span>只开启一个通讯渠道，确认对方是否安全、是否为本人，以及这个渠道现在是否仍可信任。有人换了号码或账号时，先回拨原本的号码，再问约好的问题（见[本人的确认](../tools/contact-plan.md#本人的确认)）
2. <span class="moved-anchor" id="位置与时间会跟着内容一起发出"></span>照片通常含有拍摄的位置与时间，发出任何照片之前先清除（见[文件与照片交出前的处理](../tools/share-files.md)）
3. 确认对方的情况之后，再发出消息与文件
4. 开启图库的自动同步之前，把不能上传的照片移到不会同步的地方，因为清除工具只产生新的副本，图库里的原始文件仍有位置。有位置权限的 App 也逐一确认，不需要的关闭权限

断网发生在抗议或冲突期间、手机可能被查看的话，另外照[设备被检查或拿走时的准备](../tools/device-checks.md)处理。

## 各地的紧急电话 { #台湾的脉络 }

- **停电与恢复供电**：中国大陆拨 `95598`。台湾拨台电客服专线 `1911`，24 小时受理，固定电话与手机免费，每通限 5 分钟[^taipower]
- **网络线路中断**：拨自己运营商的客服，号码先抄在纸上
- **紧急情况**：中国大陆报警拨 `110`、火灾拨 `119`、急救拨 `120`。台湾报警拨 `110`、火灾与救护拨 `119`

### 台湾的对外连接

台湾的对外连接依赖海底电缆，登陆点、变电站与主要的输电线可以在[Tor 中继地球仪](../games/tor-network.md)放大查看。各家电信网络是否有人在测量，见 [ASN 多样性与台湾的观测缺口](https://anoni.net/zh-cn/projects/asn-coverage/asn-diversity/){target="_blank"}。这些资料只能说明设施是否集中，不能用来预测何时会中断。

## 不同处境的差别 { #不同身份的差异 }

记者、行动现场与选举观察这几页不会自动存进设备，需要的人先到[离线阅读](../offline.md)勾选。

| 处境 | 另外要准备的事 |
|---|---|
| [记者](./journalist.md) | 断网时仍要发稿，并保护消息来源，做法可以参考 CPJ 对伊朗、加沙与苏丹记者的访谈[^cpj] |
| [集会与行动现场](./activist.md) | 群组失效时的联系方式与失联流程 |
| [选举观察](./election-observer.md) | 依任务团队的计划汇报 |
| [出差与出入境](./asia-travel.md) | 缅甸部分地区经常断网，出发前约好联系方式 |

## 本页的来源与限制 { #这套做法的证据强度 }

打电话与移动到有网络的地方，是断网事件里有报道的做法，公共据点的例子来自长时间停电。书面名单、约定见面与等待时间依防灾与记者安全的建议整理，我们查过伊朗、缅甸、克什米尔、苏丹、埃塞俄比亚、乌克兰、古巴与香港的事件，没有查到个人实际使用的记录，本页的浏览器工具也一样。这些约定花费不多，仍然值得先做，谈好之后要实际试一次。

<span class="moved-anchor" id="本页不做什么"></span>任何一种备用渠道都可能失效，所以不要只准备一种。通讯管制的法规各地不同，个别情况请问当地的律师。

## 求助渠道

- [紧急求救](../help/index.md)：账号、设备与断网时的步骤
- [Access Now 数字安全热线](https://www.accessnow.org/help/){target="_blank"}：记者、行动者与公民团体的数字安全问题，24 小时受理
- [Access Now #KeepItOn](https://www.accessnow.org/keepiton/){target="_blank"}：各地断网事件的通报与追踪，英文

## 相关阅读

<span class="moved-anchor" id="现在就能做的三件事"></span>

- [亲友与伙伴的联系约定](../tools/contact-plan.md)：确认本人、约定的内容与书面记录的保管
- [离线阅读](../offline.md)：把这个站与浏览器工具存进设备
- [网络封锁的手法与绕过方式](../basics/network-censorship.md)：只有特定网站或 App 连不上时的处理
- [匿名通讯工具比较](../tools/messaging-comparison.md)：Briar 与其他工具在没有网络时的差别

[^telenor]: [Data network restored in Myanmar](https://www.telenor.com/media/newsroom/data-network-restored-in-myanmar/){target="_blank"} - Telenor，2021 年 2 月。
[^bridgefy]: [Mesh Messaging in Large-scale Protests: Breaking Bridgefy](https://eprint.iacr.org/2021/214){target="_blank"} 与 [Breaking Bridgefy, again](https://www.usenix.org/conference/usenixsecurity22/presentation/albrecht){target="_blank"}（USENIX Security 2022）。
[^kashmir]: [How 'Internet Express' is helping Kashmiris go online](https://www.aljazeera.com/features/2020/1/13/how-internet-express-is-helping-kashmiris-go-online){target="_blank"} - Al Jazeera，2020-01-13。
[^ukraine]: [Points of Invincibility operational now](https://www.kmu.gov.ua/en/news/mvs-rozpochali-robotu-punkti-nezlamnosti){target="_blank"} - 乌克兰政府网站，2022-11-24。
[^iran]: [Iran plunged into digital darkness](https://www.accessnow.org/press-release/keepiton-iran-digital-darkness-human-rights-abuses/){target="_blank"} - Access Now，2026 年 1 月。
[^cht]: [中央社报道](https://www.cna.com.tw/news/ahel/202203030188.aspx){target="_blank"} - 2022-03-03。
[^satphone]: [印度驻日本大使馆的说明](https://www.indembassy-tokyo.gov.in/eoityo_pages/Njcz){target="_blank"} - 查证日 2026-12。
[^cpj]: [How Middle East journalists report during internet blackouts](https://cpj.org/2026/04/how-middle-east-journalists-report-during-internet-blackouts/){target="_blank"} - CPJ，2026 年 4 月。
[^taipower]: [台北市区营业处](https://service.taipower.com.tw/branch/d102/xmdoc/cont?xsmsid=0M242581318996871074&sid=0M244383200091891115){target="_blank"} - 台湾电力公司，查证日 2026-12。公共电话除外。
