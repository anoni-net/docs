---
title: Signal 的设置与群组管理
description: Signal 装好就能用，但注册锁、电话号码的显示、阅后即焚消息、通知内容与备份这几项值得花十分钟调整。本页依序说明安装、建议调整的设置、情况比较敏感时的设置，以及大型群组的权限、管理员与群组规则。
icon: material/message-lock-outline
reviewed:
  date: 2026-11
  scope: 菜单名称
---

# :material-message-lock-outline: Signal 的设置与群组管理

Signal 是开放源代码、端对端加密的通信 App，文字、照片、语音频息、文件与语音视频通话都加密。Signal 向法院说明过，它能提供给执法机关的用户数据只有两项：账号创建的时间，以及账号最后一次连接的日期[^ssd-signal]。对话的双方都要安装 Signal，消息与通话走网络，不会产生短信费用。

Signal 的默认已经相当安全，本页整理装好之后还值得调整的设置，以及经营大型群组时的做法。Signal 跟其他通讯工具的比较见 [匿名通讯工具比较](./messaging-comparison.md)，端对端加密保护得到哪里、门号注册与安全码见 [端对端加密的保护范围](../basics/e2ee.md)。

本页依 EFF Surveillance Self-Defense 的〈How to: Use Signal〉与〈Creating and Managing Signal Groups〉两篇合并改写（出处见[本页的来源与核对](#本页的来源与核对)）。

!!! tip "时间有限的话，先看这几点"

    - 打开「注册锁定」，把 Signal PIN 码记下来，别人只取得你的短信验证码时，无法用你的号码在另一支手机注册
    - 验证码、PIN 码与备份的恢复密钥不要交给任何人，也不要扫描陌生人发来的 QR code。自称 Signal 客服来索取的都是诈骗，已经交出去的话，先看[资料交给假客服之后](#资料交给假客服之后)
    - 设置 username，确认「谁可以看到我的电话号码」是「没有人」，不想让有你号码的人搜到你，再把「谁可以通过电话号码找到我」也改成「没有人」
    - 敏感的对话打开「阅后即焚」，但对方仍然可以截屏
    - 经营大型群组时，先设好权限与管理员，群组链接打开「需要管理员批准」

## 安装与注册

在 Google Play 或 App Store 搜索 Signal 安装。在中国大陆，App Store 中国区自 2024 年 4 月起已下架 Signal，2021 年 3 月起也需要代理才能连接（见 [Signal Proxy](./signal-proxy.md)）。Signal 也有电脑版，但要先有手机上的账号才能链接。链接时可以选择把过去的对话与最近 45 天的媒体一起传到电脑[^signal-sync]，使用电脑版时记得替电脑设置高强度的登录密码并打开全碟加密（见 [设备加密与数据抹除](./device-encryption.md)）[^ssd-signal]。

注册时的几个选择[^ssd-signal]：

- **通讯录权限**：Signal 用私密的联系人比对机制找出通讯录里谁在用 Signal，上传的数据比对完就删除。不想分享通讯录可以拒绝，之后要手动输入号码才能开始对话
- **电话号码**：注册通常需要一个可以收短信验证码的号码（例外见下方的[不绑手机号的注册](#不绑手机号的注册)）。号码默认不会显示在个人资料上，除非对方的通讯录本来就存了你的号码。不想用主要的手机号，可以另外准备一个号码（手机号实名制的影响见 [端对端加密的保护范围](../basics/e2ee.md) 的〈Signal 的手机号与免手机号注册〉）
- **个人资料**：名字是必填，可以用假名，照片与姓氏可以不填。名字与照片会显示给你通讯录里的人、你打开或接受对话的人，以及你加入的群组
- **Signal PIN 码**：换手机时用来回复设置、个人资料与联系人，也是后面「注册锁定」要用的那一组
- **谁可以通过电话号码找到我**：默认是「所有人」，有你号码的人都会在 Signal 上找到你。改成「没有人」的话，要另外设置 username，对方才能开始跟你对话

### 不绑手机号的注册

2026 年 9 月起，Signal 的 Android beta 版可以不绑手机号注册，改付一笔一次性的费用（说明页写 US$2.99），目前只能通过 Google Play 付款[^signal-login-forum][^signal-login-support]。Google Play 在中国大陆无法使用，境内的用户目前用不上这种注册方式。iOS 在 2026 年 12 月的 8.42 beta 版可以登录既有的不绑手机号账号，还不能购买[^signal-login-ios]。Signal 没有公告正式版开放购买的时间。付款完成后会得到一组 Account ID 与一组密钥，两者取代手机号与 Signal PIN 码，遗失就无法恢复账号，要存进密码管理器并另外备份。付款记录在 Google 与 Signal 两端各留下什么，见 [端对端加密的保护范围](../basics/e2ee.md) 的〈Signal 的手机号与免手机号注册〉。

要不要改用，看你要防的是哪一种追查：

- **只想避免联系人或陌生人看到号码**：设置 username 就够了，iPhone 也可以设置。把「谁可以看到我的电话号码」与「谁可以通过电话号码找到我」都设成「没有人」，对外只给 username（见下方的〈username 与电话号码的显示〉）
- **需要让账号对应不回本人**，例如记者的消息来源、跨境工作的倡议者：不绑手机号的注册让账号与本人之间少了手机号这条直接的线索，但付款日期仍跟着账号存在 Signal 的服务器上[^signal-login-server]，Google 那端也有付款的账号与时间，两边的时间比对仍可能缩小范围。付款尽量选 Google Play 礼品卡这类不经过银行的方式。beta 版可能还有错误，密钥又只有一份，重要的联系渠道等正式版推出再搬过去比较稳妥
- **要防的是有人证明你用过 Signal**：不绑手机号的注册也无法处理，Google 的购买记录本身就是证据，用手机号注册同样会留下记录。这种情况要回到[威胁模型](../basics/threat-model.md)重新评估，其他工具的差异见 [匿名通讯工具比较](./messaging-comparison.md)

## 日常使用

开新对话：在「聊天」分页点铅笔图标（Android 在右下角，iPhone 在右上角），选联系人或输入号码，也可以直接发起语音或视频通话。通话与消息一样是端对端加密，也可以创建「通话链接」分享给其他人加入[^ssd-signal]。

谈到敏感的事情之前，可以核对对方的安全码，确认密钥没有被替换：在对话中点对方的名字 >「查看安全码」，当面互扫 QR code 或念出数字比对，相符就点「标记为已验证」[^ssd-signal]。安全码变更时该怎么判断，见 [端对端加密的保护范围](../basics/e2ee.md) 的〈安全码的核对〉。

## 建议调整的设置

以下的路径都从聊天列表左上角的个人资料图标开始，iPhone 要先点「设置」，Android 直接进入。菜单名称依 Signal 的简体中文界面，iPhone 与 Android 偶有出入。

<figure class="setting-panel">
  <div class="setting-panel__head">Signal 建议调整的设置</div>
  <ul class="setting-panel__list">
    <li><span class="setting-panel__name">注册锁定</span> <span class="setting-panel__path">账户 › 注册锁定</span> <span class="setting-panel__state setting-panel__state--rec">建议：打开</span></li>
    <li><span class="setting-panel__name">用户名</span> <span class="setting-panel__path">你的名字 › 用户名</span> <span class="setting-panel__state setting-panel__state--rec">建议：设置</span></li>
    <li><span class="setting-panel__name">谁可以看到我的电话号码</span> <span class="setting-panel__path">隐私 › 手机号码</span> <span class="setting-panel__state setting-panel__state--default">默认：没有人</span></li>
    <li><span class="setting-panel__name">谁可以通过电话号码找到我</span> <span class="setting-panel__path">隐私 › 手机号码</span> <span class="setting-panel__state setting-panel__state--default">默认：所有人</span></li>
    <li><span class="setting-panel__name">阅后即焚</span> <span class="setting-panel__path">隐私 › 阅后即焚</span> <span class="setting-panel__state setting-panel__state--default">按需要选时间</span></li>
    <li><span class="setting-panel__name">通知显示的内容</span> <span class="setting-panel__path">通知 › 显示</span> <span class="setting-panel__state setting-panel__state--rec">建议：只显示名称</span></li>
  </ul>
  <figcaption>整理自本节正文，不是实际画面。菜单名称依 Signal 的简体中文界面字符串，2026 年 11 月核对。</figcaption>
</figure>

### 注册锁定

打开之后，只取得你的手机号或短信验证码的人，没有 Signal PIN 码就无法用你的号码在另一支手机注册 Signal。PIN 码一定要记下来，换手机时忘了 PIN 码，至少七天无法登录自己的账号。位置在「账户」>「注册锁定」，还没创建 PIN 码的话先创建[^ssd-signal]。

账号超过 7 天没有连上 Signal 的服务器时，注册锁定会失效[^signal-reglock]，手机遗失时，先向运营商挂失并补发 SIM 卡，再用原本的手机号在新手机注册。手机还被警方或海关扣留时，先问过律师再重新注册（见[还被扣留时](./device-checks.md#被扣留之后)）。备份的恢复密钥被别人取得时，账号也可能被接管（见下方的[备份](#备份)）。

### username 与电话号码的显示

username 的作用比较像「让人找到你的代号」，不是社区平台那种公开账号名称。设置之后，跟你对话的人看不到你的号码，除非他的通讯录本来就存了。username 结尾至少要有两位数字（例如 `anoni.01`），可以随时更改，已经开始的对话不受影响，但只有旧 username 的人就找不到你了[^ssd-signal]。

- **设置 username**：点最上方你的名字 >「用户名」，分享时可以产生 QR code 或链接
- **号码的显示**：「隐私」>「手机号码」，「谁可以看到我的电话号码」默认是「没有人」，「谁可以通过电话号码找到我」默认是「所有人」[^ssd-signal]

### 阅后即焚消息

消息在对方读取之后经过设置的时间，会从双方的设备上删除，倒数从对方打开消息开始算。担心家人或执法人员取得手机翻看时很有用，但对方仍然可以截屏或另外记录，这项功能防的是设备被取得，防不了对话的另一端[^ssd-signal]。收到威胁或骚扰的消息时，在倒数结束之前先保存画面，做法见[要当证据的记录](./share-files.md#要当证据的记录)。

- **新对话的默认**：「隐私」>「阅后即焚」，选择时间
- **单一对话**：在对话中点对方或群组的名字 >「阅后即焚」
- **只能看一次的照片或视频**：选好照片或视频之后，点输入框上方的无限大符号，切换成「1」再发送，对方一样可以截屏[^ssd-signal]

### 通知显示的内容

锁屏上的通知可能让旁人不用解锁就看到消息内容，手机的 AI 通知摘要也会读取内容。在「通知」>「显示」选择「只显示名称」或「没有名字或者内容」[^ssd-signal]。

### 备份

Signal 提供端对端加密的备份，打开时会得到一组恢复密钥。Signal 没有这组密钥，遗失之后就无法还原备份[^ssd-signal]，所以要存进[密码管理器](./password-manager.md)，不要放在相册、备忘录或对话里。

- **安全备份**：存在 Signal 的服务器上，免费方案包含全部的文字消息与最近 45 天的媒体，付费方案可以存到 100 GB 的媒体。每天备份一次，只能看一次的消息与 24 小时内会自动销毁的消息不会备份
- **设备本地备份**：备份文件存在自己的设备或外接硬盘。2026 年 9 月起 iPhone 与电脑版也可以使用，两种备份都能在 Android、iPhone 与电脑之间还原[^signal-backup]。同一组恢复密钥可以解开过去所有的本地备份，想清除旧消息时，旧的备份文件也要一并删除。已经接到传唤或知道自己牵涉案件时，先不要删除消息与备份，先问过律师

恢复密钥要跟密码一样保管，因为取得密钥的人可以查看备份里的历史消息与群组消息，并接管账号。FBI 与 CISA 在 2026 年 6 月公告，有人假冒通讯软件的客服骗取这组密钥[^ic3]。已经交出去时，照[资料交给假客服之后](#资料交给假客服之后)处理。

不使用备份时，换手机可以用 Signal 内置的设备移转，限同一种系统之间（iPhone 到 iPhone、Android 到 Android）。打开备份之后，不想被安全备份收录的对话，可以设成 24 小时以内自动销毁[^ssd-signal]。

### 资料交给假客服之后

依交出去的资料处理，步骤整理自德国联邦信息安全局（BSI）与联邦宪法保卫局的指引，以及 FBI 与 CISA 的公告[^bsi][^ic3]：

- **扫描过对方给的 QR code，或点过链接**：到「已关联设备」解绑所有不认得的设备，再打开注册锁定
- **交出验证码或 PIN 码，账号还能使用**：立刻更换 PIN 码并打开注册锁定。接着保存需要的对话，再从 Signal 的设置删除账号，因为对方之后仍可能接管。只移除 App 没有作用。之后重新注册，设置新的 PIN 码并打开注册锁定
- **交出验证码或 PIN 码，账号已经无法使用**：指引写明无法取回被接管的账号，要准备新的手机号与新的 PIN 码重新注册
- **交出恢复密钥**：在备份的设置里创建新的密钥，并检查「已关联设备」。只用同一个手机号重新创建账号时，旧的密钥仍然有效。对方已经下载的备份也无法收回，要把里面的对话当成已经外流

以上的情况都要用电话或其他渠道告诉联系人，请他们不要相信这个账号发来的消息。账号被接管时，再请他们屏蔽旧账号，并从所有群组移除。你管理的群组要一并重置群组链接，否则对方可以用原本的链接再加入。

### 自动密钥验证

2026 年 8 月起，Signal 可以自动核对一对一聊天对象的密钥，确认同一个标识符在整个 Signal 系统里对应到同一把密钥，省掉当面比对安全码的步骤。在联系人的个人资料页点「查看安全码」，再点「自动密钥验证」底下的「自动验证」，通过时会显示绿色对勾与「加密已验证」。设置里的说明是「如果启用此功能，Signal 会尝试自动验证一对一聊天加密」[^signal-akv]。功能要有对方的电话号码才能使用，只通过 username 联系的对象仍要核对安全码。

绿色对勾只代表号码对应到的密钥没有被服务器偷换，代表不了对方是本人。有人拦截短信验证码、调包 SIM 卡，或取得对方解锁的手机，用同一个号码重新注册时，新的密钥照正常流程登记，对勾照样出现。真正的警讯是对话里的安全码变更通知，收到就停下来，换一条渠道确认过再继续谈敏感的事。

群组聊天没有自动验证的入口。要确认群组成员的密钥，只能对每个人各做一次一对一验证，人数多的群组可以只逐一验证负责决策的少数几人，其他成员由信任的人当面介绍再拉进群组（分层的做法见 [社运行动者的数字准备](../scenarios/activist.md)）。

已关联的设备也不在检查范围内，因为电脑版与 iPad 版跟手机共用同一把身份密钥。被骗扫描恶意的关联 QR code 时，攻击者的设备就会关联到你的账号，持续收到之后的消息，关联时选择传送历史消息的话，过去的对话也会一起外流[^signal-sync]。密钥没有改变，所以对勾不会消失。Google 的威胁情报团队在 2025 年 2 月记录过把关联用的 QR code 伪装成群组邀请的攻击[^gtig-signal]。定期打开「已关联设备」，确认清单上每一项都认得，解绑之前先看下方〈高风险情况的设置〉的说明。

## 高风险情况的设置

以下的设置不是每个人都需要，处境的风险比较高时再依威胁模型挑选（见 [威胁模型如何建立](../basics/threat-model.md)）[^ssd-signal]。

- **屏幕锁定**：「隐私」>「屏幕锁定」，解锁手机之后打开 Signal 还要再验证一次
- **切换 App 时的画面**：iPhone 在「隐私」打开「在 App 切换器中隐藏屏幕」。Android 的对应功能是「屏幕安全功能」，打开后也无法在自己的手机上截屏，但挡不住对方截屏
- **系统 AI 的画面读取**：iOS 27 上的 Signal 默认阻止截屏，Android 检测到 AI 助手读取画面时也会自动阻止。需要截屏保存证据时，可以在 Signal 的设置里暂时关闭（iPhone 的选项是「阻止 Siri AI」），或用另一支手机拍下屏幕。macOS 27 无法阻止，使用 Mac 电脑版时可以把 Signal 加进 Siri 的排除清单[^signal-ai]
- **链接预览**：到「聊天」>「生成链接预览」确认目前的状态，不需要就关闭，新安装的 Android 与 iPhone 版可能默认打开[^signal-preview]。打开时网站会知道链接被分享到 Signal，带追踪参数的网址还可能让人推出你在跟谁对话
- **键盘**：Android 在「隐私」可以打开「隐身键盘」，降低部分键盘收集输入内容的机会，但挡不住恶意键盘。也顺便删掉系统设置里不再使用的第三方键盘
- **通话隐藏 IP 地址**：Signal 默认用点对点通话，可能让对方取得你的 IP 地址，不在你通讯录里的人来电时才会改经 Signal 的服务器转送。「隐私」>「高级」打开「始终使用转发通话」，所有通话都经服务器转送，代价是通话品质可能下降
- **已关联设备**：列出关联到你账号的电脑、平板与其他手机[^signal-linked]，定期检查。伴侣或家人可能伤害你时，先不要解绑，因为对方会发现，先读[家暴受害者的数字准备](../scenarios/domestic-violence.md)。其他情况出现不认得的设备时，先记下名称与时间，再点旁边的菜单「解绑」。已经传过去的消息仍可能留在那台设备上
- **动态**：「动态」里可以设置谁看得到「我的动态」、关闭「浏览回执」，或直接「关闭动态」
- **变更电话号码**：换了手机号，或决定改用另一个号码时，在「账户」>「更改手机号码」
- **代理服务器**：Signal 在当地被封锁时，可以经由志工架设的代理服务器连接，消息仍然端对端加密，但代理服务器的经营者看得到你的 IP 地址。设置方式与社区自架的代理服务器见 [Signal Proxy](./signal-proxy.md)

## 群组的创建与管理

Signal 常被用在社运、互助与工会的组织工作。大型群组如果没有人管理，很容易混乱，也容易出现过度分享、带来法律风险的对话[^ssd-groups]。

### 技术的限制

群组里的任何消息都可以被截屏转传，有不认识的成员时，最好假设这件事会发生。端对端加密也挡不住有人取得并解锁成员的手机[^ssd-groups]。Signal 群组最多 1,000 人，成员多到你不认识每个人（大约 50 人以上），或群组链接公开分享之后，就把它当成社区平台，假设内容可能被转到群组以外，包括出现在警方的卷宗里[^ssd-groups]。

### 个人资料的检查

所有群组的成员都看得到你的名字与照片。跟不认识的人在大群组里，可以换成不容易辨识身份的名字与照片，这件事要在加入或创建群组之前做，之后才改的话，群组的记录会留下变更。也顺便确认「谁可以看到我的电话号码」是你要的设置[^ssd-groups]。

反过来说，别人的名字与照片也是他自己取的，不一定是本名。不确定某个成员是谁时，点他的个人资料可以看到你们还同在哪些群组[^ssd-groups]。

### 成员的邀请

- **直接加入**：点群组名称 >「添加成员」，从联系人加入。用号码或 username 一个个加，比较能确定群组里是谁
- **群组链接**：默认关闭，管理员可以在群组设置的「群组链接」打开，链接以 `https://signal.group` 开头。适合印在传单或活动上广发，风险较高的场合用只限邀请或短期的链接，活动之间「重置链接」，第一批人加入之后就关闭。打开「需要管理员批准」，新成员要管理员同意才能加入
- **现场建群**：在「群组链接」点分享，产生 QR code 让现场的人扫描加入

第一次对既有的群组打开群组链接时，先告诉成员，让大家有机会在新成员加入前检查自己的个人资料[^ssd-groups]。

### 权限与管理员

创建群组时，在「聊天」标签页点铅笔图标 >「新群组」（Android 显示「新建群组」），选择成员之后输入群组名称，并在同一个画面设置阅后即焚的时间。先决定好以下规则，比事后补救容易[^ssd-groups]：

- **阅后即焚消息的时间**：创建群组时就设置。敏感的群组设成一天或一周，万一有成员的手机被取得，里面留下的消息也比较少
- **权限**：点群组名称 >「权限」，可以把「添加成员」、「编辑群组信息」、「发送消息」设成「仅限管理员」。全部设成只有管理员，就成了只能看公告的频道，成员仍然可以按表情回应，讨论另外开一个小群组
- **管理员**：超过几个朋友的群组，至少指定一两位信任的管理员。点成员的名字 >「设为管理员」。管理员要审核成员、处理冲突、移除成员、回答问题，工作量不小，先跟对方谈好，也可以轮替
- **群组规则**：点群组名称 >「添加群组描述……」，写下群组的用途、截屏与转传的规范、出问题时找哪位管理员。钉选的消息也会照自动销毁的时间消失
- **成员标签**：请成员在这个群组设置「成员标签」，例如所属的组织或地区，名字之外多一个辨识的线索

<figure class="setting-panel">
  <div class="setting-panel__head">Signal 群组的设置</div>
  <ul class="setting-panel__list">
    <li><span class="setting-panel__name">群组链接</span> <span class="setting-panel__path">群组名称 › 群组链接</span> <span class="setting-panel__state setting-panel__state--default">默认：关闭</span></li>
    <li><span class="setting-panel__name">需要管理员批准</span> <span class="setting-panel__path">群组名称 › 群组链接</span> <span class="setting-panel__state setting-panel__state--rec">建议：打开</span></li>
    <li><span class="setting-panel__name">添加成员</span> <span class="setting-panel__path">群组名称 › 权限</span> <span class="setting-panel__state setting-panel__state--default">可设：仅限管理员</span></li>
    <li><span class="setting-panel__name">编辑群组信息</span> <span class="setting-panel__path">群组名称 › 权限</span> <span class="setting-panel__state setting-panel__state--default">可设：仅限管理员</span></li>
    <li><span class="setting-panel__name">阅后即焚</span> <span class="setting-panel__path">群组名称 › 阅后即焚</span> <span class="setting-panel__state setting-panel__state--rec">敏感群组：一天或一周</span></li>
  </ul>
  <figcaption>整理自本页群组一节的正文，不是实际画面。菜单名称依 Signal 的简体中文界面字符串，2026 年 11 月核对。</figcaption>
</figure>

待审核的加入申请在群组设置的「请求与邀请」里。Signal 不要求实名，审核新成员要自己想办法，例如直接问对方，或请已经认识他的成员确认[^ssd-groups]。

### 成员的移除

点群组名称 > 成员的名字 >「从群组移除」。移除成员不会删掉他手机上的旧消息，改短自动销毁的时间也不会。你自己在 24 小时内删除自己传的消息，所有成员的手机上都会一起删除。知道某位成员正在被刑事调查、或手机已经被扣押时，变更群组设置之前先咨询律师[^ssd-groups]。

### 通知与成员辨识

- **静音**：在聊天列表长按对话，点静音图标，大型群组可以先请成员这样做
- **文件夹**：可以把对话分到不同的文件夹，例如工作、家人、社区
- **昵称**：点联系人的头像 >「昵称」，替同名或用假名的人取一个只有你看得到的名字，也可以加备注。Signal 看不到这些数据，但手机被取得时，备注可能泄漏对方的身份，风险高时备注写得笼统一点，或干脆不用[^ssd-groups]

社运组织的群组设计与隔离，见 [社运行动者的数字准备](../scenarios/activist.md) 的〈群组的分层〉。

## 本页的来源与核对

本页合并 EFF [Surveillance Self-Defense](https://ssd.eff.org/){target="_blank"} 的两篇指南改写，两篇都以 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.zh-hans){target="_blank"} 授权：

- 〈[How to: Use Signal](https://ssd.eff.org/module/how-to-use-signal){target="_blank"}〉，审阅日 2026-06-15
- 〈[Creating and Managing Signal Groups](https://ssd.eff.org/module/creating-and-managing-signal-groups){target="_blank"}〉，审阅日 2026-12-03

改写时把两篇的设置合并成一份清单，把原文以美国社区为例的群组管理情境改成通则，并连到文档站既有的手机号、安全码与 Signal Proxy 说明。菜单名称依 Signal 官方 Android 与 iOS 源代码里的简体中文界面字符串，Android 的「隐身键盘」与两种系统的「设备本地备份」2026 年 12 月另外核对。备份的恢复密钥、链接预览的默认值、设备本地备份的支持范围三处跟原文不同，依 FBI 与 CISA 的公告、Signal 的公告与源代码改写。与原文不同之处由匿名网络社区 anoni.net 负责，不代表 EFF 的立场。

〈不绑手机号的注册〉与〈自动密钥验证〉两节不出自 SSD，由社区依 Signal 的公告、说明页与源代码整理，出处见各节的脚注。

菜单名称 2026 年 11 月核对。Signal 改版频繁，照着做却找不到选项，欢迎到社区的在线聊天室（[Matrix 公开 room](https://anoni.net/services/){target="_blank"}）告诉我们。

## 相关阅读

- [匿名通讯工具比较](./messaging-comparison.md)：Signal、SimpleX、Session、Briar、Matrix 的差异
- [端对端加密的保护范围](../basics/e2ee.md)：手机号注册、安全码与加密备份
- [Signal Proxy](./signal-proxy.md)：Signal 被封锁时的连接方式
- [社运行动者的数字准备](../scenarios/activist.md)：群组的分层与规则、成员的验证与现场通信

[^ssd-signal]: [How to: Use Signal](https://ssd.eff.org/module/how-to-use-signal){target="_blank"} - EFF Surveillance Self-Defense，审阅日 2026-06-15。
[^ssd-groups]: [Creating and Managing Signal Groups](https://ssd.eff.org/module/creating-and-managing-signal-groups){target="_blank"} - EFF Surveillance Self-Defense，审阅日 2026-12-03。
[^signal-login-forum]: [Beta feedback for the upcoming Android 8.28 release](https://community.signalusers.org/t/beta-feedback-for-the-upcoming-android-8-28-release/76457){target="_blank"} - Signal Community Forum，2026-09-16 的公告与讨论串。
[^signal-login-support]: [Phone Numberless Registration for Android](https://support.signal.org/hc/en-us/articles/11197884108826-Phone-Numberless-Registration-for-Android){target="_blank"} - Signal Support。
[^signal-login-server]: 付款日期以凭证到期日的形式跟账号一起存进数据库，见 [LoginPurchaseManager.java](https://github.com/signalapp/Signal-Server/blob/main/service/src/main/java/org/whispersystems/textsecuregcm/subscriptions/LoginPurchaseManager.java){target="_blank"} 与 [Accounts.java](https://github.com/signalapp/Signal-Server/blob/main/service/src/main/java/org/whispersystems/textsecuregcm/storage/Accounts.java){target="_blank"} - signalapp/Signal-Server，2026-09 查证。
[^signal-akv]: [Introducing Automatic Key Verification](https://signal.org/blog/automatic-key-verification/){target="_blank"} - Signal Blog，2026-08-11。设置里的说明文字见 [values-zh-rCN/strings.xml](https://github.com/signalapp/Signal-Android/blob/main/app/src/main/res/values-zh-rCN/strings.xml){target="_blank"} 的 `preferences_automatic_key_verification_body` - Signal-Android，2026-08 查证。
[^gtig-signal]: [Signals of Trouble: Multiple Russia-Aligned Threat Actors Actively Targeting Signal Messenger](https://cloud.google.com/blog/topics/threat-intelligence/russia-targeting-signal-messenger){target="_blank"} - Google Threat Intelligence Group，2025-02-20。
[^ic3]: [Russian Intelligence Services Continue to Target Commercial Messaging Applications](https://www.ic3.gov/PSA/2026/PSA260626){target="_blank"} - FBI 与 CISA，2026-06-26。
[^signal-backup]: [Back to Backups: A Year in Review](https://signal.org/blog/backup-improvements/){target="_blank"} - Signal Blog，2026-09-28。
[^signal-sync]: [A Synchronized Start for Linked Devices](https://signal.org/blog/a-synchronized-start-for-linked-devices/){target="_blank"} - Signal Blog，2025-01-27。
[^signal-linked]: [More linked devices are on the table (and the Android tablet)](https://signal.org/blog/linked-devices-and-android-tablets/){target="_blank"} - Signal Blog，2026-08-04。
[^signal-reglock]: [StoredRegistrationLock.java](https://github.com/signalapp/Signal-Server/blob/main/service/src/main/java/org/whispersystems/textsecuregcm/auth/StoredRegistrationLock.java){target="_blank"} 的 `REGISTRATION_LOCK_EXPIRATION_DAYS` - signalapp/Signal-Server，2026-12 查证。
[^signal-login-ios]: [Beta feedback for the upcoming iOS 8.42 release](https://community.signalusers.org/t/77406){target="_blank"} - Signal Community Forum，2026-12-17 的公告。
[^signal-preview]: [SettingsValues.kt](https://github.com/signalapp/Signal-Android/blob/v8.39.5/app/src/main/java/org/thoughtcrime/securesms/keyvalue/SettingsValues.kt){target="_blank"} 与 [LinkPreviewSettingStore.swift](https://github.com/signalapp/Signal-iOS/blob/main/SignalServiceKit/Messages/Interactions/LinkPreview/Manager/LinkPreviewSettingStore.swift){target="_blank"} - Signal-Android 与 Signal-iOS，2026-12 查证，没有在实机上确认。
[^signal-ai]: [Signal is Serious About Protecting Your Privacy](https://signal.org/blog/protecting-your-privacy/){target="_blank"} - Signal Blog，2026-11-20。
[^bsi]: [Handlungsleitfaden bei Phishing über den Signal Support](https://www.bsi.bund.de/dok/phishing-signal-support){target="_blank"} - 德国 BSI 与联邦宪法保卫局（BfV），德文，查证日 2026-12。
