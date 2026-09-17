/* ========================================================= 
   SFV-X STORY 
   CREATE STORY - LANGUAGE PAGE 
   ========================================================= */ 
 
 
/* ========================================================= 
   CONFIGURATION 
   ========================================================= */ 
 
const LANGUAGE_CONFIG = { 
 
    storageKey: "sfvx_create_story_language", 
 
    interfaceStorageKey: "sfvx_interface_language", 
 
    nextPage: "../country/country.html", 
 
    startPage: "../start/start.html" 
 
}; 
 
 
/* ========================================================= 
   INTERFACE LANGUAGES 
   ========================================================= */ 
 
const INTERFACE_LANGUAGES = { 
 
    ar: { 
        name: "العربية", 
        native: "العربية", 
        direction: "rtl" 
    }, 
 
    en: { 
        name: "English", 
        native: "English", 
        direction: "ltr" 
    }, 
 
    de: { 
        name: "Deutsch", 
        native: "Deutsch", 
        direction: "ltr" 
    }, 
 
    fr: { 
        name: "Français", 
        native: "Français", 
        direction: "ltr" 
    }, 
 
    es: { 
        name: "Español", 
        native: "Español", 
        direction: "ltr" 
    }, 
 
    it: { 
        name: "Italiano", 
        native: "Italiano", 
        direction: "ltr" 
    }, 
 
    pt: { 
        name: "Português", 
        native: "Português", 
        direction: "ltr" 
    }, 
 
    tr: { 
        name: "Türkçe", 
        native: "Türkçe", 
        direction: "ltr" 
    }, 
 
    ru: { 
        name: "Русский", 
        native: "Русский", 
        direction: "ltr" 
    }, 
 
    zh: { 
        name: "中文", 
        native: "中文", 
        direction: "ltr" 
    }, 
 
    ja: { 
        name: "日本語", 
        native: "日本語", 
        direction: "ltr" 
    } 
 
}; 
 
 
/* ========================================================= 
   INTERFACE TRANSLATIONS 
   ========================================================= */ 
 
