---
title: 一般大众
description: 没有特殊处境的读者从这里开始。依实际效果排序的日常调整、常被高估的做法，以及在浏览器里直接执行的几个小工具。
icon: material/account-outline
---

# :material-account-outline: 一般大众从这里开始

没有特定的人在盯着你，只是不想被平台与广告商过度侧写，也不想哪天账号被盗。适用绝大多数人，也是其他几种身分共用的基线。

下面的路径只用站上既有的文章。二十分钟的版本先做效果最大的几件事，一周的版本补上背后的原理。

## 你大概正在处理的三件事

### 每个网站都要注册，密码重复用

一个网站外泄，同一组密码在其他地方全部失守。多数人的第一个安全事件是这样发生的。

[密语与密码生成器](../utils/passphrase.md)在浏览器里直接生成，结果不会送出。

### 手机 app 一直要权限，不知道哪些该关

位置、通讯录、相册，多数 app 要的权限远超过它需要的。关掉不影响使用，很多人只是没有时间逐一检查。

[手机隐私设置逐步指引](../tools/phone-privacy-settings.md)照编号带你逐项调整，约三十分钟。[社交平台怎么收集你的数据](../basics/platform-tracking.md)说明收集到的东西怎么被组合起来。

### 看到「隐私浏览窗口」、「VPN」的说法，不确定有没有用

两者都有用途，只是能挡的范围比广告词窄很多。用错地方会产生虚假的安全感。

[常被误认为匿名的网络](../basics/mistaken-for-anonymity.md)用加密 DNS、IPFS 等例子说明换了工具不等于匿名，并整理成可以套用在任何工具上的四个提问，VPN 另见 [VPN 的风险与选择](../tools/vpn-guide.md)。

## 二十分钟：先读这三篇

1. [一般人平常该做到什么](../scenarios/everyday-baseline.md)：做法依实际效果排序，也列出被高估的做法。整份路径只读一篇的话读这篇
2. [密语与密码生成器](../utils/passphrase.md)：投入最少、效果最直接的一项，读完顺手生成几组
3. [常被误认为匿名的网络](../basics/mistaken-for-anonymity.md)：先把误会清掉，才不会把力气花在没有效果的地方

## 一周：把基本功补起来

### 先做效果最大的

- [密码管理器入门](../tools/password-manager.md)：一个网站一组密码，靠工具而非记忆
- [邮件别名怎么用，以及它把信任交给谁](../tools/email-alias.md)：注册用的邮箱跟主要邮箱分开
- [匿名通讯工具比较](../tools/messaging-comparison.md)：日常聊天用哪一套，各自的限制在哪

### 知道正在发生什么

- [匿名、隐私、假名、机密性的差别](../basics/anonymity-vs-privacy.md)：四个词常被混用，混用会选错工具
- [Metadata 是什么，为什么重要](../basics/metadata.md)：谁跟谁在什么时候联络过，内容加密挡不住这一层
- [社交平台怎么收集你的数据](../basics/platform-tracking.md)：你没填的字段是怎么被推出来的
- [浏览器指纹是什么，为什么很难摆脱](../basics/browser-fingerprinting.md)：清 cookie 之后还剩下什么

### 在浏览器里直接用的小工具

底下四个都在你的设备上执行，处理的内容不会送出。

- [你的浏览器透露了什么](../utils/leaks.md)：现在就看得到自己的设备泄漏了哪些信息
- [网址清理器](../utils/clean-url.md)：分享连结前把追踪参数拿掉
- [文件 metadata 清除器](../utils/strip-metadata.md)：照片里的座标是最常见的泄漏渠道
- [我的准备清单](../utils/checklist.md)：「一般人平常该做到什么」的项目收成可勾的清单，用 passkey 加密存在你的设备上

### 想再往下走

- [什么是 Tor](../tools/what-is-tor.md)：多数人听过名字，用途与限制值得看清楚
- [互动与呈现](../games/index.md)：三件以 Tor 为题的作品，走一遍三跳洋葱路由的解谜、连线在会合点相遇的动态呈现、全球中继的地球仪
- [帮忙做一次网络观测](https://anoni.net/zh-cn/projects/asn-coverage/ooni-run-v2/){target="_blank"}：手机安装 OONI Probe 并加入社区的检测清单，让它在背景执行，就会持续回报台湾各家电信连不连得上

## 带得走的东西

- [威胁模型清单](../utils/threat-model.md)：三题答完会知道自己该把力气放在哪，答案默认不存，要留可以用 passkey 加密存在设备上
- 浏览器工具区的页面都可以离线使用，见[离线阅读](../offline.md)
- 想聊聊到 [Matrix 公开 room](https://anoni.net/zh-cn/services/){target="_blank"}

## 这条路径没有处理的

- **有特定对象在盯着你**：例如前任、雇主、或因为工作而被关注，到[场景](../scenarios/index.md)找最接近的一篇，或回到[从你的身分开始](./index.md)看其他入口
- **在中国大陆的公开平台发言**：[在中国大陆的公开平台传播信息](../scenarios/mainland-speech.md)写的是实名与网号网证之后的环境，比这一页贴近
- **账号已经被盗、钱已经汇出去、设备遗失、被跟踪骚扰**：先看[紧急求救](../help/index.md)，那一页列出台湾的求助专线与现场能做的事。情境急迫时请优先拨打页面上的专线
