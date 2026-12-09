---
title: 软件更新日志
description: Tor Browser、Tails、OnionShare 与通讯软件各版本更新的中文重点整理，加上操作系统与浏览器已遭利用的漏洞，从上游公告翻译而成，方便中文读者掌握每次发布的关键变更与安全修补。
icon: material/history
changelog_digest:
  days: 45
  date_format: "{y}/{m}/{d}"
  asof: 数据截至 {date}，网站每次重新构建时更新
  filter_label: 按设备与用途筛选
  all: 全部
  latest: 最新：{title} · {date}
  pinned: tor
  pinned_note: 几乎每一版都带安全修补，看到更新提示就更新
  empty_now: 过去 45 天没有需要立刻或尽快处理的更新。
  empty_recent: 过去 45 天没有新的条目。
  empty_filtered: 这个选项在这段时间内没有对应的条目。
  subscribe: 订阅「{label}」
  subscribe_urgent: 只订阅立刻与尽快
  feed_label: "RSS："
  feed_title: anoni.net 软件更新日志：{label}
  feed_description: 匿名工具与操作系统的版本更新与安全修补，整理自上游公告，每一条都链接到 anoni.net 文档站上的中文说明。
  feed_urgent: 立刻与尽快
  filters:
    - id: iphone
      label: iPhone 与 iPad
    - id: mac
      label: Mac
    - id: windows
      label: Windows
    - id: linux
      label: Linux
    - id: android
      label: Android
    - id: tails
      label: Tails
  # 这两个筛选项在 2026-12 随 tor daemon、Arti 与 OONI 三页一起停掉。feed 网址已经有人订阅，
  # 仍然产出，内容换成一条停止更新的说明
  retired_feeds:
    - id: relay
      label: 搭建中继或 onion 服务
      date: 2026-12-08
      title: 这份订阅已停止更新
      notice: 2026 年 12 月起，anoni.net 文档站的软件更新日志不再整理 tor daemon 与 Arti 的版本，这两页的读者主要是搭建中继与 onion 服务的人，文档站改为专注在个人照着做的隐私操作。搭建中继或 onion 服务的人请直接关注上游，tor daemon 看 https://gitlab.torproject.org/tpo/core/tor/-/blob/main/ChangeLog ，Arti 看 https://gitlab.torproject.org/tpo/core/arti/-/blob/main/CHANGELOG.md 。
    - id: ooni
      label: 审查观测
      date: 2026-12-08
      title: 这份订阅已停止更新
      notice: 2026 年 12 月起，anoni.net 文档站的软件更新日志不再整理 OONI Probe 的版本，文档站改为专注在个人照着做的隐私操作。做审查观测的人请直接关注上游的 GitHub releases，跨平台应用看 https://github.com/ooni/probe-multiplatform/releases ，测量引擎与命令行工具看 https://github.com/ooni/probe-cli/releases 。
---

# :material-history: 软件更新日志