const INTERFACE_TRANSLATIONS = { 
 
    ar: { 
        title: "اختر لغة قصتك", 
        description: 
            "اختر اللغة الأساسية التي ستُكتب بها قصتك. يمكنك لاحقًا تحديد البلدان التي تريد استهدافها.", 
        step: "الخطوة 2 من 4", 
        back: "رجوع", 
        search: "ابحث عن لغة...", 
        searchLabel: "البحث عن لغة", 
        selectedNone: "لم يتم اختيار لغة بعد", 
        selectedPrefix: "لغة القصة:", 
        noResultsTitle: "لم نجد هذه اللغة", 
        noResultsText: 
            "جرّب البحث باسم اللغة بالعربية أو بلغتها الأصلية.", 
        info: 
            "سيتم استخدام هذه اللغة كلغة أساسية لقصتك في الخطوات القادمة.", 
        continue: "متابعة", 
        toast: 
            "يرجى اختيار لغة قصتك أولاً.", 
        interfaceLanguage: "لغة الواجهة" 
    }, 
 
    en: { 
        title: "Choose Your Story Language", 
        description: 
            "Choose the primary language your story will be written in. You can select the countries you want to target later.", 
        step: "Step 2 of 4", 
        back: "Back", 
        search: "Search for a language...", 
        searchLabel: "Search for a language", 
        selectedNone: "No language selected yet", 
        selectedPrefix: "Story language:", 
        noResultsTitle: "Language not found", 
        noResultsText: 
            "Try searching for the language by its name or native name.", 
        info: 
            "This language will be used as the primary language for your story in the next steps.", 
        continue: "Continue", 
        toast: 
            "Please select your story language first.", 
        interfaceLanguage: "Interface language" 
    }, 
 
    de: { 
        title: "Wähle die Sprache deiner Geschichte", 
        description: 
            "Wähle die Hauptsprache, in der deine Geschichte geschrieben wird. Die Zielländer kannst du später auswählen.", 
        step: "Schritt 2 von 4", 
        back: "Zurück", 
        search: "Sprache suchen...", 
        searchLabel: "Sprache suchen", 
        selectedNone: "Noch keine Sprache ausgewählt", 
        selectedPrefix: "Geschichtensprache:", 
        noResultsTitle: "Sprache nicht gefunden", 
        noResultsText: 
            "Versuche, nach dem Namen der Sprache oder ihrem ursprünglichen Namen zu suchen.", 
        info: 
            "Diese Sprache wird in den nächsten Schritten als Hauptsprache deiner Geschichte verwendet.", 
        continue: "Weiter", 
        toast: 
            "Bitte wähle zuerst die Sprache deiner Geschichte.", 
        interfaceLanguage: "Oberflächensprache" 
    }, 
 
    fr: { 
        title: "Choisissez la langue de votre histoire", 
        description: 
            "Choisissez la langue principale dans laquelle votre histoire sera écrite. Vous pourrez ensuite sélectionner les pays ciblés.", 
        step: "Étape 2 sur 4", 
        back: "Retour", 
        search: "Rechercher une langue...", 
        searchLabel: "Rechercher une langue", 
        selectedNone: "Aucune langue sélectionnée", 
        selectedPrefix: "Langue de l'histoire :", 
        noResultsTitle: "Langue introuvable", 
        noResultsText: 
            "Essayez de rechercher la langue par son nom ou son nom natif.", 
        info: 
            "Cette langue sera utilisée comme langue principale de votre histoire dans les prochaines étapes.", 
        continue: "Continuer", 
        toast: 
            "Veuillez d'abord choisir la langue de votre histoire.", 
        interfaceLanguage: "Langue de l’interface" 
    }, 
 
    es: { 
        title: "Elige el idioma de tu historia", 
        description: 
            "Elige el idioma principal en el que se escribirá tu historia. Más adelante podrás seleccionar los países a los que quieres dirigirte.", 
        step: "Paso 2 de 4", 
        back: "Volver", 
        search: "Buscar un idioma...", 
        searchLabel: "Buscar un idioma", 
        selectedNone: "Aún no se ha seleccionado ningún idioma", 
        selectedPrefix: "Idioma de la historia:", 
        noResultsTitle: "No encontramos este idioma", 
        noResultsText: 
            "Intenta buscar el idioma por su nombre o nombre nativo.", 
        info: 
            "Este idioma se utilizará como idioma principal de tu historia en los siguientes pasos.", 
        continue: "Continuar", 
        toast: 
            "Selecciona primero el idioma de tu historia.", 
        interfaceLanguage: "Idioma de la interfaz" 
    }, 
 
    it: { 
        title: "Scegli la lingua della tua storia", 
        description: 
            "Scegli la lingua principale in cui verrà scritta la tua storia. Potrai selezionare i paesi di destinazione in seguito.", 
        step: "Passaggio 2 di 4", 
        back: "Indietro", 
        search: "Cerca una lingua...", 
        searchLabel: "Cerca una lingua", 
        selectedNone: "Nessuna lingua selezionata", 
        selectedPrefix: "Lingua della storia:", 
        noResultsTitle: "Lingua non trovata", 
        noResultsText: 
            "Prova a cercare la lingua usando il suo nome o il nome nativo.", 
        info: 
            "Questa lingua verrà utilizzata come lingua principale della tua storia nei prossimi passaggi.", 
        continue: "Continua", 
        toast: 
            "Seleziona prima la lingua della tua storia.", 
        interfaceLanguage: "Lingua dell’interfaccia" 
    }, 
 
    pt: { 
        title: "Escolha o idioma da sua história", 
        description: 
            "Escolha o idioma principal em que sua história será escrita. Você poderá selecionar os países que deseja alcançar mais tarde.", 
        step: "Etapa 2 de 4", 
        back: "Voltar", 
        search: "Pesquisar um idioma...", 
        searchLabel: "Pesquisar um idioma", 
        selectedNone: "Nenhum idioma selecionado", 
        selectedPrefix: "Idioma da história:", 
        noResultsTitle: "Idioma não encontrado", 
        noResultsText: 
            "Tente pesquisar pelo nome do idioma ou pelo nome nativo.", 
        info: 
            "Este idioma será usado como idioma principal da sua história nas próximas etapas.", 
        continue: "Continuar", 
        toast: 
            "Selecione primeiro o idioma da sua história.", 
        interfaceLanguage: "Idioma da interface" 
    }, 
 
    tr: { 
        title: "Hikayenizin dilini seçin", 
        description: 
            "Hikayenizin yazılacağı ana dili seçin. Hedeflemek istediğiniz ülkeleri daha sonra seçebilirsiniz.", 
        step: "Adım 2 / 4", 
        back: "Geri", 
        search: "Dil ara...", 
        searchLabel: "Dil ara", 
        selectedNone: "Henüz bir dil seçilmedi", 
        selectedPrefix: "Hikaye dili:", 
        noResultsTitle: "Dil bulunamadı", 
        noResultsText: 
            "Dili adıyla veya kendi dilindeki adıyla aramayı deneyin.", 
        info: 
            "Bu dil, sonraki adımlarda hikayenizin ana dili olarak kullanılacaktır.", 
        continue: "Devam", 
        toast: 
            "Lütfen önce hikayenizin dilini seçin.", 
        interfaceLanguage: "Arayüz dili" 
    }, 
 
    ru: { 
        title: "Выберите язык вашей истории", 
        description: 
            "Выберите основной язык, на котором будет написана ваша история. Позже вы сможете выбрать целевые страны.", 
        step: "Шаг 2 из 4", 
        back: "Назад", 
        search: "Поиск языка...", 
        searchLabel: "Поиск языка", 
        selectedNone: "Язык ещё не выбран", 
        selectedPrefix: "Язык истории:", 
        noResultsTitle: "Язык не найден", 
        noResultsText: 
            "Попробуйте выполнить поиск по названию языка или его родному названию.", 
        info: 
            "Этот язык будет использоваться как основной язык вашей истории на следующих шагах.", 
        continue: "Продолжить", 
        toast: 
            "Сначала выберите язык вашей истории.", 
        interfaceLanguage: "Язык интерфейса" 
    }, 
 
    zh: { 
        title: "选择故事语言", 
        description: 
            "选择故事的主要语言。之后你可以选择想要定位的国家。", 
        step: "第 2 步，共 4 步", 
        back: "返回", 
        search: "搜索语言...", 
        searchLabel: "搜索语言", 
        selectedNone: "尚未选择语言", 
        selectedPrefix: "故事语言：", 
        noResultsTitle: "未找到该语言", 
        noResultsText: 
            "请尝试使用语言名称或其本地名称进行搜索。", 
        info: 
            "在接下来的步骤中，该语言将作为故事的主要语言。", 
        continue: "继续", 
        toast: 
            "请先选择故事语言。", 
        interfaceLanguage: "界面语言" 
    }, 
 
    ja: { 
        title: "ストーリーの言語を選択", 
        description: 
            "ストーリーを書くための基本言語を選択してください。後から対象とする国を選択できます。", 
        step: "ステップ 2 / 4", 
        back: "戻る", 
        search: "言語を検索...", 
        searchLabel: "言語を検索", 
        selectedNone: "言語がまだ選択されていません", 
        selectedPrefix: "ストーリーの言語：", 
        noResultsTitle: "言語が見つかりません", 
        noResultsText: 
            "言語名またはネイティブ名で検索してみてください。", 
        info: 
            "この言語は、次のステップでストーリーの基本言語として使用されます。", 
        continue: "続行", 
        toast: 
            "まずストーリーの言語を選択してください。", 
        interfaceLanguage: "インターフェース言語" 
    } 
 
}; 
 
 
/* ========================================================= 
   DOM ELEMENTS 
   ========================================================= */ 
 
const languageCards = document.querySelectorAll( 
    ".language-card" 
); 
 
const languageSearch = document.getElementById( 
    "languageSearch" 
); 
 
const clearSearch = document.getElementById( 
    "clearSearch" 
); 
 
const selectedLanguageBox = document.getElementById( 
    "selectedLanguage" 
); 
 
const selectedLanguageText = selectedLanguageBox.querySelector( 
    ".selected-text" 
); 
 
const continueButton = document.getElementById( 
    "continueButton" 
); 
 
const noResults = document.getElementById( 
    "noResults" 
); 
 
const toast = document.getElementById( 
    "toast" 
); 
 
const toastMessage = document.getElementById( 
    "toastMessage" 
); 
 
const backButton = document.getElementById( 
    "backButton" 
); 
 
 
/* ========================================================= 
   APPLICATION STATE 
   ========================================================= */ 
 
let selectedLanguage = null; 
 
let toastTimer = null; 
 
let currentInterfaceLanguage = "ar"; 
 
 
/* ========================================================= 
   INTERFACE LANGUAGE SELECTOR 
   ========================================================= */ 
 
