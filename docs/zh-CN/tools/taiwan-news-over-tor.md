---
title: 经 Tor 可以看的台湾新闻网站
description: 在中国被封锁的台湾新闻网站，有哪些用 Tor Browser 打得开。20 个实际测试过的网站，以及遇到验证页或拒绝连接时的处理方式。
icon: material/newspaper-variant-outline
---

# :material-newspaper-variant-outline: 经 Tor 可以看的台湾新闻网站

许多台湾的新闻网站在中国无法直接连接。连上 Tor 之后，封锁就绕过去了，可是有些网站会挡下来自 Tor 的连接，画面停在验证页或显示拒绝访问。

下面 20 个网站，我们在 2026 年 12 月 13 日经由 Tor 测试过，首页与文章都能阅读。使用时打开 Tor Browser，直接点链接即可。

还没有安装 Tor Browser 的话，先看[什么是 Tor](./what-is-tor.md)。Tor 在你所在的地方连不上时，需要设置网桥（见 [Tor Browser 进阶设定](./tor-browser-advanced.md#连线Connection-Assist-与桥接)）。

!!! warning "人在中国大陆的读者"

    使用翻墙工具有被罚款的案例，运营商也看得出你在使用 Tor。开始之前，先看[绕过工具本身的风险](../basics/network-censorship.md#绕过工具本身的风险)。

## 综合新闻

- [自由时报](https://www.ltn.com.tw/){target="_blank"}
- [联合新闻网](https://udn.com/){target="_blank"}
- [TVBS 新闻网](https://news.tvbs.com.tw/){target="_blank"}
- [三立新闻网](https://www.setn.com/){target="_blank"}
- [风传媒](https://www.storm.mg/){target="_blank"}
- [上报](https://www.upmedia.mg/){target="_blank"}
- [Newtalk 新闻](https://newtalk.tw/){target="_blank"}
- [NOWnews 今日新闻](https://www.nownews.com/){target="_blank"}

## 深度报道与评论

- [报道者](https://www.twreporter.org/){target="_blank"}：非营利媒体，以调查报道与专题为主
- [公民行动影音纪录资料库](https://www.civilmedia.tw/){target="_blank"}：社会运动与公民行动的视频记录
- [美丽岛电子报](https://my-formosa.com.tw/){target="_blank"}：政治评论与民调
- [芭乐人类学](https://guavanthropology.tw/){target="_blank"}：人类学者写给一般读者的文章

## 环境与族群议题

- [环境资讯中心](https://e-info.org.tw/){target="_blank"}
- [客新闻](https://hakkanews.tw/){target="_blank"}

## 财经与科技

- [数位时代](https://www.bnext.com.tw/){target="_blank"}
- [商业周刊](https://www.businessweekly.com.tw/){target="_blank"}
- [财讯](https://www.wealth.com.tw/){target="_blank"}
- [信传媒](https://www.cmmedia.com.tw/){target="_blank"}

## 英文新闻

- [Taipei Times](https://www.taipeitimes.com/){target="_blank"}

## 事实核查

- [台湾事实查核中心](https://tfc-taiwan.org.tw/){target="_blank"}

## 打不开的时候

有些网站只挡一部分的 Tor 出口节点，换一个出口就能打开。按顺序试试看：

1. **等验证页自动通过**：画面写着「Just a moment...」或「One moment, please...」时，先等十几秒，有些网站不必点选就会放行
2. **换一条线路**：使用「New Tor Circuit for this Site」，页面会经由另一个出口重新加载，可以多换几次（位置见[身份隔离](./tor-browser-advanced.md#身份隔离New-Identity-与-New-Tor-Circuit)一节）
3. **检查安全等级**：设成 Safest 会关闭 JavaScript，有些网站因此显示空白，验证页也无法通过。调低之前，先看[安全等级](./tor-browser-advanced.md#安全等级Security-Level)的说明
4. **换一个网站**：重大新闻通常有好几家报道，用标题的关键词到上面其他网站找

不要为了通过验证而登录账号。登录之后，网站就知道你是谁，Tor 隐藏的只剩下你的所在地。

## 列表的由来

我们从 [OONI](https://anoni.net/zh-cn/projects/asn-coverage/what-is-ooni/){target="_blank"} 的公开观测数据，找出在中国被封锁的台湾媒体、公民团体、政府与政党网站，共 81 个，再经由 Tor 逐一测试：43 个打得开，16 个时好时坏，22 个打不开。

测试换过几条不同的 Tor 线路，分别用程序与浏览器打开首页，再点进一篇文章。上面的 20 个，是从打得开的网站里挑出以新闻、评论或核查为主的。列在这里不代表社区认同它们的立场，没有列出的也不代表打不开。

网站的设置会改变，列表会定期重新测试。发现链接打不开，或想建议加入其他网站，欢迎[告诉我们](https://anoni.net/zh-cn/contact/){target="_blank"}。

你负责管理的网站经过 Tor 打不开时，可以参考[网站开放 Tor 读者的设置指南](https://anoni.net/zh-cn/join/allow-tor-readers/){target="_blank"}，开放读者看文章，同时保留登录与后台的防护。

2026 年 12 月 13 日测试。

## 相关阅读

- [网络封锁的手法与绕过方式](../basics/network-censorship.md)：封锁发生在哪里，以及 VPN、Tor 各自适合的情况
- [Tor Browser 进阶设定](./tor-browser-advanced.md)：网桥、安全等级与更换线路
- [手机上的 Tor](./tor-browser-mobile.md)：Android 与 iPhone 的安装方式
- [RSS 订阅入门](./rss.md)：不必逐一打开网站，也能追踪新文章
