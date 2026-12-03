---
title: Arti 更新日志
description: Arti（Tor Project 以 Rust 开发的新一代 Tor 实现）各版本更新的中文重点整理，方便华语读者掌握 RPC、relay 开发、配置系统等关键进展。
icon: material/code-tags
digest:
  name: Arti
  devices: [relay]
---

# :material-code-tags: Arti 更新日志

Arti 是 [Tor Project](../tools/what-is-tor.md) 以 Rust 开发的新一代 Tor 实现。本页从上游 release notes 条列摘译，新版本永远在最上面。

## c-tor 移植到 Rust 的进度

Arti 是 Tor Project 从 2021 年开始的计划，把原本用 C 写成的 Tor（社区惯称 c-tor）整套以 Rust 重写，换取更好的内存安全、模块化架构与可嵌入性。开发顺序先把客户端补到足以取代 c-tor，再往中继端推进。下表依据官方 [CHANGELOG](https://gitlab.torproject.org/tpo/core/arti/-/blob/main/CHANGELOG.md){target="_blank"} 与 release notes 整理，状态以实际发布的功能为准，最后核对于 2026 年 12 月 3 日。

| 功能领域 | 进度 | 完成 / 进行的版本 |
|---|---|---|
| 客户端核心（SOCKS 代理、`arti-client` 嵌入库） | ✅ 已完成，宣告 stable | 1.0.0（2022-09） |
| DNS 代理 | ✅ 已完成 | 1.0.0（2022-09） |
| 抗审查：网桥与 pluggable transports（obfs4、Snowflake、WebTunnel） | ✅ 已完成 | 1.1.0（2022-11） |
| 连接 onion 服务（客户端） | ✅ 已完成，1.3.0 起默认允许连接 `.onion` 网址 | 1.1.6（2023-06）完成核心、1.3.0（2024-10）默认启用 |
| 架设 onion 服务（服务端，含 vanguards 与限制性发现） | ✅ 已完成 | 1.2.0（2024-03）起可以架设，1.2.2 补上 vanguards，限制性发现在 1.7.0（2025-10）脱离实验阶段 |
| RPC 控制接口（取代 c-tor 的 control port） | ✅ 已完成，转 stable | 1.4.2（2025-03） |
| HTTP CONNECT 代理 | ✅ 已完成，转 stable | 2.2.0（2026-03） |
| 流量控制与拥塞控制 | ✅ 2.6.0 起永远启用，`flowctl-cc` 这个开关已移除 | 2.4.0 转 stable、2.5.0 默认启用、2.6.0（2026-09）永远启用 |
| Counter Galois Onion 加密（CGO） | ✅ 2.6.0 起永远启用 | 2.5.0 转 stable、2.6.0（2026-09）永远启用 |
| 嵌入非 Rust 语言（C FFI） | 🟡 RPC client 已有 C 友好接口，完整 FFI 规划中 | 进行中 |
| 中继（relay） | 🟡 开发中，官方明说不要拿去接公开网络。2.9.0 起测试网络上可以转发流量 | 2.0.0（2026-02）到 2.9.0 持续推进 |
| 目录权威（directory authority） | 🟡 开发中，2.9.0 起可以从投票算出共识 | 2.0.0（2026-02）到 2.9.0 持续推进 |
| control-port 协议兼容 | ⬜ 不另行实现，改以 RPC 取代 | — |

图例：✅ 已完成　🟡 开发中　⬜ 不实现

上游 README 的现况一节里写 Arti 已经是功能完整的 Tor 客户端，支持所有相关的安全功能，适合一般用途。客户端能当 SOCKS 代理、连接与架设 onion 服务、走网桥与 pluggable transports。README 也写明目前的工作重心是中继与目录权威的支持。2.9.0 的中继程序已经可以在测试网络里转发流量（上游用 chutney 测试，这是 Tor Project 在本机架起整个测试网络的工具），但还不会向主网络的目录权威发布自己，要在公开 Tor 网络上架设中继仍然只能用 c-tor。c-tor 的 control port 在 Arti 改以 RPC 接口取代，设计取向不同。

## 中继端做到哪里

2.6.0 随版附上一份 [`README_relay.md`](https://gitlab.torproject.org/tpo/core/arti/-/blob/main/README_relay.md){target="_blank"}，把中继与目录权威要做的事列成清单并标出完成状态。这是目前最接近官方路线图的东西，开头第一句就是不要在公开 Tor 网络上运行 `arti-relay`。清单最后一次修改是 2026 年 10 月 20 日，勾掉两项 DNS 相关的项目，随 2.8.0 发布，2.9.0 与之后的 main 分支都没有再动。

依 12 月 3 日 main 分支上的清单，各区块的完成度（只算最细的项目，不算分组标题）：

| 区块 | 已完成 | 待办 |
|---|---|---|
| 基本运作（通道、电路、CREATE2、EXTEND2、ORPort） | 9 | 8 |
| 出口支持（DNS、BEGIN、RESOLVE、timeless 侧信道防护、出口策略） | 2 | 4 |
| 目录缓存（向目录权威获取文档、响应客户端请求、清除过期文档） | 0 | 11 |
| 自我检测（ORPort 可达性、带宽、DNS） | 0 | 3 |
| onion 服务支持（HsDir、引介、会合） | 0 | 3 |
| 安全功能（离线身份密钥、Maybenot 填充、内存与 socket 层 DoS 防御） | 0 | 4 |
| 性能功能（缓冲区调校、电路调度、KIST、把运算移到工作线程、conflux） | 0 | 5 |
| 目录权威（收集网络数据、生成投票、生成与签署共识、排程、集成） | 0 | 21 |

已完成的九项集中在最底层：接受连入通道、双向通道认证、处理与递送 relay cell、CREATE2 与 CREATE\_FAST、EXTEND2、监听 ORPort。出口支持勾掉的两项是基本的 DNS 支持与处理 RESOLVE 请求。清单开头仍留着「2026 年 8 月 11 日之后团队还没回头勾选」的注记，实际进度比表上更前面。下表列出清单上仍是待办、CHANGELOG 已经写了相关实现的部分。上游多半把这些标成初步实现（initial、preliminary）或后端程序，不代表清单的项目已经完成。

| 清单上的待办 | CHANGELOG 列出的相关实现 |
|---|---|
| 发布 router descriptor | 2.8.0 支持编码与发布 router descriptor，2.9.0 起暂时不会发布到主网络的目录权威 |
| 整体带宽上限 | 2.8.0 实现中继通道的全局带宽限速 |
| DNS 缓存 | 2.8.0 为中继的 DNS 解析器加上缓存 |
| 处理 BEGIN 请求 | 2.9.0 初步处理 BEGIN cell、递送出口流量与数据流 |
| 目录缓存：向目录权威获取文档 | 2.8.0 的 `tor-dirserver` 可以 bootstrap（初次下载建立缓存）router descriptor 与 microdescriptor，2.9.0 加上作为目录镜像的初步后端 |
| 目录权威：生成与签署共识 | 2.8.0 逐项实现共识各字段的计算，2.9.0 可以从一组投票算出共识，也有为投票或共识生成签名的后端程序 |

目录权威这边另有一份 [`authority-plugin.md`](https://gitlab.torproject.org/tpo/core/arti/-/blob/main/crates/arti-dirauth/authority-plugin.md){target="_blank"}，规划一个给 c-tor 目录权威调用的插件程序，用 Rust 计算 microdescriptor 与共识，对应清单「集成」区块的 C Tor plugin。Arti 自己当目录权威时不经过这个插件。

2.9.0 之后，12 月 2 日的 main 分支又合并了几项中继端的修改，包括处理通道层的填充协商（PADDING\_NEGOTIATE）与连入通道握手的超时，这些还没随正式版发布。要追精确状态得看 [issue tracker](https://gitlab.torproject.org/tpo/core/arti/-/issues/){target="_blank"}。

## Arti 2.9.0

> 2026-12-01 · [上游公告](https://blog.torproject.org/arti_2_9_0_released/){target="_blank"} · [CHANGELOG](https://gitlab.torproject.org/tpo/core/arti/-/blob/main/CHANGELOG.md){target="_blank"}

- 修复了三个安全问题，公告写的是一个中等严重度、两个低严重度。上游建议 `arti` 与 `arti-client` 的用户尽快升级，没有提到已被实际利用。
- 中等的那一项（TROVE-2026-078，TROVE 是 Tor Project 自己的安全问题编号）在椭圆曲线运算软件包 `curve25519-dalek`。TROVE 清单写明只有用非默认的 CPU 目标选项编译（例如启用 AVX512）时，curve25519 的运算才会出错。问题从 2.8.0 开始，这一版升级依赖包修复（RUSTSEC-2026-0620，RUSTSEC 是 Rust 软件包的安全通报编号）。
- 另外两项，一项是 Windows 上的进程加固（hardening，防止其他程序附加调试、读取 Arti 内存的保护）一直没有生效，问题从 1.0.0 就存在，这一版升级 `secmem-proc` 修复（TROVE-2026-077，TROVE 清单标 Low）。另一项（TROVE-2026-073）是目录管理组件处理共识文档（consensus，列出整个 Tor 网络有哪些中继的文档）的有效时间时，可能 panic（程序直接终止）。TROVE 清单上 073 标的是 Medium，跟公告「两个低严重度」的说法对不上，内容仍是保留状态，细节还没公开。
- 内置的目录权威列表移除 bastet，CHANGELOG 写的原因是可能遭到入侵，改由新的 sekhmet 递补。maatuska 的地址与备用目录列表也一并更新。c-tor 在 11 月 13 日的 0.4.9.17 已经移除 bastet（见 [tor daemon 更新日志](./tor-daemon.md)）。截至 12 月 2 日，加上 sekhmet 的修改还在 c-tor 的开发分支，没有随正式版发布。
- 中继端进展：开始处理 BEGIN 信元（客户端要求出口打开连接的消息）、递送出口流量与数据流，CHANGELOG 写明测试网络上已经可以转发流量。中继会发布配置的带宽权重、公布在线时间，也有了作为目录镜像的初步后端。测试用的选项在主网络上一律禁止，目前也不会向主网络的目录权威发布 router descriptor。
- 目录权威端进展：可以从一组投票（各目录权威对网络上有哪些中继、各带什么标志各自提出的列表）算出共识，包括 microdescriptor 摘要、版本、地址与能力字段，以及共享随机值。带宽权重的计算有初步支持，也能为投票或共识生成签名。
- onion 服务的修正：重放记录过期就删除，避免占用过多内存。另修一个工作量证明（proof-of-work，onion 服务被大量连接时要求客户端先解题的防护）排队的小错误，低工作量的请求可能被工作量更低的请求排挤。
- 其他变更：RPC 新增查询 IP 地理位置的方法，下载目录文档的超时延长，避免连接太早被切断。`arti-client` 不再支持读取旧式的中继家族列表，目录权威已经不再生成这种列表。`tor-cell` 的 Begin API 有变动，通过 `TorClient` 自行实现 onion 服务的开发者要跟着调整。
- `README_relay.md` 这一版没有更新，清单与 CHANGELOG 的对照见上面「中继端做到哪里」。

## Arti 2.8.0

> 2026-11-03 · [上游公告](https://blog.torproject.org/arti_2_8_0_released/){target="_blank"} · [CHANGELOG](https://gitlab.torproject.org/tpo/core/arti/-/blob/main/CHANGELOG.md){target="_blank"}

- 修复了两个带 TROVE 编号的低严重度问题，另外升级依赖包，处理一大批 RUSTSEC（Rust 软件包的安全通报编号）。上游建议 `arti` 与 `arti-client` 的用户尽快升级，架设 onion 服务的人尤其要升。上游没有提到已被实际利用。
- TROVE-2026-069 影响开了工作量证明（proof-of-work，onion 服务被大量连接时要求客户端先解题的防护）的 onion 服务，某些情况下会过于频繁地上传描述符，非 release 构建则会 panic（程序直接终止）。TROVE-2026-070 是网桥配置的 ID 互相冲突时，Arti 可能进入不一致的状态而 panic，收到一连串没有强制密钥 ID 绑定的冲突共识也会触发。
- 依赖包的升级涵盖 14 个 RUSTSEC，都跟非常数时间的运算有关（执行时间随数据而变，有机会被拿来推测机密），webpki 系列的根证书与证书验证软件包也一并更新。`rustls` 升到 0.23.64，另外对应 4 个 RUSTSEC。
- onion 服务的修正：手动从密钥库删掉身份密钥之后，服务原本会继续用旧身份发布描述符，直到盲化密钥与描述符签名密钥过期。hs_ntor 握手另外加上纵深防御的检查。为了追查 Arti 的描述符编码或 c-tor 的 HSDir 实现可能有的错误，暂时加上把被拒绝的描述符存到硬盘的功能。
- 中继端进展：中继 DNS 解析器有了配置选项与缓存，可以设置昵称与联系信息，支持编码与发布 router descriptor（中继对外公布自身信息的描述符），中继通道加上全局带宽限速，`tor-dirserver` 可以 bootstrap router descriptor 与 microdescriptor。
- 目录权威端进展：「从投票生成共识」的计算接上顶层流程，标志、权威区段、前言的网络参数与软件版本、建议与必要的协议版本都已实现，页脚有初步支持，也能计算投票延迟。
- `arti` 的 `secmem-proc` feature 改为弃用，由 `harden` 取代。`arti-client` 移除上游已弃用的 `accel-sha1-asm` feature，备用目录列表同步更新。
- `README_relay.md` 这一版有更新。

## Arti 2.7.0

> 2026-10-01 · [上游公告](https://blog.torproject.org/arti_2_7_0_released/){target="_blank"} · [CHANGELOG](https://gitlab.torproject.org/tpo/core/arti/-/blob/main/CHANGELOG.md){target="_blank"}

- 一次修复了 12 个安全问题，High 1 个、Medium 5 个、Low 6 个，影响 `arti`、`arti-client`、`arti-ureq` 等软件包。上游建议这三者的用户尽快升级，架设 onion 服务的人尤其要升。上游没有提到已被实际利用。
- High 那一项在 half-stream（一端已经关闭、另一端可能还在发送数据的流）的处理，可以被用来耗尽内存，也能形成上游所称的 dropped cells 侧信道攻击（TROVE-2026-047）。
- Medium 五项多数跟目录数据有关。解析与解压共识文档（consensus，列出整个 Tor 网络有哪些中继的文档）与它的差异文件时，可能占用过多内存（TROVE-2026-028、029）。解析器比目录权威严格，会读不了共识（TROVE-2026-048）。目录镜像可以让 Arti 一直等不到 HTTP 头，更新不了共识与描述符（TROVE-2026-046）。另一项在 RESOLVED 响应里过滤掉内部地址（TROVE-2026-044）。
- 上游把安全策略移进 repo 并更新内容，写明不为 Arti 的安全问题申请 CVE 编号，这一点列在给打包者的通知里。策略另外写明 TROVE 只发给 `arti` 这类稳定的产物，RUSTSEC 只发给 High 以上的问题，Medium 以下只记在 issue tracker。
- 最低支持的 Rust 版本提高到 1.92。RPC 新增读取与修改配置的功能。
- 中继端进展：启用以 `DirMgr` 为基础的临时目录服务器后端，中继电路可以收发流层级的 SENDME（流量控制用的确认消息），中继 DNS 解析器有了初步实现（目前处理 RESOLVE），另外为之后的带宽限速加上带宽池工具。
- 目录权威端进展：为「从投票生成共识」的算法打基础，目录服务器可以把共识写进数据库。
- 客户端这一侧放宽 pathbias-lite（检测电路异常失败、怀疑入口守卫有问题的机制）触发守卫限制的阈值，备用中继列表更新到 9 月 8 日生成的版本。
- `README_relay.md` 这一版没有更新。

## Arti 2.6.0

> 2026-09-01 · [CHANGELOG](https://gitlab.torproject.org/tpo/core/arti/-/blob/main/CHANGELOG.md){target="_blank"}

- 拥塞控制与 Counter Galois Onion 加密（CGO）改为永远启用，`flowctl-cc` 与 `counter-galois-onion` 两个 cargo feature 开关一并移除。用 `arti-client` 或 `tor-proto` 的项目升上来时要拿掉那两个开关。
- 中继端进展：支持 `ntor-v3` 的 CREATE2 握手、不再把认不得的电路 ID 当成通道协议违规、收到 DESTROY 的通道不再回送 DESTROY，另有中继 DNS 解析器与缓存的初步设计。
- 目录权威端进展：可以计算 microdescriptor、初步支持 Extra Info 文档、`DirMgr` 暂时可以当 `DirServer` 的后端。
- 随版附上 `README_relay.md`，列出中继与目录权威还要做哪些事，见上面的「中继端做到哪里」。
- 上游没有提到已被实际利用。这一版没有列出安全修补。

## Arti 2.5.1

> 2026-08-03 · [官方 CHANGELOG](https://gitlab.torproject.org/tpo/core/arti/-/blob/main/CHANGELOG.md){target="_blank"}

- 修补一个影响性能的重要错误：`XON` 消息原本把「每秒字节」误判为「每秒位」，导致允许传输的数据量少了 8 倍，现已修正。
- Onion 服务新增可配置连到 `AF_UNIX` 地址。
- 客户端与 onion 服务之间，在启用实验性 feature（`hsc-negotiate-extensions`、`hss-negotiate-extensions`）时，可协商拥塞控制与 Counter Galois Onion（CGO）加密。
- 持续往「Arti 作为 Tor 中继」开发，新增验证与处理传入中继消息的基础设施。

## Arti 2.5.0

> 2026-06-30 · [上游公告](https://blog.torproject.org/arti_2_5_0_released/){target="_blank"}

- Counter Galois Onion（CGO）加密正式列为稳定（启用 `counter-galois-onion` feature 或 `full`）、拥塞控制（`flowctl-cc`）改为默认启用、持续推进 relay 与 directory authority 开发（新增 router descriptor、microdescriptor 与 consensus 编解码）、MSRV 提升至 Rust 1.91。
- 修补两个中危拒绝服务（DoS）漏洞：TROVE-2026-24（恶意目录镜像可触发 `tor-netdoc` parser crash，最终停掉 `tor-dirmgr` 任务）、TROVE-2026-27（低效算法可被利用拖垮 CPU），两者皆未发现实际被利用。

## Arti 2.4.0

> 2026-06-01 · [上游公告](https://blog.torproject.org/arti_2_4_0_released/){target="_blank"}

- 持续推进「Arti 作为 Tor 中继」与「Arti 作为 directory authority」开发、修补多个影响 onion 服务客户端连接的错误、流量控制与拥塞控制（flowctl-cc）正式列为稳定、`arti-client` 的 `TorClient` API 出现多项破坏性变更。

## Arti 2.2.0

> 2026-03-31 · [上游公告](https://blog.torproject.org/arti_2_2_0_released/){target="_blank"}

- HTTP CONNECT 纳入完整构建并默认启用、RPC 管理能力增强、持续推进 relay 开发朝「Arti 可作为 Tor 中继」迈进。
- 安全修补：一个低危问题。嵌入 arti 的应用程序如果也用了 `weak-table` 且开启 `ahash`，在没有硬件 AES 支持的机器上，抗拒绝服务的能力会变差（TROVE-2026-005）。

## Arti 2.1.0

> 2026-03-03 · [上游公告](https://blog.torproject.org/arti_2_1_0_released/){target="_blank"}

- 中继支持的内部建设、配置系统改用 `derive-deftly` 架构降低新增配置类型成本、RPC 接口持续打磨、MSRV 提升至 Rust 1.89.0。
- 安全修补三项，都是依赖包升级：`bytes` 升到 0.11.1，避开 `BytesMut::reserve()` 整数溢出造成的未定义行为（TROVE-2026-001、RUSTSEC-2026-0007）。`keccak` 升到 0.1.6，避开 ARMv8 汇编错误可能造成的未定义行为。`time` 升到 0.3.47，清掉 RUSTSEC-2026-0009 的审计警告。

## Arti 1.4.1

> 2025-03-03 · [上游公告](https://blog.torproject.org/arti_1_4_1_released/){target="_blank"} · [CHANGELOG](https://gitlab.torproject.org/tpo/core/arti/-/blob/main/CHANGELOG.md#arti-141--3-march-2025){target="_blank"}

- 客户端实现 Family IDs（又称 Happy Families，见[提案 321](https://spec.torproject.org/proposals/321-happy-families.html){target="_blank"}），各处全面采用之后，可以节省中继运营者的时间与带宽。
- 开始为完整实现 Conflux（见[提案 329](https://spec.torproject.org/proposals/329-traffic-splitting.html){target="_blank"}）打基础，Conflux 把流量分散到多条路径传送，用来改善性能。

!!! info "更早的 Arti 版本"

    Arti 2.3.0 的完整摘要目前仅在 [正体中文版](https://anoni.net/docs/changelog/arti/){target="_blank"} 提供，简体中文版会随社区翻译滚动补上。