function createInterfaceLanguageSelector() { 
 
    if ( 
        document.getElementById( 
            "interfaceLanguageSelector" 
        ) 
    ) { 
        return; 
    } 
 
 
    const selector = document.createElement("div"); 
 
    selector.className = 
        "interface-language-selector"; 
 
    selector.id = 
        "interfaceLanguageSelector"; 
 
 
    /* ===================================================== 
       FORCE POSITION 
       RTL  = TOP LEFT 
       LTR  = TOP RIGHT 
       ===================================================== */ 
 
    selector.style.position = "fixed"; 
    selector.style.top = "24px"; 
    selector.style.bottom = "auto"; 
    selector.style.zIndex = "99999"; 
 
    if ( 
        INTERFACE_LANGUAGES[currentInterfaceLanguage] 
        && 
        INTERFACE_LANGUAGES[currentInterfaceLanguage].direction === "rtl" 
    ) { 
 
        selector.style.left = "24px"; 
        selector.style.right = "auto"; 
 
    } else { 
 
        selector.style.right = "24px"; 
        selector.style.left = "auto"; 
 
    } 
 
 
    selector.innerHTML = ` 
 
        <button 
            type="button" 
            class="interface-language-button" 
            id="interfaceLanguageButton" 
            aria-expanded="false" 
            aria-haspopup="true" 
        > 
 
            <span class="interface-language-icon"> 
                ◎ 
            </span> 
 
            <span 
                class="interface-language-current" 
                id="interfaceLanguageCurrent" 
            > 
                العربية 
            </span> 
 
            <span class="interface-language-arrow"> 
                ▾ 
            </span> 
 
        </button> 
 
 
        <div 
            class="interface-language-menu" 
            id="interfaceLanguageMenu" 
            hidden 
        > 
 
            <div 
                class="interface-language-menu-title" 
                id="interfaceLanguageMenuTitle" 
            > 
                لغة الواجهة 
            </div> 
 
            <div 
                class="interface-language-options" 
                id="interfaceLanguageOptions" 
            ></div> 
 
        </div> 
 
    `; 
 
 
    document.body.appendChild( 
        selector 
    ); 
 
 
    buildInterfaceLanguageOptions(); 
 
    setupInterfaceLanguageEvents(); 
 
    loadInterfaceLanguage(); 
 
} 
 
 
/* ========================================================= 
   UPDATE SELECTOR POSITION 
   ========================================================= */ 
 
function updateInterfaceLanguageSelectorPosition() { 
 
    const selector = 
        document.getElementById( 
            "interfaceLanguageSelector" 
        ); 
 
 
    if (!selector) { 
        return; 
    } 
 
 
    const language = 
        INTERFACE_LANGUAGES[ 
            currentInterfaceLanguage 
        ]; 
 
 
    selector.style.position = "fixed"; 
    selector.style.top = "24px"; 
    selector.style.bottom = "auto"; 
    selector.style.zIndex = "99999"; 
 
 
    if ( 
        language && 
        language.direction === "rtl" 
    ) { 
 
        selector.style.left = "24px"; 
        selector.style.right = "auto"; 
 
    } else { 
 
        selector.style.right = "24px"; 
        selector.style.left = "auto"; 
 
    } 
 
} 
 
 
/* ========================================================= 
   INTERFACE LANGUAGE OPTIONS 
   ========================================================= */ 
 
function buildInterfaceLanguageOptions() { 
 
    const optionsContainer = 
        document.getElementById( 
            "interfaceLanguageOptions" 
        ); 
 
 
    if (!optionsContainer) { 
        return; 
    } 
 
 
    optionsContainer.innerHTML = ""; 
 
 
    Object.keys( 
        INTERFACE_LANGUAGES 
    ).forEach( 
        function (code) { 
 
            const language = 
                INTERFACE_LANGUAGES[code]; 
 
 
            const option = 
                document.createElement("button"); 
 
 
            option.type = "button"; 
 
            option.className = 
                "interface-language-option"; 
 
 
            option.dataset.language = 
                code; 
 
 
            option.innerHTML = ` 
 
                <span class="interface-option-native"> 
                    ${language.native} 
                </span> 
 
                <span class="interface-option-check"> 
                    ✓ 
                </span> 
 
            `; 
 
 
            option.addEventListener( 
                "click", 
                function () { 
 
                    setInterfaceLanguage( 
                        code 
                    ); 
 
                } 
            ); 
 
 
            optionsContainer.appendChild( 
                option 
            ); 
 
        } 
    ); 
 
} 
 
 
/* ========================================================= 
   INTERFACE LANGUAGE EVENTS 
   ========================================================= */ 
 
function setupInterfaceLanguageEvents() { 
 
    const button = 
        document.getElementById( 
            "interfaceLanguageButton" 
        ); 
 
    const menu = 
        document.getElementById( 
            "interfaceLanguageMenu" 
        ); 
 
 
    if (!button || !menu) { 
        return; 
    } 
 
 
    button.addEventListener( 
        "click", 
        function (event) { 
 
            event.stopPropagation(); 
 
 
            const isOpen = 
                button.getAttribute( 
                    "aria-expanded" 
                ) === "true"; 
 
 
            if (isOpen) { 
 
                closeInterfaceLanguageMenu(); 
 
            } else { 
 
                openInterfaceLanguageMenu(); 
 
            } 
 
        } 
    ); 
 
 
    document.addEventListener( 
        "click", 
        function (event) { 
 
            if ( 
                !event.target.closest( 
                    "#interfaceLanguageSelector" 
                ) 
            ) { 
 
                closeInterfaceLanguageMenu(); 
 
            } 
 
        } 
    ); 
 
} 
 
 
/* ========================================================= 
   OPEN INTERFACE LANGUAGE MENU 
   ========================================================= */ 
 
function openInterfaceLanguageMenu() { 
 
    const button = 
        document.getElementById( 
            "interfaceLanguageButton" 
        ); 
 
    const menu = 
        document.getElementById( 
            "interfaceLanguageMenu" 
        ); 
 
 
    if (!button || !menu) { 
        return; 
    } 
 
 
    menu.hidden = false; 
 
 
    button.setAttribute( 
        "aria-expanded", 
        "true" 
    ); 
 
 
    /* Make sure menu opens DOWN from the top selector */ 
 
    menu.style.top = "calc(100% + 10px)"; 
    menu.style.bottom = "auto"; 
 
 
    if ( 
        INTERFACE_LANGUAGES[currentInterfaceLanguage] 
        && 
        INTERFACE_LANGUAGES[currentInterfaceLanguage].direction === "rtl" 
    ) { 
 
        menu.style.left = "0"; 
        menu.style.right = "auto"; 
 
    } else { 
 
        menu.style.right = "0"; 
        menu.style.left = "auto"; 
 
    } 
 
} 
 
 
/* ========================================================= 
   CLOSE INTERFACE LANGUAGE MENU 
   ========================================================= */ 
 
