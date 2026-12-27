---
title: Signal Proxy
description: Signal 在伊朗、中国、俄罗斯这些地区被封锁，proxy 让当地用户把连接绕回 Signal 服务器。说明运作方式、用户怎么套用，以及运营者看得到什么。
icon: material/transit-connection-variant
---
# :material-transit-connection-variant: Signal Proxy

Signal Proxy 是一台架在没有封锁地区的转接服务器。被封锁地区的用户把它填进 Signal App，App 的连接先送到这台服务器，再由它转给 Signal 的正式服务器。这条连接在当地网络上看起来跟一般的 HTTPS 网站很像，但网络运营商仍可能看出你在用 Signal，见[使用前要知道的事](#使用前要知道的事)。

这一页写给需要用 proxy 连接的人。想架一台提供给被封锁地区的人，准备、步骤与风险评估写在社区首页的 [Signal Proxy 架设指南](https://anoni.net/zh-cn/join/setup-signal-proxy/){target="_blank"}。

## Signal 为什么在有些地方连不上

Signal 的服务器地址固定，封锁起来相当直接。常见手法是把 Signal 的域名从 DNS 响应里移除、把服务器 IP 放进黑名单，或在 TLS 握手时读 SNI 栏位认出目的地再切断连接。App 的表现就是一直停在「连接中」，消息送不出去。

几个已知的封锁时间点：

- **伊朗**：2021 年 2 月起大规模封锁，Signal 为此在官方博客[向社区征求 proxy 志愿者](https://signal.org/blog/help-iran-reconnect/){target="_blank"}。
- **中国**：2021 年 3 月起需要 proxy 或其他绕行工具才能使用。2024 年 4 月 App Store 中国区也应主管机关要求下架 Signal。
- **俄罗斯**：2024 年 8 月起受到主管机关限制。

Proxy 处理的是连接这一段。注册需要的短信验证码走电信网络，proxy 帮不上忙，主要场景是已经有账号的人在封锁环境里重新连上服务。

## Proxy 怎么运作

Signal 官方的做法叫做 TLS proxy，跟一般的 HTTP proxy 有明显差别。连上一般 HTTP proxy 时，客户端会先送出一段明文的 `CONNECT` 请求说明要连去哪里，审查系统看到这段就知道有人在用 proxy。Signal TLS Proxy 没有这个步骤，整段连接从第一个数据包开始就是加密的 HTTPS 流量，每台 proxy 都配有效的 TLS 证书，在线路上跟一般网站浏览难以区分。

服务器端只把流量转给 Signal 的服务器，非 Signal 的流量会被挡掉。它不是一个通用的翻墙代理，做不到用它去连其他被封锁的网站。

端对端加密在这个过程中完全不受影响。消息在你的设备上加密、在对方设备上解密，proxy 中间看到的是一段它读不了的 TLS 流量。

### 挡得住哪一种封锁

TLS proxy 对付的是「Signal 的服务器地址被封」这一类手法。审查系统靠 DNS、IP 黑名单、SNI 过滤认出目的地时，把连接导向一台还没被列管的服务器就绕得过去。

审查强度更高的环境要另外评估。防火长城会做主动探测（active probing，主动连向可疑的服务器测试它是不是 proxy），DPI 的辨识能力也比多数地区强，Signal Proxy 在这种环境不保证能用。手边需要有备援方案，可以看 [WebTunnel 网桥](https://anoni.net/zh-cn/join/setup-tor-webtunnel/){target="_blank"}、[Tor Browser 的网桥](./tor-browser-advanced.md#连线Connection-Assist-与桥接)，以及 [VPN 的风险与选择](./vpn-guide.md) 里的混淆协议一节。

!!! warning "境内使用者请先评估法律风险"

    中国对个人翻墙长期属法律灰色地带，2025 年底官方公开示警翻墙会被究责[^china]。使用 Signal 本身、以及连接一台境外转接服务器，在当地的处境跟使用 VPN 类似。这一节不评价任何人的选择，判断值不值得是当事人的事，相关的风险层次见 [在中国大陆的公开平台传播信息](../scenarios/mainland-speech.md)。

## 用户怎么套用 proxy

### 用分享链接一键设定

Signal 的 Android 与 iOS App 都注册处理 `signal.tube` 这个域名的链接。运营者提供的分享链接长这样：

```
https://signal.tube/#proxy.example.com
```

在手机上点这个链接，Signal App 会接手并自动把 `#` 后面的主机名填进 proxy 设定。这是最不容易出错的方式，也不需要记选单在哪里。

### 手动填入

取得的是主机名而非链接时，在 Signal 设定里找到代理服务器（Proxy）栏位填入。Android 在「数据和存储」底下，iOS 在「隐私」的「高级」底下。App 版本改版时选单位置可能调整，找不到的话以官方的 [Proxy Support 说明](https://support.signal.org/hc/en-us/articles/360056052052-Proxy-Support){target="_blank"} 为准。

填的内容只有主机名（`proxy.example.com`），不要加 `https://` 或端口。存档后 App 会尝试连接，接上以后主画面上方会出现连接标示。

### 取得链接之后

一台 proxy 的 IP 被审查者发现就会进黑名单，所以手边最好有两三个不同来源的地址备用。运营者换 IP 或重建服务时，旧的链接会失效，需要重新索取一份。

## 使用前要知道的事

- **proxy 运营者看得到你的 IP 与连接时间**。看不到消息内容、对象、群组成员，这些都在端对端加密里面。用谁的 proxy，等于把「某个 IP 在某个时间连了 Signal」的记录交给谁保管。
- **网络运营商**：proxy 不会隐藏你在用 Signal。经过 proxy 的连接看起来像一般网站，但 Signal 仍会有一部分域名查询走手机原本的 DNS，网络运营商可能会看到 Signal 的域名[^signal-dns]。地址已经公开的 proxy，连接本身也可能被认出来。使用 Signal 在当地已构成风险时，proxy 解决不了这个问题。需要连使用行为都藏起来，要看 [Tor Browser 进阶设定](./tor-browser-advanced.md) 或移动设备上的 Orbot 这类方案。
- **公开张贴的链接寿命较短**。Signal 官方建议公开宣布自己架了 proxy，地址则透过私信给需要的人。一个地址在社交平台被大量转贴，通常很快就会被封。
- **来源可信度要能追溯**。任何人都能架一台 proxy，地址最好来自你认得的组织或个人，而非来路不明的清单。

## anoni.net 社区的 proxy

!!! warning "规划中，尚未上线"

    社区正在评估架设一台公开的 Signal Proxy。服务上线后，这一节会补上分享链接、取得地址的管道，以及更换地址时的通知方式。在此之前这页只是说明文件，没有可用的地址可以取得。

现在就需要 proxy 的话，社区成员 Toomore 个人运维一台公开的 [Signal Proxy](https://toomore.net/signal-proxy.html#zh-hans){target="_blank"}，地址、设置步骤与记录哪些数据都写在那一页。这台不是社区的服务，地址已经公开，在部分地区可能连不上。

## 自己架一台

Signal 官方维护 [Signal-TLS-Proxy](https://github.com/signalapp/Signal-TLS-Proxy){target="_blank"}，用 Docker Compose 包好。架设的做法整理在社区首页的 [Signal Proxy 架设指南](https://anoni.net/zh-cn/join/setup-signal-proxy/){target="_blank"}，给人在网络不受限地区的读者看，下面各项对应到那一页的小节。

### 需要准备的东西

VPS、域名与 Docker 的条件，见[架设前的准备](https://anoni.net/zh-cn/join/setup-signal-proxy/#架设前的准备){target="_blank"}。

### 架设步骤

从 clone 到取得分享链接的指令，见[架设步骤](https://anoni.net/zh-cn/join/setup-signal-proxy/#架设步骤){target="_blank"}。

### 运维纪律

官方的稳定性政策与更新方式，见[更新与监控](https://anoni.net/zh-cn/join/setup-signal-proxy/#更新与监控){target="_blank"}。

### 分发策略

地址如何给出去才不会很快被封，见[地址的分发](https://anoni.net/zh-cn/join/setup-signal-proxy/#地址的分发){target="_blank"}。

### 架设端的风险评估

法律风险与主机商条款，见[架设端的风险评估](https://anoni.net/zh-cn/join/setup-signal-proxy/#架设端的风险评估){target="_blank"}。

## 常见问题

??? question "跟 VPN 差在哪？"

    VPN 把整台设备的流量都导过去，Signal Proxy 只服务 Signal 一个 App 的连接。范围小带来两个好处，一是设定在 App 内完成，不影响其他网络使用，二是流量特征单纯，比 VPN 难被辨识。需要绕行的是整体网络访问而非单一 App 时，[VPN 的风险与选择](./vpn-guide.md) 那篇比较适合。

[^china]: [FOTN 2025 China](https://freedomhouse.org/country/china/freedom-net/2025){target="_blank"} - Freedom House。2025 年底官方公开示警见 [AI Cop Signals VPN Crackdown](https://chinamediaproject.org/2025/11/13/ai-cop-signals-vpn-crackdown/){target="_blank"} - China Media Project

## :material-chat-question: 一同了解

<div class="grid cards" markdown>

- [:material-chat-question: 匿名通讯工具比较](./messaging-comparison.md)
- [:material-chat-question: 网络自由为什么重要](https://anoni.net/zh-cn/about/internet-freedom/){target="_blank"}
- [:material-chat-question: 端对端加密的保护范围](../basics/e2ee.md)

</div>

## :fontawesome-solid-diagram-project: 下一步可参与的项目

<div class="grid cards" markdown>

- [:material-transit-connection-variant: Signal Proxy 架设指南](https://anoni.net/zh-cn/join/setup-signal-proxy/){target="_blank"}
- [:material-snowflake: Tor Snowflake 网桥](https://anoni.net/zh-cn/join/tor-snowflake/){target="_blank"}
- [:material-tunnel-outline: Tor WebTunnel 网桥架设指南](https://anoni.net/zh-cn/join/setup-tor-webtunnel/){target="_blank"}
- [:material-server-network: Tor Relay 架设指南](https://anoni.net/zh-cn/join/setup-tor-relay/){target="_blank"}

</div>

[^signal-dns]: 依 2026-12-28 读到的 Signal 源代码，没有实机测试。[Android 版](https://github.com/signalapp/Signal-Android/blob/c05596c69b6af86bd7383ff32c30090f6d80d0d2/app/src/main/java/org/thoughtcrime/securesms/push/SignalServiceNetworkAccess.kt#L46){target="_blank"}查询服务器的域名时先用系统的 DNS，设了 proxy 也一样。[iOS 版](https://github.com/signalapp/Signal-iOS/blob/8bbac7867195482f5f91d51aa5f2d93d323adeda/SignalServiceKit/Network/OutageDetection.swift){target="_blank"}平常把域名交给 proxy 处理，连不上 Signal 时会查询 `uptime.signal.org`。