匿名网络工具与常用操作系统每次版本发布的重点整理，由社区志愿者从上游 changelog 翻译精简而来。每一则都连回上游公告，内容是摘译。例行版本更新会以条目形式累积在此页面，遇到重大事件（安全审计、新架构公告、有强烈在地脉络的功能），说明发在[新闻导读](https://anoni.net/news/zh-cn/){target="_blank"}，2026 年 12 月以前写成的完整文章收在社区首页的[技术文章](https://anoni.net/zh-cn/articles/){target="_blank"}。

## 最近的更新

<!-- changelog-digest:filter -->

### 现在要处理的

有紧急程度分级的页面各取最新一条（一页收多个产品的各取一条），只列「立刻」与「尽快」。各页分级的判断标准不同，写在每一项的日期后面。

Tor Browser 不分级，最上面固定列出当前的稳定版，对照浏览器菜单「帮助」里「关于 Tor Browser」显示的版本号（Android 版在「设置」里），就知道自己有没有落后。

<!-- changelog-digest:now -->

### 最近 45 天

所有页面在这段时间内的条目，最新的排在最前面。

<!-- changelog-digest:recent -->

## 先看哪一页

多数人只需要两页：[Tor 更新日志](./tor.md)与[操作系统与浏览器的已遭利用漏洞](./os-browsers.md)。用 Tails、OnionShare、WhatsApp 或 Signal 的人，再加上对应的那一页。

标「含紧急程度分级」的页面用三色标签回答「该多快处理」，各页的判断依据不完全相同，写在该页开头。

2026 年 12 月起，tor daemon、Arti、OONI、抗审查传输与 GrapheneOS 这几页不再整理。搭建中继或 onion 服务的人请直接关注上游的 [tor ChangeLog](https://gitlab.torproject.org/tpo/core/tor/-/blob/main/ChangeLog){target="_blank"} 与 [Arti CHANGELOG](https://gitlab.torproject.org/tpo/core/arti/-/blob/main/CHANGELOG.md){target="_blank"}，做审查观测的人看 OONI Probe 的 [GitHub releases](https://github.com/ooni/probe-multiplatform/releases){target="_blank"}。抗审查传输的更新跟着 Tor Browser 一起送到读者手上，GrapheneOS 走自动更新，两者都不需要另外关注。

## 组织里负责信息安全的人

NGO、媒体、社区组织或小型团队里，常有一个人负责提醒大家更新。上游的公告散在各家厂商与项目的网站，用语也各不相同，这一页先整理成同一套分级，负责的人每个月花十几分钟就能转成团队听得懂的提醒。

第一步是盘点团队实际在用的设备与工具，在[最近的更新](#最近的更新)找到对应的筛选项，订阅那几份 :material-rss-box:{ .rss-icon } RSS，再加上「只订阅立刻与尽快」。用阅读器或团队群聊里的订阅机器人接收都可以，新条目一出现就会收到。盘点记下设备种类与系统版本就够了，不需要列出谁在用 Tor 或其他匿名工具，那份名单泄露的风险比漏掉一次提醒更高。

出现「立刻」时，当天就转给受影响的人。消息写清楚影响哪些设备与版本、要更新到哪一版、在哪里检查版本，并附上条目的链接（每一条的标题都有自己的链接）。直接附链接比转述数字可靠，微软与 Apple 的公告在发布后还会修订，站上的条目会跟着更新。转达前先看每一项后面写的判断标准与对象，例如 Tails 的「立刻」看的是官方的发布形式，不代表已有攻击，也只跟用 Tails 的人有关。

「尽快」与没有标签的更新可以集中在固定的时间提醒，例如每周的例会或每月的内部通讯。Tor Browser 的稳定版现在大约两周一版，提醒大家看到更新提示就接受，会比逐版转述内容实际。

确认更新完成时，请成员对照自己的版本号，不必上报到统一的表格。检查的位置写在[操作系统与浏览器页的「先查自己的版本」](./os-browsers.md#先查自己的版本)。已经拿不到安全更新的旧设备在盘点时标出来，排进淘汰计划，之后的「立刻」更新都不会覆盖它们。

向主管或合作单位说明时，以每一条链接到的上游公告作为依据。这里的内容是摘译，数字以上游为准。

## 浏览器与通讯软件

每天都在处理陌生内容的两类软件，只看有没有已被利用的漏洞、要更新到哪一版。Chrome 与 Firefox 已遭利用的漏洞收在下方操作系统那一组的同一页。

- :material-message-lock-outline: [通讯软件安全更新](./messaging.md)：WhatsApp 与 Signal，含紧急程度分级 <!-- changelog-latest:messaging -->

## 匿名工具

从上游 changelog 逐版摘译，保留版本号与跟踪编号。

- :simple-torbrowser: [Tor 更新日志](./tor.md)：Tor Browser 的稳定版与 Alpha 通道 <!-- changelog-latest:tor -->
- :material-share-variant: [OnionShare 更新日志](./onionshare.md)：OnionShare 文件分享与匿名网站（含紧急程度分级） <!-- changelog-latest:onionshare -->

## 操作系统

设备本身就是攻击面。Tails 逐版整理，iPhone、Mac、Windows、Android 与浏览器的修补多半跟着自动更新装上即可，合成一页，只收已经有人在利用的漏洞。

- :material-usb-flash-drive-outline: [Tails 更新日志](./tails.md)：Tails 操作系统（含紧急程度分级） <!-- changelog-latest:tails -->
- :material-shield-alert-outline: [操作系统与浏览器的已遭利用漏洞](./os-browsers.md)：iOS、macOS、Windows、Android 与 Chrome、Firefox，只收上游标注已被利用或进了 CISA 目录的项目 <!-- changelog-latest:os-browsers -->
