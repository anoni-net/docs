---
title: 你正在用哪一种方式阅读
description: 文档站同时发布在标准网站、Tor Onion 与 IPFS。三份内容一样，送到你面前的路径不一样，过程中谁看得到什么也不一样。
icon: material/routes
---

# :material-routes: 你正在用哪一种方式阅读

文档站同时发布成三份，内容完全一样。差别在内容怎么送到你面前，以及过程中谁看得到什么。页首右上角的小标记会告诉你手上这一份是哪一种，标准网站不挂标记。

## 三种方式对照

| | 标准网站 | Onion | IPFS 镜像 |
|---|---|---|---|
| 地址 | `anoni.net/docs` | `docs.…onion` | `ipfs.anoni.net/docs` 或其他网关 |
| 谁看得到你的 IP | 我们的 CDN 与主机 | 没有人 | 你连上的网关运营方 |
| 谁知道你读了哪几页 | 同上 | 没有人 | 同上 |
| 你的网络运营商看得到 | 你连了 anoni.net | 你在用 Tor | 你连了那个网关 |
| 网站被下架时 | 读不到 | 不受影响 | 不受影响 |
| 需要什么 | 一般浏览器 | Tor Browser | 一般浏览器 |
| 离线阅读 | 提供 | 不提供 | 不提供 |
| 流量统计 | 有 | 没有 | 没有 |

## 标准网站

走一般的网络连到 `anoni.net`，速度最快，功能最完整，[离线阅读](../offline.md) 只有这一版提供。

代价是我们的 CDN 与主机看得到你的 IP，站上也有一份不记录个人身份的流量统计。域名被封锁或被处理的时候，这一版就读不到了。

## Onion

网站直接运作在 Tor 网络里。访客与网站互相看不到 IP，中间不经过 DNS，也没有证书颁发机构。你的网络运营商只看得到你在用 Tor，看不到你连了哪个站、读了哪一页。

`.onion` 地址没有证书颁发机构背书，核对地址本身就是唯一的验证手段。在 Tor Browser 的地址栏自行输入 `anoni.net/docs/zh-cn`，从这个 HTTPS 版页脚「Tor：」后面取得地址，跟 onion 版的地址栏逐字比对之后加入书签。不要用 onion 版页脚印的地址核对，因为仿冒的网站也可以印上自己的地址。这一步值得养成习惯，因为相似地址的钓鱼站是真实存在的手法。

这一版不加载任何分析脚本，也不注册后台的 Service Worker，所以没有离线阅读。延迟比标准网站高，那是 Tor 的常态。

手机上要用哪一个 App、怎么装、iOS 为什么没有官方版本，见 [手机上的 Tor](../tools/tor-browser-mobile.md)。

## IPFS 镜像

内容用指纹（CID）寻址，任何节点都能提供同一份内容，没有单一可以被下架的位置。社区成员可以帮忙留存一份，做法见 [文档站 IPFS 镜像的 pin 节点](https://anoni.net/zh-cn/join/pin-ipfs-mirror/){target="_blank"}。

要注意的是走 IPFS 读不会让连接变匿名。你用的是一般浏览器连到一台网关，那台网关看得到你的 IP 与你请求的每一个地址，在网络上你看起来就是一个普通的 HTTPS 客户端。想同时要抗下架与连接匿名，用 Tor Browser 打开 Onion 版。

`ipfs.anoni.net` 跟主站同属 `anoni.net` 域名，封锁主站的地方可能连镜像一起封锁。2027 年 1 月从中国大陆的网络测试，两个网址都连不上，当地读者请改用 Onion 版，Tor 在当地也被封锁，要先设置[网桥](../tools/tor-browser-advanced.md#连线Connection-Assist-与桥接)。

完整的暴露面说明见 [常被误认为匿名的网络](../basics/mistaken-for-anonymity.md)，发布端的设计取舍见 [去中心化网站发布](https://anoni.net/zh-cn/articles/dweb-ipfs-onion/){target="_blank"}。

## 怎么选

平常阅读用标准网站就好。

在意连接被看到，或者人在会被监看的网络环境，用 Onion 版。

标准网站故障或被下架，而手边没有 Tor Browser 的时候，可以改读 IPFS 镜像。别把它当成匿名手段。

人在中国大陆时，IPFS 镜像同样连不上，请用 Onion 版，或趁连得上时先做好[离线阅读](../offline.md)的准备。

## :fontawesome-solid-diagram-project: 相关阅读

<div class="grid cards" markdown>

- [:material-web-box: 去中心化网站发布](https://anoni.net/zh-cn/articles/dweb-ipfs-onion/){target="_blank"}
- [:material-incognito: 常被误认为匿名的网络](../basics/mistaken-for-anonymity.md)
- [:simple-ipfs: 文档站 IPFS 镜像的 pin 节点](https://anoni.net/zh-cn/join/pin-ipfs-mirror/){target="_blank"}
- [:material-download: 离线阅读](../offline.md)

</div>
