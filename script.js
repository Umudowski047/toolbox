
/*
 * ToolBox - birleşik script.js
 * Araçlar: QR Generator, Calculator (Normal + Scientific), Password Generator,
 * Word Counter, Unit Converter, Color Picker, Stopwatch & Timer.
 *
 * Bu dosya index.html içindeki şu öğeleri bekler:
 * #toolsContainer, #searchInput, #suggestions
 * QRCode kütüphanesi de script.js dosyasından önce yüklenmelidir.
 */

const tools = [
    {
        id: "qr",
        icon: "▦",
        title: "QR Code Generator",
        description: "Metin, bağlantı, telefon veya Wi-Fi için QR kod oluştur."
    },
    {
        id: "calculator",
        icon: "🧮",
        title: "Calculator",
        description: "Normal ve bilimsel hesap makinesi."
    },
    {
        id: "password",
        icon: "🔐",
        title: "Password Generator",
        description: "Özelleştirilebilir güçlü ve rastgele şifreler oluştur."
    },
    {
        id: "word",
        icon: "📝",
        title: "Word Counter",
        description: "Kelime, karakter, cümle ve paragraf sayısını hesapla."
    },
    {
        id: "converter",
        icon: "📏",
        title: "Unit Converter",
        description: "Uzunluk, ağırlık, sıcaklık, hacim ve veri birimlerini dönüştür."
    },
    {
        id: "color",
        icon: "🎨",
        title: "Color Picker",
        description: "Renk seç, HEX ve RGB kodlarını görüntüle."
    },
    {
        id: "stopwatch",
        icon: "⏱️",
        title: "Stopwatch & Timer",
        description: "Kronometreyi ve geri sayım sayacını kullan."
    },
    {
        id: "dice",
        icon: "🎲",
        title: "Zar ve Kayıt Sistemi",
        description: "Zar at, animasyonu izle ve son 10 sonucu kaydet."
    },
    {
        id: "puzzle",
        icon: "🧩",
        title: "Fotoğraf Yapbozu",
        description: "Kendi fotoğrafını seç ve yapbozu tamamla."
    }
];

const toolsContainer = document.getElementById("toolsContainer");
const searchInput = document.getElementById("searchInput");
const suggestions = document.getElementById("suggestions");

let closeActiveToolModal = null;

// Gizli alanların görünmesini engelle.
if (!document.getElementById("toolbox-hidden-elements-fix")) {
    const hiddenElementsFix = document.createElement("style");
    hiddenElementsFix.id = "toolbox-hidden-elements-fix";
    hiddenElementsFix.textContent = ".tool-modal [hidden] { display: none !important; }";
    document.head.appendChild(hiddenElementsFix);
}

// Zar ve yapboz için gerekli stiller.
if (!document.getElementById("toolbox-extra-tools-style")) {
    const extraStyle = document.createElement("style");
    extraStyle.id = "toolbox-extra-tools-style";
    extraStyle.textContent = `
        .tool-modal .dice-layout {
            display: grid;
            grid-template-columns: minmax(145px, 1fr) minmax(180px, 1.2fr) minmax(155px, 1fr);
            gap: 14px;
            align-items: stretch;
        }
        .tool-modal .dice-panel,
        .tool-modal .puzzle-panel {
            min-width: 0;
            padding: 15px;
            border: 1px solid var(--border-color, #e5e7eb);
            border-radius: 14px;
            background: var(--card-bg, #f7f8fc);
        }
        .tool-modal .dice-panel h3,
        .tool-modal .puzzle-panel h3 {
            margin: 0 0 12px;
            font-size: 1rem;
        }
        .tool-modal .dice-option {
            display: flex;
            align-items: center;
            gap: 9px;
            margin: 12px 0;
        }
        .tool-modal .dice-option input {
            width: auto;
        }
        .tool-modal .dice-stage {
            display: flex;
            min-height: 245px;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            gap: 15px;
        }
        .tool-modal .dice-face {
            display: grid;
            width: 124px;
            height: 124px;
            grid-template: repeat(3, 1fr) / repeat(3, 1fr);
            padding: 17px;
            border: 1px solid #d7dce5;
            border-radius: 22px;
            background: #fff;
            box-shadow: 0 12px 28px #0002;
            transform: rotate(0deg);
        }
        .tool-modal .dice-face.rolling {
            animation: toolboxDiceRoll 680ms ease-in-out;
        }
        .tool-modal .dice-pip {
            width: 17px;
            height: 17px;
            align-self: center;
            justify-self: center;
            border-radius: 50%;
            background: transparent;
        }
        .tool-modal .dice-pip.active {
            background: #172033;
        }
        .tool-modal .dice-result {
            min-height: 1.5em;
            font-size: 1.1rem;
            font-weight: 700;
            text-align: center;
        }
        .tool-modal .dice-history {
            display: grid;
            max-height: 245px;
            gap: 7px;
            margin: 0;
            padding: 0;
            overflow: auto;
            list-style: none;
        }
        .tool-modal .dice-history li {
            display: flex;
            justify-content: space-between;
            gap: 8px;
            padding: 8px 10px;
            border: 1px solid #e5e7eb;
            border-radius: 9px;
            background: #fff;
        }
        .tool-modal .dice-history small {
            color: #667085;
        }
        .tool-modal .puzzle-controls {
            display: flex;
            flex-wrap: wrap;
            align-items: end;
            gap: 12px;
            margin: 14px 0;
        }
        .tool-modal .puzzle-controls label {
            display: grid;
            min-width: 145px;
            gap: 6px;
        }
        .tool-modal .puzzle-workspace {
            display: grid;
            gap: 14px;
        }
        .tool-modal .puzzle-tray {
            display: flex;
            min-height: 105px;
            flex-wrap: wrap;
            align-items: center;
            justify-content: center;
            gap: 9px;
            padding: 12px;
            border: 1px dashed #aab2c0;
            border-radius: 12px;
            background: #f7f8fb;
        }
        .tool-modal .puzzle-board-wrap {
            max-width: 100%;
            overflow: auto;
            padding: 14px;
        }
        .tool-modal .puzzle-board {
            position: relative;
            display: grid;
            margin: 0 auto;
            gap: 0;
            overflow: visible;
            background: #e6e9ef;
            touch-action: none;
        }
        .tool-modal .puzzle-slot {
            position: relative;
            min-width: 0;
            min-height: 0;
            overflow: visible;
            outline: 1px solid rgb(80 90 110 / 20%);
        }
        .tool-modal .puzzle-piece {
            display: block;
            max-width: none;
            flex: 0 0 auto;
            cursor: grab;
            user-select: none;
            touch-action: none;
        }
        .tool-modal .puzzle-piece.dragging {
            cursor: grabbing;
            filter: drop-shadow(0 8px 12px #0005);
        }
        .tool-modal .puzzle-piece.placed {
            cursor: default;
            filter: none;
        }
        .tool-modal .puzzle-finish-overlay {
            position: absolute;
            inset: 0;
            z-index: 50;
            display: flex;
            align-items: center;
            justify-content: center;
            overflow: hidden;
            border-radius: 2px;
            background: #f8fafc;
        }
        .tool-modal .puzzle-finish-preview {
            display: block;
            width: 100%;
            height: 100%;
            object-fit: cover;
            opacity: 1;
            transition: opacity 850ms ease, transform 850ms ease;
        }
        .tool-modal .puzzle-finish-preview.fade-away {
            opacity: 0;
            transform: scale(.97);
        }
        .tool-modal .puzzle-finish-message {
            position: absolute;
            inset: 0;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            gap: 10px;
            padding: 16px;
            color: #182235;
            text-align: center;
            background: radial-gradient(circle at center, #fff 0%, #eef3ff 100%);
            opacity: 0;
            transform: scale(.92);
            transition: opacity 500ms ease, transform 500ms cubic-bezier(.2,.8,.2,1);
        }
        .tool-modal .puzzle-finish-message.visible {
            opacity: 1;
            transform: scale(1);
        }
        .tool-modal .puzzle-finish-title {
            max-width: 100%;
            font-size: clamp(20px, 3.2vw, 34px);
            line-height: 1.2;
            font-weight: 800;
            letter-spacing: -.03em;
        }
        .tool-modal .puzzle-finish-emoji {
            display: block;
            font-size: clamp(36px, 5vw, 56px);
            line-height: 1.15;
            animation: toolboxPuzzleParty 900ms ease-in-out infinite alternate;
        }
        @keyframes toolboxDiceRoll {
            0% { transform: rotate(0) scale(1); }
            25% { transform: rotate(100deg) scale(.86); }
            55% { transform: rotate(260deg) scale(1.1); }
            100% { transform: rotate(720deg) scale(1); }
        }
        @keyframes toolboxPuzzleParty {
            from { transform: translateY(4px) rotate(-9deg) scale(.96); }
            to { transform: translateY(-5px) rotate(9deg) scale(1.08); }
        }
        @media (max-width: 760px) {
            .tool-modal .dice-layout {
                grid-template-columns: 1fr;
            }
            .tool-modal .dice-stage {
                min-height: 205px;
            }
            .tool-modal .dice-face {
                width: 108px;
                height: 108px;
                padding: 14px;
            }
            .tool-modal .dice-pip {
                width: 15px;
                height: 15px;
            }
            .tool-modal .puzzle-board-wrap {
                padding: 8px 0;
            }
        }
    `;
    document.head.appendChild(extraStyle);
}
function displayTools(toolList) {
    if (!toolsContainer) return;

    toolsContainer.innerHTML = "";

    if (toolList.length === 0) {
        toolsContainer.innerHTML = '<p class="no-tools">Araç bulunamadı.</p>';
        return;
    }

    toolList.forEach(tool => {
        const card = document.createElement("article");
        card.className = "tool-card";
        card.tabIndex = 0;
        card.setAttribute("role", "button");
        card.setAttribute("aria-label", `${tool.title} aracını aç`);
        card.innerHTML = `
            <div class="tool-icon" aria-hidden="true">${tool.icon}</div>
            <h3>${tool.title}</h3>
            <p>${tool.description}</p>
        `;
        card.addEventListener("click", () => openTool(tool));
        card.addEventListener("keydown", event => {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                openTool(tool);
            }
        });
        toolsContainer.appendChild(card);
    });
}