function closeInterfaceLanguageMenu() { 
 
    const button = 
        document.getElementById( 
            "interfaceLanguageButton" 
        ); 
 
    const menu = 
        document.getElementById( 
            "interfaceLanguageMenu" 
        ); 
 
 
    if (!button || !menu) { 
        return; 
    } 
 
 
    menu.hidden = true; 
 
 
    button.setAttribute( 
        "aria-expanded", 
        "false" 
    ); 
 
} 
 
 
/* ========================================================= 
   INITIAL POSITION 
   ========================================================= */ 
 
document.addEventListener( 
    "DOMContentLoaded", 
    function () { 
 
        updateInterfaceLanguageSelectorPosition(); 
 
    } 
); 
 
 
/* ========================================================= 
   SET INTERFACE LANGUAGE 
   ========================================================= */ 
 
function setInterfaceLanguage(code) { 
 
    if ( 
        !INTERFACE_LANGUAGES[code] || 
        !INTERFACE_TRANSLATIONS[code] 
    ) { 
        return; 
    } 
 
 
    currentInterfaceLanguage = 
        code; 
 
 
    try { 
 
        localStorage.setItem( 
            LANGUAGE_CONFIG.interfaceStorageKey, 
            code 
        ); 
 
    } catch (error) { 
 
        console.warn( 
            "تعذر حفظ لغة الواجهة:", 
            error 
        ); 
 
    } 
 
 
    applyInterfaceLanguage(); 
 
    closeInterfaceLanguageMenu(); 
 
} 
 
 
/* ========================================================= 
   LOAD INTERFACE LANGUAGE 
   ========================================================= */ 
 
function loadInterfaceLanguage() { 
 
    let savedLanguage = "ar"; 
 
 
    try { 
 
        const storedLanguage = 
            localStorage.getItem( 
                LANGUAGE_CONFIG.interfaceStorageKey 
            ); 
 
 
        if ( 
            storedLanguage && 
            INTERFACE_LANGUAGES[storedLanguage] 
        ) { 
 
            savedLanguage = 
                storedLanguage; 
 
        } 
 
    } catch (error) { 
 
        console.warn( 
            "تعذر قراءة لغة الواجهة:", 
            error 
        ); 
 
    } 
 
 
    currentInterfaceLanguage = 
        savedLanguage; 
 
 
    applyInterfaceLanguage(); 
 
} 
 
 
/* ========================================================= 
   APPLY INTERFACE LANGUAGE 
   ========================================================= */ 
 
function applyInterfaceLanguage() { 
 
    const translation = 
        INTERFACE_TRANSLATIONS[ 
            currentInterfaceLanguage 
        ]; 
 
 
    if (!translation) { 
        return; 
    } 
 
 
    const language = 
        INTERFACE_LANGUAGES[ 
            currentInterfaceLanguage 
        ]; 
 
 
    /* ----------------------------------------- 
       HTML DIRECTION 
    ----------------------------------------- */ 
 
    document.documentElement.lang = 
        currentInterfaceLanguage; 
 
    document.documentElement.dir = 
        language.direction; 
 
 
    /* ----------------------------------------- 
       TITLE 
    ----------------------------------------- */ 
 
    document.title = 
        `${translation.title} | SFV-X Games`; 
 
 
    /* ----------------------------------------- 
       BACK BUTTON 
    ----------------------------------------- */ 
 
    if (backButton) { 
 
        const backText = 
            backButton.querySelector( 
                ".back-text" 
            ); 
 
 
        if (backText) { 
 
            backText.textContent = 
                translation.back; 
 
        } 
 
 
        backButton.setAttribute( 
            "aria-label", 
            translation.back 
        ); 
 
    } 
 
 
    /* ----------------------------------------- 
       STEP 
    ----------------------------------------- */ 
 
    const eyebrow = 
        document.querySelector( 
            ".eyebrow" 
        ); 
 
 
    if (eyebrow) { 
 
        const dots = 
            eyebrow.querySelectorAll( 
                ".eyebrow-dot" 
            ); 
 
 
        eyebrow.textContent = 
            ""; 
 
 
        if (dots[0]) { 
 
            eyebrow.appendChild( 
                dots[0] 
            ); 
 
        } 
 
 
        eyebrow.appendChild( 
            document.createTextNode( 
                ` ${translation.step} ` 
            ) 
        ); 
 
 
        if (dots[1]) { 
 
            eyebrow.appendChild( 
                dots[1] 
            ); 
 
        } 
 
    } 
 
 
    /* ----------------------------------------- 
       HEADER 
    ----------------------------------------- */ 
 
    const title = 
        document.querySelector( 
            ".page-header h1" 
        ); 
 
 
    if (title) { 
 
        title.textContent = 
            translation.title; 
 
    } 
 
 
    const description = 
        document.querySelector( 
            ".page-header p" 
        ); 
 
 
    if (description) { 
 
        description.textContent = 
            translation.description; 
 
    } 
 
 
    /* ----------------------------------------- 
       SEARCH 
    ----------------------------------------- */ 
 
    if (languageSearch) { 
 
        languageSearch.placeholder = 
            translation.search; 
 
 
        languageSearch.setAttribute( 
            "aria-label", 
            translation.searchLabel 
        ); 
 
    } 
 
 
    /* ----------------------------------------- 
       LANGUAGE CARDS 
       ----------------------------------------- */ 
 
    updateLanguageCards(); 
 
 
    /* ----------------------------------------- 
       SELECTED LANGUAGE 
    ----------------------------------------- */ 
 
    if (selectedLanguage) { 
 
        selectedLanguageText.textContent = 
            `${translation.selectedPrefix} ${selectedLanguage.displayName} — ${selectedLanguage.nativeName}`; 
 
    } else { 
 
        selectedLanguageText.textContent = 
            translation.selectedNone; 
 
    } 
 
 
    /* ----------------------------------------- 
       NO RESULTS 
    ----------------------------------------- */ 
 
    const noResultsTitle = 
        noResults?.querySelector( 
            "h3" 
        ); 
 
 
    if (noResultsTitle) { 
 
        noResultsTitle.textContent = 
            translation.noResultsTitle; 
 
    } 
 
 
    const noResultsText = 
        noResults?.querySelector( 
            "p" 
        ); 
 
 
    if (noResultsText) { 
 
        noResultsText.textContent = 
            translation.noResultsText; 
 
    } 
 
 
    /* ----------------------------------------- 
       ACTION INFO 
    ----------------------------------------- */ 
 
    const infoText = 
        document.querySelector( 
            ".action-info p" 
        ); 
 
 
    if (infoText) { 
 
        infoText.textContent = 
            translation.info; 
 
    } 
 
 
    /* ----------------------------------------- 
       CONTINUE 
    ----------------------------------------- */ 
 
    const continueText = 
        continueButton?.querySelector( 
            "span:first-child" 
        ); 
 
 
    if (continueText) { 
 
        continueText.textContent = 
            translation.continue; 
 
    } 
 
 
    /* ----------------------------------------- 
       INTERFACE SELECTOR 
    ----------------------------------------- */ 
 
    const currentInterface = 
        document.getElementById( 
            "interfaceLanguageCurrent" 
        ); 
 
 
    if (currentInterface) { 
 
        currentInterface.textContent = 
            language.native; 
 
    } 
 
 
    const menuTitle = 
        document.getElementById( 
            "interfaceLanguageMenuTitle" 
        ); 
 
 
    if (menuTitle) { 
 
        menuTitle.textContent = 
            translation.interfaceLanguage; 
 
    } 
 
 
    /* ----------------------------------------- 
       ACTIVE INTERFACE LANGUAGE 
    ----------------------------------------- */ 
 
    document 
        .querySelectorAll( 
            ".interface-language-option" 
        ) 
        .forEach( 
            function (option) { 
 
                option.classList.toggle( 
                    "active", 
                    option.dataset.language === 
                        currentInterfaceLanguage 
                ); 
 
            } 
        ); 
 
} 
 
 
/* ========================================================= 
   LANGUAGE CARD TRANSLATIONS 
   ========================================================= */ 
 
