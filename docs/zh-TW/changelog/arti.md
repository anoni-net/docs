---
title: Arti 更新日誌
description: Arti（Tor Project 以 Rust 開發的新一代 Tor 實作）各版本更新的中文重點整理，方便台灣與華語讀者掌握 RPC、relay 開發、設定系統等關鍵進展。
icon: material/code-tags
digest:
  name: Arti
  devices: [relay]
---

# :material-code-tags: Arti 更新日誌

Arti 是 [Tor Project](../tools/what-is-tor.md) 以 Rust 開發的新一代 Tor 實作。本頁從上游 release notes 條列摘譯，新版本永遠在最上面。

## c-tor 移植到 Rust 的進度

Arti 是 Tor Project 從 2021 年開始的計畫，把原本用 C 寫成的 Tor（社群慣稱 c-tor）整套以 Rust 重寫，換取更好的記憶體安全、模組化架構與可嵌入性。開發順序先把用戶端補到足以取代 c-tor，再往中繼端推進。下表依官方 [CHANGELOG](https://gitlab.torproject.org/tpo/core/arti/-/blob/main/CHANGELOG.md){target="_blank"} 與 release notes 整理，狀態以實際釋出的功能為準，最後核對於 2026 年 12 月 3 日。

| 功能領域 | 進度 | 完成 / 進行的版本 |
|---|---|---|
| 用戶端核心（SOCKS 代理、`arti-client` 嵌入函式庫） | ✅ 已完成，宣告 stable | 1.0.0（2022-09） |
| DNS 代理 | ✅ 已完成 | 1.0.0（2022-09） |
| 抗審查：橋接與 pluggable transports（obfs4、Snowflake、WebTunnel） | ✅ 已完成 | 1.1.0（2022-11） |
| 連線 onion 服務（用戶端） | ✅ 已完成，1.3.0 起預設允許連線 `.onion` 網址 | 1.1.6（2023-06）完成核心、1.3.0（2024-10）預設啟用 |
| 架設 onion 服務（服務端，含 vanguards 與限制性探索） | ✅ 已完成 | 1.2.0（2024-03）起可以架設，1.2.2 補上 vanguards，限制性探索在 1.7.0（2025-10）脫離實驗階段 |
| RPC 控制介面（取代 c-tor 的 control port） | ✅ 已完成，轉 stable | 1.4.2（2025-03） |
| HTTP CONNECT 代理 | ✅ 已完成，轉 stable | 2.2.0（2026-03） |
| 流量控制與壅塞控制 | ✅ 2.6.0 起永遠啟用，`flowctl-cc` 這個開關已移除 | 2.4.0 轉 stable、2.5.0 預設啟用、2.6.0（2026-09）永遠啟用 |
| Counter Galois Onion 加密（CGO） | ✅ 2.6.0 起永遠啟用 | 2.5.0 轉 stable、2.6.0（2026-09）永遠啟用 |
| 嵌入非 Rust 語言（C FFI） | 🟡 RPC client 已有 C 友善介面，完整 FFI 規畫中 | 進行中 |
| 中繼（relay） | 🟡 開發中，官方明說不要拿去接公開網路。2.9.0 起測試網路上可以轉送流量 | 2.0.0（2026-02）到 2.9.0 持續推進 |
| 目錄權威（directory authority） | 🟡 開發中，2.9.0 起可以從投票算出共識 | 2.0.0（2026-02）到 2.9.0 持續推進 |
| control-port 協定相容 | ⬜ 不另實作，改以 RPC 取代 | — |

圖例：✅ 已完成　🟡 開發中　⬜ 不實作

上游 README 的現況一節裡寫 Arti 已經是功能完整的 Tor 用戶端，支援所有相關的安全功能，適合一般用途。用戶端能當 SOCKS 代理、連線與架設 onion 服務、走橋接與 pluggable transports。README 也寫明目前的工作重心是中繼與目錄權威的支援。2.9.0 的中繼程式已經可以在測試網路裡轉送流量（上游用 chutney 測試，這是 Tor Project 在本機架起整個測試網路的工具），但還不會向主網路的目錄權威發布自己，要在公開 Tor 網路上架設中繼仍然只能用 c-tor。c-tor 的 control port 在 Arti 改以 RPC 介面取代，設計取向不同。

## 中繼端做到哪裡

2.6.0 隨版附上一份 [`README_relay.md`](https://gitlab.torproject.org/tpo/core/arti/-/blob/main/README_relay.md){target="_blank"}，把中繼與目錄權威要做的事列成清單並標出完成狀態。這是目前最接近官方路線圖的東西，開頭第一句就是不要在公開 Tor 網路上執行 `arti-relay`。清單最後一次修改是 2026 年 10 月 20 日，勾掉兩項 DNS 相關的項目，隨 2.8.0 發布，2.9.0 與之後的 main 分支都沒有再動。

依 12 月 3 日 main 分支上的清單，各區塊的完成度（只算最細的項目，不算分組標題）：

| 區塊 | 已完成 | 待辦 |
|---|---|---|
| 基本運作（通道、電路、CREATE2、EXTEND2、ORPort） | 9 | 8 |
| 出口支援（DNS、BEGIN、RESOLVE、timeless 旁通道防護、離開政策） | 2 | 4 |
| 目錄快取（向目錄權威取得文件、回應用戶端請求、清除過期文件） | 0 | 11 |
| 自我檢測（ORPort 可達性、頻寬、DNS） | 0 | 3 |
| onion 服務支援（HsDir、引介、會合） | 0 | 3 |
| 安全功能（離線身分金鑰、Maybenot 填充、記憶體與 socket 層 DoS 防禦） | 0 | 4 |
| 效能功能（緩衝區調校、電路排程、KIST、把運算移到工作執行緒、conflux） | 0 | 5 |
| 目錄權威（蒐集網路資料、產生投票、產生與簽署共識、排程、整合） | 0 | 21 |

已完成的九項集中在最底層：接受連入通道、雙向通道認證、處理與遞送 relay cell、CREATE2 與 CREATE\_FAST、EXTEND2、監聽 ORPort。出口支援勾掉的兩項是基本的 DNS 支援與處理 RESOLVE 請求。清單開頭仍留著「2026 年 8 月 11 日之後團隊還沒回頭勾選」的註記，實際進度比表上更前面。下表列出清單上仍是待辦、CHANGELOG 已經寫了相關實作的部分。上游多半把這些標成初步實作（initial、preliminary）或後端程式，不代表清單的項目已經完成。

| 清單上的待辦 | CHANGELOG 列出的相關實作 |
|---|---|
| 發布 router descriptor | 2.8.0 支援編碼與發布 router descriptor，2.9.0 起暫時不會發布到主網路的目錄權威 |
| 整體頻寬上限 | 2.8.0 實作中繼通道的全域頻寬限速 |
| DNS 快取 | 2.8.0 替中繼的 DNS 解析器加上快取 |
| 處理 BEGIN 請求 | 2.9.0 初步處理 BEGIN cell、遞送出口流量與資料串流 |
| 目錄快取：向目錄權威取得文件 | 2.8.0 的 `tor-dirserver` 可以 bootstrap（初次下載建立快取）router descriptor 與 microdescriptor，2.9.0 加上作為目錄鏡像的初步後端 |
| 目錄權威：產生與簽署共識 | 2.8.0 逐項實作共識各欄位的計算，2.9.0 可以從一組投票算出共識，也有替投票或共識產生簽章的後端程式 |

目錄權威這邊另有一份 [`authority-plugin.md`](https://gitlab.torproject.org/tpo/core/arti/-/blob/main/crates/arti-dirauth/authority-plugin.md){target="_blank"}，規畫一支給 c-tor 目錄權威呼叫的外掛程式，用 Rust 計算 microdescriptor 與共識，對應清單「整合」區塊的 C Tor plugin。Arti 自己當目錄權威時不經過這支外掛。

2.9.0 之後，12 月 2 日的 main 分支又合併了幾項中繼端的修改，包括處理通道層的填充協商（PADDING\_NEGOTIATE）與連入通道握手的逾時，這些還沒隨正式版發布。要追精確狀態得看 [issue tracker](https://gitlab.torproject.org/tpo/core/arti/-/issues/){target="_blank"}。

## Arti 2.9.0

> 2026-12-01 · [上游公告](https://blog.torproject.org/arti_2_9_0_released/){target="_blank"} · [CHANGELOG](https://gitlab.torproject.org/tpo/core/arti/-/blob/main/CHANGELOG.md){target="_blank"}

- 修了三個安全問題，公告寫的是一個中等嚴重度、兩個低嚴重度。上游建議 `arti` 與 `arti-client` 的使用者儘快升級，沒有提到已被實際利用。
- 中等的那一項（TROVE-2026-078，TROVE 是 Tor Project 自己的安全問題編號）在橢圓曲線運算套件 `curve25519-dalek`。TROVE 清單寫明只有用非預設的 CPU 目標選項編譯（例如啟用 AVX512）時，curve25519 的運算才會出錯。問題從 2.8.0 開始，這一版升級相依套件修掉（RUSTSEC-2026-0620，RUSTSEC 是 Rust 套件的安全通報編號）。
- 另外兩項，一項是 Windows 上的程序強化（hardening，防止其他程式附加偵錯、讀取 Arti 記憶體的保護）一直沒有生效，問題從 1.0.0 就存在，這一版升級 `secmem-proc` 修掉（TROVE-2026-077，TROVE 清單標 Low）。另一項（TROVE-2026-073）是目錄管理元件處理共識文件（consensus，列出整個 Tor 網路有哪些中繼的文件）的有效時間時，可能 panic（程式直接中止）。TROVE 清單上 073 標的是 Medium，跟公告「兩個低嚴重度」的說法對不上，內容仍是保留狀態，細節還沒公開。
- 內建的目錄權威清單移除 bastet，CHANGELOG 寫的原因是可能遭到入侵，改由新的 sekhmet 遞補。maatuska 的位址與備援目錄清單也一併更新。c-tor 在 11 月 13 日的 0.4.9.17 已經移除 bastet（見 [tor daemon 更新日誌](./tor-daemon.md)）。截至 12 月 2 日，加上 sekhmet 的修改還在 c-tor 的開發分支，沒有隨正式版發布。
- 中繼端進展：開始處理 BEGIN cell（用戶端要求出口開啟連線的訊息）、遞送出口流量與資料串流，CHANGELOG 寫明測試網路上已經可以轉送流量。中繼會發布設定的頻寬權重、公布在線時間，也有了作為目錄鏡像的初步後端。測試用的選項在主網路上一律禁止，目前也不會向主網路的目錄權威發布 router descriptor。
- 目錄權威端進展：可以從一組投票（各目錄權威對網路上有哪些中繼、各帶什麼旗標各自提出的清單）算出共識，包括 microdescriptor 摘要、版本、位址與能力欄位，以及共享隨機值。頻寬權重的計算有初步支援，也能替投票或共識產生簽章。
- onion 服務的修正：重放紀錄過期就刪除，避免占用過多記憶體。另修一個工作量證明（proof-of-work，onion 服務被大量連線時要求用戶端先解題的防護）排隊的小錯誤，低工作量的請求可能被工作量更低的請求排擠。
- 其他變更：RPC 新增查詢 IP 地理位置的方法，下載目錄文件的逾時拉長，避免連線太早被切斷。`arti-client` 不再支援讀取舊式的中繼家族清單，目錄權威已經不再產生這種清單。`tor-cell` 的 Begin API 有變動，透過 `TorClient` 自行實作 onion 服務的開發者要跟著調整。
- `README_relay.md` 這一版沒有更新，清單與 CHANGELOG 的對照見上面「中繼端做到哪裡」。

## Arti 2.8.0

> 2026-11-03 · [上游公告](https://blog.torproject.org/arti_2_8_0_released/){target="_blank"} · [CHANGELOG](https://gitlab.torproject.org/tpo/core/arti/-/blob/main/CHANGELOG.md){target="_blank"}

- 修了兩個帶 TROVE 編號的低嚴重度問題，另外升級相依套件，處理一大批 RUSTSEC（Rust 套件的安全通報編號）。上游建議 `arti` 與 `arti-client` 的使用者儘快升級，架設 onion 服務的人尤其要升。上游沒有提到已被實際利用。
- TROVE-2026-069 影響開了工作量證明（proof-of-work，onion 服務被大量連線時要求用戶端先解題的防護）的 onion 服務，某些情況下會過度頻繁地上傳描述檔，非 release 建置則會 panic（程式直接中止）。TROVE-2026-070 是橋接設定的 ID 互相衝突時，Arti 可能進入不一致的狀態而 panic，收到一連串沒有強制金鑰 ID 綁定的衝突共識也會觸發。
- 相依套件的升級涵蓋 14 個 RUSTSEC，都跟非常數時間的運算有關（執行時間隨資料而變，有機會被拿來推測祕密），webpki 系列的根憑證與憑證驗證套件也一併更新。`rustls` 升到 0.23.64，另外對應 4 個 RUSTSEC。
- onion 服務的修正：手動從金鑰庫刪掉身分金鑰之後，服務原本會繼續用舊身分發布描述檔，直到盲化金鑰與描述檔簽章金鑰過期。hs_ntor 握手另外加上縱深防禦的檢查。為了追查 Arti 的描述檔編碼或 c-tor 的 HSDir 實作可能有的錯誤，暫時加上把被拒絕的描述檔存到硬碟的功能。
- 中繼端進展：中繼 DNS 解析器有了設定選項與快取，可以設定暱稱與聯絡資訊，支援編碼與發布 router descriptor（中繼對外公布自身資訊的描述檔），中繼通道加上全域頻寬限速，`tor-dirserver` 可以 bootstrap router descriptor 與 microdescriptor。
- 目錄權威端進展：「從投票產生共識」的計算接上頂層流程，旗標、權威區段、前言的網路參數與軟體版本、建議與必要的協定版本都已實作，頁尾有初步支援，也能計算投票延遲。
- `arti` 的 `secmem-proc` feature 改為棄用，由 `harden` 取代。`arti-client` 移除上游已棄用的 `accel-sha1-asm` feature，備援目錄清單同步更新。
- `README_relay.md` 這一版有更新。

## Arti 2.7.0

> 2026-10-01 · [上游公告](https://blog.torproject.org/arti_2_7_0_released/){target="_blank"} · [CHANGELOG](https://gitlab.torproject.org/tpo/core/arti/-/blob/main/CHANGELOG.md){target="_blank"}

- 一次修了 12 個安全問題，High 1 個、Medium 5 個、Low 6 個，影響 `arti`、`arti-client`、`arti-ureq` 等套件。上游建議這三者的使用者儘快升級，架設 onion 服務的人尤其要升。上游沒有提到已被實際利用。
- High 那一項在 half-stream（一端已經關閉、另一端可能還在送資料的串流）的處理，可以被拿來耗盡記憶體，也能形成上游所稱的 dropped cells 側通道攻擊（TROVE-2026-047）。
- Medium 五項多數跟目錄資料有關。解析與解壓縮共識文件（consensus，列出整個 Tor 網路有哪些中繼的文件）與它的差異檔時，可能吃掉過多記憶體（TROVE-2026-028、029）。解析器比目錄權威嚴格，會讀不了共識（TROVE-2026-048）。目錄鏡像可以讓 Arti 一直等不到 HTTP 標頭，更新不了共識與描述檔（TROVE-2026-046）。另一項在 RESOLVED 回應裡濾掉內部位址（TROVE-2026-044）。
- 上游把安全政策移進 repo 並更新內容，寫明不替 Arti 的安全問題申請 CVE 編號，這一點列在給打包者的通知裡。政策另外寫明 TROVE 只發給 `arti` 這類穩定的產物，RUSTSEC 只發給 High 以上的問題，Medium 以下只記在 issue tracker。
- 最低支援的 Rust 版本提高到 1.92。RPC 新增讀取與修改設定的功能。
- 中繼端進展：啟用以 `DirMgr` 為基礎的暫時目錄伺服器後端，中繼電路可以收發串流層級的 SENDME（流量控制用的確認訊息），中繼 DNS 解析器有了初步實作（目前處理 RESOLVE），另外替之後的頻寬限速加上頻寬池工具。
- 目錄權威端進展：替「從投票產生共識」的演算法打底，目錄伺服器可以把共識寫進資料庫。
- 用戶端這一側放寬 pathbias-lite（偵測電路異常失敗、懷疑入口守衛有問題的機制）觸發守衛限制的門檻，備援中繼清單更新到 9 月 8 日產生的版本。
- `README_relay.md` 這一版沒有更新。

## Arti 2.6.0

> 2026-09-01 · [CHANGELOG](https://gitlab.torproject.org/tpo/core/arti/-/blob/main/CHANGELOG.md){target="_blank"}

- 壅塞控制與 Counter Galois Onion 加密（CGO）改為永遠啟用，`flowctl-cc` 與 `counter-galois-onion` 兩個 cargo feature 開關一併移除。用 `arti-client` 或 `tor-proto` 的專案升上來時要拿掉那兩個開關。
- 中繼端進展：支援 `ntor-v3` 的 CREATE2 握手、不再把認不得的電路 ID 當成通道協定違規、收到 DESTROY 的通道不再回送 DESTROY，另有中繼 DNS 解析器與快取的初步設計。
- 目錄權威端進展：可以計算 microdescriptor、初步支援 Extra Info 文件、`DirMgr` 暫時可以當 `DirServer` 的後端。
- 隨版附上 `README_relay.md`，列出中繼與目錄權威還要做哪些事，見上面的「中繼端做到哪裡」。
- 上游沒有提到已被實際利用。這一版沒有列出安全修補。

## Arti 2.5.1

> 2026-08-03 · [官方 CHANGELOG](https://gitlab.torproject.org/tpo/core/arti/-/blob/main/CHANGELOG.md){target="_blank"}

- 修補一個影響效能的重要錯誤：`XON` 訊息原本把「每秒位元組」誤判為「每秒位元」，導致允許傳輸的資料量少了 8 倍，現已修正。
- Onion 服務新增可設定連到 `AF_UNIX` 位址。
- 用戶端與 onion 服務之間，在啟用實驗性 feature（`hsc-negotiate-extensions`、`hss-negotiate-extensions`）時，可協商壅塞控制與 Counter Galois Onion（CGO）加密。
- 持續往「Arti 作為 Tor 中繼」開發，新增驗證與處理傳入中繼訊息的基礎設施。

## Arti 2.5.0

> 2026-06-30 · [上游公告](https://blog.torproject.org/arti_2_5_0_released/){target="_blank"}

- Counter Galois Onion（CGO）加密正式列為穩定，編譯時啟用 `counter-galois-onion` feature（或 `full`）即可使用。這是本次釋出的主打項目。
- 壅塞控制（`flowctl-cc`）改為預設啟用，不需額外設定即可提升傳輸吞吐。此 feature 已於 2.4.0 轉 stable，本版把預設打開。
- **這一版唯一的安全修補**：兩個中危阻斷服務（DoS，讓服務當掉或無法回應）漏洞，TROVE-2026-24（惡意目錄鏡像可觸發 `tor-netdoc` parser crash，最終停掉 `tor-dirmgr` 任務）、TROVE-2026-27（低效演算法可被利用拖垮 CPU），兩者皆未發現實際被利用。
- 持續往「Arti 作為 Tor 中繼」與「Arti 作為 directory authority」開發，新增 router descriptor、microdescriptor 與 consensus 的編解碼，以及 CREATE2 cell 的 ntor 握手回應。
- MSRV（最低支援 Rust 版本）提升至 Rust 1.91。

## Arti 2.4.0

> 2026-06-01 · [上游公告](https://blog.torproject.org/arti_2_4_0_released/){target="_blank"}

- 持續往「Arti 作為 Tor 中繼」與「Arti 作為 directory authority」開發。
- 修補多個影響 onion 服務用戶端連線的錯誤。
- 流量控制與壅塞控制（flow control / congestion control）正式列為穩定，編譯時啟用 `flowctl-cc` feature 即可使用。
- `arti-client` crate 出現多項 `TorClient` API 破壞性變更，並移除 `use_obsolete_software` 選項（#1960），對應 2.3.0 預告的介面調整。

## Arti 2.3.0

> 2026-05-07 · [上游公告](https://blog.torproject.org/arti_2_3_0_released/){target="_blank"}

- macOS 最低支援版本由 10.12 提升至 10.14。
- 持續往「Arti 作為 Tor 中繼」與「Arti 作為 directory authority」開發。
- RPC 介面新增「檢視 tunnel paths」的 API。
- 新增 syslog 日誌輸出（啟用 `syslog` feature 並開啟 `logging.syslog` 設定）。
- 新增 `logging.protocol_warnings` 選項，將協定違規以 warning 等級記錄。
- 預告下一版會把 `TorClient` 改為明確的 `Arc<T>` 包裝（破壞性變更，影響 `arti-client` crate 的使用者）。

## Arti 2.2.0

> 2026-03-31 · [上游公告](https://blog.torproject.org/arti_2_2_0_released/){target="_blank"}

- HTTP CONNECT 代理納入完整建置且預設啟用，部署 Arti 作為 SOCKS 替代代理更直接。
- RPC 介面支援非阻塞請求與 superuser session 管理，便於外部工具控制 Arti 行為。
- relay 開發持續推進，朝「Arti 可作為 Tor 中繼運行」的目標邁進。
- 目錄服務、設定系統與多項內部模組同步迭代修補。
- 安全修補：一個低危問題。嵌入 arti 的應用程式如果也用了 `weak-table` 且開啟 `ahash`，在沒有硬體 AES 支援的機器上，抗阻斷服務的能力會變差（TROVE-2026-005）。

## Arti 2.1.0

> 2026-03-03 · [上游公告](https://blog.torproject.org/arti_2_1_0_released/){target="_blank"}

- 中繼支援的底層建設大幅補完，為 2.2.0 開始對外開放 relay 功能鋪路。
- 設定系統改用 `derive-deftly` 巨集架構，新增設定型別的成本顯著降低。
- RPC 介面持續打磨，加入更多管理用 API。
- MSRV（最低支援 Rust 版本）提升至 Rust 1.89.0。
- 安全修補三項，都是相依套件升級：`bytes` 升到 0.11.1，避開 `BytesMut::reserve()` 整數溢位造成的未定義行為（TROVE-2026-001、RUSTSEC-2026-0007）。`keccak` 升到 0.1.6，避開 ARMv8 組譯錯誤可能造成的未定義行為。`time` 升到 0.3.47，清掉 RUSTSEC-2026-0009 的稽核警告。

## Arti 1.4.1

> 2025-03-03 · [上游公告](https://blog.torproject.org/arti_1_4_1_released/){target="_blank"} · [CHANGELOG](https://gitlab.torproject.org/tpo/core/arti/-/blob/main/CHANGELOG.md#arti-141--3-march-2025){target="_blank"}

- 用戶端實作 Family IDs（又稱 Happy Families，見[提案 321](https://spec.torproject.org/proposals/321-happy-families.html){target="_blank"}），各處全面採用之後，可以節省中繼營運者的時間與頻寬。
- 開始為完整實作 Conflux（見[提案 329](https://spec.torproject.org/proposals/329-traffic-splitting.html){target="_blank"}）打基礎，Conflux 把流量分散到多條路徑傳送，用來改善效能。