function renderSuggestions(query) {
    if (!suggestions) return;

    const cleanQuery = query.trim().toLocaleLowerCase("tr");
    suggestions.innerHTML = "";

    if (!cleanQuery) return;

    const matches = tools.filter(tool =>
        `${tool.title} ${tool.description} ${tool.id}`
            .toLocaleLowerCase("tr")
            .includes(cleanQuery)
    );

    if (matches.length === 0) {
        const message = document.createElement("div");
        message.className = "suggestion-empty";
        message.textContent = "Araç bulunamadı. Şunlara göz atabilirsin:";
        suggestions.appendChild(message);

        tools.slice(0, 3).forEach(tool => {
            suggestions.appendChild(createSuggestionItem(tool));
        });
        return;
    }

    matches.forEach(tool => suggestions.appendChild(createSuggestionItem(tool)));
}

function createSuggestionItem(tool) {
    const item = document.createElement("button");
    item.type = "button";
    item.className = "suggestion-item";
    item.innerHTML = `<span aria-hidden="true">${tool.icon}</span><span>${tool.title}</span>`;
    item.addEventListener("click", () => {
        if (searchInput) searchInput.value = "";
        if (suggestions) suggestions.innerHTML = "";
        displayTools(tools);
        openTool(tool);
    });
    return item;
}
if (searchInput) {
    searchInput.addEventListener("input", () => {
        const query = searchInput.value;
        const cleanQuery = query.trim().toLocaleLowerCase("tr");
        const filtered = tools.filter(tool =>
            `${tool.title} ${tool.description} ${tool.id}`
                .toLocaleLowerCase("tr")
                .includes(cleanQuery)
        );
        displayTools(cleanQuery ? filtered : tools);
        renderSuggestions(query);
    });

    searchInput.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            searchInput.value = "";
            if (suggestions) suggestions.innerHTML = "";
            displayTools(tools);
            searchInput.blur();
        }
    });
}