const LANGUAGE_CARD_TRANSLATIONS = { 
 
    ar: { 
        ar: "العربية", 
        en: "الإنجليزية", 
        fr: "الفرنسية", 
        es: "الإسبانية", 
        de: "الألمانية", 
        it: "الإيطالية", 
        pt: "البرتغالية", 
        tr: "التركية", 
        ru: "الروسية", 
        ja: "اليابانية", 
        ko: "الكورية", 
        hi: "الهندية" 
    }, 
 
    en: { 
        ar: "Arabic", 
        en: "English", 
        fr: "French", 
        es: "Spanish", 
        de: "German", 
        it: "Italian", 
        pt: "Portuguese", 
        tr: "Turkish", 
        ru: "Russian", 
        ja: "Japanese", 
        ko: "Korean", 
        hi: "Hindi" 
    }, 
 
    de: { 
        ar: "Arabisch", 
        en: "Englisch", 
        fr: "Französisch", 
        es: "Spanisch", 
        de: "Deutsch", 
        it: "Italienisch", 
        pt: "Portugiesisch", 
        tr: "Türkisch", 
        ru: "Russisch", 
        ja: "Japanisch", 
        ko: "Koreanisch", 
        hi: "Hindi" 
    }, 
 
    fr: { 
        ar: "Arabe", 
        en: "Anglais", 
        fr: "Français", 
        es: "Espagnol", 
        de: "Allemand", 
        it: "Italien", 
        pt: "Portugais", 
        tr: "Turc", 
        ru: "Russe", 
        ja: "Japonais", 
        ko: "Coréen", 
        hi: "Hindi" 
    }, 
 
    es: { 
        ar: "Árabe", 
        en: "Inglés", 
        fr: "Francés", 
        es: "Español", 
        de: "Alemán", 
        it: "Italiano", 
        pt: "Portugués", 
        tr: "Turco", 
        ru: "Ruso", 
        ja: "Japonés", 
        ko: "Coreano", 
        hi: "Hindi" 
    }, 
 
    it: { 
        ar: "Arabo", 
        en: "Inglese", 
        fr: "Francese", 
        es: "Spagnolo", 
        de: "Tedesco", 
        it: "Italiano", 
        pt: "Portoghese", 
        tr: "Turco", 
        ru: "Russo", 
        ja: "Giapponese", 
        ko: "Coreano", 
        hi: "Hindi" 
    }, 
 
    pt: { 
        ar: "Árabe", 
        en: "Inglês", 
        fr: "Francês", 
        es: "Espanhol", 
        de: "Alemão", 
        it: "Italiano", 
        pt: "Português", 
        tr: "Turco", 
        ru: "Russo", 
        ja: "Japonês", 
        ko: "Coreano", 
        hi: "Hindi" 
    }, 
 
    tr: { 
        ar: "Arapça", 
        en: "İngilizce", 
        fr: "Fransızca", 
        es: "İspanyolca", 
        de: "Almanca", 
        it: "İtalyanca", 
        pt: "Portekizce", 
        tr: "Türkçe", 
        ru: "Rusça", 
        ja: "Japonca", 
        ko: "Korece", 
        hi: "Hintçe" 
    }, 
 
    ru: { 
        ar: "Арабский", 
        en: "Английский", 
        fr: "Французский", 
        es: "Испанский", 
        de: "Немецкий", 
        it: "Итальянский", 
        pt: "Португальский", 
        tr: "Турецкий", 
        ru: "Русский", 
        ja: "Японский", 
        ko: "Корейский", 
        hi: "Хинди" 
    }, 
 
    zh: { 
        ar: "阿拉伯语", 
        en: "英语", 
        fr: "法语", 
        es: "西班牙语", 
        de: "德语", 
        it: "意大利语", 
        pt: "葡萄牙语", 
        tr: "土耳其语", 
        ru: "俄语", 
        ja: "日语", 
        ko: "韩语", 
        hi: "印地语" 
    }, 
 
    ja: { 
        ar: "アラビア語", 
        en: "英語", 
        fr: "フランス語", 
        es: "スペイン語", 
        de: "ドイツ語", 
        it: "イタリア語", 
        pt: "ポルトガル語", 
        tr: "トルコ語", 
        ru: "ロシア語", 
        ja: "日本語", 
        ko: "韓国語", 
        hi: "ヒンディー語" 
    } 
 
}; 
 
/* ========================================================= 
   UPDATE LANGUAGE CARDS 
   ========================================================= */ 
 
