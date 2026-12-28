---
title: 加密货币的隐私光谱
description: 比特币、以太坊、Monero、Zcash 与稳定币的交易里，哪些信息任何人都可以查到，以及身份通常在哪一步被对应出来。
icon: material/currency-btc
---

# :material-currency-btc: 加密货币的隐私光谱

想匿名订阅或捐款时，常有人建议改用加密货币。多数币种的交易记录永久公开，只要地址对应到你，过去的每一笔都可以查到。

本页比较几个常见币种各自公开哪些信息，让你判断别人的建议是否符合自己的处境。不需要懂密码学，技术细节见 [零知识身份验证与支付](https://anoni.net/zh-cn/articles/zk-identity-payments/){target="_blank"}。

!!! tip "时间有限时的重点"

    - 比特币、以太坊与稳定币的交易全部公开，知道地址的人可以查到余额、金额与往来的对象
    - 身份多半在买进或卖出的交易所就已经对应到地址，更换币种也无法改变
    - 一般的小额支付与捐款先考虑现金，做法见 [为什么匿名支付重要](../basics/payments-anonymity.md)。本页只做比较，不提供购买渠道与钱包的推荐

## 一张表先看光谱

公开可查的：BTC、ETH、稳定币。默认隐藏的：只有 Monero。Zcash 看你如何选用。

| 币种 | 账户 | 金额 | 图谱 | 合规风险 |
|---|---|---|---|---|
| 比特币（BTC） | 公开 | 公开 | 可重建 | 低 |
| 以太坊（ETH） | 公开 | 公开 | 可重建 | 低 |
| 稳定币（USDT、USDC、DAI） | 公开 | 公开 | 可重建 | 中（发行方可冻结） |
| Zcash 透明池（t-addr） | 公开 | 公开 | 可重建 | 低 |
| Zcash 屏蔽池（z-addr） | 隐藏 | 隐藏 | 屏蔽池内不可见 | 中至高 |
| Monero（XMR） | 隐藏 | 隐藏 | 诱饵混淆 | 中至高 |

「合规风险」一栏反映个人用户在主流司法管辖下的可能阻力，主要表现在交易所是否愿意处理、银行是否愿意对接。实际责任请对照所在地法规。

## 监控者实际看得到什么

刚才那张表的栏位是如何得出的？看一条公开链时，外界看得见的东西落在四个维度：

- **账户**：谁拥有哪个地址。比特币、以太坊、稳定币公开可查，Monero 用 stealth address 隐匿，Zcash 屏蔽交易连地址都看不到。
- **金额**：这笔交易转了多少。比特币与多数链公开，Monero 用 RingCT 隐藏，Zcash 屏蔽交易完全不可见。
- **图谱**：A 跟 B 之间的转账路径。比特币可重建完整图谱，以太坊类似，Monero 用环签名制造诱饵，Zcash 屏蔽池内部不可见。
- **Metadata**：交易由哪个 IP、哪个钱包客户端、什么时间送出。所有链都依赖 P2P 网络层的隐私（搭配 Tor、Dandelion++）。

四个维度的内部机制与链上分析的能与不能，在 [零知识身份验证与支付](https://anoni.net/zh-cn/articles/zk-identity-payments/){target="_blank"} 有完整讨论。这页只用四个维度当作后续比较的尺。

## 对应你的情境

以下三种情境常有人建议使用加密货币，多数时候有更简便的做法。

### 个人小额订阅（每月几美元）

订阅记录本身就可能透露你关心的议题，但每月几美元的订阅，不值得承担学习钱包与保管私钥的成本。先确认内容有没有免费的版本，或对方是否接受可以用现金购买的礼物卡。

### 组织跨境收款

组织收款的管道选择、多重签署与税务，见社区首页的[倡议组织的匿名捐款管道](https://anoni.net/zh-cn/join/payments-research/nonprofit-donation/){target="_blank"}。

### 紧急资金调度（家暴幸存者准备离开）

先准备现金，并跟社工讨论存放的地方与时机，见 [家暴受害者的数字准备](../scenarios/domestic-violence.md)。不建议用加密货币处理，因为设备可能被对方查看，助记词被找到时资金会全部被转走，价格波动也可能让准备好的钱变少。

## 比特币与以太坊：所有人都查得到

比特币与以太坊的链是公开账本。只要取得地址，任何人都能查到收发记录、余额、与哪些地址互动过。隐私落在地址层而非身份层：地址本身没有名字，只要在某个 KYC 交易所提领过、留下 IP、寄送给已标记过的地址，链上分析公司（Chainalysis、TRM Labs）就能把属于同一个实体的地址分群（clustering）。

取得管道对可追溯性的影响很大：

- **KYC 交易所**：Coinbase、Binance、Kraken 这类大型中心化交易所要求实名注册。从交易所提到自管地址的那一笔，会把链上身份跟法定身份绑起来。
- **去中心化交易所（DEX）**：Uniswap、Curve 等链上交易协议不要求 KYC，但你跟它互动的地址仍公开可查，图谱上看得到。
- **点对点（P2P）**：跟个人直接交易，链上的收发记录一样公开可查。

实务上，比特币与以太坊在四个维度中只有 Metadata 可以靠 Tor 改善，账户、金额、图谱三层都是设计上公开的。要在 BTC 或 ETH 上获得更多隐私，多半要靠协议外的混淆机制。

## CoinJoin 与 mixers：为什么社区不再主推 { #CoinJoin-与-mixers为什么社群不再主推 }

CoinJoin 是比特币早期的隐私强化路线：多名用户把交易合并成一笔，外界无法分辨哪个输入对应哪个输出。代表性实现有 Wasabi Wallet、Samourai Wallet 的 Whirlpool 服务，以及在以太坊上的 Tornado Cash。

Tornado Cash 曾被美国 OFAC 制裁，Samourai Wallet 的共同创办人在 2025 年被判刑，Wasabi Wallet 也停止了 CoinJoin 协调服务。技术本身没有犯罪化，运营混币协调服务与处理混币输出则在多数司法管辖会引发合规关切，社区因此不再把这条路线列为推荐工具（执法案例的时序见社区首页的[倡议组织的匿名捐款管道](https://anoni.net/zh-cn/join/payments-research/nonprofit-donation/#混币服务的执法案例){target="_blank"}）。

## 稳定币：方便，但会被冻结

稳定币是法币连动的链上资产，便于跨境支付与保值。隐私特性继承所在链，并带来币种特有的反隐私风险：发行方的冻结权。

- **USDT（Tether）、USDC（Circle）**：中心化发行，发行方持续维护黑名单地址，可单方面冻结指定地址的余额。历史上已对 OFAC 制裁、黑客地址、执法请求多次执行冻结。
- **DAI（MakerDAO 出身）**：曾以「去中心化、无冻结」为设计目标。其抵押品中的 USDC 比例上升后，间接受 Circle 政策影响。
- **算法稳定币**：Terra/Luna 在 2022 年崩盘后，主流支付情境的成功案例有限。

从匿名支付角度看，稳定币的价值来自跨境流动性与低波动。隐私则跟所在的链一样，全部公开。

## Monero 默认隐藏的交易信息 {#monero}

Monero 把账户、金额、图谱这三个维度的隐藏内建成默认行为。stealth address、ring signatures、RingCT 三个机制叠加，链上看不到 Alice 与 Bob 的概念，只看到「某个一次性地址收到一笔隐藏金额，由 16 个可能寄件人之一送出」。原理细节见 [零知识身份验证与支付](https://anoni.net/zh-cn/articles/zk-identity-payments/){target="_blank"}。

在多数司法管辖，个人持有与点对点交易未受明文禁止，但多家国际交易所在 2022 到 2024 年间陆续下架 Monero。买卖与保管的门槛都高，一般读者的小额支付与捐款用不到。

## Zcash：可选隐私，弱在使用率 {#zcash}

Zcash 的屏蔽交易（shielded transaction）走 zk-SNARKs 路线，链上看不到金额、寄件人、收件人。Zcash 同时保留「透明池」（t-addr，跟比特币一样公开）给合规情境用，用户可以选择要不要走屏蔽。

**真实弱点历来落在使用率**：屏蔽池的活跃用户长期远少于透明池（2024 年以前屏蔽供应量不到一成），匿名集（anonymity set）偏小、分析难度没有设计上那么高。不过屏蔽池使用率自 2025 年起明显成长，实际匿名集大小持续变化，要评估时建议查最新链上数据。Halo 2 升级后完全去除可信设定的需要，是密码学工程的重大进展。

## 谁持有私钥：托管 vs 自管

不论币种，托管与自管的差别都是同一个决策：谁持有私钥。

- **托管钱包**：交易所账户（Binance、Coinbase）、第三方托管服务。优点是备份不会遗失、客服可协助。缺点是需要 KYC、可被冻结、存在交易所倒闭与内部盗用风险（FTX 是近年代表性事件）。
- **自管钱包**：私钥由用户持有。优点是不依赖第三方、不用 KYC、不可被冻结。缺点是私钥遗失等于资金消失，责任全在自己。

硬件钱包（Ledger、Trezor、Coldcard、SeedSigner）是自管的进阶选项：私钥存在装置内，签署时不离开硬件。Ledger 在 2023 年的 Recover 服务争议引发信任问题后，部分用户转向开源的 Coldcard 或 SeedSigner。

## 多重签署（multisig） {#multisig}

多重签署把单一私钥拆成多把钥匙，需要其中 N 把同意才能动用资金，主要用在组织的权责分离（各币种的支持度与常见问题见社区首页的[倡议组织的匿名捐款管道](https://anoni.net/zh-cn/join/payments-research/nonprofit-donation/#多重签署){target="_blank"}）。

## 法规与在地

各地对隐私币的监理正在收紧，台湾 VASP 法施行后本地交易所对 Monero 与 Zcash 屏蔽交易的支持可能更少，香港的持牌平台实务上已经无法交易隐私币（法规与香港的对照见社区首页的[台湾 VASP 法 2026](https://anoni.net/zh-cn/join/payments-research/vasp/#隐私币的处境与香港的对照){target="_blank"}）。

## :material-chat-question: 一同了解

<div class="grid cards" markdown>

- [:material-cash-multiple: 为什么匿名支付重要](../basics/payments-anonymity.md)
- [:material-shield-key-outline: 零知识身份验证与支付](https://anoni.net/zh-cn/articles/zk-identity-payments/){target="_blank"}
- [:material-handshake-outline: 倡议组织的匿名捐款](https://anoni.net/zh-cn/join/payments-research/nonprofit-donation/){target="_blank"}

</div>

## :fontawesome-solid-diagram-project: 下一步可参与的项目

<div class="grid cards" markdown>

- [:material-folder-search-outline: 匿名支付研究专题](https://anoni.net/zh-cn/join/payments-research/){target="_blank"}
- [:material-scale-balance: 台湾 VASP 法 2026](https://anoni.net/zh-cn/join/payments-research/vasp/){target="_blank"}

</div>