function escapeWifi(value) {
    return String(value).replace(/([\\;,:\"])/g, "\\$1");
}

function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
        return navigator.clipboard.writeText(text);
    }

    return new Promise((resolve, reject) => {
        const temporary = document.createElement("textarea");
        temporary.value = text;
        temporary.style.position = "fixed";
        temporary.style.opacity = "0";
        document.body.appendChild(temporary);
        temporary.select();

        try {
            const copied = document.execCommand("copy");
            temporary.remove();
            copied ? resolve() : reject(new Error("Kopyalama başarısız"));
        } catch (error) {
            temporary.remove();
            reject(error);
        }
    });
}

/* -------------------- HESAP MAKİNESİ İŞLEM MOTORU -------------------- */

function calculateExpression(expression, degreeMode = true) {
    const input = expression.replace(/\s+/g, "");
    const tokens = [];
    const tokenPattern = /(sin|cos|tan|sqrt|log|ln|abs|pi|e|(?:\d+\.?\d*|\.\d+)|[()+\-*/^%])/iy;
    let index = 0;

    while (index < input.length) {
        tokenPattern.lastIndex = index;
        const match = tokenPattern.exec(input);

        if (!match || match.index !== index) {
            throw new Error("Geçersiz karakter");
        }

        tokens.push(match[0]);
        index = tokenPattern.lastIndex;
    }

    let position = 0;

    const peek = () => tokens[position];
    const consume = () => tokens[position++];

    function parsePrimary() {
        const token = consume();

        if (token === undefined) {
            throw new Error("Eksik ifade");
        }

        const lower = token.toLowerCase();

        if (token === "(") {
            const value = parseAddSub();

            if (consume() !== ")") {
                throw new Error("Parantez hatası");
            }

            return value;
        }

        if (["sin", "cos", "tan", "sqrt", "log", "ln", "abs"].includes(lower)) {
            let argument;

            if (peek() === "(") {
                consume();
                argument = parseAddSub();

                if (consume() !== ")") {
                    throw new Error("Parantez hatası");
                }
            } else {
                argument = parseUnary();
            }

            switch (lower) {
                case "sin":
                    return Math.sin(degreeMode ? argument * Math.PI / 180 : argument);
                case "cos":
                    return Math.cos(degreeMode ? argument * Math.PI / 180 : argument);
                case "tan":
                    return Math.tan(degreeMode ? argument * Math.PI / 180 : argument);
                case "sqrt":
                    return Math.sqrt(argument);
                case "log":
                    return Math.log10(argument);
                case "ln":
                    return Math.log(argument);
                case "abs":
                    return Math.abs(argument);
            }
        }

        if (lower === "pi") return Math.PI;
        if (lower === "e") return Math.E;

        const number = Number(token);

        if (!Number.isFinite(number)) {
            throw new Error("Geçersiz sayı");
        }

        return number;
    }

    function parsePostfix() {
        let value = parsePrimary();

        while (peek() === "%") {
            consume();
            value /= 100;
        }

        return value;
    }

    function parsePower() {
        const base = parsePostfix();

        if (peek() === "^") {
            consume();
            return Math.pow(base, parseUnary());
        }

        return base;
    }

    function parseUnary() {
        if (peek() === "+") {
            consume();
            return parseUnary();
        }

        if (peek() === "-") {
            consume();
            return -parseUnary();
        }

        return parsePower();
    }

    function parseMultiplyDivide() {
        let value = parseUnary();

        while (peek() === "*" || peek() === "/") {
            const operator = consume();
            const next = parseUnary();

            value = operator === "*" ? value * next : value / next;
        }

        return value;
    }

    function parseAddSub() {
        let value = parseMultiplyDivide();

        while (peek() === "+" || peek() === "-") {
            const operator = consume();
            const next = parseMultiplyDivide();

            value = operator === "+" ? value + next : value - next;
        }

        return value;
    }

    if (tokens.length === 0) {
        throw new Error("Boş işlem");
    }

    const result = parseAddSub();

    if (position !== tokens.length || !Number.isFinite(result)) {
        throw new Error("Geçersiz işlem");
    }

    return result;
}
/* -------------------- ORTAK ARAÇ PENCERESİ -------------------- */

function openTool(tool) {
    if (typeof closeActiveToolModal === "function") {
        closeActiveToolModal();
    }

    const modal = document.createElement("div");
    modal.className = "tool-modal";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-label", tool.title);

    const content = document.createElement("div");
    content.className = "modal-content";

    if (tool.id === "qr") content.classList.add("qr-modal");
    if (tool.id === "calculator") content.classList.add("calculator-modal");

    content.innerHTML = `
        <button class="close-modal" type="button" aria-label="Kapat">×</button>
        <div class="tool-modal-body"></div>
    `;

    modal.appendChild(content);
    document.body.appendChild(modal);

    const body = content.querySelector(".tool-modal-body");
    let cleanupTool = () => {};
    let modalClosed = false;

    function closeModal() {
        if (modalClosed) return;

        modalClosed = true;

        try {
            cleanupTool();
        } catch (error) {
            console.error("Araç kapatılırken hata oluştu:", error);
        }

        document.removeEventListener("keydown", handleModalKeydown);
        modal.remove();

        if (closeActiveToolModal === closeModal) {
            closeActiveToolModal = null;
        }
    }

    function handleModalKeydown(event) {
        if (event.key === "Escape") {
            closeModal();
        }
    }

    content.querySelector(".close-modal").addEventListener("click", closeModal);
    document.addEventListener("keydown", handleModalKeydown);

    closeActiveToolModal = closeModal;

    /* -------------------- 1. QR CODE GENERATOR -------------------- */

    if (tool.id === "qr") {
        body.innerHTML = `
            <h2>QR Code Generator</h2>
            <p class="tool-subtitle">
                Metnini, bağlantını veya Wi-Fi bilgilerini QR koda dönüştür.
            </p>

            <div class="qr-form">
                <label for="qrType">QR kod türü</label>

                <select id="qrType">
                    <option value="text">Metin</option>
                    <option value="url">Web sitesi bağlantısı</option>
                    <option value="phone">Telefon numarası</option>
                    <option value="wifi">Wi-Fi bilgileri</option>
                </select>

                <div id="qrStandardFields">
                    <label for="qrInput" id="qrInputLabel">
                        Metin veya bağlantı
                    </label>

                    <input
                        id="qrInput"
                        type="text"
                        placeholder="Buraya yaz..."
                        autocomplete="off"
                    >
                </div>

                <div id="qrWifiFields" hidden>
                    <label for="wifiName">Wi-Fi adı</label>
                    <input
                        id="wifiName"
                        type="text"
                        placeholder="Wi-Fi adı"
                    >

                    <label for="wifiPassword">Wi-Fi şifresi</label>
                    <input
                        id="wifiPassword"
                        type="password"
                        placeholder="Wi-Fi şifresi"
                    >

                    <label for="wifiSecurity">Güvenlik türü</label>
                    <select id="wifiSecurity">
                        <option value="WPA">WPA / WPA2 / WPA3</option>
                        <option value="WEP">WEP</option>
                        <option value="nopass">Şifresiz</option>
                    </select>
                </div>

                <button
                    id="generateQr"
                    class="primary-tool-button"
                    type="button"
                >
                    QR Kod Oluştur
                </button>

                <p
                    id="qrMessage"
                    class="tool-message"
                    aria-live="polite"
                ></p>
            </div>

            <div class="qr-result-area">
                <div id="qrOutput" aria-label="Oluşturulan QR kod"></div>

                <button
                    id="downloadQr"
                    class="secondary-tool-button"
                    type="button"
                    disabled
                >
                    PNG olarak indir
                </button>
            </div>
        `;

        const qrType = body.querySelector("#qrType");
        const standardFields = body.querySelector("#qrStandardFields");
        const wifiFields = body.querySelector("#qrWifiFields");
        const qrInputLabel = body.querySelector("#qrInputLabel");
        const qrInput = body.querySelector("#qrInput");
        const qrOutput = body.querySelector("#qrOutput");
        const qrMessage = body.querySelector("#qrMessage");
        const downloadButton = body.querySelector("#downloadQr");

        qrType.addEventListener("change", () => {
            const isWifi = qrType.value === "wifi";

            standardFields.hidden = isWifi;
            wifiFields.hidden = !isWifi;

            if (qrType.value === "url") {
                qrInputLabel.textContent = "Web sitesi bağlantısı";
                qrInput.placeholder = "https://example.com";
            } else if (qrType.value === "phone") {
                qrInputLabel.textContent = "Telefon numarası";
                qrInput.placeholder = "+90...";
            } else {
                qrInputLabel.textContent = "Metin";
                qrInput.placeholder = "Buraya yaz...";
            }
        });

        body.querySelector("#generateQr").addEventListener("click", () => {
            qrOutput.innerHTML = "";
            downloadButton.disabled = true;

            if (typeof QRCode === "undefined") {
                qrMessage.textContent =
                    "QR kütüphanesi yüklenemedi. Sayfayı yenilemeyi dene.";
                return;
            }

            let value = "";

            if (qrType.value === "wifi") {
                const ssid = body.querySelector("#wifiName").value.trim();
                const password = body.querySelector("#wifiPassword").value;
                const security = body.querySelector("#wifiSecurity").value;

                if (!ssid) {
                    qrMessage.textContent = "Lütfen Wi-Fi adını yaz.";
                    return;
                }

                if (security !== "nopass" && !password) {
                    qrMessage.textContent = "Lütfen Wi-Fi şifresini yaz.";
                    return;
                }

                value =
                    `WIFI:T:${security};S:${escapeWifi(ssid)};` +
                    `P:${security === "nopass" ? "" : escapeWifi(password)};;`;

            } else {
                value = qrInput.value.trim();

                if (!value) {
                    qrMessage.textContent = "Lütfen önce bir metin gir.";
                    return;
                }

                if (qrType.value === "url" && !/^https?:\/\//i.test(value)) {
                    value = `https://${value}`;
                }

                if (qrType.value === "phone") {
                    value = `tel:${value.replace(/\s+/g, "")}`;
                }
            }

            try {
                new QRCode(qrOutput, {
                    text: value,
                    width: 220,
                    height: 220,
                    colorDark: "#172033",
                    colorLight: "#ffffff",
                    correctLevel: QRCode.CorrectLevel.H
                });

                qrMessage.textContent = "QR kodun hazır!";
                downloadButton.disabled = false;

            } catch (error) {
                console.error("QR oluşturma hatası:", error);
                qrMessage.textContent = "QR kod oluşturulamadı.";
            }
        });

        downloadButton.addEventListener("click", () => {
            const canvas = qrOutput.querySelector("canvas");
            const image = qrOutput.querySelector("img");

            const imageUrl = canvas
                ? canvas.toDataURL("image/png")
                : image?.src;

            if (!imageUrl) {
                qrMessage.textContent =
                    "Önce bir QR kod oluşturmalısın.";
                return;
            }

            const link = document.createElement("a");
            link.href = imageUrl;
            link.download = "toolbox-qr-code.png";
            link.click();
        });
    }
        /* -------------------- 2. NORMAL + BİLİMSEL HESAP MAKİNESİ -------------------- */

    else if (tool.id === "calculator") {
        body.innerHTML = `
            <h2>Calculator</h2>
            <p class="tool-subtitle">
                Normal veya bilimsel hesap makinesini kullan.
            </p>

            <div class="calculator-tabs">
                <button
                    class="calc-tab active"
                    type="button"
                    data-mode="normal"
                >
                    Normal
                </button>

                <button
                    class="calc-tab"
                    type="button"
                    data-mode="scientific"
                >
                    Scientific
                </button>
            </div>

            <div class="calc-display">
                <div id="calcExpression" aria-live="polite"></div>

                <input
                    id="calcResult"
                    type="text"
                    value="0"
                    readonly
                    aria-label="Hesap sonucu"
                >
            </div>

            <div class="angle-switch" hidden>
                <button id="degreeMode" class="active" type="button">
                    DEG
                </button>

                <button id="radianMode" type="button">
                    RAD
                </button>
            </div>

            <div class="calculator-buttons normal-buttons">
                <button data-value="clear" class="calc-special" type="button">AC</button>
                <button data-value="delete" class="calc-special" type="button">DEL</button>
                <button data-value="%" type="button">%</button>
                <button data-value="/" type="button">÷</button>

                <button data-value="7" type="button">7</button>
                <button data-value="8" type="button">8</button>
                <button data-value="9" type="button">9</button>
                <button data-value="*" type="button">×</button>

                <button data-value="4" type="button">4</button>
                <button data-value="5" type="button">5</button>
                <button data-value="6" type="button">6</button>
                <button data-value="-" type="button">−</button>

                <button data-value="1" type="button">1</button>
                <button data-value="2" type="button">2</button>
                <button data-value="3" type="button">3</button>
                <button data-value="+" type="button">+</button>

                <button data-value="sqrt(" type="button">√</button>
                <button data-value="0" type="button">0</button>
                <button data-value="." type="button">.</button>
                <button data-value="=" class="calc-equals" type="button">=</button>
            </div>

            <div class="calculator-buttons scientific-buttons" hidden>
                <button data-value="sin(" type="button">sin</button>
                <button data-value="cos(" type="button">cos</button>
                <button data-value="tan(" type="button">tan</button>
                <button data-value="sqrt(" type="button">√</button>

                <button data-value="log(" type="button">log</button>
                <button data-value="ln(" type="button">ln</button>
                <button data-value="^" type="button">xʸ</button>
                <button data-value="(" type="button">(</button>

                <button data-value=")" type="button">)</button>
                <button data-value="pi" type="button">π</button>
                <button data-value="e" type="button">e</button>
                <button data-value="%" type="button">%</button>

                <button data-value="clear" class="calc-special" type="button">AC</button>
                <button data-value="delete" class="calc-special" type="button">DEL</button>
                <button data-value="/" type="button">÷</button>
                <button data-value="*" type="button">×</button>

                <button data-value="7" type="button">7</button>
                <button data-value="8" type="button">8</button>
                <button data-value="9" type="button">9</button>
                <button data-value="-" type="button">−</button>

                <button data-value="4" type="button">4</button>
                <button data-value="5" type="button">5</button>
                <button data-value="6" type="button">6</button>
                <button data-value="+" type="button">+</button>

                <button data-value="1" type="button">1</button>
                <button data-value="2" type="button">2</button>
                <button data-value="3" type="button">3</button>
                <button data-value="=" class="calc-equals" type="button">=</button>

                <button data-value="0" type="button">0</button>
                <button data-value="." type="button">.</button>
            </div>

            <p id="calcMessage" class="tool-message" aria-live="polite"></p>
        `;

        let expression = "";
        let degreeMode = true;
        let justCalculated = false;

        const resultDisplay = body.querySelector("#calcResult");
        const expressionDisplay = body.querySelector("#calcExpression");
        const message = body.querySelector("#calcMessage");
        const normalButtons = body.querySelector(".normal-buttons");
        const scientificButtons = body.querySelector(".scientific-buttons");
        const angleSwitch = body.querySelector(".angle-switch");
                function updateCalculatorDisplay() {
            expressionDisplay.textContent = expression;
            resultDisplay.value = expression || "0";
        }

        function calculate() {
            if (!expression) return;

            try {
                const openCount = (expression.match(/\(/g) || []).length;
                const closeCount = (expression.match(/\)/g) || []).length;

                const completedExpression =
                    expression + ")".repeat(Math.max(0, openCount - closeCount));

                const result = calculateExpression(completedExpression, degreeMode);
                const formatted = Number(result.toPrecision(12)).toString();

                expressionDisplay.textContent = `${completedExpression} =`;
                resultDisplay.value = formatted;
                expression = formatted;
                justCalculated = true;
                message.textContent = "";

            } catch (error) {
                message.textContent = "Geçersiz işlem. Sayıları ve parantezleri kontrol et.";
            }
        }

        body.querySelectorAll(".calc-tab").forEach(tab => {
            tab.addEventListener("click", () => {
                body.querySelectorAll(".calc-tab").forEach(item => {
                    item.classList.remove("active");
                });

                tab.classList.add("active");

                const scientific = tab.dataset.mode === "scientific";

                normalButtons.hidden = scientific;
                scientificButtons.hidden = !scientific;
                angleSwitch.hidden = !scientific;
            });
        });

        body.querySelectorAll(".calculator-buttons button").forEach(button => {
            button.addEventListener("click", () => {
                const value = button.dataset.value;

                if (value === "clear") {
                    expression = "";
                    resultDisplay.value = "0";
                    expressionDisplay.textContent = "";
                    message.textContent = "";
                    justCalculated = false;
                    return;
                }

                if (value === "delete") {
                    if (justCalculated) {
                        expression = "";
                    } else {
                        expression = expression.slice(0, -1);
                    }

                    justCalculated = false;
                    updateCalculatorDisplay();
                    message.textContent = "";
                    return;
                }

                if (value === "=") {
                    calculate();
                    return;
                }

                if (justCalculated) {
                    if (
                        /^(\d|\.)$/.test(value) ||
                        value.endsWith("(") ||
                        value === "pi" ||
                        value === "e"
                    ) {
                        expression = "";
                    }

                    justCalculated = false;
                }

                expression += value;
                updateCalculatorDisplay();
                message.textContent = "";
            });
        });

        body.querySelector("#degreeMode").addEventListener("click", () => {
            degreeMode = true;
            body.querySelector("#degreeMode").classList.add("active");
            body.querySelector("#radianMode").classList.remove("active");
        });

        body.querySelector("#radianMode").addEventListener("click", () => {
            degreeMode = false;
            body.querySelector("#radianMode").classList.add("active");
            body.querySelector("#degreeMode").classList.remove("active");
        });

        const calculatorKeyboardHandler = event => {
            if (!document.body.contains(modal)) return;

            if (/^[0-9.+\-*/()%^]$/.test(event.key)) {
                event.preventDefault();
                expression += event.key;
                justCalculated = false;
                updateCalculatorDisplay();

            } else if (event.key === "Enter" || event.key === "=") {
                event.preventDefault();
                calculate();

            } else if (event.key === "Backspace") {
                event.preventDefault();
                expression = expression.slice(0, -1);
                justCalculated = false;
                updateCalculatorDisplay();
            }
        };

        document.addEventListener("keydown", calculatorKeyboardHandler);

        cleanupTool = () => {
            document.removeEventListener("keydown", calculatorKeyboardHandler);
        };
    }
        /* -------------------- 3. PASSWORD GENERATOR -------------------- */

    else if (tool.id === "password") {
        body.innerHTML = `
            <h2>Password Generator</h2>
            <p class="tool-subtitle">
                İhtiyacına göre güçlü ve rastgele bir şifre oluştur.
            </p>

            <div class="password-result-row">
                <input
                    id="generatedPassword"
                    type="text"
                    readonly
                    placeholder="Şifren burada görünecek"
                >

                <button
                    id="copyPassword"
                    class="secondary-tool-button"
                    type="button"
                >
                    Kopyala
                </button>
            </div>

            <div class="password-options">
                <label for="passwordLength">
                    Şifre uzunluğu:
                    <strong id="passwordLengthValue">16</strong>
                </label>

                <input
                    id="passwordLength"
                    type="range"
                    min="6"
                    max="64"
                    value="16"
                >

                <label>
                    <input id="includeUppercase" type="checkbox" checked>
                    Büyük harfler (A-Z)
                </label>

                <label>
                    <input id="includeLowercase" type="checkbox" checked>
                    Küçük harfler (a-z)
                </label>

                <label>
                    <input id="includeNumbers" type="checkbox" checked>
                    Sayılar (0-9)
                </label>

                <label>
                    <input id="includeSymbols" type="checkbox">
                    Semboller (!@#$...)
                </label>
            </div>

            <button
                id="generatePassword"
                class="primary-tool-button"
                type="button"
            >
                Yeni Şifre Oluştur
            </button>

            <p id="passwordMessage" class="tool-message" aria-live="polite"></p>

            <p class="tool-note">
                Oluşturulan şifre tarayıcında üretilir.
            </p>
        `;

        const lengthInput = body.querySelector("#passwordLength");
        const lengthValue = body.querySelector("#passwordLengthValue");
        const passwordOutput = body.querySelector("#generatedPassword");
        const passwordMessage = body.querySelector("#passwordMessage");

        lengthInput.addEventListener("input", () => {
            lengthValue.textContent = lengthInput.value;
        });

        function secureRandomIndex(max) {
            if (!window.crypto?.getRandomValues) {
                throw new Error("Güvenli rastgele sayı desteği yok.");
            }

            const limit = Math.floor(256 / max) * max;
            const byte = new Uint8Array(1);
            let value;

            do {
                window.crypto.getRandomValues(byte);
                value = byte[0];
            } while (value >= limit);

            return value % max;
        }

        function generatePassword() {
            const groups = [];

            if (body.querySelector("#includeUppercase").checked) {
                groups.push("ABCDEFGHIJKLMNOPQRSTUVWXYZ");
            }

            if (body.querySelector("#includeLowercase").checked) {
                groups.push("abcdefghijklmnopqrstuvwxyz");
            }

            if (body.querySelector("#includeNumbers").checked) {
                groups.push("0123456789");
            }

            if (body.querySelector("#includeSymbols").checked) {
                groups.push("!@#$%^&*()-_=+[]{};:,.?");
            }

            if (groups.length === 0) {
                passwordMessage.textContent =
                    "Lütfen en az bir karakter türü seç.";
                return;
            }

            const characters = groups.join("");
            const length = Number(lengthInput.value);
            let password = "";

            groups.forEach(group => {
                password += group[secureRandomIndex(group.length)];
            });

            while (password.length < length) {
                password += characters[secureRandomIndex(characters.length)];
            }

            const chars = password.split("");

            for (let i = chars.length - 1; i > 0; i--) {
                const j = secureRandomIndex(i + 1);
                [chars[i], chars[j]] = [chars[j], chars[i]];
            }

            passwordOutput.value = chars.join("");
            passwordMessage.textContent = "Şifren oluşturuldu.";
        }

        body.querySelector("#generatePassword").addEventListener(
            "click",
            generatePassword
        );

        body.querySelector("#copyPassword").addEventListener("click", async () => {
            if (!passwordOutput.value) {
                passwordMessage.textContent = "Önce bir şifre oluştur.";
                return;
            }

            try {
                await copyText(passwordOutput.value);
                passwordMessage.textContent = "Şifre kopyalandı.";
            } catch (error) {
                passwordMessage.textContent = "Kopyalama başarısız oldu.";
            }
        });

        generatePassword();
    }
        /* -------------------- 4. WORD COUNTER -------------------- */
    else if (tool.id === "word") {
        body.innerHTML = `
            <h2>Word Counter</h2>
            <p class="tool-subtitle">Metnini yaz veya yapıştır; sayılar anında güncellensin.</p>
            <textarea id="wordText" rows="8" placeholder="Metnini buraya yaz veya yapıştır..."></textarea>
            <div class="word-stats">
                <div class="word-stat"><strong id="wordCount">0</strong><span>Kelime</span></div>
                <div class="word-stat"><strong id="characterCount">0</strong><span>Karakter</span></div>
                <div class="word-stat"><strong id="characterNoSpaceCount">0</strong><span>Boşluksuz karakter</span></div>
                <div class="word-stat"><strong id="sentenceCount">0</strong><span>Cümle</span></div>
                <div class="word-stat"><strong id="paragraphCount">0</strong><span>Paragraf</span></div>
            </div>
            <button id="clearWordText" class="secondary-tool-button" type="button">Metni Temizle</button>
        `;

        const textArea = body.querySelector("#wordText");

        const updateWordStats = () => {
            const text = textArea.value;
            const trimmed = text.trim();

            const words = trimmed
                ? trimmed.split(/\s+/u).filter(Boolean).length
                : 0;

            const sentences = (text.match(/[.!?]+(?=\s|$)/gu) || []).length;
            const paragraphs = text.split(/\n\s*\n/u).filter(part => part.trim()).length;

            body.querySelector("#wordCount").textContent = words;
            body.querySelector("#characterCount").textContent = text.length;
            body.querySelector("#characterNoSpaceCount").textContent = text.replace(/\s/gu, "").length;
            body.querySelector("#sentenceCount").textContent = sentences;
            body.querySelector("#paragraphCount").textContent = paragraphs;
        };

        textArea.addEventListener("input", updateWordStats);

        body.querySelector("#clearWordText").addEventListener("click", () => {
            textArea.value = "";
            updateWordStats();
            textArea.focus();
        });
    }
        /* -------------------- 5. UNIT CONVERTER -------------------- */

    else if (tool.id === "converter") {
        body.innerHTML = `
            <h2>Unit Converter</h2>
            <p class="tool-subtitle">Bir kategori seç ve değerini dönüştür.</p>

            <label for="unitCategory">Kategori</label>
            <select id="unitCategory">
                <option value="length">Uzunluk</option>
                <option value="mass">Ağırlık</option>
                <option value="temperature">Sıcaklık</option>
                <option value="volume">Hacim</option>
                <option value="data">Veri miktarı</option>
            </select>

            <div class="converter-grid">
                <div>
                    <label for="unitFromValue">Değer</label>
                    <input id="unitFromValue" type="number" value="1" step="any">

                    <label for="unitFrom">Şu birimden</label>
                    <select id="unitFrom"></select>
                </div>

                <div class="converter-swap" aria-hidden="true">⇄</div>

                <div>
                    <label for="unitTo">Şu birime</label>
                    <select id="unitTo"></select>

                    <label for="unitResult">Sonuç</label>
                    <input id="unitResult" type="text" readonly value="">
                </div>
            </div>

            <p id="converterMessage" class="tool-message" aria-live="polite"></p>
        `;

        const unitDefinitions = {
            length: {
                m: ["Metre (m)", 1],
                km: ["Kilometre (km)", 1000],
                cm: ["Santimetre (cm)", 0.01],
                mm: ["Milimetre (mm)", 0.001],
                mi: ["Mil (mi)", 1609.344],
                ft: ["Feet (ft)", 0.3048],
                in: ["İnç (in)", 0.0254]
            },

            mass: {
                kg: ["Kilogram (kg)", 1],
                g: ["Gram (g)", 0.001],
                mg: ["Miligram (mg)", 0.000001],
                lb: ["Pound (lb)", 0.45359237],
                oz: ["Ons (oz)", 0.028349523125]
            },

            temperature: {
                C: ["Santigrat (°C)"],
                F: ["Fahrenheit (°F)"],
                K: ["Kelvin (K)"]
            },

            volume: {
                L: ["Litre (L)", 1],
                mL: ["Mililitre (mL)", 0.001],
                m3: ["Metreküp (m³)", 1000],
                gal: ["ABD galonu (gal)", 3.785411784]
            },

            data: {
                B: ["Byte (B)", 1],
                KB: ["Kilobyte (KB)", 1024],
                MB: ["Megabyte (MB)", 1024 ** 2],
                GB: ["Gigabyte (GB)", 1024 ** 3],
                TB: ["Terabyte (TB)", 1024 ** 4]
            }
        };

        const categorySelect = body.querySelector("#unitCategory");
        const fromSelect = body.querySelector("#unitFrom");
        const toSelect = body.querySelector("#unitTo");
        const fromValue = body.querySelector("#unitFromValue");
        const resultInput = body.querySelector("#unitResult");
        const converterMessage = body.querySelector("#converterMessage");

        function fillUnits() {
            const definitions = unitDefinitions[categorySelect.value];

            fromSelect.innerHTML = "";
            toSelect.innerHTML = "";

            Object.entries(definitions).forEach(([key, details]) => {
                const option1 = new Option(details[0], key);
                const option2 = new Option(details[0], key);

                fromSelect.add(option1);
                toSelect.add(option2);
            });

            toSelect.selectedIndex = Math.min(1, toSelect.options.length - 1);
            convertUnits();
        }

        function convertTemperature(value, from, to) {
            let celsius;

            if (from === "C") {
                celsius = value;
            } else if (from === "F") {
                celsius = (value - 32) * 5 / 9;
            } else {
                celsius = value - 273.15;
            }

            if (to === "C") return celsius;
            if (to === "F") return celsius * 9 / 5 + 32;

            return celsius + 273.15;
        }

        function convertUnits() {
            const value = Number(fromValue.value);

            if (fromValue.value === "" || !Number.isFinite(value)) {
                resultInput.value = "";
                converterMessage.textContent = "Geçerli bir sayı gir.";
                return;
            }

            let result;

            if (categorySelect.value === "temperature") {
                result = convertTemperature(
                    value,
                    fromSelect.value,
                    toSelect.value
                );
            } else {
                const definitions = unitDefinitions[categorySelect.value];

                result =
                    value *
                    definitions[fromSelect.value][1] /
                    definitions[toSelect.value][1];
            }

            resultInput.value = Number(result.toPrecision(12)).toString();
            converterMessage.textContent = "";
        }

        categorySelect.addEventListener("change", fillUnits);
        fromSelect.addEventListener("change", convertUnits);
        toSelect.addEventListener("change", convertUnits);
        fromValue.addEventListener("input", convertUnits);

        fillUnits();
    }

    /* -------------------- 6. COLOR PICKER -------------------- */
        else if (tool.id === "color") {
        body.innerHTML = `
            <h2>Color Picker</h2>
            <p class="tool-subtitle">Bir renk seç ve renk kodlarını kopyala.</p>

            <div class="color-picker-layout">
                <input
                    id="colorInput"
                    type="color"
                    value="#3978f6"
                    aria-label="Renk seç"
                >

                <div
                    id="colorPreview"
                    class="color-preview"
                    aria-label="Renk önizlemesi"
                ></div>
            </div>

            <div class="color-values">
                <label>HEX
                    <div class="color-copy-row">
                        <input id="hexValue" type="text" readonly>
                        <button type="button" data-copy="hexValue">Kopyala</button>
                    </div>
                </label>

                <label>RGB
                    <div class="color-copy-row">
                        <input id="rgbValue" type="text" readonly>
                        <button type="button" data-copy="rgbValue">Kopyala</button>
                    </div>
                </label>

                <label>HSL
                    <div class="color-copy-row">
                        <input id="hslValue" type="text" readonly>
                        <button type="button" data-copy="hslValue">Kopyala</button>
                    </div>
                </label>
            </div>

            <p id="colorMessage" class="tool-message" aria-live="polite"></p>
        `;

        const colorInput = body.querySelector("#colorInput");
        const preview = body.querySelector("#colorPreview");
        const hexValue = body.querySelector("#hexValue");
        const rgbValue = body.querySelector("#rgbValue");
        const hslValue = body.querySelector("#hslValue");
        const colorMessage = body.querySelector("#colorMessage");

        function hexToRgb(hex) {
            const value = hex.replace("#", "");

            return {
                r: parseInt(value.slice(0, 2), 16),
                g: parseInt(value.slice(2, 4), 16),
                b: parseInt(value.slice(4, 6), 16)
            };
        }

        function rgbToHsl(r, g, b) {
            r /= 255;
            g /= 255;
            b /= 255;

            const max = Math.max(r, g, b);
            const min = Math.min(r, g, b);
            const delta = max - min;

            let h = 0;
            let s = 0;

            const l = (max + min) / 2;

            if (delta !== 0) {
                s = delta / (1 - Math.abs(2 * l - 1));

                switch (max) {
                    case r:
                        h = ((g - b) / delta) % 6;
                        break;

                    case g:
                        h = (b - r) / delta + 2;
                        break;

                    default:
                        h = (r - g) / delta + 4;
                }

                h *= 60;

                if (h < 0) h += 360;
            }

            return {
                h: Math.round(h),
                s: Math.round(s * 100),
                l: Math.round(l * 100)
            };
        }

        function updateColor() {
            const hex = colorInput.value.toUpperCase();
            const { r, g, b } = hexToRgb(hex);
            const hsl = rgbToHsl(r, g, b);

            preview.style.backgroundColor = hex;
            hexValue.value = hex;
            rgbValue.value = `rgb(${r}, ${g}, ${b})`;
            hslValue.value = `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`;
        }

        colorInput.addEventListener("input", updateColor);

        body.querySelectorAll("[data-copy]").forEach(button => {
            button.addEventListener("click", async () => {
                const input = body.querySelector(`#${button.dataset.copy}`);

                try {
                    await copyText(input.value);
                    colorMessage.textContent = `${input.value} kopyalandı.`;
                } catch (error) {
                    colorMessage.textContent = "Kopyalama başarısız oldu.";
                }
            });
        });

        updateColor();
    }
        /* -------------------- 7. STOPWATCH & TIMER -------------------- */
            else if (tool.id === "stopwatch") {
        body.innerHTML = `
            <h2>Stopwatch & Timer</h2>
            <p class="tool-subtitle">Kronometre veya geri sayım sayacını kullan.</p>

            <div class="calculator-tabs timer-tabs">
                <button class="calc-tab active" type="button" data-mode="stopwatch">Kronometre</button>
                <button class="calc-tab" type="button" data-mode="timer">Sayaç</button>
            </div>

            <section id="stopwatchPanel" class="time-tool-panel">
                <div id="stopwatchDisplay" class="time-display">00:00.00</div>
                <div class="time-controls">
                    <button id="stopwatchStart" class="primary-tool-button" type="button">Başlat</button>
                    <button id="stopwatchReset" class="secondary-tool-button" type="button">Sıfırla</button>
                    <button id="stopwatchLap" class="secondary-tool-button" type="button" disabled>Tur</button>
                </div>
                <ol id="lapList" class="lap-list"></ol>
            </section>

            <section id="timerPanel" class="time-tool-panel" hidden>
                <div class="timer-inputs">
                    <label>Saat<input id="timerHours" type="number" min="0" max="99" value="0"></label>
                    <label>Dakika<input id="timerMinutes" type="number" min="0" max="59" value="1"></label>
                    <label>Saniye<input id="timerSeconds" type="number" min="0" max="59" value="0"></label>
                </div>
                <div id="timerDisplay" class="time-display">01:00</div>
                <div class="time-controls">
                    <button id="timerStart" class="primary-tool-button" type="button">Başlat</button>
                    <button id="timerReset" class="secondary-tool-button" type="button">Sıfırla</button>
                </div>
                <p id="timerMessage" class="tool-message" aria-live="polite"></p>
            </section>
        `;

        let stopwatchInterval = null;
        let stopwatchElapsed = 0;
        let stopwatchStartedAt = 0;
        let timerInterval = null;
        let timerRemaining = 60;
        let timerEndsAt = 0;
        let timerRunning = false;

        const stopwatchDisplay = body.querySelector("#stopwatchDisplay");
        const stopwatchStart = body.querySelector("#stopwatchStart");
        const stopwatchLap = body.querySelector("#stopwatchLap");
        const lapList = body.querySelector("#lapList");
        const timerDisplay = body.querySelector("#timerDisplay");
        const timerStart = body.querySelector("#timerStart");
        const timerMessage = body.querySelector("#timerMessage");

        function formatStopwatch(milliseconds) {
            const totalCentiseconds = Math.floor(milliseconds / 10);
            const centiseconds = totalCentiseconds % 100;
            const totalSeconds = Math.floor(totalCentiseconds / 100);
            const seconds = totalSeconds % 60;
            const minutes = Math.floor(totalSeconds / 60) % 60;
            const hours = Math.floor(totalSeconds / 3600);

            return `${String(minutes + hours * 60).padStart(2, "0")}:${String(seconds).padStart(2, "0")}.${String(centiseconds).padStart(2, "0")}`;
        }

        function updateStopwatch() {
            const elapsed =
                stopwatchElapsed +
                (stopwatchInterval ? Date.now() - stopwatchStartedAt : 0);

            stopwatchDisplay.textContent = formatStopwatch(elapsed);
        }

        stopwatchStart.addEventListener("click", () => {
            if (stopwatchInterval) {
                stopwatchElapsed += Date.now() - stopwatchStartedAt;
                clearInterval(stopwatchInterval);
                stopwatchInterval = null;
                stopwatchStart.textContent = "Devam Et";
                stopwatchLap.disabled = true;
            } else {
                stopwatchStartedAt = Date.now();
                stopwatchInterval = setInterval(updateStopwatch, 30);
                stopwatchStart.textContent = "Duraklat";
                stopwatchLap.disabled = false;
            }

            updateStopwatch();
        });

        body.querySelector("#stopwatchReset").addEventListener("click", () => {
            clearInterval(stopwatchInterval);
            stopwatchInterval = null;
            stopwatchElapsed = 0;
            stopwatchStart.textContent = "Başlat";
            stopwatchLap.disabled = true;
            lapList.innerHTML = "";
            updateStopwatch();
        });

        stopwatchLap.addEventListener("click", () => {
            const item = document.createElement("li");
            item.textContent =
                `Tur ${lapList.children.length + 1}: ${stopwatchDisplay.textContent}`;
            lapList.prepend(item);
        });

        function getTimerInputSeconds() {
            const hours = Math.max(
                0,
                Math.min(99, Number(body.querySelector("#timerHours").value) || 0)
            );

            const minutes = Math.max(
                0,
                Math.min(59, Number(body.querySelector("#timerMinutes").value) || 0)
            );

            const seconds = Math.max(
                0,
                Math.min(59, Number(body.querySelector("#timerSeconds").value) || 0)
            );

            return Math.floor(hours * 3600 + minutes * 60 + seconds);
        }

        function formatTimer(seconds) {
            const safeSeconds = Math.max(0, Math.ceil(seconds));
            const hours = Math.floor(safeSeconds / 3600);
            const minutes = Math.floor((safeSeconds % 3600) / 60);
            const remainingSeconds = safeSeconds % 60;

            return hours > 0
                ? `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(remainingSeconds).padStart(2, "0")}`
                : `${String(minutes).padStart(2, "0")}:${String(remainingSeconds).padStart(2, "0")}`;
        }

        function updateTimerDisplay() {
            timerDisplay.textContent = formatTimer(timerRemaining);
        }

        function stopTimer(completed = false) {
            clearInterval(timerInterval);
            timerInterval = null;
            timerRunning = false;
            timerStart.textContent = "Başlat";

            if (completed) {
                timerMessage.textContent = "Süre doldu!";
            }
        }

        function tickTimer() {
            timerRemaining = Math.max(0, (timerEndsAt - Date.now()) / 1000);
            updateTimerDisplay();

            if (timerRemaining <= 0) {
                stopTimer(true);
            }
        }

        timerStart.addEventListener("click", () => {
            if (timerRunning) {
                timerRemaining = Math.max(0, (timerEndsAt - Date.now()) / 1000);
                stopTimer(false);
                updateTimerDisplay();
                return;
            }

            if (timerRemaining <= 0) {
                timerRemaining = getTimerInputSeconds();
            }

            if (timerRemaining <= 0) {
                timerMessage.textContent = "Lütfen sıfırdan büyük bir süre gir.";
                return;
            }

            timerMessage.textContent = "";
            timerEndsAt = Date.now() + timerRemaining * 1000;
            timerRunning = true;
            timerStart.textContent = "Duraklat";
            timerInterval = setInterval(tickTimer, 100);
            tickTimer();
        });

        body.querySelector("#timerReset").addEventListener("click", () => {
            stopTimer(false);
            timerRemaining = getTimerInputSeconds();
            timerMessage.textContent = "";
            updateTimerDisplay();
        });

        ["#timerHours", "#timerMinutes", "#timerSeconds"].forEach(selector => {
            body.querySelector(selector).addEventListener("input", () => {
                if (!timerRunning) {
                    timerRemaining = getTimerInputSeconds();
                    updateTimerDisplay();
                }
            });
        });

        body.querySelectorAll(".timer-tabs .calc-tab").forEach(tab => {
            tab.addEventListener("click", () => {
                body.querySelectorAll(".timer-tabs .calc-tab").forEach(item => {
                    item.classList.remove("active");
                });

                tab.classList.add("active");

                const showTimer = tab.dataset.mode === "timer";
                body.querySelector("#stopwatchPanel").hidden = showTimer;
                body.querySelector("#timerPanel").hidden = !showTimer;
            });
        });

        updateStopwatch();
        updateTimerDisplay();

        cleanupTool = () => {
            clearInterval(stopwatchInterval);
            clearInterval(timerInterval);
        };
    }
        /* -------------------- 8. ZAR VE KAYIT SİSTEMİ -------------------- */
    else if (tool.id === "dice") {
        body.innerHTML = `
            <h2>Zar ve Kayıt Sistemi</h2>
            <p class="tool-subtitle">Zar atışlarını yap ve son 10 sonucu görüntüle.</p>

            <div class="dice-layout">
                <section class="dice-panel">
                    <h3>Ayarlar</h3>
                    <label class="dice-option">
                        <input id="diceAnimation" type="checkbox" checked>
                        Animasyon
                    </label>

                    <label class="dice-option">
                        <input id="diceSound" type="checkbox">
                        Ses
                    </label>

                    <p>Toplam atış: <strong id="diceTotalRolls">0</strong></p>

                    <button id="diceClear" class="secondary-tool-button" type="button">
                        Geçmişi temizle
                    </button>
                </section>

                <section class="dice-panel dice-stage">
                    <div id="diceFace" class="dice-face" role="img" aria-label="Zar: 1">
                        <span class="dice-pip"></span>
                        <span class="dice-pip"></span>
                        <span class="dice-pip"></span>
                        <span class="dice-pip"></span>
                        <span class="dice-pip active"></span>
                        <span class="dice-pip"></span>
                        <span class="dice-pip"></span>
                        <span class="dice-pip"></span>
                        <span class="dice-pip"></span>
                    </div>

                    <div id="diceResult" class="dice-result" aria-live="polite">
                        Zar atmaya hazır!
                    </div>

                    <button id="diceRoll" class="primary-tool-button" type="button">
                        Zar At
                    </button>
                </section>

                <section class="dice-panel">
                    <h3>Son 10 Atış</h3>
                    <ol id="diceHistory" class="dice-history"></ol>
                </section>
            </div>
        `;

        const face = body.querySelector("#diceFace");
        const pips = Array.from(face.querySelectorAll(".dice-pip"));
        const result = body.querySelector("#diceResult");
        const rollButton = body.querySelector("#diceRoll");
        const animationToggle = body.querySelector("#diceAnimation");
        const soundToggle = body.querySelector("#diceSound");
        const historyList = body.querySelector("#diceHistory");
        const totalLabel = body.querySelector("#diceTotalRolls");

        const historyKey = "toolbox_dice_history_v1";
        const totalKey = "toolbox_dice_total_v1";

        const pipPositions = {
            1: [4],
            2: [0, 8],
            3: [0, 4, 8],
            4: [0, 2, 6, 8],
            5: [0, 2, 4, 6, 8],
            6: [0, 2, 3, 5, 6, 8]
        };

        let rollHistory = [];
        let totalRolls = 0;
        let rollTimeout = null;
        let audioContext = null;

        try {
            const savedHistory = JSON.parse(
                localStorage.getItem(historyKey) || "[]"
            );

            if (Array.isArray(savedHistory)) {
                rollHistory = savedHistory
                    .filter(entry =>
                        entry &&
                        Number.isInteger(entry.value) &&
                        entry.value >= 1 &&
                        entry.value <= 6
                    )
                    .slice(0, 10);
            }

            const savedTotal = Number(localStorage.getItem(totalKey));

            totalRolls =
                Number.isSafeInteger(savedTotal) && savedTotal >= 0
                    ? savedTotal
                    : rollHistory.length;

        } catch (error) {
            rollHistory = [];
            totalRolls = 0;
        }

        function saveDiceData() {
            try {
                localStorage.setItem(historyKey, JSON.stringify(rollHistory));
                localStorage.setItem(totalKey, String(totalRolls));
            } catch (error) {
                result.textContent =
                    "Tarayıcı kayıt alanına erişilemedi; bu oturumda çalışmaya devam edebilirsin.";
            }
        }

        function updateDiceFace(value) {
            const active = new Set(pipPositions[value]);

            pips.forEach((pip, index) => {
                pip.classList.toggle("active", active.has(index));
            });

            face.setAttribute("aria-label", `Zar: ${value}`);
        }

        function renderDiceHistory() {
            historyList.innerHTML = "";

            if (rollHistory.length === 0) {
                const empty = document.createElement("li");
                empty.textContent = "Henüz atış yok.";
                historyList.appendChild(empty);
            } else {
                rollHistory.forEach((entry, index) => {
                    const item = document.createElement("li");
                    const value = document.createElement("span");
                    const time = document.createElement("small");

                    value.textContent =
                        `Atış ${Math.max(1, totalRolls - index)}: ${entry.value}`;

                    time.textContent = entry.time || "";

                    item.append(value, time);
                    historyList.appendChild(item);
                });
            }

            totalLabel.textContent = String(totalRolls);
        }

        function randomDiceValue() {
            if (window.crypto && typeof window.crypto.getRandomValues === "function") {
                const values = new Uint32Array(1);
                const range = 0x100000000;
                const limit = range - (range % 6);

                do {
                    window.crypto.getRandomValues(values);
                } while (values[0] >= limit);

                return (values[0] % 6) + 1;
            }

            return Math.floor(Math.random() * 6) + 1;
        }

        function playDiceSound() {
            try {
                const AudioContextClass =
                    window.AudioContext || window.webkitAudioContext;

                if (!AudioContextClass) return;

                if (!audioContext || audioContext.state === "closed") {
                    audioContext = new AudioContextClass();
                }

                if (audioContext.state === "suspended") {
                    audioContext.resume();
                }

                const oscillator = audioContext.createOscillator();
                const gain = audioContext.createGain();
                const now = audioContext.currentTime;

                oscillator.type = "triangle";
                oscillator.frequency.setValueAtTime(430, now);
                oscillator.frequency.exponentialRampToValueAtTime(190, now + 0.16);

                gain.gain.setValueAtTime(0.10, now);
                gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);

                oscillator.connect(gain);
                gain.connect(audioContext.destination);

                oscillator.start(now);
                oscillator.stop(now + 0.19);

            } catch (error) {
                // Ses desteklenmese bile zar normal şekilde çalışır.
            }
        }
                function finishRoll(value) {
            if (!document.body.contains(modal)) return;

            updateDiceFace(value);
            result.textContent = `Gelen sayı: ${value}`;

            rollHistory.unshift({
                value,
                time: new Date().toLocaleTimeString("tr-TR", {
                    hour: "2-digit",
                    minute: "2-digit",
                    second: "2-digit"
                })
            });

            rollHistory = rollHistory.slice(0, 10);
            totalRolls += 1;

            saveDiceData();
            renderDiceHistory();

            face.classList.remove("rolling");
            rollButton.disabled = false;
            rollTimeout = null;
        }

        rollButton.addEventListener("click", () => {
            if (rollButton.disabled) return;

            const value = randomDiceValue();
            rollButton.disabled = true;

            if (soundToggle.checked) playDiceSound();

            if (animationToggle.checked) {
                face.classList.remove("rolling");
                void face.offsetWidth;
                face.classList.add("rolling");

                rollTimeout = window.setTimeout(
                    () => finishRoll(value),
                    680
                );
            } else {
                finishRoll(value);
            }
        });

        body.querySelector("#diceClear").addEventListener("click", () => {
            if (rollTimeout !== null) {
                window.clearTimeout(rollTimeout);
                rollTimeout = null;
            }

            face.classList.remove("rolling");
            rollButton.disabled = false;

            rollHistory = [];
            totalRolls = 0;

            saveDiceData();
            renderDiceHistory();

            result.textContent = "Geçmiş temizlendi.";
            updateDiceFace(1);
        });

        updateDiceFace(1);
        renderDiceHistory();

        cleanupTool = () => {
            if (rollTimeout !== null) {
                window.clearTimeout(rollTimeout);
            }

            if (
                audioContext &&
                typeof audioContext.close === "function" &&
                audioContext.state !== "closed"
            ) {
                audioContext.close().catch(() => {});
            }
        };
    }
        /* -------------------- 9. FOTOĞRAF YAPBOZU -------------------- */
    else if (tool.id === "puzzle") {
        body.innerHTML = `
            <h2>Fotoğraf Yapbozu</h2>
            <p class="tool-subtitle">
                Cihazından bir fotoğraf seç. Parçaları doğru yerlere sürükleyerek yapbozu tamamla.
            </p>

            <div class="puzzle-controls">
                <label for="puzzleFile">
                    Fotoğraf seç
                    <input id="puzzleFile" type="file" accept="image/*">
                </label>

                <label for="puzzleCount">
                    Parça sayısı
                    <select id="puzzleCount">
                        <option value="12">12 parça</option>
                        <option value="24">24 parça</option>
                        <option value="48">48 parça</option>
                        <option value="100">100 parça</option>
                        <option value="200">200 parça</option>
                    </select>
                </label>

                <button id="puzzleStart" class="primary-tool-button" type="button" disabled>
                    Yapbozu Başlat
                </button>

                <button id="puzzleRestart" class="secondary-tool-button" type="button" disabled>
                    Yeniden Karıştır
                </button>
            </div>

            <p id="puzzleStatus" class="tool-message" aria-live="polite">
                Başlamak için cihazından bir fotoğraf seç.
            </p>

            <div class="puzzle-workspace">
                <section class="puzzle-panel">
                    <h3>Karışık parçalar</h3>
                    <div id="puzzleTray" class="puzzle-tray"></div>
                </section>

                <section class="puzzle-panel">
                    <h3>Yapboz tahtası</h3>
                    <div id="puzzleBoardWrap" class="puzzle-board-wrap"></div>
                </section>
            </div>
        `;

        const fileInput = body.querySelector("#puzzleFile");
        const countSelect = body.querySelector("#puzzleCount");
        const startButton = body.querySelector("#puzzleStart");
        const restartButton = body.querySelector("#puzzleRestart");
        const status = body.querySelector("#puzzleStatus");
        const tray = body.querySelector("#puzzleTray");
        const boardWrap = body.querySelector("#puzzleBoardWrap");

        const gridOptions = {
            12: [4, 3],
            24: [6, 4],
            48: [8, 6],
            100: [10, 10],
            200: [20, 10]
        };

        let selectedImage = null;
        let selectedObjectUrl = null;
        let imageLoadToken = 0;
        let completionTimers = [];
        let completionInProgress = false;
        let pointerMoveHandler = null;
        let pointerUpHandler = null;
        let dragState = null;
        let currentBoard = null;
        let currentPuzzleCount = 0;
        let placedCount = 0;
        let currentColumns = 0;
        let currentTileWidth = 0;
        let currentTileHeight = 0;
        let currentTabSize = 0;

        tray.style.maxHeight = "340px";
        tray.style.overflowY = "auto";
        tray.style.alignContent = "flex-start";
        tray.style.justifyContent = "center";

        function clearCompletionTimers() {
            completionTimers.forEach(timerId => window.clearTimeout(timerId));
            completionTimers = [];
        }

        function resetCompletionSequence() {
            clearCompletionTimers();
            completionInProgress = false;

            if (currentBoard) {
                currentBoard.classList.remove("puzzle-is-completing");
            }

            const overlay = boardWrap.querySelector(".puzzle-finish-overlay");
            if (overlay) overlay.remove();
        }

        function releaseSelectedImage() {
            imageLoadToken += 1;

            if (selectedObjectUrl) {
                URL.revokeObjectURL(selectedObjectUrl);
                selectedObjectUrl = null;
            }

            selectedImage = null;
        }

        function clearDragListeners() {
            if (pointerMoveHandler) {
                document.removeEventListener("pointermove", pointerMoveHandler);
            }

            if (pointerUpHandler) {
                document.removeEventListener("pointerup", pointerUpHandler);
                document.removeEventListener("pointercancel", pointerUpHandler);
            }

            pointerMoveHandler = null;
            pointerUpHandler = null;
            dragState = null;
        }

        function showCompletionSequence() {
            if (completionInProgress || !currentBoard || !selectedImage) return;

            completionInProgress = true;
            startButton.disabled = true;
            restartButton.disabled = true;
            currentBoard.classList.add("puzzle-is-completing");

            const overlay = document.createElement("div");
            overlay.className = "puzzle-finish-overlay";
            overlay.setAttribute("aria-live", "polite");

            const preview = document.createElement("img");
            preview.className = "puzzle-finish-preview";
            preview.alt = "Tamamlanan yapboz fotoğrafı";
            preview.src = selectedImage.src;

            const message = document.createElement("div");
            message.className = "puzzle-finish-message";

            const title = document.createElement("div");
            title.className = "puzzle-finish-title";
            title.textContent = "Tebrikler, Mükemmelsin!";

            const emoji = document.createElement("div");
            emoji.className = "puzzle-finish-emoji";
            emoji.setAttribute("aria-label", "Parti");
            emoji.textContent = "🎉";

            message.append(title, emoji);
            overlay.append(preview, message);
            currentBoard.appendChild(overlay);

            completionTimers.push(window.setTimeout(() => {
                preview.classList.add("fade-away");
            }, 1500));

            completionTimers.push(window.setTimeout(() => {
                preview.remove();
                message.classList.add("visible");
                status.textContent = `${currentPuzzleCount} / ${currentPuzzleCount} parça tamamlandı!`;
                startButton.disabled = false;
                restartButton.disabled = false;
            }, 2350));
        }

        // Bir kenar boyunca, komşu parçayla birleşen çıkıntı/oyuk şeklini çizer.
        function traceJigsawEdge(ctx, x1, y1, x2, y2, direction, depth) {
            if (!direction) {
                ctx.lineTo(x2, y2);
                return;
            }

            const dx = x2 - x1;
            const dy = y2 - y1;
            const length = Math.hypot(dx, dy) || 1;
            const normalX = dy / length;
            const normalY = -dx / length;

            const point = (t, amount = 0) => ({
                x: x1 + dx * t + normalX * direction * amount,
                y: y1 + dy * t + normalY * direction * amount
            });

            const start = point(0.32);
            const curveStart = point(0.40, depth * 0.55);
            const controlA = point(0.32, depth * 0.22);
            const controlB = point(0.35, depth * 1.02);
            const controlC = point(0.65, depth * 1.02);
            const curveEnd = point(0.60, depth * 0.55);
            const controlD = point(0.68, depth * 0.22);
            const end = point(0.68);

            ctx.lineTo(start.x, start.y);
            ctx.quadraticCurveTo(
                controlA.x, controlA.y,
                curveStart.x, curveStart.y
            );
            ctx.bezierCurveTo(
                controlB.x, controlB.y,
                controlC.x, controlC.y,
                curveEnd.x, curveEnd.y
            );
            ctx.quadraticCurveTo(
                controlD.x, controlD.y,
                end.x, end.y
            );
            ctx.lineTo(x2, y2);
        }

        function tracePiecePath(ctx, tileWidth, tileHeight, tab, edges) {
            const left = tab;
            const top = tab;
            const right = tab + tileWidth;
            const bottom = tab + tileHeight;

            ctx.beginPath();
            ctx.moveTo(left, top);
            traceJigsawEdge(ctx, left, top, right, top, edges.top, tab);
            traceJigsawEdge(ctx, right, top, right, bottom, edges.right, tab);
            traceJigsawEdge(ctx, right, bottom, left, bottom, edges.bottom, tab);
            traceJigsawEdge(ctx, left, bottom, left, top, edges.left, tab);
            ctx.closePath();
        }

        function getPieceEdges(row, column, columns, rows, horizontalEdges, verticalEdges) {
            return {
                top: row === 0 ? 0 : -verticalEdges[row - 1][column],
                right: column === columns - 1 ? 0 : horizontalEdges[row][column],
                bottom: row === rows - 1 ? 0 : verticalEdges[row][column],
                left: column === 0 ? 0 : -horizontalEdges[row][column - 1]
            };
        }

        function createPuzzlePiece(index, columns, rows, sourceCanvas, boardWidth, boardHeight,
            tileWidth, tileHeight, tab, horizontalEdges, verticalEdges) {
            const row = Math.floor(index / columns);
            const column = index % columns;
            const pieceWidth = tileWidth + tab * 2;
            const pieceHeight = tileHeight + tab * 2;
            const canvas = document.createElement("canvas");
            const pixelRatio = 2;

            canvas.width = Math.max(1, Math.ceil(pieceWidth * pixelRatio));
            canvas.height = Math.max(1, Math.ceil(pieceHeight * pixelRatio));
            canvas.style.width = `${pieceWidth}px`;
            canvas.style.height = `${pieceHeight}px`;
            canvas.className = "puzzle-piece";
            canvas.dataset.index = String(index);
            canvas.dataset.placed = "false";
            canvas.dataset.fullWidth = String(pieceWidth);
            canvas.dataset.fullHeight = String(pieceHeight);
            canvas.setAttribute("role", "img");
            canvas.setAttribute("aria-label", `Karışık yapboz parçası ${index + 1}`);

            const ctx = canvas.getContext("2d");
            if (!ctx) throw new Error("Tarayıcı çizim alanını başlatamadı.");

            ctx.scale(pixelRatio, pixelRatio);
            const edges = getPieceEdges(
                row, column, columns, rows, horizontalEdges, verticalEdges
            );

            tracePiecePath(ctx, tileWidth, tileHeight, tab, edges);
            ctx.save();
            ctx.clip();
            ctx.drawImage(
                sourceCanvas,
                tab - column * tileWidth,
                tab - row * tileHeight,
                boardWidth,
                boardHeight
            );
            ctx.restore();

            tracePiecePath(ctx, tileWidth, tileHeight, tab, edges);
            ctx.lineWidth = 1.5;
            ctx.strokeStyle = "rgba(255, 255, 255, 0.95)";
            ctx.stroke();

            canvas.addEventListener("pointerdown", event => startDraggingPiece(event, canvas));
            return canvas;
        }
                function startDraggingPiece(event, piece) {
            if (piece.dataset.placed === "true" || completionInProgress) return;
            if (event.pointerType === "mouse" && event.button !== 0) return;

            event.preventDefault();
            clearDragListeners();

            const rect = piece.getBoundingClientRect();
            dragState = {
                piece,
                index: Number(piece.dataset.index),
                pointerId: event.pointerId,
                offsetX: event.clientX - rect.left,
                offsetY: event.clientY - rect.top,
                originalWidth: piece.style.width,
                originalHeight: piece.style.height
            };

            piece.classList.add("dragging");
            piece.style.position = "fixed";
            piece.style.left = `${rect.left}px`;
            piece.style.top = `${rect.top}px`;
            piece.style.width = `${rect.width}px`;
            piece.style.height = `${rect.height}px`;
            piece.style.zIndex = "9999";
            piece.style.pointerEvents = "none";

            pointerMoveHandler = moveEvent => {
                if (!dragState || moveEvent.pointerId !== dragState.pointerId) return;
                moveEvent.preventDefault();
                piece.style.left = `${moveEvent.clientX - dragState.offsetX}px`;
                piece.style.top = `${moveEvent.clientY - dragState.offsetY}px`;
            };

            pointerUpHandler = upEvent => {
                if (!dragState || upEvent.pointerId !== dragState.pointerId) return;
                upEvent.preventDefault();

                const activeDrag = dragState;
                const hitElement = upEvent.type === "pointercancel"
                    ? null
                    : document.elementFromPoint(upEvent.clientX, upEvent.clientY);
                const targetSlot = hitElement?.closest?.(".puzzle-slot");
                const isCorrectSlot = Boolean(
                    targetSlot &&
                    Number(targetSlot.dataset.index) === activeDrag.index &&
                    targetSlot.dataset.filled !== "true"
                );

                clearDragListeners();
                activeDrag.piece.classList.remove("dragging");

                if (isCorrectSlot) {
                    const row = Math.floor(activeDrag.index / currentColumns);
                    const column = activeDrag.index % currentColumns;
                    const placedPiece = activeDrag.piece;

                    targetSlot.dataset.filled = "true";
                    targetSlot.style.background = "transparent";
                    placedPiece.dataset.placed = "true";
                    placedPiece.classList.add("placed");
                    placedPiece.style.position = "absolute";
                    placedPiece.style.left = `${column * currentTileWidth - currentTabSize}px`;
                    placedPiece.style.top = `${row * currentTileHeight - currentTabSize}px`;
                    placedPiece.style.width = `${placedPiece.dataset.fullWidth}px`;
                    placedPiece.style.height = `${placedPiece.dataset.fullHeight}px`;
                    placedPiece.style.zIndex = "5";
                    placedPiece.style.pointerEvents = "none";
                    currentBoard.appendChild(placedPiece);

                    placedCount += 1;
                    status.textContent = `${placedCount} / ${currentPuzzleCount} parça tamamlandı.`;

                    if (placedCount === currentPuzzleCount) {
                        showCompletionSequence();
                    }
                } else {
                    const returnedPiece = activeDrag.piece;
                    returnedPiece.style.position = "";
                    returnedPiece.style.left = "";
                    returnedPiece.style.top = "";
                    returnedPiece.style.zIndex = "";
                    returnedPiece.style.pointerEvents = "";
                    returnedPiece.style.width = activeDrag.originalWidth;
                    returnedPiece.style.height = activeDrag.originalHeight;
                    tray.appendChild(returnedPiece);
                }
            };

            document.addEventListener("pointermove", pointerMoveHandler, { passive: false });
            document.addEventListener("pointerup", pointerUpHandler);
            document.addEventListener("pointercancel", pointerUpHandler);
        }

        function shuffleArray(items) {
            for (let index = items.length - 1; index > 0; index -= 1) {
                const randomIndex = Math.floor(Math.random() * (index + 1));
                [items[index], items[randomIndex]] = [items[randomIndex], items[index]];
            }
            return items;
        }

        function buildPuzzle() {
            if (!selectedImage || !selectedImage.naturalWidth || !selectedImage.naturalHeight) {
                status.textContent = "Önce geçerli bir fotoğraf seçmelisin.";
                return;
            }

            resetCompletionSequence();
            clearDragListeners();
            tray.innerHTML = "";
            boardWrap.innerHTML = "";
            currentBoard = null;
            placedCount = 0;

            const requestedCount = Number(countSelect.value);
            const [columns, rows] = gridOptions[requestedCount] || gridOptions[12];
            currentPuzzleCount = columns * rows;
            currentColumns = columns;

            const naturalWidth = selectedImage.naturalWidth;
            const naturalHeight = selectedImage.naturalHeight;
            const availableWidth = Math.max(240, Math.min(640, boardWrap.clientWidth || 640));
            const availableHeight = Math.max(220, Math.min(440, window.innerHeight * 0.55));
            const scale = Math.min(availableWidth / naturalWidth, availableHeight / naturalHeight, 1);
            const boardWidth = Math.max(1, Math.round(naturalWidth * scale));
            const boardHeight = Math.max(1, Math.round(naturalHeight * scale));
            const tileWidth = boardWidth / columns;
            const tileHeight = boardHeight / rows;
            const tab = Math.max(1.5, Math.min(12, Math.min(tileWidth, tileHeight) * 0.20));

            currentTileWidth = tileWidth;
            currentTileHeight = tileHeight;
            currentTabSize = tab;

            const board = document.createElement("div");
            board.className = "puzzle-board";
            board.setAttribute("aria-label", "Yapboz tahtası");
            board.style.position = "relative";
            board.style.display = "grid";
            board.style.gridTemplateColumns = `repeat(${columns}, minmax(0, 1fr))`;
            board.style.gridTemplateRows = `repeat(${rows}, minmax(0, 1fr))`;
            board.style.width = `${boardWidth}px`;
            board.style.height = `${boardHeight}px`;
            board.style.margin = "0 auto";
            board.style.overflow = "visible";

            for (let index = 0; index < currentPuzzleCount; index += 1) {
                const slot = document.createElement("div");
                slot.className = "puzzle-slot";
                slot.dataset.index = String(index);
                slot.dataset.filled = "false";
                slot.setAttribute("aria-label", `Parça yeri ${index + 1}`);
                slot.style.background = "rgba(255, 255, 255, 0.42)";
                board.appendChild(slot);
            }

            boardWrap.appendChild(board);
            currentBoard = board;

            const horizontalEdges = Array.from({ length: rows }, () =>
                Array.from({ length: Math.max(0, columns - 1) }, () =>
                    Math.random() < 0.5 ? -1 : 1
                )
            );
            const verticalEdges = Array.from({ length: Math.max(0, rows - 1) }, () =>
                Array.from({ length: columns }, () => Math.random() < 0.5 ? -1 : 1)
            );

            try {
                // Fotoğrafı bir kez yeniden boyutlandır; her parçada aynı kaynak kullanılır.
                const sourceCanvas = document.createElement("canvas");
                sourceCanvas.width = Math.max(1, Math.round(boardWidth * 2));
                sourceCanvas.height = Math.max(1, Math.round(boardHeight * 2));
                const sourceContext = sourceCanvas.getContext("2d");
                if (!sourceContext) throw new Error("Fotoğraf çizim alanı oluşturulamadı.");
                sourceContext.drawImage(
                    selectedImage,
                    0,
                    0,
                    sourceCanvas.width,
                    sourceCanvas.height
                );

                const pieces = [];
                for (let index = 0; index < currentPuzzleCount; index += 1) {
                    pieces.push(createPuzzlePiece(
                        index, columns, rows, sourceCanvas, boardWidth, boardHeight,
                        tileWidth, tileHeight, tab, horizontalEdges, verticalEdges
                    ));
                }

                const previewScale = Math.min(
                    1,
                    72 / (tileWidth + tab * 2),
                    72 / (tileHeight + tab * 2)
                );

                shuffleArray(pieces).forEach(piece => {
                    const fullWidth = Number(piece.dataset.fullWidth);
                    const fullHeight = Number(piece.dataset.fullHeight);
                    piece.style.width = `${fullWidth * previewScale}px`;
                    piece.style.height = `${fullHeight * previewScale}px`;
                    tray.appendChild(piece);
                });
            } catch (error) {
                console.error("Yapboz parçaları oluşturulamadı:", error);
                tray.innerHTML = "";
                boardWrap.innerHTML = "";
                currentBoard = null;
                status.textContent = "Yapboz oluşturulamadı. Daha küçük bir fotoğrafla tekrar dene.";
                return;
            }

            startButton.disabled = false;
            restartButton.disabled = false;
            startButton.textContent = "Yeniden Oluştur";
            status.textContent = `${currentPuzzleCount} parçalı yapboz hazır! Parçaları doğru yerlere sürükle.`;
        }

        fileInput.addEventListener("change", () => {
            const file = fileInput.files && fileInput.files[0];
            if (!file) return;
            fileInput.value = "";

            resetCompletionSequence();
            clearDragListeners();
            tray.innerHTML = "";
            boardWrap.innerHTML = "";
            currentBoard = null;
            startButton.disabled = true;
            restartButton.disabled = true;

            releaseSelectedImage();

            if (!file.type.startsWith("image/")) {
                status.textContent = "Lütfen JPG, PNG veya WEBP gibi bir fotoğraf dosyası seç.";
                return;
            }

            const thisLoadToken = imageLoadToken;
            const objectUrl = URL.createObjectURL(file);
            selectedObjectUrl = objectUrl;
            selectedImage = null;
            status.textContent = "Fotoğraf yükleniyor...";

            const image = new Image();
            image.onload = () => {
                if (thisLoadToken !== imageLoadToken) {
                    URL.revokeObjectURL(objectUrl);
                    return;
                }

                selectedImage = image;
                startButton.disabled = false;
                buildPuzzle();
            };

            image.onerror = () => {
                if (thisLoadToken !== imageLoadToken) return;
                URL.revokeObjectURL(objectUrl);
                selectedObjectUrl = null;
                selectedImage = null;
                startButton.disabled = true;
                restartButton.disabled = true;
                status.textContent = "Fotoğraf açılamadı. Başka bir resim dosyası dene.";
            };

            image.src = objectUrl;
        });

        startButton.addEventListener("click", buildPuzzle);
        restartButton.addEventListener("click", buildPuzzle);

        countSelect.addEventListener("change", () => {
            if (selectedImage) {
                status.textContent = `${countSelect.value} parça seçildi. Değişikliği uygulamak için Yapbozu Yeniden Oluştur'a bas.`;
            }
        });

        cleanupTool = () => {
            clearCompletionTimers();
            clearDragListeners();
            releaseSelectedImage();
        };
    }
}
displayTools(tools);