function updateLanguageCards() { 
 
    const translations = 
        LANGUAGE_CARD_TRANSLATIONS[ 
            currentInterfaceLanguage 
        ] || LANGUAGE_CARD_TRANSLATIONS.ar; 
 
 
    languageCards.forEach( 
        function (card) { 
 
            const code = 
                card.dataset.language; 
 
 
            const nameElement = 
                card.querySelector( 
                    ".language-name" 
                ); 
 
 
            const nativeElement = 
                card.querySelector( 
                    ".language-native" 
                ); 
 
 
            if (nameElement && translations[code]) { 
 
                nameElement.textContent = 
                    translations[code]; 
 
            } 
 
 
            /* 
             * الاسم الأصلي للغة يظل بلغته الأصلية 
             */ 
 
            if ( 
                nativeElement && 
                INTERFACE_LANGUAGES[code] 
            ) { 
 
                const nativeNames = { 
 
                    ar: "العربية", 
                    en: "English", 
                    fr: "Français", 
                    es: "Español", 
                    de: "Deutsch", 
                    it: "Italiano", 
                    pt: "Português", 
                    tr: "Türkçe", 
                    ru: "Русский", 
                    zh: "中文", 
                    ja: "日本語", 
                    ko: "한국어", 
                    hi: "हिन्दी" 
 
                }; 
 
 
                nativeElement.textContent = 
                    nativeNames[code] || 
                    nativeElement.textContent; 
 
            } 
 
        } 
    ); 
 
} 
 
 
/* ========================================================= 
   INTERFACE LANGUAGE CSS 
   ========================================================= */ 
 
const interfaceLanguageStyle = 
    document.createElement("style"); 
 
 
interfaceLanguageStyle.textContent = ` 
 
    /* ===================================================== 
       INTERFACE LANGUAGE SELECTOR 
       ===================================================== */ 
 
    .interface-language-selector { 
 
        position: fixed !important; 
 
        top: 24px !important; 
 
        bottom: auto !important; 
 
        z-index: 99999 !important; 
 
        display: flex; 
 
        align-items: center; 
 
    } 
 
 
    /* 
     * العربية RTL 
     * زر الواجهة في أعلى الشمال 
     */ 
 
    html[dir="rtl"] 
    .interface-language-selector { 
 
        left: 24px !important; 
 
        right: auto !important; 
 
    } 
 
 
    /* 
     * English / LTR 
     * زر الواجهة في أعلى اليمين 
     */ 
 
    html[dir="ltr"] 
    .interface-language-selector { 
 
        right: 24px !important; 
 
        left: auto !important; 
 
    } 
 
 
    /* ===================================================== 
       BUTTON 
       ===================================================== */ 
 
    .interface-language-button { 
 
        display: inline-flex; 
 
        align-items: center; 
 
        gap: 7px; 
 
        min-height: 38px; 
 
        padding: 7px 12px; 
 
        border: 1px solid rgba(255,255,255,.10); 
 
        border-radius: 10px; 
 
        background: rgba(255,255,255,.035); 
 
        color: inherit; 
 
        cursor: pointer; 
 
        font: inherit; 
 
        transition: 
            background .2s ease, 
            border-color .2s ease, 
            transform .2s ease; 
 
    } 
 
 
    .interface-language-button:hover { 
 
        background: rgba(255,255,255,.07); 
 
        border-color: rgba(255,255,255,.18); 
 
    } 
 
 
    .interface-language-button:active { 
 
        transform: scale(.97); 
 
    } 
 
 
    .interface-language-icon { 
 
        font-size: 16px; 
 
        opacity: .9; 
 
    } 
 
 
    .interface-language-current { 
 
        font-size: 13px; 
 
        font-weight: 700; 
 
        white-space: nowrap; 
 
    } 
 
 
    .interface-language-arrow { 
 
        font-size: 12px; 
 
        opacity: .65; 
 
    } 
 
 
    /* ===================================================== 
       MENU 
       ===================================================== */ 
 
    .interface-language-menu { 
 
        position: absolute !important; 
 
        top: calc(100% + 10px) !important; 
 
        bottom: auto !important; 
 
        width: 210px; 
 
        padding: 10px; 
 
        border: 1px solid rgba(255,255,255,.10); 
 
        border-radius: 14px; 
 
        background: 
            rgba(10,12,25,.97); 
 
        box-shadow: 
            0 20px 50px rgba(0,0,0,.40); 
 
        backdrop-filter: blur(18px); 
 
        z-index: 99999; 
 
    } 
 
 
    /* 
     * RTL = القائمة تبدأ من الشمال 
     */ 
 
    html[dir="rtl"] 
    .interface-language-menu { 
 
        left: 0 !important; 
 
        right: auto !important; 
 
    } 
 
 
    /* 
     * LTR = القائمة تبدأ من اليمين 
     */ 
 
    html[dir="ltr"] 
    .interface-language-menu { 
 
        right: 0 !important; 
 
        left: auto !important; 
 
    } 
 
 
    .interface-language-menu[hidden] { 
 
        display: none !important; 
 
    } 
 
 
    .interface-language-menu-title { 
 
        padding: 7px 9px 10px; 
 
        font-size: 12px; 
 
        font-weight: 800; 
 
        opacity: .55; 
 
    } 
 
 
    .interface-language-options { 
 
        display: grid; 
 
        gap: 4px; 
 
        max-height: 330px; 
 
        overflow-y: auto; 
 
    } 
 
 
    /* ===================================================== 
       LANGUAGE OPTIONS 
       ===================================================== */ 
 
    .interface-language-option { 
 
        width: 100%; 
 
        display: flex; 
 
        align-items: center; 
 
        justify-content: space-between; 
 
        gap: 10px; 
 
        padding: 9px 10px; 
 
        border: 0; 
 
        border-radius: 9px; 
 
        background: transparent; 
 
        color: inherit; 
 
        cursor: pointer; 
 
        font: inherit; 
 
        text-align: start; 
 
        transition: 
            background .18s ease; 
 
    } 
 
 
    .interface-language-option:hover { 
 
        background: rgba(255,255,255,.07); 
 
    } 
 
 
    .interface-language-option.active { 
 
        background: rgba(255,255,255,.10); 
 
    } 
 
 
    .interface-option-native { 
 
        font-size: 13px; 
 
        font-weight: 650; 
 
    } 
 
 
    .interface-option-check { 
 
        opacity: 0; 
 
        font-size: 13px; 
 
    } 
 
 
    .interface-language-option.active 
    .interface-option-check { 
 
        opacity: 1; 
 
    } 
 
 
    /* ===================================================== 
       MOBILE 
       ===================================================== */ 
 
    @media (max-width: 700px) { 
 
        .interface-language-menu { 
 
            width: 190px; 
 
        } 
 
 
        .interface-language-current { 
 
            display: none; 
 
        } 
 
    } 
 
`; 
 
 
document.head.appendChild( 
    interfaceLanguageStyle 
); 
 
 
/* ========================================================= 
   INITIALIZATION 
   ========================================================= */ 
 
