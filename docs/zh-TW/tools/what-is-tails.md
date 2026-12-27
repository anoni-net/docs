---
title: 什麼是 Tails
description: Tails 是從 USB 啟動、預設走 Tor、關機後不留痕跡的可攜式作業系統。記者、研究者、行動現場工作者，可以用它把高敏感任務跟日常電腦徹底切開。
icon: simple/tails
---

# :simple-tails: 什麼是 Tails？

[Tails](https://tails.net/){target="_blank"}（The Amnesic Incognito Live System，無記憶的匿蹤系統）是一個從 USB 隨身碟或外接硬碟啟動的作業系統。它把 Tor、加密郵件、密碼管理器、檔案 Metadata 清除工具預先打包好，關機後整個記憶體被清空，不留下任何使用痕跡。

對正體中文使用者，Tails 對應的場景包括採訪敏感議題的記者要保護消息來源、研究員要處理外來檔案而不污染主機、行動現場要在不熟悉的網路環境工作、機敏檔案要審閱但不希望留在筆電上。這些場景下，日常電腦的長期使用痕跡是個大破口，Tails 把任務切到一個臨時的乾淨環境，做完關機，把 USB 帶走。

Tails 基於 [Debian Linux](https://zh.wikipedia.org/zh-tw/Debian){target="_blank"}，原本由獨立的非營利組織開發，跟 Tor Project 長期合作。2024 年 9 月 Tails 併入 Tor Project，現在由 Tor Project 開發與維護（見 [Tor Project 的合併公告](https://blog.torproject.org/tor-tails-join-forces/){target="_blank"}）。社群在 2025 年 2 月跟 Tails、Tor 團隊在台北辦過一場 [Pre-RightsCon 工作坊](https://anoni.net/updates/2025/02/rightscon25-tor-tails-ooni/){target="_blank"}，後續會持續推。

## Tails 的三個設計選擇

Tails 真正的價值在三個刻意的設計選擇所組合出來的工作環境。理解這三點，才知道什麼時候該用、什麼時候用了沒意義。

### 一、無記憶（Amnesic）

<figure markdown="span">
    <a href="../../assets/images/tails-amnesia.svg" target="_blank">
        <img src="../../assets/images/tails-amnesia.svg"
            alt="Tails 關閉後會自動遺忘，重啟後如同全新的環境不留下蹤跡"
            title="Tails 關閉後會自動遺忘，重啟後如同全新的環境不留下蹤跡"
            style="width: 80%;"
        >
    </a>
    <figcaption>Tails 關閉後會自動遺忘，重啟後如同全新的環境不留下蹤跡[^1]</figcaption>
</figure>

Tails 完全運作於記憶體裡，不寫硬碟。關機時記憶體清空，這台電腦沒有任何使用紀錄、沒有瀏覽歷史、沒有開過的檔案、沒有暫存。下次開機是全新環境。

對比一般作業系統，即使在「無痕模式」、即使刪除檔案，主機都會留下痕跡：你連過的 Wi-Fi、檔案系統的暫存、瀏覽器的 cookie 與快取、剪貼簿、開過的 USB 裝置。Tails 從根本上不寫，沒有這層問題。

例外是「永久儲存」（Persistent Storage），讓你在 USB 上保留一塊加密區存放金鑰、書籤、文件。需要時可以開、不需要時關掉，預設不啟用。

### 二、預設強制走 Tor

<figure markdown="span">
    <a href="../../assets/images/tails-footprints.svg" target="_blank">
        <img src="../../assets/images/tails-footprints.svg"
            alt="Tails 不留下蹤跡"
            title="Tails 不留下蹤跡"
            style="height: 350px;"
        >
    </a>
    <figcaption>Tails 在網際網路上不留下蹤跡[^1]</figcaption>
</figure>

Tails 的網路流量預設都經過 [Tor](./what-is-tor.md)，任何應用程式試圖繞過 Tor 直接連網，會被防火牆攔下。這跟「自己裝 Tor Browser 但其他應用走一般網路」的差別很大：你在 Tails 裡看到的網站不知道你的真實 IP、收發 email 時不會露出連線位置、你連的雲端硬碟看不到你在哪。

例外是 Unsafe Browser，這個瀏覽器只用來登入旅館、機場這類 Wi-Fi 的認證頁。它不走 Tor，開啟的網站會取得你的真實 IP[^unsafe]，登入完成就關掉，不要用它瀏覽其他網站，使用螢幕鍵盤時尤其要記得關。

需要隱藏「正在使用 Tor」時，不要選自動連線。Tails 會先直接連公開的 Tor 節點，連不上才改用橋接，監看網路的人可以從這些嘗試看出有人在用 Tails。改照下面的順序[^tor-connection]：

1. 啟動 Tails 之前，先換一個網路取得 [Tor 橋接（Bridge）](./what-is-tor.md#中繼點與橋接點)，存在另一支 USB
2. 啟動 Tails 並連上網路。旅館、機場的 Wi-Fi 要自行打開 Unsafe Browser 登入
3. 在「Tor Connection」選「Hide to your local network that you are connecting to Tor」（對區域網路隱藏你正在連線到 Tor），貼上橋接
4. 連不上時，先檢查電腦的時鐘是否正確

### 三、從 USB 啟動，跟主機系統徹底分開

<figure markdown="span">
    <a href="../../assets/images/tails-laptop.svg" target="_blank">
        <img src="../../assets/images/tails-laptop.svg"
            alt="Tails 可運行在 USB 隨身碟或外接硬碟中。"
            title="Tails 可運行在 USB 隨身碟或外接硬碟中。"
            style="width: 80%;"
        >
    </a>
    <figcaption>Tails 可運行在 USB 隨身碟或外接硬碟中[^1]</figcaption>
</figure>

Tails 運作於 USB 上，開機選擇從 USB 啟動，主機原本的硬碟不會被讀寫。這意味著：

- 主機本來有惡意軟體，不會影響 Tails 工作階段（前提是惡意軟體沒滲到韌體層，也就是比作業系統更底層、開機時最先執行的那段程式）。
- 可以借用別人的電腦處理事情，關機之後那台電腦上沒有你的使用紀錄（硬體被動過手腳的情況見下方）。

Tails 無法防禦韌體層的攻擊（BIOS、Intel ME 等）與硬體鍵盤側錄器，電腦被動過手腳時，你輸入的密碼仍可能被記錄。網咖、圖書館這類公用電腦的風險較高，不得已要用時改用螢幕鍵盤，可以避開鍵盤側錄器，但防不了韌體層的攻擊，也防不了旁人或攝影機看到畫面[^untrusted]。高敏感的任務用自己保管的電腦。

平常從系統選單關機，緊急時可以直接拔掉 USB，記憶體一樣會清除，也可能比選單關機快。代價是有開永久儲存時，裡面的資料可能損壞，所以只在緊急時這樣做[^shutdown]。

做好的 Tails USB 只用來開機。先把電腦關機再插上，不要在 Windows 或 macOS 執行時插入，那台電腦如果有惡意軟體，可能會改動 USB 上的 Tails[^untrusted]。要搬檔案時用另一支 USB。

## Tails 適合做什麼、不適合做什麼

Tails 是設計給特定情境使用的工具，不適合拿來當日常作業系統。操作前回頭看 [威脅模型如何建立](../basics/threat-model.md) 對齊預期。

**適合**：

- 高風險的單次或短期任務：審閱外來機敏檔案、處理可疑附件、敏感主題的訪談紀錄。
- 需要借用別人的電腦，而且任務的敏感度不高：Tails 不會在那台電腦留下使用紀錄，但防不了被動過手腳的硬體（見上方）。
- 行動現場的乾淨工作環境：抗議、選舉觀察、跨境採訪等。
- 跟記者、爆料者的初次接觸與檔案交換（搭配 [OnionShare](./onionshare.md) 在 Tor 上傳檔）。
- 想體驗一個強隱私預設的工作環境，不想動到日常電腦。

**不適合**：

- 日常作業系統。Tails 每次開機都重置，要重裝書籤、重設定、重連 Wi-Fi。長期持續工作用 Tails 很折磨，這是它的設計目標決定的。
- Apple 晶片（M 系列）的 Mac。Tails 不支援，只有部分 Intel 處理器的舊款 Mac 可以使用。
- 智慧型手機與平板。Tails 是 x86-64 設計，不在 ARM 上執行（Raspberry Pi 也不行）。
- 需要持久狀態的工作。要寫長期專案、要持續的開發環境、要常用本機重型應用程式（例如 Adobe 全家桶、特定設計工具），就不要選 Tails。
- 已經被韌體攻擊或硬體側錄的場景。Tails 的安全保證從 USB 開機那一刻起算，硬體層被入侵就管不著。

## 跟 Whonix、Qubes 的差別

Tails、[Whonix](https://www.whonix.org/){target="_blank"}、[Qubes OS](https://www.qubes-os.org/){target="_blank"} 是匿名作業系統的三個常被比較對象，設計取捨不同：

- **Tails**：USB 啟動、即用即丟、關機遺忘。適合短期任務、不想在主機留下痕跡。
- **Whonix**：兩台虛擬機（一台閘道走 Tor、一台工作站），運作於你日常作業系統裡。適合長期需要 Tor 環境又不想換主機。
- **Qubes OS**：把整台電腦切成多個隔離的虛擬機，每個應用程式群組運作於自己的「qube」裡。適合最高安全需求、願意付學習成本的進階使用者。

完整的選擇邏輯與適合誰見 [Tails、Whonix、Qubes 的差別](https://anoni.net/articles/tails-vs-whonix-vs-qubes/){target="_blank"}。

## 如何安裝

Tails 可以從 Windows、macOS、Ubuntu/Linux 製作 USB 開機磁碟，[官方安裝頁](https://tails.net/install/index.en.html){target="_blank"} 有逐步指引。下載大小約 1.9 GB，實際安裝時間視網速與硬體而定。安裝時 USB 上的資料會全部清空，先把要留的檔案備份出來。做好 USB 後，多數電腦要在開機時按 F12 或 Esc 叫出開機選單、或進 BIOS 改開機順序，才能從 USB 啟動，這通常是最多人卡住的一步。

!!! warning "硬體相容性"

    大部分不超過 10 年的 PC 都可以執行 Tails。

    Tails 不能運行在：

    - Apple 晶片（M 系列）的 Mac。
    - 智慧型手機與平板。
    - Raspberry Pi、ARM 或 32 位元處理器。

    Tails 或許不能運行在：

    - 記憶體不足 3 GB 的舊電腦上。
    - Intel 處理器的舊款 Mac，只有部分機型可以使用。
    - 部分新顯示卡未被 Linux 良好支援的機型，特別是 Nvidia 與 AMD Radeon 顯示卡常有相容性問題。

    了解更多目前已知的[硬體問題](https://tails.net/support/known_issues/index.en.html){target="_blank"}。

!!! info "建議的硬體需求"

    - 至少 8 GB 大小的 USB 隨身碟。
    - 可以從 USB 啟動的裝置。
    - 64 位元 [x86-64](https://zh.wikipedia.org/zh-tw/X86-64){target="_blank"} 處理器。
    - 至少 3 GB 記憶體才能順暢運作，低於此值可能不穩定。

## 預裝的工具

Tails 內建一系列預設安全的開源工具：

- **Tor 瀏覽器**搭配 **uBlock Origin**：日常瀏覽。
- **Thunderbird**：加密電子郵件。
- **GNOME Secrets**：密碼管理（Tails 7.6 起取代 KeePassXC，更多說明見 [密碼管理器入門](./password-manager.md)）。
- **LibreOffice**：文書處理。
- **[OnionShare](./onionshare.md)**：透過 Tor 起臨時 onion service 收發檔案、聊天、架站。
- **Metadata Cleaner**：清除檔案的 EXIF、文件作者等隱藏資訊（為什麼重要見 [Metadata 是什麼](../basics/metadata.md)）。
- 完整清單見 [Tails 官方功能頁](https://tails.net/doc/about/features/index.en.html){target="_blank"}。

預設的安全保證：應用程式試圖繞過 Tor 連網會被攔截、永久儲存內容自動加密、關機時記憶體清空。

## 常見問題

??? question "可以裝在 M 系列 Mac 上嗎？"

    目前不行，Tails 不支援 Apple 晶片（M 系列）的 Mac。要在 Mac 上執行 Tails，需要 Intel 處理器的舊機型，而且只有部分可以使用。官方目前沒有已知的機型能同時執行 Tails 與最新的 macOS[^requirements]。如果手邊沒有 Intel Mac，考慮在另一台 PC 上做這件事，或改用 Whonix（在現有作業系統裡執行虛擬機，跨平台支援好）。

??? question "Tails 跟 Tor Browser 的差別？"

    Tor Browser 是「我這台日常電腦上多裝一個瀏覽器」，它讓你的瀏覽走 Tor，但其他應用程式（Email、雲端、IDE）仍然走一般網路、仍然會在主機上留下使用痕跡。Tails 是「整個工作階段都在獨立環境裡」，整台機器的流量預設都走 Tor、關機後使用紀錄消失。要保護的是「單次瀏覽」就用 Tor Browser，要保護的是「整個工作流程」就用 Tails。

??? question "永久儲存（Persistent Storage）安全嗎？"

    永久儲存是 USB 上的一塊加密區，用 LUKS 全磁碟加密保護，需要密碼才能解鎖。沒有密碼的人無法讀取內容，但可以知道 USB 上有永久儲存，你可能被迫或被騙交出密碼。官方建議用 5 到 7 個隨機單字組成密碼[^persistent]，單字用工具或擲骰子產生，不要自行想。最好記在腦中，寫下來的話不要跟 USB 放在一起，也不要只存在永久儲存裡，否則下次開機無法解鎖。永久儲存預設不啟用，需要時再開。

??? question "Wi-Fi 自動連線會不會洩漏我的位置？"

    Tails 預設啟動 MAC 位址隨機化，對 Wi-Fi 熱點而言，每次開機看到的是不同的硬體 ID。這對「你在哪裡」的辨識有幫助。但如果你連到一個跟你長期身分綁定的 Wi-Fi（例如你家或公司網路），Tails 沒辦法保護「這個地點存在過 Tails 連線」的事實。匿名性最高的場景是用陌生網路（咖啡店、圖書館、行動熱點）。

??? question "可以同時保留兩個 USB，一個工作一個個人嗎？"

    可以，這是社群常見做法。一個 USB 對應一個工作情境（例如「採訪 A 議題」、「行動現場 B」），各自的永久儲存獨立、各自的金鑰獨立。只要不在同一次開機裡混用兩個 USB 即可。

??? question "Tails 多久更新一次？"

    約兩週一個更新週期[^2]。建議定期更新，每次新版會修補 Debian、Tor、瀏覽器的安全更新。Tails 內建的更新工具會在連網時提醒你。有開永久儲存的話，升級前先備份。自動更新失敗時，照官方的[手動升級](https://tails.net/doc/upgrade/){target="_blank"}步驟處理，永久儲存的資料會保留[^upgrade]。不要改用重新安裝，那會清空整支 USB，包含永久儲存。

## 接下來

下載 [Tails 安裝指引](https://tails.net/install/index.en.html){target="_blank"}，按官方步驟做一支 USB。如果你是記者、研究者、行動工作者，可以延伸看 [記者保護消息來源](../scenarios/journalist.md) 與 [上傳機敏資訊流程](https://anoni.net/join/upload-sensitive/){target="_blank"} 把工作流程一起設計起來。

## :material-chat-question: 一同瞭解

<div class="grid cards" markdown>

- [:material-chat-question: 威脅模型如何建立](../basics/threat-model.md)
- [:material-chat-question: Tails、Whonix、Qubes 的差別](https://anoni.net/articles/tails-vs-whonix-vs-qubes/){target="_blank"}
- [:material-share-variant-outline: OnionShare](./onionshare.md)

</div>

## :fontawesome-solid-diagram-project: 下一步可參與的專案

<div class="grid cards" markdown>

- [:material-newspaper-variant-outline: 記者保護消息來源](../scenarios/journalist.md)
- [:material-upload-outline: 上傳機敏資訊流程](https://anoni.net/join/upload-sensitive/){target="_blank"}
- [:material-list-status: OONI 網站檢測清單](https://anoni.net/join/ooni-test-list/){target="_blank"}

</div>

[^unsafe]: [Signing in to a network using a captive portal](https://tails.net/doc/anonymous_internet/unsafe_browser/){target="_blank"} - Tails。
[^tor-connection]: [Connecting to the Tor network](https://tails.net/doc/anonymous_internet/tor/){target="_blank"} - Tails。
[^untrusted]: [Reducing risks when using untrusted computers](https://tails.net/doc/about/warnings/computer/){target="_blank"} - Tails。
[^shutdown]: [Shutting down Tails](https://tails.net/doc/first_steps/shutdown/){target="_blank"} - Tails。
[^requirements]: [System requirements and recommended USB sticks](https://tails.net/doc/about/requirements/){target="_blank"} - Tails。
[^persistent]: [Persistent Storage](https://tails.net/doc/persistent_storage/){target="_blank"} - Tails。
[^upgrade]: [Upgrading a Tails USB stick](https://tails.net/doc/upgrade/){target="_blank"} - Tails。
[^1]: [圖片來源自 tails.net](https://tails.net/){target="_blank"}
[^2]: [Tails release schedule](https://tails.net/contribute/release_schedule/){target="_blank"}（官方說明每次跟隨 Firefox 發布、通常兩週一版，遇到嚴重漏洞會另外加發）