document.addEventListener( 
    "DOMContentLoaded", 
    initializeLanguagePage 
); 
 
 
function initializeLanguagePage() { 
 
    createInterfaceLanguageSelector(); 
 
    loadSavedLanguage(); 
 
    setupLanguageCards(); 
 
    setupSearch(); 
 
    setupContinueButton(); 
 
    setupBackButton(); 
 
} 
 
 
/* ========================================================= 
   LANGUAGE CARDS 
   ========================================================= */ 
 
function setupLanguageCards() { 
 
    languageCards.forEach( 
        function (card) { 
 
            card.addEventListener( 
                "click", 
                function () { 
 
                    selectLanguage(card); 
 
                } 
            ); 
 
        } 
    ); 
 
} 
 
 
function selectLanguage(card) { 
 
    if (!card) { 
        return; 
    } 
 
 
    const language = { 
 
        code: card.dataset.language, 
 
        name: card.dataset.name, 
 
        nativeName: card.dataset.native, 
 
        direction: card.dataset.direction 
 
    }; 
 
 
    selectedLanguage = 
        language; 
 
 
    updateSelectedCard(card); 
 
    updateSelectedLanguageBox(language); 
 
    enableContinueButton(); 
 
    saveLanguage(language); 
 
 
    document.documentElement.dataset.storyLanguage = 
        language.code; 
 
 
    animateSelection(card); 
 
} 
 
 
/* ========================================================= 
   UPDATE SELECTED CARD 
   ========================================================= */ 
 
function updateSelectedCard(selectedCard) { 
 
    languageCards.forEach( 
        function (card) { 
 
            card.classList.remove( 
                "selected" 
            ); 
 
            card.setAttribute( 
                "aria-pressed", 
                "false" 
            ); 
 
        } 
    ); 
 
 
    selectedCard.classList.add( 
        "selected" 
    ); 
 
 
    selectedCard.setAttribute( 
        "aria-pressed", 
        "true" 
    ); 
 
} 
 
 
/* ========================================================= 
   SELECTED LANGUAGE BOX 
   ========================================================= */ 
 
function updateSelectedLanguageBox(language) { 
 
    selectedLanguageBox.classList.add( 
        "has-selection" 
    ); 
 
 
    const translation = 
        INTERFACE_TRANSLATIONS[ 
            currentInterfaceLanguage 
        ]; 
 
 
    selectedLanguageText.textContent = 
        `${translation.selectedPrefix} ${language.name} — ${language.nativeName}`; 
 
} 
 
 
/* ========================================================= 
   CONTINUE BUTTON 
   ========================================================= */ 
 
function enableContinueButton() { 
 
    continueButton.disabled = 
        false; 
 
    continueButton.classList.remove( 
        "disabled" 
    ); 
 
} 
 
 
function disableContinueButton() { 
 
    continueButton.disabled = 
        true; 
 
    continueButton.classList.add( 
        "disabled" 
    ); 
 
} 
 
 
function setupContinueButton() { 
 
    continueButton.addEventListener( 
        "click", 
        function () { 
 
            if (!selectedLanguage) { 
 
                const translation = 
                    INTERFACE_TRANSLATIONS[ 
                        currentInterfaceLanguage 
                    ]; 
 
 
                showToast( 
                    translation.toast 
                ); 
 
                return; 
 
            } 
 
 
            saveLanguage( 
                selectedLanguage 
            ); 
 
 
            goToNextPage(); 
 
        } 
    ); 
 
} 
 
 
/* ========================================================= 
   NAVIGATION 
   ========================================================= */ 
 
function goToNextPage() { 
 
    document.body.classList.add( 
        "page-leaving" 
    ); 
 
 
    setTimeout( 
        function () { 
 
            window.location.href = 
                LANGUAGE_CONFIG.nextPage; 
 
        }, 
        260 
    ); 
 
} 
 
 
function setupBackButton() { 
 
    backButton.addEventListener( 
        "click", 
        function (event) { 
 
            event.preventDefault(); 
 
 
            document.body.classList.add( 
                "page-leaving" 
            ); 
 
 
            setTimeout( 
                function () { 
 
                    window.location.href = 
                        LANGUAGE_CONFIG.startPage; 
 
                }, 
                220 
            ); 
 
        } 
    ); 
 
} 
 
 
/* ========================================================= 
   SEARCH 
   ========================================================= */ 
 
function setupSearch() { 
 
    languageSearch.addEventListener( 
        "input", 
        handleSearch 
    ); 
 
 
    clearSearch.addEventListener( 
        "click", 
        clearLanguageSearch 
    ); 
 
} 
 
 
function handleSearch() { 
 
    const query = 
        normalizeText( 
            languageSearch.value 
        ); 
 
 
    if (query.length > 0) { 
 
        clearSearch.classList.add( 
            "visible" 
        ); 
 
    } else { 
 
        clearSearch.classList.remove( 
            "visible" 
        ); 
 
    } 
 
 
    let visibleCards = 0; 
 
 
    languageCards.forEach( 
        function (card) { 
 
            const arabicName = 
                normalizeText( 
                    card.dataset.name 
                ); 
 
 
            const nativeName = 
                normalizeText( 
                    card.dataset.native 
                ); 
 
 
            const code = 
                normalizeText( 
                    card.dataset.language 
                ); 
 
 
            const matches = 
                arabicName.includes(query) || 
                nativeName.includes(query) || 
                code.includes(query); 
 
 
            if (matches) { 
 
                card.classList.remove( 
                    "hidden" 
                ); 
 
                visibleCards++; 
 
            } else { 
 
                card.classList.add( 
                    "hidden" 
                ); 
 
            } 
 
        } 
    ); 
 
 
    if (visibleCards === 0) { 
 
        noResults.classList.add( 
            "visible" 
        ); 
 
    } else { 
 
        noResults.classList.remove( 
            "visible" 
        ); 
 
    } 
 
} 
 
 
function clearLanguageSearch() { 
 
    languageSearch.value = ""; 
 
    clearSearch.classList.remove( 
        "visible" 
    ); 
 
 
    languageCards.forEach( 
        function (card) { 
 
            card.classList.remove( 
                "hidden" 
            ); 
 
        } 
    ); 
 
 
    noResults.classList.remove( 
        "visible" 
    ); 
 
 
    languageSearch.focus(); 
 
} 
 
 
function normalizeText(value) { 
 
    return String(value || "") 
        .toLowerCase() 
        .trim(); 
 
} 
 
 
/* ========================================================= 
   LOCAL STORAGE - STORY LANGUAGE 
   ========================================================= */ 
 
function saveLanguage(language) { 
    if (!language || !language.code) return;

    try { 
        // 1. الحفظ الأساسي للكائن الكامل (الخاص بصفحة اللغة)
        localStorage.setItem( 
            LANGUAGE_CONFIG.storageKey, 
            JSON.stringify(language) 
        ); 

        // 2. حفظ رمز اللغة فقط للملفات المستقلة
        localStorage.setItem("sfvx_story_language", language.code);

        // 3. تحديث رمز اللغة داخل الكائن الشامل للتطبيق sfvx_create_story
        const rawStoryData = localStorage.getItem("sfvx_create_story");
        const storyData = rawStoryData ? JSON.parse(rawStoryData) : {};
        
        storyData.storyLanguage = language.code;
        storyData.languageDetails = language;
        
        localStorage.setItem("sfvx_create_story", JSON.stringify(storyData));

    } catch (error) { 
        console.warn("تعذر حفظ لغة القصة:", error); 
    } 
}
 
function loadSavedLanguage() { 
 
    let savedLanguage = null; 
 
 
    try { 
 
        const storedLanguage = 
            localStorage.getItem( 
                LANGUAGE_CONFIG.storageKey 
            ); 
 
 
        if (storedLanguage) { 
 
            savedLanguage = 
                JSON.parse( 
                    storedLanguage 
                ); 
 
        } 
 
    } catch (error) { 
 
        console.warn( 
            "تعذر قراءة لغة القصة المحفوظة:", 
            error 
        ); 
 
    } 
 
 
    if ( 
        !savedLanguage || 
        !savedLanguage.code 
    ) { 
 
        disableContinueButton(); 
 
        return; 
 
    } 
 
 
    const savedCard = 
        document.querySelector( 
            `.language-card[data-language="${savedLanguage.code}"]` 
        ); 
 
 
    if (!savedCard) { 
 
        disableContinueButton(); 
 
        return; 
 
    } 
 
 
    selectedLanguage = { 
 
        code: savedCard.dataset.language, 
 
        name: savedCard.dataset.name, 
 
        nativeName: savedCard.dataset.native, 
 
        direction: savedCard.dataset.direction 
 
    }; 
 
 
    updateSelectedCard( 
        savedCard 
    ); 
 
 
    updateSelectedLanguageBox( 
        selectedLanguage 
    ); 
 
 
    enableContinueButton(); 
 
 
    document.documentElement.dataset.storyLanguage = 
        selectedLanguage.code; 
 
} 
 
 
/* ========================================================= 
   SELECTION ANIMATION 
   ========================================================= */ 
 
function animateSelection(card) { 
 
    card.animate( 
        [ 
            { 
                transform: 
                    "translateY(-5px) scale(1)" 
            }, 
            { 
                transform: 
                    "translateY(-5px) scale(1.025)" 
            }, 
            { 
                transform: 
                    "translateY(-5px) scale(1)" 
            } 
        ], 
        { 
            duration: 300, 
            easing: 
                "cubic-bezier(0.22, 1, 0.36, 1)" 
        } 
    ); 
 
} 
 
 
/* ========================================================= 
   TOAST 
   ========================================================= */ 
 
function showToast(message) { 
 
    toastMessage.textContent = 
        message; 
 
 
    toast.classList.add( 
        "show" 
    ); 
 
 
    clearTimeout( 
        toastTimer 
    ); 
 
 
    toastTimer = setTimeout( 
        function () { 
 
            toast.classList.remove( 
                "show" 
            ); 
 
        }, 
        3000 
    ); 
 
} 
 
 
/* ========================================================= 
   PAGE LEAVING ANIMATION 
   ========================================================= */ 
 
const pageLeaveStyle = 
    document.createElement( 
        "style" 
    ); 
 
 
pageLeaveStyle.textContent = ` 
 
    body.page-leaving .language-container { 
 
        opacity: 0; 
 
        transform: 
            translateY(-20px); 
 
        transition: 
            opacity 220ms ease, 
            transform 220ms ease; 
 
    } 
 
    body.page-leaving .top-bar { 
 
        opacity: 0; 
 
        transition: 
            opacity 180ms ease; 
 
    } 
 
`; 
 
 
document.head.appendChild( 
    pageLeaveStyle 
); 
 
 
/* ========================================================= 
   KEYBOARD ACCESSIBILITY 
   ========================================================= */ 
 
languageCards.forEach( 
    function (card) { 
 
        card.setAttribute( 
            "aria-pressed", 
            "false" 
        ); 
 
 
        card.addEventListener( 
            "keydown", 
            function (event) { 
 
                if ( 
                    event.key === "Enter" || 
                    event.key === " " 
                ) { 
 
                    event.preventDefault(); 
 
                    selectLanguage(card); 
 
                } 
 
            } 
        ); 
 
    } 
); 
 
 
/* ========================================================= 
   EXPOSE OPTIONAL API 
   ========================================================= */ 
 
window.SFVXStoryLanguage = { 
 
    getSelectedLanguage: function () { 
 
        return selectedLanguage; 
 
    }, 
 
 
    getInterfaceLanguage: function () { 
 
        return currentInterfaceLanguage; 
 
    }, 
 
 
    setInterfaceLanguage: function (code) { 
 
        setInterfaceLanguage(code); 
 
    }, 
 
 
    clearSavedLanguage: function () { 
 
        try { 
 
            localStorage.removeItem( 
                LANGUAGE_CONFIG.storageKey 
            ); 
 
        } catch (error) { 
 
            console.warn( 
                "تعذر حذف اللغة المحفوظة:", 
                error 
            ); 
 
        } 
 
    }, 
 
 
    clearInterfaceLanguage: function () { 
 
        try { 
 
            localStorage.removeItem( 
                LANGUAGE_CONFIG.interfaceStorageKey 
            ); 
 
        } catch (error) { 
 
            console.warn( 
                "تعذر حذف لغة الواجهة:", 
                error 
            ); 
 
        } 
 
    }, 
 
 
    goNext: function () { 
 
        if (!selectedLanguage) { 
 
            const translation = 
                INTERFACE_TRANSLATIONS[ 
                    currentInterfaceLanguage 
                ]; 
 
 
            showToast( 
                translation.toast 
            ); 
 
            return; 
 
        } 
 
 
        goToNextPage(); 
 
    } 
 
};                                                                                         