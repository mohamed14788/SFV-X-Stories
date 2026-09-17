/* =========================================================
   SFV-X STORIES
   COUNTRY / TARGET AUDIENCE
   =========================================================

   ARCHITECTURE
   ---------------------------------------------------------
   interfaceLanguage
   = لغة واجهة المنصة فقط.

   storyLanguage
   = لغة القصة التي سيكتب بها الكاتب.

   targetingMode
   = طريقة استهداف الجمهور.

   countries
   = الدول المستهدفة.

   IMPORTANT
   ---------------------------------------------------------
   لا يوجد أي ارتباط بين لغة الواجهة ولغة القصة.

   مثال:
   interfaceLanguage = "de"
   storyLanguage     = "ar"

   النتيجة:
   واجهة المنصة = ألمانية
   لغة القصة     = عربية
   الجمهور       = العالم العربي / 22 دولة عربية

   ========================================================= */


/* =========================================================
   STORAGE
   ========================================================= */

const STORAGE_KEYS = {

    STORY_DATA:
        "sfvx_create_story",

    LEGACY_STORY_DATA:
        "sfvx_create_story_data",

    INTERFACE_LANGUAGE:
        "sfvx_interface_language",

    STORY_LANGUAGE:
        "sfvx_story_language",

    COUNTRY_SELECTION:
        "sfvx_story_country_selection"

};


/* =========================================================
   SUPPORTED INTERFACE LANGUAGES
   ========================================================= */

const INTERFACE_LANGUAGES = {

    ar: {
        name: "العربية",
        nativeName: "العربية",
        symbol: "ع",
        direction: "rtl"
    },

    en: {
        name: "English",
        nativeName: "English",
        symbol: "EN",
        direction: "ltr"
    },

    de: {
        name: "Deutsch",
        nativeName: "Deutsch",
        symbol: "DE",
        direction: "ltr"
    },

    fr: {
        name: "Français",
        nativeName: "Français",
        symbol: "FR",
        direction: "ltr"
    },

    es: {
        name: "Español",
        nativeName: "Español",
        symbol: "ES",
        direction: "ltr"
    },

    it: {
        name: "Italiano",
        nativeName: "Italiano",
        symbol: "IT",
        direction: "ltr"
    },

    pt: {
        name: "Português",
        nativeName: "Português",
        symbol: "PT",
        direction: "ltr"
    },

    tr: {
        name: "Türkçe",
        nativeName: "Türkçe",
        symbol: "TR",
        direction: "ltr"
    },

    ru: {
        name: "Русский",
        nativeName: "Русский",
        symbol: "РУ",
        direction: "ltr"
    },

    zh: {
        name: "中文",
        nativeName: "中文",
        symbol: "中",
        direction: "ltr"
    },

    ja: {
        name: "日本語",
        nativeName: "日本語",
        symbol: "日",
        direction: "ltr"
    },

    ko: {
        name: "한국어",
        nativeName: "한국어",
        symbol: "KO",
        direction: "ltr"
    },

    hi: {
        name: "हिन्दी",
        nativeName: "हिन्दी",
        symbol: "HI",
        direction: "ltr"
    }

};


/* =========================================================
   UI TRANSLATIONS
   ========================================================= */

const UI_TRANSLATIONS = {

    ar: {

        back: "رجوع",
        stepOf: "من 7",

        interfaceLanguage:
            "لغة الواجهة",

        audienceBadge:
            "الجمهور المستهدف",

        pageTitle:
            "أين تريد أن تصل قصتك؟",

        pageDescription:
            "اختر الجمهور والدول التي تريد أن تصل إليها قصتك. سنقترح الدول التي يتحدث سكانها لغة قصتك، ويمكنك تعديل الاختيار كما تريد.",

        storyLanguage:
            "لغة القصة",

        storyLanguageExplanation:
            "هذه هي اللغة التي ستُكتب بها قصتك.",

        change:
            "تغيير",

        targeting:
            "إعدادات الاستهداف",

        chooseAudience:
            "اختر جمهور قصتك",

        arabWorld:
            "العالم العربي",

        arabWorldDescription:
            "استهداف الدول العربية الـ22 فقط.",

        specificCountries:
            "دول محددة",

        specificCountriesDescription:
            "اختر الدول التي تريد استهدافها بنفسك.",

        world:
            "جميع الدول",

        worldDescription:
            "إتاحة القصة للجمهور العالمي.",

        selectCountries:
            "اختر الدول",

        selectCountriesDescription:
            "يمكنك اختيار دولة واحدة أو عدة دول.",

        searchCountry:
            "ابحث عن دولة...",

        selectVisible:
            "تحديد الظاهر",

        clearSelection:
            "مسح الاختيار",

        noCountryFound:
            "لم يتم العثور على دولة",

        tryAnotherSearch:
            "جرّب كلمة بحث أخرى.",

        currentSelection:
            "الاختيار الحالي",

        noAudience:
            "لم يتم اختيار الجمهور",

        chooseTargeting:
            "اختر طريقة استهداف للمتابعة.",

        previous:
            "السابق",

        continue:
            "متابعة",

        loading:
            "جاري التحميل...",

        allLanguageCountries:
            "جميع الدول الناطقة بـ",

        languageAudienceDescription:
            "اقتراح الدول التي يتحدث سكانها لغة القصة.",

        countryCount:
            "دولة",

        selectedLanguageAudience:
            "جميع الدول الناطقة بلغة القصة",

        arabWorldSelected:
            "العالم العربي — 22 دولة",

        worldSelected:
            "الجمهور العالمي",

        specificSelected:
            "تم اختيار {count} دولة",

        chooseAudienceError:
            "اختر طريقة استهداف أولاً.",

        chooseCountryError:
            "اختر دولة واحدة على الأقل.",

        saved:
            "تم حفظ اختيار الجمهور.",

        changedLanguage:
            "تم تغيير لغة الواجهة."

    },


    en: {

        back: "Back",
        stepOf: "of 7",

        interfaceLanguage:
            "Interface language",

        audienceBadge:
            "Target audience",

        pageTitle:
            "Where should your story reach?",

        pageDescription:
            "Choose the audience and countries where you want your story to be available. We will suggest countries where people speak your story language.",

        storyLanguage:
            "Story language",

        storyLanguageExplanation:
            "This is the language your story will be written in.",

        change:
            "Change",

        targeting:
            "Targeting settings",

        chooseAudience:
            "Choose your story audience",

        arabWorld:
            "Arab World",

        arabWorldDescription:
            "Target the 22 Arab countries only.",

        specificCountries:
            "Specific countries",

        specificCountriesDescription:
            "Choose the countries you want to target yourself.",

        world:
            "All countries",

        worldDescription:
            "Make your story available to a global audience.",

        selectCountries:
            "Select countries",

        selectCountriesDescription:
            "You can select one or multiple countries.",

        searchCountry:
            "Search for a country...",

        selectVisible:
            "Select visible",

        clearSelection:
            "Clear selection",

        noCountryFound:
            "No country found",

        tryAnotherSearch:
            "Try another search term.",

        currentSelection:
            "Current selection",

        noAudience:
            "No audience selected",

        chooseTargeting:
            "Choose a targeting method to continue.",

        previous:
            "Previous",

        continue:
            "Continue",

        loading:
            "Loading...",

        allLanguageCountries:
            "All countries where people speak",

        languageAudienceDescription:
            "Suggest countries where people speak the story language.",

        countryCount:
            "countries",

        selectedLanguageAudience:
            "All countries where the story language is spoken",

        arabWorldSelected:
            "Arab World — 22 countries",

        worldSelected:
            "Global audience",

        specificSelected:
            "{count} countries selected",

        chooseAudienceError:
            "Choose a targeting method first.",

        chooseCountryError:
            "Choose at least one country.",

        saved:
            "Audience selection saved.",

        changedLanguage:
            "Interface language changed."

    },


    de: {

        back: "Zurück",
        stepOf: "von 7",

        interfaceLanguage:
            "Oberflächensprache",

        audienceBadge:
            "Zielgruppe",

        pageTitle:
            "Wo soll deine Geschichte erscheinen?",

        pageDescription:
            "Wähle die Zielgruppe und die Länder aus, in denen deine Geschichte verfügbar sein soll. Wir schlagen Länder vor, in denen Menschen deine Geschichtensprache sprechen.",

        storyLanguage:
            "Geschichtensprache",

        storyLanguageExplanation:
            "Dies ist die Sprache, in der deine Geschichte geschrieben wird.",

        change:
            "Ändern",

        targeting:
            "Zielgruppeneinstellungen",

        chooseAudience:
            "Wähle deine Zielgruppe",

        arabWorld:
            "Arabische Welt",

        arabWorldDescription:
            "Nur die 22 arabischen Länder ansprechen.",

        specificCountries:
            "Bestimmte Länder",

        specificCountriesDescription:
            "Wähle die gewünschten Länder selbst aus.",

        world:
            "Alle Länder",

        worldDescription:
            "Deine Geschichte weltweit verfügbar machen.",

        selectCountries:
            "Länder auswählen",

        selectCountriesDescription:
            "Du kannst ein oder mehrere Länder auswählen.",

        searchCountry:
            "Land suchen...",

        selectVisible:
            "Sichtbare auswählen",

        clearSelection:
            "Auswahl löschen",

        noCountryFound:
            "Kein Land gefunden",

        tryAnotherSearch:
            "Versuche einen anderen Suchbegriff.",

        currentSelection:
            "Aktuelle Auswahl",

        noAudience:
            "Keine Zielgruppe ausgewählt",

        chooseTargeting:
            "Wähle eine Zielgruppenmethode.",

        previous:
            "Zurück",

        continue:
            "Weiter",

        loading:
            "Wird geladen...",

        allLanguageCountries:
            "Alle Länder, in denen Menschen",

        languageAudienceDescription:
            "Länder vorschlagen, in denen die Geschichtensprache gesprochen wird.",

        countryCount:
            "Länder",

        selectedLanguageAudience:
            "Alle Länder, in denen die Geschichtensprache gesprochen wird",

        arabWorldSelected:
            "Arabische Welt — 22 Länder",

        worldSelected:
            "Weltweites Publikum",

        specificSelected:
            "{count} Länder ausgewählt",

        chooseAudienceError:
            "Wähle zuerst eine Zielgruppenmethode.",

        chooseCountryError:
            "Wähle mindestens ein Land.",

        saved:
            "Zielgruppe gespeichert.",

        changedLanguage:
            "Oberflächensprache geändert."

    },


    fr: {

        back: "Retour",
        stepOf: "sur 7",

        interfaceLanguage:
            "Langue de l’interface",

        audienceBadge:
            "Public cible",

        pageTitle:
            "Où voulez-vous que votre histoire soit diffusée ?",

        pageDescription:
            "Choisissez le public et les pays où votre histoire sera disponible. Nous suggérerons les pays où votre langue d’histoire est parlée.",

        storyLanguage:
            "Langue de l’histoire",

        storyLanguageExplanation:
            "C’est la langue dans laquelle votre histoire sera écrite.",

        change:
            "Modifier",

        targeting:
            "Paramètres de ciblage",

        chooseAudience:
            "Choisissez votre public",

        arabWorld:
            "Monde arabe",

        arabWorldDescription:
            "Cibler uniquement les 22 pays arabes.",

        specificCountries:
            "Pays spécifiques",

        specificCountriesDescription:
            "Choisissez vous-même les pays ciblés.",

        world:
            "Tous les pays",

        worldDescription:
            "Rendre l’histoire disponible dans le monde entier.",

        selectCountries:
            "Choisir les pays",

        selectCountriesDescription:
            "Vous pouvez choisir un ou plusieurs pays.",

        searchCountry:
            "Rechercher un pays...",

        selectVisible:
            "Sélectionner les visibles",

        clearSelection:
            "Effacer la sélection",

        noCountryFound:
            "Aucun pays trouvé",

        tryAnotherSearch:
            "Essayez une autre recherche.",

        currentSelection:
            "Sélection actuelle",

        noAudience:
            "Aucun public sélectionné",

        chooseTargeting:
            "Choisissez une méthode de ciblage.",

        previous:
            "Précédent",

        continue:
            "Continuer",

        loading:
            "Chargement...",

        allLanguageCountries:
            "Tous les pays où la langue",

        languageAudienceDescription:
            "Suggérer les pays où la langue de l’histoire est parlée.",

        countryCount:
            "pays",

        selectedLanguageAudience:
            "Tous les pays où la langue de l’histoire est parlée",

        arabWorldSelected:
            "Monde arabe — 22 pays",

        worldSelected:
            "Public mondial",

        specificSelected:
            "{count} pays sélectionnés",

        chooseAudienceError:
            "Choisissez d’abord une méthode de ciblage.",

        chooseCountryError:
            "Choisissez au moins un pays.",

        saved:
            "Public enregistré.",

        changedLanguage:
            "Langue de l’interface modifiée."

    },


    es: {

        back: "Volver",
        stepOf: "de 7",

        interfaceLanguage:
            "Idioma de la interfaz",

        audienceBadge:
            "Público objetivo",

        pageTitle:
            "¿Dónde quieres que llegue tu historia?",

        pageDescription:
            "Elige el público y los países donde estará disponible tu historia. Sugeriremos los países donde se habla el idioma de tu historia.",

        storyLanguage:
            "Idioma de la historia",

        storyLanguageExplanation:
            "Este es el idioma en el que estará escrita tu historia.",

        change:
            "Cambiar",

        targeting:
            "Configuración de público",

        chooseAudience:
            "Elige el público de tu historia",

        arabWorld:
            "Mundo árabe",

        arabWorldDescription:
            "Dirigirse únicamente a los 22 países árabes.",

        specificCountries:
            "Países específicos",

        specificCountriesDescription:
            "Elige los países que quieres seleccionar.",

        world:
            "Todos los países",

        worldDescription:
            "Hacer que tu historia esté disponible en todo el mundo.",

        selectCountries:
            "Seleccionar países",

        selectCountriesDescription:
            "Puedes seleccionar uno o varios países.",

        searchCountry:
            "Buscar un país...",

        selectVisible:
            "Seleccionar visibles",

        clearSelection:
            "Borrar selección",

        noCountryFound:
            "No se encontró ningún país",

        tryAnotherSearch:
            "Prueba otra búsqueda.",

        currentSelection:
            "Selección actual",

        noAudience:
            "No se ha seleccionado público",

        chooseTargeting:
            "Elige un método de público.",

        previous:
            "Anterior",

        continue:
            "Continuar",

        loading:
            "Cargando...",

        allLanguageCountries:
            "Todos los países donde se habla",

        languageAudienceDescription:
            "Sugerir países donde se habla el idioma de la historia.",

        countryCount:
            "países",

        selectedLanguageAudience:
            "Todos los países donde se habla el idioma de la historia",

        arabWorldSelected:
            "Mundo árabe — 22 países",

        worldSelected:
            "Público mundial",

        specificSelected:
            "{count} países seleccionados",

        chooseAudienceError:
            "Elige primero un método de público.",

        chooseCountryError:
            "Elige al menos un país.",

        saved:
            "Público guardado.",

        changedLanguage:
            "Idioma de la interfaz cambiado."

    },


    it: {

        back: "Indietro",
        stepOf: "di 7",

        interfaceLanguage:
            "Lingua dell’interfaccia",

        audienceBadge:
            "Pubblico target",

        pageTitle:
            "Dove vuoi che arrivi la tua storia?",

        pageDescription:
            "Scegli il pubblico e i paesi in cui vuoi rendere disponibile la tua storia. Suggeriremo i paesi in cui si parla la lingua della storia.",

        storyLanguage:
            "Lingua della storia",

        storyLanguageExplanation:
            "Questa è la lingua in cui sarà scritta la tua storia.",

        change:
            "Cambia",

        targeting:
            "Impostazioni pubblico",

        chooseAudience:
            "Scegli il pubblico della storia",

        arabWorld:
            "Mondo arabo",

        arabWorldDescription:
            "Raggiungi solo i 22 paesi arabi.",

        specificCountries:
            "Paesi specifici",

        specificCountriesDescription:
            "Scegli manualmente i paesi da raggiungere.",

        world:
            "Tutti i paesi",

        worldDescription:
            "Rendi la storia disponibile in tutto il mondo.",

        selectCountries:
            "Seleziona i paesi",

        selectCountriesDescription:
            "Puoi selezionare uno o più paesi.",

        searchCountry:
            "Cerca un paese...",

        selectVisible:
            "Seleziona visibili",

        clearSelection:
            "Cancella selezione",

        noCountryFound:
            "Nessun paese trovato",

        tryAnotherSearch:
            "Prova un'altra ricerca.",

        currentSelection:
            "Selezione attuale",

        noAudience:
            "Nessun pubblico selezionato",

        chooseTargeting:
            "Scegli un metodo di targeting.",

        previous:
            "Precedente",

        continue:
            "Continua",

        loading:
            "Caricamento...",

        allLanguageCountries:
            "Tutti i paesi in cui si parla",

        languageAudienceDescription:
            "Suggerisci i paesi in cui si parla la lingua della storia.",

        countryCount:
            "paesi",

        selectedLanguageAudience:
            "Tutti i paesi in cui si parla la lingua della storia",

        arabWorldSelected:
            "Mondo arabo — 22 paesi",

        worldSelected:
            "Pubblico globale",

        specificSelected:
            "{count} paesi selezionati",

        chooseAudienceError:
            "Scegli prima un metodo di targeting.",

        chooseCountryError:
            "Scegli almeno un paese.",

        saved:
            "Pubblico salvato.",

        changedLanguage:
            "Lingua dell’interfaccia modificata."

    },


    pt: {

        back: "Voltar",
        stepOf: "de 7",

        interfaceLanguage:
            "Idioma da interface",

        audienceBadge:
            "Público-alvo",

        pageTitle:
            "Onde você quer que sua história chegue?",

        pageDescription:
            "Escolha o público e os países onde sua história estará disponível. Sugeriremos os países onde o idioma da história é falado.",

        storyLanguage:
            "Idioma da história",

        storyLanguageExplanation:
            "Este é o idioma em que sua história será escrita.",

        change:
            "Alterar",

        targeting:
            "Configurações de público",

        chooseAudience:
            "Escolha o público da sua história",

        arabWorld:
            "Mundo árabe",

        arabWorldDescription:
            "Alcançar somente os 22 países árabes.",

        specificCountries:
            "Países específicos",

        specificCountriesDescription:
            "Escolha manualmente os países.",

        world:
            "Todos os países",

        worldDescription:
            "Disponibilizar sua história globalmente.",

        selectCountries:
            "Selecionar países",

        selectCountriesDescription:
            "Você pode selecionar um ou vários países.",

        searchCountry:
            "Pesquisar um país...",

        selectVisible:
            "Selecionar visíveis",

        clearSelection:
            "Limpar seleção",

        noCountryFound:
            "Nenhum país encontrado",

        tryAnotherSearch:
            "Tente outra pesquisa.",

        currentSelection:
            "Seleção atual",

        noAudience:
            "Nenhum público selecionado",

        chooseTargeting:
            "Escolha um método de público.",

        previous:
            "Anterior",

        continue:
            "Continuar",

        loading:
            "Carregando...",

        allLanguageCountries:
            "Todos os países onde o idioma",

        languageAudienceDescription:
            "Sugerir países onde o idioma da história é falado.",

        countryCount:
            "países",

        selectedLanguageAudience:
            "Todos os países onde o idioma da história é falado",

        arabWorldSelected:
            "Mundo árabe — 22 países",

        worldSelected:
            "Público global",

        specificSelected:
            "{count} países selecionados",

        chooseAudienceError:
            "Escolha primeiro um método de público.",

        chooseCountryError:
            "Escolha pelo menos um país.",

        saved:
            "Público salvo.",

        changedLanguage:
            "Idioma da interface alterado."

    },


    tr: {

        back: "Geri",
        stepOf: "7 üzerinden",

        interfaceLanguage:
            "Arayüz dili",

        audienceBadge:
            "Hedef kitle",

        pageTitle:
            "Hikâyeniz nereye ulaşsın?",

        pageDescription:
            "Hikâyenizin ulaşmasını istediğiniz kitleyi ve ülkeleri seçin. Hikâye dilinin konuşulduğu ülkeleri önereceğiz.",

        storyLanguage:
            "Hikâye dili",

        storyLanguageExplanation:
            "Hikâyenizin yazılacağı dildir.",

        change:
            "Değiştir",

        targeting:
            "Hedefleme ayarları",

        chooseAudience:
            "Hikâye kitlenizi seçin",

        arabWorld:
            "Arap Dünyası",

        arabWorldDescription:
            "Yalnızca 22 Arap ülkesini hedefle.",

        specificCountries:
            "Belirli ülkeler",

        specificCountriesDescription:
            "Hedeflemek istediğiniz ülkeleri seçin.",

        world:
            "Tüm ülkeler",

        worldDescription:
            "Hikâyeyi dünya çapında erişilebilir yap.",

        selectCountries:
            "Ülkeleri seç",

        selectCountriesDescription:
            "Bir veya birden fazla ülke seçebilirsiniz.",

        searchCountry:
            "Ülke ara...",

        selectVisible:
            "Görünenleri seç",

        clearSelection:
            "Seçimi temizle",

        noCountryFound:
            "Ülke bulunamadı",

        tryAnotherSearch:
            "Başka bir arama deneyin.",

        currentSelection:
            "Mevcut seçim",

        noAudience:
            "Kitle seçilmedi",

        chooseTargeting:
            "Devam etmek için hedefleme yöntemi seçin.",

        previous:
            "Önceki",

        continue:
            "Devam",

        loading:
            "Yükleniyor...",

        allLanguageCountries:
            "Şu dili konuşan tüm ülkeler:",

        languageAudienceDescription:
            "Hikâye dilinin konuşulduğu ülkeleri öner.",

        countryCount:
            "ülke",

        selectedLanguageAudience:
            "Hikâye dilinin konuşulduğu tüm ülkeler",

        arabWorldSelected:
            "Arap Dünyası — 22 ülke",

        worldSelected:
            "Küresel kitle",

        specificSelected:
            "{count} ülke seçildi",

        chooseAudienceError:
            "Önce bir hedefleme yöntemi seçin.",

        chooseCountryError:
            "En az bir ülke seçin.",

        saved:
            "Hedef kitle kaydedildi.",

        changedLanguage:
            "Arayüz dili değiştirildi."

    },


    ru: {

        back: "Назад",
        stepOf: "из 7",

        interfaceLanguage:
            "Язык интерфейса",

        audienceBadge:
            "Целевая аудитория",

        pageTitle:
            "Где должна быть доступна ваша история?",

        pageDescription:
            "Выберите аудиторию и страны. Мы предложим страны, где говорят на языке вашей истории.",

        storyLanguage:
            "Язык истории",

        storyLanguageExplanation:
            "Это язык, на котором будет написана ваша история.",

        change:
            "Изменить",

        targeting:
            "Настройки аудитории",

        chooseAudience:
            "Выберите аудиторию",

        arabWorld:
            "Арабский мир",

        arabWorldDescription:
            "Только 22 арабские страны.",

        specificCountries:
            "Отдельные страны",

        specificCountriesDescription:
            "Выберите страны самостоятельно.",

        world:
            "Все страны",

        worldDescription:
            "Сделать историю доступной по всему миру.",

        selectCountries:
            "Выберите страны",

        selectCountriesDescription:
            "Можно выбрать одну или несколько стран.",

        searchCountry:
            "Поиск страны...",

        selectVisible:
            "Выбрать видимые",

        clearSelection:
            "Очистить выбор",

        noCountryFound:
            "Страна не найдена",

        tryAnotherSearch:
            "Попробуйте другой запрос.",

        currentSelection:
            "Текущий выбор",

        noAudience:
            "Аудитория не выбрана",

        chooseTargeting:
            "Выберите способ таргетинга.",

        previous:
            "Назад",

        continue:
            "Продолжить",

        loading:
            "Загрузка...",

        allLanguageCountries:
            "Все страны, где говорят на языке",

        languageAudienceDescription:
            "Предлагать страны, где говорят на языке истории.",

        countryCount:
            "стран",

        selectedLanguageAudience:
            "Все страны, где говорят на языке истории",

        arabWorldSelected:
            "Арабский мир — 22 страны",

        worldSelected:
            "Глобальная аудитория",

        specificSelected:
            "Выбрано стран: {count}",

        chooseAudienceError:
            "Сначала выберите способ таргетинга.",

        chooseCountryError:
            "Выберите хотя бы одну страну.",

        saved:
            "Аудитория сохранена.",

        changedLanguage:
            "Язык интерфейса изменён."

    },


    zh: {

        back: "返回",
        stepOf: "共 7 步",

        interfaceLanguage:
            "界面语言",

        audienceBadge:
            "目标受众",

        pageTitle:
            "你希望故事触达哪里？",

        pageDescription:
            "选择你的故事希望面向的受众和国家。我们会根据故事语言推荐使用该语言的国家。",

        storyLanguage:
            "故事语言",

        storyLanguageExplanation:
            "这是你的故事将使用的语言。",

        change:
            "更改",

        targeting:
            "受众设置",

        chooseAudience:
            "选择故事受众",

        arabWorld:
            "阿拉伯世界",

        arabWorldDescription:
            "仅面向22个阿拉伯国家。",

        specificCountries:
            "指定国家",

        specificCountriesDescription:
            "自行选择希望面向的国家。",

        world:
            "所有国家",

        worldDescription:
            "让故事面向全球读者。",

        selectCountries:
            "选择国家",

        selectCountriesDescription:
            "可以选择一个或多个国家。",

        searchCountry:
            "搜索国家...",

        selectVisible:
            "选择当前显示",

        clearSelection:
            "清除选择",

        noCountryFound:
            "未找到国家",

        tryAnotherSearch:
            "请尝试其他搜索词。",

        currentSelection:
            "当前选择",

        noAudience:
            "尚未选择受众",

        chooseTargeting:
            "请选择一种受众方式。",

        previous:
            "上一步",

        continue:
            "继续",

        loading:
            "加载中...",

        allLanguageCountries:
            "所有使用该语言的国家",

        languageAudienceDescription:
            "根据故事语言推荐使用该语言的国家。",

        countryCount:
            "个国家",

        selectedLanguageAudience:
            "所有使用故事语言的国家",

        arabWorldSelected:
            "阿拉伯世界 — 22个国家",

        worldSelected:
            "全球受众",

        specificSelected:
            "已选择 {count} 个国家",

        chooseAudienceError:
            "请先选择一种受众方式。",

        chooseCountryError:
            "请至少选择一个国家。",

        saved:
            "受众选择已保存。",

        changedLanguage:
            "界面语言已更改。"

    },


    ja: {

        back: "戻る",
        stepOf: "全7ステップ",

        interfaceLanguage:
            "インターフェース言語",

        audienceBadge:
            "対象読者",

        pageTitle:
            "あなたの物語をどこへ届けますか？",

        pageDescription:
            "物語を公開したい対象者と国を選択してください。物語の言語が話されている国をおすすめします。",

        storyLanguage:
            "物語の言語",

        storyLanguageExplanation:
            "物語を書くために使用する言語です。",

        change:
            "変更",

        targeting:
            "対象設定",

        chooseAudience:
            "物語の対象者を選択",

        arabWorld:
            "アラブ世界",

        arabWorldDescription:
            "22のアラブ諸国のみを対象にします。",

        specificCountries:
            "特定の国",

        specificCountriesDescription:
            "対象にしたい国を自分で選択します。",

        world:
            "すべての国",

        worldDescription:
            "世界中の読者に公開します。",

        selectCountries:
            "国を選択",

        selectCountriesDescription:
            "1つ以上の国を選択できます。",

        searchCountry:
            "国を検索...",

        selectVisible:
            "表示中を選択",

        clearSelection:
            "選択を解除",

        noCountryFound:
            "国が見つかりません",

        tryAnotherSearch:
            "別の検索語をお試しください。",

        currentSelection:
            "現在の選択",

        noAudience:
            "対象者が選択されていません",

        chooseTargeting:
            "対象方法を選択してください。",

        previous:
            "前へ",

        continue:
            "続ける",

        loading:
            "読み込み中...",

        allLanguageCountries:
            "この言語を話す人がいるすべての国",

        languageAudienceDescription:
            "物語の言語が話されている国を提案します。",

        countryCount:
            "か国",

        selectedLanguageAudience:
            "物語の言語が話されているすべての国",

        arabWorldSelected:
            "アラブ世界 — 22か国",

        worldSelected:
            "世界中の読者",

        specificSelected:
            "{count}か国を選択",

        chooseAudienceError:
            "対象方法を選択してください。",

        chooseCountryError:
            "少なくとも1か国を選択してください。",

        saved:
            "対象者の選択を保存しました。",

        changedLanguage:
            "インターフェース言語を変更しました。"

    },


    ko: {

        back: "뒤로",
        stepOf: "7단계 중",

        interfaceLanguage:
            "인터페이스 언어",

        audienceBadge:
            "타겟 독자",

        pageTitle:
            "이야기를 어디에 전달할까요?",

        pageDescription:
            "이야기를 공개할 대상과 국가를 선택하세요. 이야기 언어가 사용되는 국가를 추천합니다.",

        storyLanguage:
            "이야기 언어",

        storyLanguageExplanation:
            "이야기가 작성될 언어입니다.",

        change:
            "변경",

        targeting:
            "대상 설정",

        chooseAudience:
            "이야기의 대상 독자를 선택하세요",

        arabWorld:
            "아랍 세계",

        arabWorldDescription:
            "22개 아랍 국가만 대상으로 합니다.",

        specificCountries:
            "특정 국가",

        specificCountriesDescription:
            "원하는 국가를 직접 선택하세요.",

        world:
            "모든 국가",

        worldDescription:
            "전 세계 독자에게 공개합니다.",

        selectCountries:
            "국가 선택",

        selectCountriesDescription:
            "하나 이상의 국가를 선택할 수 있습니다.",

        searchCountry:
            "국가 검색...",

        selectVisible:
            "표시된 국가 선택",

        clearSelection:
            "선택 지우기",

        noCountryFound:
            "국가를 찾을 수 없습니다",

        tryAnotherSearch:
            "다른 검색어를 입력해 보세요.",

        currentSelection:
            "현재 선택",

        noAudience:
            "대상이 선택되지 않았습니다",

        chooseTargeting:
            "계속하려면 대상 방식을 선택하세요.",

        previous:
            "이전",

        continue:
            "계속",

        loading:
            "로딩 중...",

        allLanguageCountries:
            "해당 언어를 사용하는 사람들이 있는 모든 국가",

        languageAudienceDescription:
            "이야기 언어가 사용되는 국가를 추천합니다.",

        countryCount:
            "개 국가",

        selectedLanguageAudience:
            "이야기 언어가 사용되는 모든 국가",

        arabWorldSelected:
            "아랍 세계 — 22개 국가",

        worldSelected:
            "글로벌 대상",

        specificSelected:
            "{count}개 국가 선택",

        chooseAudienceError:
            "먼저 대상 방식을 선택하세요.",

        chooseCountryError:
            "최소 한 국가를 선택하세요.",

        saved:
            "대상 선택이 저장되었습니다.",

        changedLanguage:
            "인터페이스 언어가 변경되었습니다."

    },


    hi: {

        back: "वापस",
        stepOf: "7 में से",

        interfaceLanguage:
            "इंटरफ़ेस भाषा",

        audienceBadge:
            "लक्षित दर्शक",

        pageTitle:
            "आप अपनी कहानी कहाँ तक पहुँचाना चाहते हैं?",

        pageDescription:
            "अपने दर्शक और वे देश चुनें जहाँ आपकी कहानी उपलब्ध होगी। हम कहानी की भाषा बोलने वाले देशों का सुझाव देंगे।",

        storyLanguage:
            "कहानी की भाषा",

        storyLanguageExplanation:
            "यह वह भाषा है जिसमें आपकी कहानी लिखी जाएगी।",

        change:
            "बदलें",

        targeting:
            "दर्शक सेटिंग्स",

        chooseAudience:
            "अपनी कहानी के दर्शक चुनें",

        arabWorld:
            "अरब दुनिया",

        arabWorldDescription:
            "केवल 22 अरब देशों को लक्षित करें।",

        specificCountries:
            "विशिष्ट देश",

        specificCountriesDescription:
            "जिन देशों को लक्षित करना है उन्हें स्वयं चुनें।",

        world:
            "सभी देश",

        worldDescription:
            "अपनी कहानी को वैश्विक दर्शकों के लिए उपलब्ध करें।",

        selectCountries:
            "देश चुनें",

        selectCountriesDescription:
            "आप एक या कई देशों को चुन सकते हैं।",

        searchCountry:
            "देश खोजें...",

        selectVisible:
            "दिखने वाले चुनें",

        clearSelection:
            "चयन साफ़ करें",

        noCountryFound:
            "कोई देश नहीं मिला",

        tryAnotherSearch:
            "कोई दूसरा खोज शब्द आज़माएँ।",

        currentSelection:
            "वर्तमान चयन",

        noAudience:
            "कोई दर्शक नहीं चुना गया",

        chooseTargeting:
            "जारी रखने के लिए लक्षित दर्शक चुनें।",

        previous:
            "पिछला",

        continue:
            "जारी रखें",

        loading:
            "लोड हो रहा है...",

        allLanguageCountries:
            "वे सभी देश जहाँ लोग बोलते हैं",

        languageAudienceDescription:
            "कहानी की भाषा बोलने वाले देशों का सुझाव दें।",

        countryCount:
            "देश",

        selectedLanguageAudience:
            "कहानी की भाषा बोलने वाले सभी देश",

        arabWorldSelected:
            "अरब दुनिया — 22 देश",

        worldSelected:
            "वैश्विक दर्शक",

        specificSelected:
            "{count} देश चुने गए",

        chooseAudienceError:
            "पहले लक्षित दर्शक चुनें।",

        chooseCountryError:
            "कम से कम एक देश चुनें।",

        saved:
            "दर्शक चयन सहेजा गया।",

        changedLanguage:
            "इंटरफ़ेस भाषा बदल दी गई।"

    }

};


/* =========================================================
   STORY LANGUAGES (Cleaned & Standardized)
   ========================================================= */

const STORY_LANGUAGES = {

    ar: {
        name: "العربية",
        englishName: "Arabic",
        symbol: "AR"
    },

    en: {
        name: "English",
        englishName: "English",
        symbol: "EN"
    },

    de: {
        name: "Deutsch",
        englishName: "German",
        symbol: "DE"
    },

    fr: {
        name: "Français",
        englishName: "French",
        symbol: "FR"
    },

    es: {
        name: "Español",
        englishName: "Spanish",
        symbol: "ES"
    },

    it: {
        name: "Italiano",
        englishName: "Italian",
        symbol: "IT"
    },

    pt: {
        name: "Português",
        englishName: "Portuguese",
        symbol: "PT"
    },

    tr: {
        name: "Türkçe",
        englishName: "Turkish",
        symbol: "TR"
    },

    ru: {
        name: "Русский",
        englishName: "Russian",
        symbol: "RU" // تم التحويل إلى أحرف لاتينية قياسية
    },

    zh: {
        name: "中文",
        englishName: "Chinese",
        symbol: "中"
    },

    ja: {
        name: "日本語",
        englishName: "Japanese",
        symbol: "日"
    },

    ko: {
        name: "한국어",
        englishName: "Korean",
        symbol: "한" // تم التوحيد مع اللغات الآسيوية
    },

    hi: {
        name: "हिन्दी",
        englishName: "Hindi",
        symbol: "HI"
    }

};


/* =========================================================
   COUNTRY DATABASE
   =========================================================

   Format:
   [ISO / INTERNAL CODE, FLAG, ARABIC NAME, ENGLISH NAME]

   IMPORTANT:
   هذه القوائم هي جمهور اللغة وليست قائمة
   "الدول التي تكون فيها اللغة رسمية".

   ========================================================= */

const COUNTRY_GROUPS = {

    /* =====================================================
       ARABIC
       ===================================================== */

    ar: [

        ["DZ", "🇩🇿", "الجزائر", "Algeria"],
        ["BH", "🇧🇭", "البحرين", "Bahrain"],
        ["TD", "🇹🇩", "تشاد", "Chad"],
        ["KM", "🇰🇲", "جزر القمر", "Comoros"],
        ["DJ", "🇩🇯", "جيبوتي", "Djibouti"],
        ["IQ", "🇮🇶", "العراق", "Iraq"],
        ["JO", "🇯🇴", "الأردن", "Jordan"],
        ["KW", "🇰🇼", "الكويت", "Kuwait"],
        ["LB", "🇱🇧", "لبنان", "Lebanon"],
        ["LY", "🇱🇾", "ليبيا", "Libya"],
        ["ML", "🇲🇱", "مالي", "Mali"],
        ["MR", "🇲🇷", "موريتانيا", "Mauritania"],
        ["MA", "🇲🇦", "المغرب", "Morocco"],
        ["NE", "🇳🇪", "النيجر", "Niger"],
        ["OM", "🇴🇲", "عُمان", "Oman"],
        ["PS", "🇵🇸", "فلسطين", "Palestine"],
        ["QA", "🇶🇦", "قطر", "Qatar"],
        ["SA", "🇸🇦", "السعودية", "Saudi Arabia"],
        ["SN", "🇸🇳", "السنغال", "Senegal"],
        ["SO", "🇸🇴", "الصومال", "Somalia"],
        ["SD", "🇸🇩", "السودان", "Sudan"],
        ["SY", "🇸🇾", "سوريا", "Syria"],
        ["TN", "🇹🇳", "تونس", "Tunisia"],
        ["AE", "🇦🇪", "الإمارات", "United Arab Emirates"],
        ["YE", "🇾🇪", "اليمن", "Yemen"],
        ["ER", "🇪🇷", "إريتريا", "Eritrea"]

    ],


    /* =====================================================
       ENGLISH
       ===================================================== */

    en: [

        ["US", "🇺🇸", "الولايات المتحدة", "United States"],
        ["GB", "🇬🇧", "المملكة المتحدة", "United Kingdom"],
        ["CA", "🇨🇦", "كندا", "Canada"],
        ["AU", "🇦🇺", "أستراليا", "Australia"],
        ["NZ", "🇳🇿", "نيوزيلندا", "New Zealand"],
        ["IE", "🇮🇪", "أيرلندا", "Ireland"],
        ["ZA", "🇿🇦", "جنوب أفريقيا", "South Africa"],
        ["IN", "🇮🇳", "الهند", "India"],
        ["PK", "🇵🇰", "باكستان", "Pakistan"],
        ["PH", "🇵🇭", "الفلبين", "Philippines"],
        ["SG", "🇸🇬", "سنغافورة", "Singapore"],
        ["MY", "🇲🇾", "ماليزيا", "Malaysia"],
        ["NG", "🇳🇬", "نيجيريا", "Nigeria"],
        ["GH", "🇬🇭", "غانا", "Ghana"],
        ["KE", "🇰🇪", "كينيا", "Kenya"],
        ["UG", "🇺🇬", "أوغندا", "Uganda"],
        ["TZ", "🇹🇿", "تنزانيا", "Tanzania"],
        ["ZM", "🇿🇲", "زامبيا", "Zambia"],
        ["ZW", "🇿🇼", "زيمبابوي", "Zimbabwe"],
        ["BW", "🇧🇼", "بوتسوانا", "Botswana"],
        ["NA", "🇳🇦", "ناميبيا", "Namibia"],
        ["SL", "🇸🇱", "سيراليون", "Sierra Leone"],
        ["LR", "🇱🇷", "ليبيريا", "Liberia"],
        ["GM", "🇬🇲", "جامبيا", "Gambia"],
        ["CM", "🇨🇲", "الكاميرون", "Cameroon"],
        ["MW", "🇲🇼", "مالاوي", "Malawi"],
        ["MU", "🇲🇺", "موريشيوس", "Mauritius"],
        ["JM", "🇯🇲", "جامايكا", "Jamaica"],
        ["TT", "🇹🇹", "ترينيداد وتوباغو", "Trinidad and Tobago"],
        ["BZ", "🇧🇿", "بليز", "Belize"],
        ["GY", "🇬🇾", "غيانا", "Guyana"],
        ["BB", "🇧🇧", "باربادوس", "Barbados"],
        ["BS", "🇧🇸", "الباهاما", "Bahamas"],
        ["FJ", "🇫🇯", "فيجي", "Fiji"],
        ["PG", "🇵🇬", "بابوا غينيا الجديدة", "Papua New Guinea"]

    ],


    /* =====================================================
       GERMAN
       ===================================================== */

    de: [

        ["DE", "🇩🇪", "ألمانيا", "Germany"],
        ["AT", "🇦🇹", "النمسا", "Austria"],
        ["CH", "🇨🇭", "سويسرا", "Switzerland"],
        ["LU", "🇱🇺", "لوكسمبورغ", "Luxembourg"],
        ["LI", "🇱🇮", "ليختنشتاين", "Liechtenstein"],
        ["BE", "🇧🇪", "بلجيكا", "Belgium"]

    ],


    /* =====================================================
       FRENCH
       ===================================================== */

    fr: [

        ["FR", "🇫🇷", "فرنسا", "France"],
        ["BE", "🇧🇪", "بلجيكا", "Belgium"],
        ["CH", "🇨🇭", "سويسرا", "Switzerland"],
        ["CA", "🇨🇦", "كندا", "Canada"],
        ["LU", "🇱🇺", "لوكسمبورغ", "Luxembourg"],
        ["MC", "🇲🇨", "موناكو", "Monaco"],
        ["HT", "🇭🇹", "هايتي", "Haiti"],
        ["SN", "🇸🇳", "السنغال", "Senegal"],
        ["CI", "🇨🇮", "ساحل العاج", "Côte d'Ivoire"],
        ["CM", "🇨🇲", "الكاميرون", "Cameroon"],
        ["CD", "🇨🇩", "جمهورية الكونغو الديمقراطية", "Democratic Republic of the Congo"],
        ["CG", "🇨🇬", "جمهورية الكونغو", "Republic of the Congo"],
        ["GA", "🇬🇦", "الغابون", "Gabon"],
        ["BJ", "🇧🇯", "بنين", "Benin"],
        ["BF", "🇧🇫", "بوركينا فاسو", "Burkina Faso"],
        ["ML", "🇲🇱", "مالي", "Mali"],
        ["NE", "🇳🇪", "النيجر", "Niger"],
        ["TD", "🇹🇩", "تشاد", "Chad"],
        ["TG", "🇹🇬", "توغو", "Togo"],
        ["GN", "🇬🇳", "غينيا", "Guinea"],
        ["GQ", "🇬🇶", "غينيا الاستوائية", "Equatorial Guinea"],
        ["DJ", "🇩🇯", "جيبوتي", "Djibouti"],
        ["MG", "🇲🇬", "مدغشقر", "Madagascar"],
        ["KM", "🇰🇲", "جزر القمر", "Comoros"],
        ["RW", "🇷🇼", "رواندا", "Rwanda"],
        ["BI", "🇧🇮", "بوروندي", "Burundi"],
        ["SC", "🇸🇨", "سيشل", "Seychelles"],
        ["MR", "🇲🇷", "موريتانيا", "Mauritania"]

    ],


    /* =====================================================
       SPANISH
       ===================================================== */

    es: [

        ["ES", "🇪🇸", "إسبانيا", "Spain"],
        ["MX", "🇲🇽", "المكسيك", "Mexico"],
        ["US", "🇺🇸", "الولايات المتحدة", "United States"],
        ["CO", "🇨🇴", "كولومبيا", "Colombia"],
        ["AR", "🇦🇷", "الأرجنتين", "Argentina"],
        ["PE", "🇵🇪", "بيرو", "Peru"],
        ["VE", "🇻🇪", "فنزويلا", "Venezuela"],
        ["CL", "🇨🇱", "تشيلي", "Chile"],
        ["EC", "🇪🇨", "الإكوادور", "Ecuador"],
        ["BO", "🇧🇴", "بوليفيا", "Bolivia"],
        ["PY", "🇵🇾", "باراغواي", "Paraguay"],
        ["UY", "🇺🇾", "أوروغواي", "Uruguay"],
        ["CR", "🇨🇷", "كوستاريكا", "Costa Rica"],
        ["PA", "🇵🇦", "بنما", "Panama"],
        ["NI", "🇳🇮", "نيكاراغوا", "Nicaragua"],
        ["HN", "🇭🇳", "هندوراس", "Honduras"],
        ["SV", "🇸🇻", "السلفادور", "El Salvador"],
        ["GT", "🇬🇹", "غواتيمالا", "Guatemala"],
        ["CU", "🇨🇺", "كوبا", "Cuba"],
        ["DO", "🇩🇴", "جمهورية الدومينيكان", "Dominican Republic"],
        ["PR", "🇵🇷", "بورتوريكو", "Puerto Rico"]

    ],


    /* =====================================================
       ITALIAN
       ===================================================== */

    it: [

        ["IT", "🇮🇹", "إيطاليا", "Italy"],
        ["SM", "🇸🇲", "سان مارينو", "San Marino"],
        ["CH", "🇨🇭", "سويسرا", "Switzerland"],
        ["VA", "🇻🇦", "الفاتيكان", "Vatican City"]

    ],


    /* =====================================================
       PORTUGUESE
       ===================================================== */

    pt: [

        ["PT", "🇵🇹", "البرتغال", "Portugal"],
        ["BR", "🇧🇷", "البرازيل", "Brazil"],
        ["AO", "🇦🇴", "أنغولا", "Angola"],
        ["MZ", "🇲🇿", "موزمبيق", "Mozambique"],
        ["CV", "🇨🇻", "الرأس الأخضر", "Cape Verde"],
        ["GW", "🇬🇼", "غينيا بيساو", "Guinea-Bissau"],
        ["ST", "🇸🇹", "ساو تومي وبرينسيبي", "São Tomé and Príncipe"],
        ["TL", "🇹🇱", "تيمور الشرقية", "Timor-Leste"],
        ["GQ", "🇬🇶", "غينيا الاستوائية", "Equatorial Guinea"],
        ["MO", "🇲🇴", "ماكاو", "Macau"]

    ],


    /* =====================================================
       TURKISH
       ===================================================== */

    tr: [

        ["TR", "🇹🇷", "تركيا", "Türkiye"],
        ["XC", "🇨🇾", "قبرص الشمالية", "Northern Cyprus"],
        ["CY", "🇨🇾", "قبرص", "Cyprus"],
        ["DE", "🇩🇪", "ألمانيا", "Germany"],
        ["AT", "🇦🇹", "النمسا", "Austria"],
        ["BE", "🇧🇪", "بلجيكا", "Belgium"],
        ["NL", "🇳🇱", "هولندا", "Netherlands"]

    ],


    /* =====================================================
       RUSSIAN
       ===================================================== */

    ru: [

        ["RU", "🇷🇺", "روسيا", "Russia"],
        ["BY", "🇧🇾", "بيلاروس", "Belarus"],
        ["KZ", "🇰🇿", "كازاخستان", "Kazakhstan"],
        ["KG", "🇰🇬", "قيرغيزستان", "Kyrgyzstan"],
        ["UZ", "🇺🇿", "أوزبكستان", "Uzbekistan"],
        ["TJ", "🇹🇯", "طاجيكستان", "Tajikistan"],
        ["TM", "🇹🇲", "تركمانستان", "Turkmenistan"],
        ["UA", "🇺🇦", "أوكرانيا", "Ukraine"],
        ["MD", "🇲🇩", "مولدوفا", "Moldova"],
        ["LV", "🇱🇻", "لاتفيا", "Latvia"],
        ["EE", "🇪🇪", "إستونيا", "Estonia"],
        ["LT", "🇱🇹", "ليتوانيا", "Lithuania"],
        ["AZ", "🇦🇿", "أذربيجان", "Azerbaijan"],
        ["AM", "🇦🇲", "أرمينيا", "Armenia"],
        ["GE", "🇬🇪", "جورجيا", "Georgia"]

    ],


    /* =====================================================
       CHINESE
       ===================================================== */

    zh: [

        ["CN", "🇨🇳", "الصين", "China"],
        ["TW", "🇹🇼", "تايوان", "Taiwan"],
        ["SG", "🇸🇬", "سنغافورة", "Singapore"],
        ["MY", "🇲🇾", "ماليزيا", "Malaysia"],
        ["ID", "🇮🇩", "إندونيسيا", "Indonesia"],
        ["TH", "🇹🇭", "تايلاند", "Thailand"],
        ["PH", "🇵🇭", "الفلبين", "Philippines"],
        ["US", "🇺🇸", "الولايات المتحدة", "United States"],
        ["CA", "🇨🇦", "كندا", "Canada"],
        ["AU", "🇦🇺", "أستراليا", "Australia"]

    ],


    /* =====================================================
       JAPANESE
       ===================================================== */

    ja: [

        ["JP", "🇯🇵", "اليابان", "Japan"],
        ["US", "🇺🇸", "الولايات المتحدة", "United States"],
        ["BR", "🇧🇷", "البرازيل", "Brazil"],
        ["PE", "🇵🇪", "بيرو", "Peru"]

    ],


    /* =====================================================
       KOREAN
       ===================================================== */

    ko: [

        ["KR", "🇰🇷", "كوريا الجنوبية", "South Korea"],
        ["KP", "🇰🇵", "كوريا الشمالية", "North Korea"],
        ["US", "🇺🇸", "الولايات المتحدة", "United States"],
        ["CA", "🇨🇦", "كندا", "Canada"],
        ["JP", "🇯🇵", "اليابان", "Japan"],
        ["CN", "🇨🇳", "الصين", "China"]

    ],


    /* =====================================================
       HINDI
       ===================================================== */

    hi: [

        ["IN", "🇮🇳", "الهند", "India"],
        ["NP", "🇳🇵", "نيبال", "Nepal"],
        ["MU", "🇲🇺", "موريشيوس", "Mauritius"],
        ["FJ", "🇫🇯", "فيجي", "Fiji"],
        ["ZA", "🇿🇦", "جنوب أفريقيا", "South Africa"],
        ["AE", "🇦🇪", "الإمارات", "United Arab Emirates"],
        ["US", "🇺🇸", "الولايات المتحدة", "United States"],
        ["CA", "🇨🇦", "كندا", "Canada"],
        ["GB", "🇬🇧", "المملكة المتحدة", "United Kingdom"],
        ["AU", "🇦🇺", "أستراليا", "Australia"]

    ]

};


/* =========================================================
   ARAB WORLD
   =========================================================

   IMPORTANT
   ---------------------------------------------------------
   العالم العربي = 22 دولة عربية فقط.

   لا يتم استخدام قائمة ar هنا.

   لغة القصة العربية:
   - الجمهور اللغوي = COUNTRY_GROUPS.ar
   - خيار العالم العربي = ARAB_WORLD_CODES
   - لا يوجد Official Language mode للعربية.

   ========================================================= */

const ARAB_WORLD_CODES = [

    "DZ", // الجزائر
    "BH", // البحرين
    "KM", // جزر القمر
    "DJ", // جيبوتي
    "IQ", // العراق
    "JO", // الأردن
    "KW", // الكويت
    "LB", // لبنان
    "LY", // ليبيا
    "MR", // موريتانيا
    "MA", // المغرب
    "OM", // عُمان
    "PS", // فلسطين
    "QA", // قطر
    "SA", // السعودية
    "SO", // الصومال
    "SD", // السودان
    "SY", // سوريا
    "TN", // تونس
    "AE", // الإمارات
    "YE", // اليمن
    "EG"  // مصر

];


/* =========================================================
   LANGUAGE COUNTRY COUNTS
   =========================================================

   لا تكتب الأرقام يدويًا في الواجهة.

   العدد يُحسب مباشرة من COUNTRY_GROUPS.

   مثال:
   العربية = 26
   الإنجليزية = 36
   الألمانية = 6
   ...

   العالم العربي = 22 ثابتة لأنه يمثل 22 دولة عربية فقط.

   ========================================================= */

const LANGUAGE_COUNTS = Object.fromEntries(

    Object.entries(COUNTRY_GROUPS).map(
        ([language, countries]) => [
            language,
            countries.length
        ]
    )

);


/* =========================================================
   TARGETING MODES
   =========================================================

   ملاحظة مهمة:
   لا يوجد هنا أي:
       officialLanguage
       official_language
       languageOfficial

   خصوصًا للعربية.

   ========================================================= */

const TARGETING_MODES = {

    LANGUAGE: "language",

    ARAB_WORLD: "arab_world",

    SPECIFIC: "specific",

    WORLD: "world"

};


/* =========================================================
   HELPER: GET LANGUAGE COUNTRIES
   ========================================================= */

function getLanguageCountries(languageCode) {

    // إخفاء الدول تماماً عند اختيار اللغة العربية
    if (languageCode === "ar") {
        return [];
    }

    return COUNTRY_GROUPS[languageCode] || [];

}


/* =========================================================
   HELPER: GET LANGUAGE COUNTRY COUNT
   ========================================================= */

function getLanguageCountryCount(languageCode) {

    return getLanguageCountries(languageCode).length;

}


/* =========================================================
   HELPER: GET ARAB WORLD COUNTRIES
   ========================================================= */

function getArabWorldCountries() {

    const arabCountries =
        COUNTRY_GROUPS.ar || [];

    return arabCountries.filter(
        country =>
            ARAB_WORLD_CODES.includes(country[0])
    );

}


/* =========================================================
   HELPER: GET TARGET COUNT
   ========================================================= */

function getTargetCountryCount(
    targetingMode,
    storyLanguage,
    selectedCountries = []
) {

    switch (targetingMode) {

        case TARGETING_MODES.LANGUAGE:

            return getLanguageCountryCount(
                storyLanguage
            );


        case TARGETING_MODES.ARAB_WORLD:

            return ARAB_WORLD_CODES.length;


        case TARGETING_MODES.SPECIFIC:

            return selectedCountries.length;


        case TARGETING_MODES.WORLD:

            return null;


        default:

            return 0;

    }

}


/* =========================================================
   LANGUAGE AUDIENCE LABEL
   ========================================================= */

function getLanguageAudienceLabel(
    languageCode,
    uiLanguage = "ar"
) {

    const language =
        STORY_LANGUAGES[languageCode];

    if (!language) {
        return "";
    }

    // إرجاع اسم اللغة فقط (مثال: Español) بدون عبارة Official Language
    return language.name;

}


/* =========================================================
   LANGUAGE AUDIENCE DESCRIPTION
   ========================================================= */

function getLanguageAudienceDescription(
    languageCode,
    uiLanguage = "ar"
) {

    // تم حذف السطر تماماً وإرجاع نص فارغ لإلغاء الجملة التي تبدأ بـ:
    // "Countries where the story language is an official..."
    return "";

}


/* =========================================================
   ARAB WORLD LABEL
   ========================================================= */

function getArabWorldLabel(
    uiLanguage = "ar"
) {

    const ui =
        UI_TRANSLATIONS[uiLanguage] ||
        UI_TRANSLATIONS.ar;

    return `${ui.arabWorld} — ${ARAB_WORLD_CODES.length}`;
}


/* =========================================================
   VALIDATION
   ========================================================= */

function isValidStoryLanguage(languageCode) {

    return Boolean(
        STORY_LANGUAGES[languageCode] &&
        COUNTRY_GROUPS[languageCode]
    );

}


function isValidInterfaceLanguage(languageCode) {

    return Boolean(
        INTERFACE_LANGUAGES[languageCode] &&
        UI_TRANSLATIONS[languageCode]
    );

}


/* =========================================================
   ARCHITECTURE CHECK
   =========================================================

   هذه الفحوصات تمنع رجوع النظام للمنطق القديم.

   ========================================================= */

if (ARAB_WORLD_CODES.length !== 22) {

    console.error(
        "SFV-X: Arab World must contain exactly 22 countries."
    );

}


/* =========================================================
   END OF COUNTRY / TARGET AUDIENCE DATA
   ========================================================= */

/* ========================================================= 
   SFV-X STORIES 
   COUNTRY / TARGET AUDIENCE 
   ========================================================= */ 
 
 
/* ========================================================= 
   STATE 
   ========================================================= */ 
 
let storyLanguage = null; 
 
let interfaceLanguage = null; 
 
let targetingMode = null; 
 
let selectedCountries = []; 
 
let currentCountries = []; 
 
let searchTerm = ""; 
 
let toastTimer = null; 
 
 
/* ========================================================= 
   DOM 
   ========================================================= */ 
 
const DOM = { 
 
    interfaceLanguageButton: 
        document.getElementById( 
            "interfaceLanguageButton" 
        ), 
 
    interfaceLanguageLabel: 
        document.getElementById( 
            "interfaceLanguageLabel" 
        ), 
 
    languageMenu: 
        document.getElementById( 
            "languageMenu" 
        ), 
 
    languageMenuList: 
        document.getElementById( 
            "languageMenuList" 
        ), 
 
    closeLanguageMenu: 
        document.getElementById( 
            "closeLanguageMenu" 
        ), 
 
    storyLanguageSymbol: 
        document.getElementById( 
            "storyLanguageSymbol" 
        ), 
 
    storyLanguageName: 
        document.getElementById( 
            "storyLanguageName" 
        ), 
 
    storyLanguageExplanation: 
        document.getElementById( 
            "storyLanguageExplanation" 
        ), 
 
    changeStoryLanguageButton: 
        document.getElementById( 
            "changeStoryLanguageButton" 
        ), 
 
    languageAudienceOption: 
        document.getElementById( 
            "languageAudienceOption" 
        ), 
 
    languageAudienceIcon: 
        document.getElementById( 
            "languageAudienceIcon" 
        ), 
 
    languageAudienceTitle: 
        document.getElementById( 
            "languageAudienceTitle" 
        ), 
 
    languageAudienceDescription: 
        document.getElementById( 
            "languageAudienceDescription" 
        ), 
 
    officialLanguageOption: 
        document.getElementById( 
            "officialLanguageOption" 
        ), 
 
    officialLanguageIcon: 
        document.getElementById( 
            "officialLanguageIcon" 
        ), 
 
    officialLanguageTitle: 
        document.getElementById( 
            "officialLanguageTitle" 
        ), 
 
    officialLanguageDescription: 
        document.getElementById( 
            "officialLanguageDescription" 
        ), 
 
    arabWorldOption: 
        document.getElementById( 
            "arabWorldOption" 
        ), 
 
    specificCountriesOption: 
        document.getElementById( 
            "specificCountriesOption" 
        ), 
 
    worldOption: 
        document.getElementById( 
            "worldOption" 
        ), 
 
    countrySelector: 
        document.getElementById( 
            "countrySelector" 
        ), 
 
    countrySearch: 
        document.getElementById( 
            "countrySearch" 
        ), 
 
    clearSearch: 
        document.getElementById( 
            "clearSearch" 
        ), 
 
    selectAllCountriesButton: 
        document.getElementById( 
            "selectAllCountriesButton" 
        ), 
 
    selectVisibleButton: 
        document.getElementById( 
            "selectVisibleButton" 
        ), 
 
    clearCountriesButton: 
        document.getElementById( 
            "clearCountriesButton" 
        ), 
 
    countriesGrid: 
        document.getElementById( 
            "countriesGrid" 
        ), 
 
    emptyCountries: 
        document.getElementById( 
            "emptyCountries" 
        ), 
 
    visibleCountryCount: 
        document.getElementById( 
            "visibleCountryCount" 
        ), 
 
    selectionCount: 
        document.getElementById( 
            "selectionCount" 
        ), 
 
    selectionSummary: 
        document.getElementById( 
            "selectionSummary" 
        ), 
 
    summaryTitle: 
        document.getElementById( 
            "summaryTitle" 
        ), 
 
    summaryDescription: 
        document.getElementById( 
            "summaryDescription" 
        ), 
 
    previousButton: 
        document.getElementById( 
            "previousButton" 
        ), 
 
    backButton: 
        document.getElementById( 
            "backButton" 
        ), 
 
    continueButton: 
        document.getElementById( 
            "continueButton" 
        ), 
 
    toast: 
        document.getElementById( 
            "toast" 
        ), 
 
    toastMessage: 
        document.getElementById( 
            "toastMessage" 
        ), 
 
    toastIcon: 
        document.getElementById( 
            "toastIcon" 
        ), 
 
    pageLoader: 
        document.getElementById( 
            "pageLoader" 
        ) 
 
}; 
 
 
/* ========================================================= 
   STORAGE HELPERS 
   ========================================================= */ 
 
function getStorageKey(name, fallback) { 
 
    if ( 
        typeof STORAGE_KEYS !== 
        "undefined" && 
        STORAGE_KEYS && 
        STORAGE_KEYS[name] 
    ) { 
 
        return STORAGE_KEYS[name]; 
 
    } 
 
    return fallback; 
 
} 
 
 
const STORAGE = { 
 
    STORY_DATA: 
        getStorageKey( 
            "STORY_DATA", 
            "sfvx_story_data" 
        ), 
 
    STORY_LANGUAGE: 
        getStorageKey( 
            "STORY_LANGUAGE", 
            "sfvx_create_story_language" 
        ), 
 
    INTERFACE_LANGUAGE: 
        getStorageKey( 
            "INTERFACE_LANGUAGE", 
            "sfvx_interface_language" 
        ), 
 
    COUNTRY_SELECTION: 
        getStorageKey( 
            "COUNTRY_SELECTION", 
            "sfvx_country_selection" 
        ) 
 
}; 
 
 
/* ========================================================= 
   SAFE JSON 
   ========================================================= */ 
 
function readJSON(key) { 
 
    const value = 
        localStorage.getItem( 
            key 
        ); 
 
    if (!value) { 
 
        return null; 
 
    } 
 
    try { 
 
        return JSON.parse( 
            value 
        ); 
 
    } catch (error) { 
 
        console.warn( 
            "Unable to parse storage:", 
            key, 
            error 
        ); 
 
        return null; 
 
    } 
 
} 
 
 
/* ========================================================= 
   INITIALIZE LANGUAGE STATE 
   ========================================================= */ 
 
function initializeLanguageState() { 
 
    const data = 
        readJSON( 
            STORAGE.STORY_DATA 
        ); 
 
 
    /* 
       ===================================================== 
       STORY LANGUAGE 
       ===================================================== 
 
       الأولوية المطلقة: 
 
       1. data.storyLanguage 
       2. sfvx_create_story_language 
       3. data.language للتوافق القديم 
       4. أول لغة متاحة 
    */ 
 
    if ( 
        data && 
        typeof data.storyLanguage === 
            "string" && 
        typeof STORY_LANGUAGES !== 
            "undefined" && 
        STORY_LANGUAGES[ 
            data.storyLanguage 
        ] 
    ) { 
 
        storyLanguage = 
            data.storyLanguage; 
 
    } 
 
 
    /* 
       المفتاح الرسمي: 
 
       sfvx_create_story_language 
    */ 
 
    if (!storyLanguage) { 
 
        const savedStoryLanguage = 
            localStorage.getItem( 
                STORAGE.STORY_LANGUAGE 
            ); 
 
        if ( 
            savedStoryLanguage && 
            typeof STORY_LANGUAGES !== 
                "undefined" && 
            STORY_LANGUAGES[ 
                savedStoryLanguage 
            ] 
        ) { 
 
            storyLanguage = 
                savedStoryLanguage; 
 
        } 
 
    } 
 
 
    /* 
       توافق مع البيانات القديمة فقط. 
    */ 
 
    if (!storyLanguage) { 
 
        if ( 
            data && 
            typeof data.language === 
                "string" && 
            typeof STORY_LANGUAGES !== 
                "undefined" && 
            STORY_LANGUAGES[ 
                data.language 
            ] 
        ) { 
 
            storyLanguage = 
                data.language; 
 
        } 
 
    } 
 
 
    /* 
       آخر fallback. 
    */ 
 
    if (!storyLanguage) { 
 
        const languages = 
            typeof STORY_LANGUAGES !== 
                "undefined" 
                ? Object.keys( 
                    STORY_LANGUAGES 
                ) 
                : []; 
 
        storyLanguage = 
            languages[0] || 
            "en"; 
 
    } 
 
 
    /* 
       ===================================================== 
       INTERFACE LANGUAGE 
       ===================================================== 
    */ 
 
    if ( 
        data && 
        typeof data.interfaceLanguage === 
            "string" && 
        typeof INTERFACE_LANGUAGES !== 
            "undefined" && 
        INTERFACE_LANGUAGES[ 
            data.interfaceLanguage 
        ] 
    ) { 
 
        interfaceLanguage = 
            data.interfaceLanguage; 
 
    } 
 
 
    if (!interfaceLanguage) { 
 
        const savedInterfaceLanguage = 
            localStorage.getItem( 
                STORAGE.INTERFACE_LANGUAGE 
            ); 
 
        if ( 
            savedInterfaceLanguage && 
            typeof INTERFACE_LANGUAGES !== 
                "undefined" && 
            INTERFACE_LANGUAGES[ 
                savedInterfaceLanguage 
            ] 
        ) { 
 
            interfaceLanguage = 
                savedInterfaceLanguage; 
 
        } 
 
    } 
 
 
    if (!interfaceLanguage) { 
 
        interfaceLanguage = 
            detectBrowserLanguage(); 
 
    } 
 
 
    /* 
       ===================================================== 
       TARGETING 
       ===================================================== 
    */ 
 
    if ( 
        data && 
        typeof data.targetingMode === 
            "string" 
    ) { 
 
        targetingMode = 
            data.targetingMode; 
 
    } 
 
 
    /* 
       ===================================================== 
       COUNTRIES 
       ===================================================== 
    */ 
 
    if ( 
        data && 
        Array.isArray( 
            data.countries 
        ) 
    ) { 
 
        selectedCountries = 
            [ 
                ...data.countries 
            ]; 
 
    } else if ( 
        data && 
        Array.isArray( 
            data.targetCountries 
        ) 
    ) { 
 
        selectedCountries = 
            [ 
                ...data.targetCountries 
            ]; 
 
    } else { 
 
        const selection = 
            readJSON( 
                STORAGE.COUNTRY_SELECTION 
            ); 
 
        if ( 
            selection && 
            Array.isArray( 
                selection.countries 
            ) 
        ) { 
 
            selectedCountries = 
                [ 
                    ...selection.countries 
                ]; 
 
        } 
 
    } 
 
 
    normalizeSelectedCountries(); 
 
} 
 
 
/* ========================================================= 
   BROWSER LANGUAGE 
   ========================================================= */ 
 
function detectBrowserLanguage() { 
 
    const languages = 
        navigator.languages || 
        []; 
 
    const candidates = 
        languages.length 
            ? languages 
            : [ 
                navigator.language 
            ]; 
 
 
    for ( 
        const candidate of candidates 
    ) { 
 
        if (!candidate) { 
 
            continue; 
 
        } 
 
 
        const normalized = 
            candidate 
                .toLowerCase() 
                .split("-")[0]; 
 
 
        if ( 
            typeof INTERFACE_LANGUAGES !== 
                "undefined" && 
            INTERFACE_LANGUAGES[ 
                normalized 
            ] 
        ) { 
 
            return normalized; 
 
        } 
 
    } 
 
 
    return "en"; 
 
} 
 
 
/* ========================================================= 
   TRANSLATION 
   ========================================================= */ 
 
function t(key) { 
 
    if ( 
        typeof UI_TRANSLATIONS === 
        "undefined" 
    ) { 
 
        return key; 
 
    } 
 
 
    const languagePack = 
        UI_TRANSLATIONS[ 
            interfaceLanguage 
        ] || 
        UI_TRANSLATIONS.en || 
        {}; 
 
 
    return ( 
        languagePack[key] ?? 
        ( 
            UI_TRANSLATIONS.en 
                ? UI_TRANSLATIONS.en[key] 
                : undefined 
        ) ?? 
        key 
    ); 
 
} 
 
 
/* ========================================================= 
   APPLY INTERFACE LANGUAGE 
   ========================================================= */ 
 
function applyInterfaceLanguage() { 
 
    if ( 
        typeof INTERFACE_LANGUAGES === 
        "undefined" 
    ) { 
 
        return; 
 
    } 
 
 
    const language = 
        INTERFACE_LANGUAGES[ 
            interfaceLanguage 
        ]; 
 
 
    if (!language) { 
 
        return; 
 
    } 
 
 
    document.documentElement.lang = 
        interfaceLanguage; 
 
 
    document.documentElement.dir = 
        language.direction; 
 
 
    document.title = 
        `${t( 
            "audienceBadge" 
        )} | SFV-X Stories`; 
 
 
    if ( 
        DOM.interfaceLanguageLabel 
    ) { 
 
        DOM.interfaceLanguageLabel.textContent = 
            language.name; 
 
    } 
 
 
    document 
        .querySelectorAll( 
            "[data-i18n]" 
        ) 
        .forEach( 
            element => { 
 
                const key = 
                    element.dataset.i18n; 
 
                element.textContent = 
                    t(key); 
 
            } 
        ); 
 
 
    document 
        .querySelectorAll( 
            "[data-i18n-placeholder]" 
        ) 
        .forEach( 
            element => { 
 
                const key = 
                    element.dataset 
                        .i18nPlaceholder; 
 
                element.placeholder = 
                    t(key); 
 
            } 
        ); 
 
 
    renderStoryLanguage(); 
 
    updateLanguageAudienceOption(); 
 
    updateOfficialLanguageOption(); 
 
    updateSummaryText(); 
 
    renderInterfaceLanguageMenu(); 
 
    renderCountries(); 
 
    updateUI(); 
 
} 
 
 
/* ========================================================= 
   LANGUAGE MENU 
   ========================================================= */ 
 
function renderInterfaceLanguageMenu() { 
 
    if ( 
        !DOM.languageMenuList || 
        typeof INTERFACE_LANGUAGES === 
            "undefined" 
    ) { 
 
        return; 
 
    } 
 
 
    DOM.languageMenuList.innerHTML = 
        ""; 
 
 
    Object.entries( 
        INTERFACE_LANGUAGES 
    ).forEach( 
        ( 
            [code, language] 
        ) => { 
 
            const button = 
                document.createElement( 
                    "button" 
                ); 
 
 
            button.type = 
                "button"; 
 
 
            button.className = 
                "interface-language-item"; 
 
 
            if ( 
                code === 
                interfaceLanguage 
            ) { 
 
                button.classList.add( 
                    "active" 
                ); 
 
            } 
 
 
            button.dataset.language = 
                code; 
 
 
            button.innerHTML = ` 
 
                <span 
                    class="interface-language-item-symbol" 
                > 
                    ${escapeHTML( 
                        language.symbol 
                    )} 
                </span> 
 
                <span 
                    class="interface-language-item-name" 
                > 
                    ${escapeHTML( 
                        language.nativeName || 
                        language.name 
                    )} 
                </span> 
 
            `; 
 
 
            button.addEventListener( 
                "click", 
                () => { 
 
                    changeInterfaceLanguage( 
                        code 
                    ); 
 
                } 
            ); 
 
 
            DOM.languageMenuList.appendChild( 
                button 
            ); 
 
        } 
    ); 
 
} 
 
 
/* ========================================================= 
   CHANGE INTERFACE LANGUAGE 
   ========================================================= */ 
 
function changeInterfaceLanguage( 
    languageCode 
) { 
 
    if ( 
        typeof INTERFACE_LANGUAGES === 
            "undefined" || 
        !INTERFACE_LANGUAGES[ 
            languageCode 
        ] 
    ) { 
 
        return; 
 
    } 
 
 
    interfaceLanguage = 
        languageCode; 
 
 
    localStorage.setItem( 
        STORAGE.INTERFACE_LANGUAGE, 
        interfaceLanguage 
    ); 
 
 
    saveState(); 
 
    renderInterfaceLanguageMenu(); 
 
    applyInterfaceLanguage(); 
 
    closeLanguageMenu(); 
 
    showToast( 
        t("changedLanguage"), 
        "✓" 
    ); 
 
} 
 
 
/* ========================================================= 
   LANGUAGE MENU OPEN / CLOSE 
   ========================================================= */ 
 
function toggleLanguageMenu() { 
 
    if (!DOM.languageMenu) { 
 
        return; 
 
    } 
 
 
    const hidden = 
        DOM.languageMenu.hidden; 
 
 
    DOM.languageMenu.hidden = 
        !hidden; 
 
 
    if ( 
        DOM.interfaceLanguageButton 
    ) { 
 
        DOM.interfaceLanguageButton 
            .setAttribute( 
                "aria-expanded", 
                String(hidden) 
            ); 
 
    } 
 
} 
 
 
function closeLanguageMenu() { 
 
    if (DOM.languageMenu) { 
 
        DOM.languageMenu.hidden = 
            true; 
 
    } 
 
 
    if ( 
        DOM.interfaceLanguageButton 
    ) { 
 
        DOM.interfaceLanguageButton 
            .setAttribute( 
                "aria-expanded", 
                "false" 
            ); 
 
    } 
 
} 
 
 
/* ========================================================= 
   STORY LANGUAGE 
   ========================================================= */ 
 
function renderStoryLanguage() { 
 
    if ( 
        typeof STORY_LANGUAGES === 
        "undefined" 
    ) { 
 
        return; 
 
    } 
 
 
    const language = 
        STORY_LANGUAGES[ 
            storyLanguage 
        ]; 
 
 
    if (!language) { 
 
        return; 
 
    } 
 
 
    if ( 
        DOM.storyLanguageSymbol 
    ) { 
 
        DOM.storyLanguageSymbol.textContent = 
            language.symbol || ""; 
 
    } 
 
 
    if ( 
        DOM.storyLanguageName 
    ) { 
 
        DOM.storyLanguageName.textContent = 
            language.name || 
            language.nativeName || 
            storyLanguage; 
 
    } 
 
 
    if ( 
        DOM.storyLanguageExplanation 
    ) { 
 
        DOM.storyLanguageExplanation.textContent = 
            t( 
                "storyLanguageExplanation" 
            ); 
 
    } 
 
} 
 
 
/* ========================================================= 
   LANGUAGE AUDIENCE 
   ========================================================= */ 
 
function updateLanguageAudienceOption() { 
 
    if ( 
        typeof STORY_LANGUAGES === 
        "undefined" 
    ) { 
 
        return; 
 
    } 
 
 
    const language = 
        STORY_LANGUAGES[ 
            storyLanguage 
        ]; 
 
 
    if (!language) { 
 
        return; 
 
    } 
 
 
    if ( 
        DOM.languageAudienceIcon 
    ) { 
 
        DOM.languageAudienceIcon.textContent = 
            language.symbol || "◉"; 
 
    } 
 
 
    if ( 
        DOM.languageAudienceTitle 
    ) { 
 
        const languageName = 
            interfaceLanguage === "en" 
                ? ( 
                    language.englishName || 
                    language.name 
                ) 
                : ( 
                    language.name || 
                    language.englishName 
                ); 
 
 
        DOM.languageAudienceTitle.textContent = 
            `${t( 
                "allLanguageCountries" 
            )} ${languageName}`; 
 
    } 
 
 
    if ( 
        DOM.languageAudienceDescription 
    ) { 
 
        DOM.languageAudienceDescription.textContent = 
            t( 
                "languageAudienceDescription" 
            ); 
 
    } 
 
} 
 
 
/* ========================================================= 
   OFFICIAL LANGUAGE AUDIENCE 
   ========================================================= */ 
 
/* 
   هذه الوظيفة تدعم قاعدة منفصلة: 
 
   OFFICIAL_LANGUAGE_GROUPS 
 
   بالشكل: 
 
   { 
       ar: ["EG", "SA", ...], 
       en: ["US", "GB", ...] 
   } 
 
   لو لم تكن موجودة، لن يتم اختراع دول. 
*/ 
 
function getOfficialLanguageCountryCodes() { 
 
    if ( 
        typeof OFFICIAL_LANGUAGE_GROUPS === 
        "undefined" || 
        !OFFICIAL_LANGUAGE_GROUPS 
    ) { 
 
        return []; 
 
    } 
 
 
    const group = 
        OFFICIAL_LANGUAGE_GROUPS[ 
            storyLanguage 
        ]; 
 
 
    if ( 
        !Array.isArray(group) 
    ) { 
 
        return []; 
 
    } 
 
 
    return group 
        .map( 
            country => { 
 
                if ( 
                    Array.isArray(country) 
                ) { 
 
                    return country[0]; 
 
                } 
 
                return country; 
 
            } 
        ) 
        .filter( 
            code => 
                typeof code === 
                "string" 
        ) 
        .map( 
            code => 
                code 
                    .trim() 
                    .toUpperCase() 
        ) 
        .filter(Boolean); 
 
} 
 
 
/* ========================================================= 
   OFFICIAL LANGUAGE OPTION UI 
   ========================================================= */ 
 
function updateOfficialLanguageOption() { 
 
    const countries = 
        getOfficialLanguageCountryCodes(); 
 
 
    if ( 
        !DOM.officialLanguageOption 
    ) { 
 
        return; 
 
    } 
 
 
    const language = 
        typeof STORY_LANGUAGES !== 
            "undefined" 
            ? STORY_LANGUAGES[ 
                storyLanguage 
            ] 
            : null; 
 
 
    if ( 
        DOM.officialLanguageIcon && 
        language 
    ) { 
 
        DOM.officialLanguageIcon.textContent = 
            language.symbol || "🌎"; 
 
    } 
 
 
    if ( 
        DOM.officialLanguageTitle 
    ) { 
 
        const name = 
            language 
                ? ( 
                    interfaceLanguage === "en" 
                        ? ( 
                            language.englishName || 
                            language.name 
                        ) 
                        : ( 
                            language.name || 
                            language.englishName 
                        ) 
                ) 
                : storyLanguage; 
 
 
        const translation = 
            t( 
                "officialLanguageCountries" 
            ); 
 
 
        DOM.officialLanguageTitle.textContent = 
            translation === 
            "officialLanguageCountries" 
                ? `${name} — Official Language` 
                : `${translation} ${name}`; 
 
    } 
 
 
    if ( 
        DOM.officialLanguageDescription 
    ) { 
 
        const description = 
            t( 
                "officialLanguageDescription" 
            ); 
 
 
        DOM.officialLanguageDescription.textContent = 
            description === 
            "officialLanguageDescription" 
                ? "Countries where the story language is an official or co-official language." 
                : description; 
 
    } 
 
 
    /* 
       إذا لم توجد قاعدة official-language 
       نعطّل الخيار بدل إعطاء نتيجة خاطئة. 
    */ 
 
    DOM.officialLanguageOption.disabled = 
        countries.length === 0; 
 
} 
 
 
/* ========================================================= 
   COUNTRY GROUP 
   ========================================================= */ 
 
function getLanguageCountryCodes() { 
 
    if ( 
        typeof COUNTRY_GROUPS === 
        "undefined" 
    ) { 
 
        return []; 
 
    } 
 
 
    const countries = 
        COUNTRY_GROUPS[ 
            storyLanguage 
        ] || []; 
 
 
    if ( 
        !Array.isArray(countries) 
    ) { 
 
        return []; 
 
    } 
 
 
    return countries 
        .map( 
            country => 
                Array.isArray(country) 
                    ? country[0] 
                    : null 
        ) 
        .filter(Boolean); 
 
} 
 
 
/* ========================================================= 
   ALL COUNTRY DATA 
   ========================================================= */ 
 
function getAllCountryData() { 
 
    const map = 
        new Map(); 
 
 
    if ( 
        typeof COUNTRY_GROUPS === 
        "undefined" 
    ) { 
 
        return []; 
 
    } 
 
 
    Object.values( 
        COUNTRY_GROUPS 
    ).forEach( 
        group => { 
 
            if ( 
                !Array.isArray(group) 
            ) { 
 
                return; 
 
            } 
 
 
            group.forEach( 
                country => { 
 
                    if ( 
                        Array.isArray(country) && 
                        country.length >= 4 && 
                        typeof country[0] === 
                            "string" && 
                        !map.has(country[0]) 
                    ) { 
 
                        map.set( 
                            country[0], 
                            country 
                        ); 
 
                    } 
 
                } 
            ); 
 
        } 
    ); 
 
 
    return Array.from( 
        map.values() 
    ); 
 
} 
 
 
/* ========================================================= 
   ALL COUNTRY CODES 
   ========================================================= */ 
 
function getAllCountryCodes() { 
 
    return getAllCountryData() 
        .map( 
            country => 
                country[0] 
        ) 
        .filter(Boolean); 
 
} 
 
 
/* ========================================================= 
   COUNTRY DATA BY CODES 
   ========================================================= */ 
 
function getCountriesByCodes( 
    codes 
) { 
 
    const allCountries = 
        getAllCountryData(); 
 
 
    const countryMap = 
        new Map( 
            allCountries.map( 
                country => [ 
                    country[0], 
                    country 
                ] 
            ) 
        ); 
 
 
    return codes 
        .map( 
            code => 
                countryMap.get( 
                    code 
                ) 
        ) 
        .filter(Boolean); 
 
} 
 
 
/* ========================================================= 
   CURRENT COUNTRY DATA 
   ========================================================= */ 
 
function getCurrentCountryData() { 
 
    /* 
       LANGUAGE 
       تعتمد على STORY LANGUAGE 
    */ 
 
    if ( 
        targetingMode === 
        "language" 
    ) { 
 
        return getCountriesByCodes( 
            getLanguageCountryCodes() 
        ); 
 
    } 
 
 
    /* 
       OFFICIAL LANGUAGE 
       تعتمد على STORY LANGUAGE 
    */ 
 
    if ( 
        targetingMode === 
        "official-language" 
    ) { 
 
        return getCountriesByCodes( 
            getOfficialLanguageCountryCodes() 
        ); 
 
    } 
 
 
    /* 
       ARAB WORLD 
    */ 
 
    if ( 
        targetingMode === 
        "arab-world" 
    ) { 
 
        if ( 
            typeof ARAB_WORLD_CODES === 
            "undefined" 
        ) { 
 
            return []; 
 
        } 
 
 
        return getCountriesByCodes( 
            ARAB_WORLD_CODES 
        ); 
 
    } 
 
 
    /* 
       SPECIFIC 
    */ 
 
    if ( 
        targetingMode === 
        "specific" 
    ) { 
 
        return getAllCountryData(); 
 
    } 
 
 
    /* 
       WORLD 
    */ 
 
    if ( 
        targetingMode === 
        "world" 
    ) { 
 
        return getAllCountryData(); 
 
    } 
 
 
    /* 
       DEFAULT 
    */ 
 
    return getCountriesByCodes( 
        getLanguageCountryCodes() 
    ); 
 
} 
 
 
/* ========================================================= 
   RESTORE TARGETING 
   ========================================================= */ 
 
function restoreTargeting() { 
 
    const validModes = [ 
 
        "language", 
 
        "official-language", 
 
        "arab-world", 
 
        "specific", 
 
        "world" 
 
    ]; 
 
 
    if ( 
        !validModes.includes( 
            targetingMode 
        ) 
    ) { 
 
        targetingMode = 
            null; 
 
    } 
 
 
    /* 
       إذا كان الوضع محفوظًا 
       نستعيد الدول الخاصة به. 
    */ 
 
    if ( 
        targetingMode === 
        "language" 
    ) { 
 
        selectedCountries = 
            getLanguageCountryCodes(); 
 
    } 
 
 
    if ( 
        targetingMode === 
        "official-language" 
    ) { 
 
        selectedCountries = 
            getOfficialLanguageCountryCodes(); 
 
    } 
 
 
    if ( 
        targetingMode === 
        "arab-world" 
    ) { 
 
        selectedCountries = 
            typeof ARAB_WORLD_CODES !== 
                "undefined" 
                ? [ 
                    ...ARAB_WORLD_CODES 
                ] 
                : []; 
 
    } 
 
 
    if ( 
        targetingMode === 
        "world" 
    ) { 
 
        selectedCountries = 
            getAllCountryCodes(); 
 
    } 
 
 
    /* 
       specific يحتفظ بالاختيارات 
       التي تم تحميلها من التخزين. 
    */ 
 
    normalizeSelectedCountries(); 
 
    updateActiveTargetOption(); 
 
    renderCountries(); 
 
} 
 
 
/* ========================================================= 
   NORMALIZE SELECTED COUNTRIES 
   ========================================================= */ 
 
function normalizeSelectedCountries() { 
 
    selectedCountries = 
        Array.isArray( 
            selectedCountries 
        ) 
            ? [ 
                ...new Set( 
                    selectedCountries 
                        .filter( 
                            code => 
                                typeof code === 
                                "string" 
                        ) 
                        .map( 
                            code => 
                                code 
                                    .trim() 
                                    .toUpperCase() 
                        ) 
                        .filter(Boolean) 
                ) 
            ] 
            : []; 
 
} 
 
 
/* ========================================================= 
   RENDER COUNTRIES 
   ========================================================= */ 
 
function renderCountries() { 
 
    currentCountries = 
        getCurrentCountryData(); 
 
 
    const query = 
        searchTerm 
            .trim() 
            .toLowerCase(); 
 
 
    const filtered = 
        currentCountries.filter( 
            country => { 
 
                if (!query) { 
 
                    return true; 
 
                } 
 
 
                const arabicName = 
                    String( 
                        country[2] || "" 
                    ).toLowerCase(); 
 
 
                const englishName = 
                    String( 
                        country[3] || "" 
                    ).toLowerCase(); 
 
 
                const code = 
                    String( 
                        country[0] || "" 
                    ).toLowerCase(); 
 
 
                return ( 
 
                    arabicName.includes( 
                        query 
                    ) || 
 
                    englishName.includes( 
                        query 
                    ) || 
 
                    code.includes( 
                        query 
                    ) 
 
                ); 
 
            } 
        ); 
 
 
    if ( 
        DOM.countriesGrid 
    ) { 
 
        DOM.countriesGrid.innerHTML = 
            ""; 
 
    } 
 
 
    if ( 
        DOM.visibleCountryCount 
    ) { 
 
        DOM.visibleCountryCount.textContent = 
            filtered.length; 
 
    } 
 
 
    if ( 
        filtered.length === 0 
    ) { 
 
        if ( 
            DOM.emptyCountries 
        ) { 
 
            DOM.emptyCountries.hidden = 
                false; 
 
        } 
 
        return; 
 
    } 
 
 
    if ( 
        DOM.emptyCountries 
    ) { 
 
        DOM.emptyCountries.hidden = 
            true; 
 
    } 
 
 
    if ( 
        !DOM.countriesGrid 
    ) { 
 
        return; 
 
    } 
 
 
    filtered.forEach( 
        country => { 
 
            const card = 
                createCountryCard( 
                    country 
                ); 
 
 
            if (card) { 
 
                DOM.countriesGrid.appendChild( 
                    card 
                ); 
 
            } 
 
        } 
    ); 
 
} 
 
 
/* ========================================================= 
   COUNTRY CARD 
   ========================================================= */ 
 
function createCountryCard( 
    country 
) { 
 
    const [ 
 
        code, 
 
        flag, 
 
        arabicName, 
 
        englishName 
 
    ] = country; 
 
 
    const button = 
        document.createElement( 
            "button" 
        ); 
 
 
    button.type = 
        "button"; 
 
 
    button.className = 
        "country-card"; 
 
 
    button.dataset.code = 
        code; 
 
 
    const selected = 
        selectedCountries.includes( 
            code 
        ); 
 
 
    if (selected) { 
 
        button.classList.add( 
            "selected" 
        ); 
 
    } 
 
 
    button.setAttribute( 
        "aria-pressed", 
        String(selected) 
    ); 
 
 
    /* 
       الدولة تتبع لغة الواجهة. 
 
       وليس storyLanguage. 
    */ 
 
    const displayName = 
        interfaceLanguage === 
        "ar" 
            ? arabicName 
            : englishName; 
 
 
    const secondaryName = 
        interfaceLanguage === 
        "ar" 
            ? englishName 
            : arabicName; 
 
 
    button.innerHTML = ` 
 
        <div class="country-flag"> 
            ${escapeHTML(flag)} 
        </div> 
 
        <div class="country-information"> 
 
            <span class="country-name"> 
                ${escapeHTML( 
                    displayName 
                )} 
            </span> 
 
            <span class="country-native-name"> 
                ${escapeHTML( 
                    secondaryName 
                )} 
            </span> 
 
        </div> 
 
        <div class="country-checkbox"></div> 
 
    `; 
 
 
    button.addEventListener( 
        "click", 
        () => { 
 
            toggleCountry( 
                code 
            ); 
 
        } 
    ); 
 
 
    return button; 
 
} 
 
 
/* ========================================================= 
   TOGGLE COUNTRY 
   ========================================================= */ 
 
function toggleCountry( 
    code 
) { 
 
    targetingMode = 
        "specific"; 
 
 
    const index = 
        selectedCountries.indexOf( 
            code 
        ); 
 
 
    if (index === -1) { 
 
        selectedCountries.push( 
            code 
        ); 
 
    } else { 
 
        selectedCountries.splice( 
            index, 
            1 
        ); 
 
    } 
 
 
    normalizeSelectedCountries(); 
 
    updateUI(); 
 
    saveState(); 
 
    renderCountries(); 
 
} 
 
 
/* ========================================================= 
   SET TARGETING MODE 
   ========================================================= */ 
 
function setTargetingMode( 
    mode 
) { 
 
    const validModes = [ 
 
        "language", 
 
        "official-language", 
 
        "arab-world", 
 
        "specific", 
 
        "world" 
 
    ]; 
 
 
    if ( 
        !validModes.includes( 
            mode 
        ) 
    ) { 
 
        return; 
 
    } 
 
 
    /* 
       لا نسمح بتفعيل official-language 
       إذا لم توجد بياناته. 
    */ 
 
    if ( 
        mode === 
            "official-language" && 
        getOfficialLanguageCountryCodes() 
            .length === 0 
    ) { 
 
        showToast( 
            t( 
                "officialLanguageUnavailable" 
            ), 
            "!" 
        ); 
 
        return; 
 
    } 
 
 
    targetingMode = 
        mode; 
 
 
    if ( 
        mode === 
        "language" 
    ) { 
 
        selectedCountries = 
            getLanguageCountryCodes(); 
 
    } 
 
 
    if ( 
        mode === 
        "official-language" 
    ) { 
 
        selectedCountries = 
            getOfficialLanguageCountryCodes(); 
 
    } 
 
 
    if ( 
        mode === 
        "arab-world" 
    ) { 
 
        selectedCountries = 
            typeof ARAB_WORLD_CODES !== 
                "undefined" 
                ? [ 
                    ...ARAB_WORLD_CODES 
                ] 
                : []; 
 
    } 
 
 
    if ( 
        mode === 
        "specific" 
    ) { 
 
        selectedCountries = 
            Array.isArray( 
                selectedCountries 
            ) 
                ? [ 
                    ...selectedCountries 
                ] 
                : []; 
 
    } 
 
 
    if ( 
        mode === 
        "world" 
    ) { 
 
        selectedCountries = 
            getAllCountryCodes(); 
 
    } 
 
 
    normalizeSelectedCountries(); 
 
    updateActiveTargetOption(); 
 
    renderCountries(); 
 
    updateUI(); 
 
    saveState(); 
 
} 
 
 
/* ========================================================= 
   ACTIVE TARGET OPTION 
   ========================================================= */ 
 
function updateActiveTargetOption() { 
 
    const options = [ 
 
        DOM.languageAudienceOption, 
 
        DOM.officialLanguageOption, 
 
        DOM.arabWorldOption, 
 
        DOM.specificCountriesOption, 
 
        DOM.worldOption 
 
    ]; 
 
 
    options.forEach( 
        option => { 
 
            if (!option) { 
 
                return; 
 
            } 
 
 
            const active = 
                option.dataset.mode === 
                targetingMode; 
 
 
            option.classList.toggle( 
                "active", 
                active 
            ); 
 
 
            option.setAttribute( 
                "aria-pressed", 
                String(active) 
            ); 
 
        } 
    ); 
 
 
    if ( 
        DOM.countrySelector 
    ) { 
 
        DOM.countrySelector.hidden = 
            !( 
                targetingMode === 
                "specific" 
            ); 
 
    } 
 
} 
 
 
/* ========================================================= 
   SELECT VISIBLE 
   ========================================================= */ 
 
function selectVisibleCountries() { 
 
    const query = 
        searchTerm 
            .trim() 
            .toLowerCase(); 
 
 
    const visible = 
        currentCountries.filter( 
            country => { 
 
                if (!query) { 
 
                    return true; 
 
                } 
 
 
                return ( 
 
                    String( 
                        country[2] || "" 
                    ) 
                        .toLowerCase() 
                        .includes(query) || 
 
                    String( 
                        country[3] || "" 
                    ) 
                        .toLowerCase() 
                        .includes(query) || 
 
                    String( 
                        country[0] || "" 
                    ) 
                        .toLowerCase() 
                        .includes(query) 
 
                ); 
 
            } 
        ); 
 
 
    visible.forEach( 
        country => { 
 
            const code = 
                country[0]; 
 
 
            if ( 
                !selectedCountries.includes( 
                    code 
                ) 
            ) { 
 
                selectedCountries.push( 
                    code 
                ); 
 
            } 
 
        } 
    ); 
 
 
    targetingMode = 
        "specific"; 
 
 
    normalizeSelectedCountries(); 
 
    updateActiveTargetOption(); 
 
    saveState(); 
 
    renderCountries(); 
 
    updateUI(); 
 
} 
 
 
/* ========================================================= 
   SELECT ALL 
   ========================================================= */ 
 
function selectAllCountries() { 
 
    selectedCountries = 
        getAllCountryCodes(); 
 
 
    targetingMode = 
        "specific"; 
 
 
    normalizeSelectedCountries(); 
 
    updateActiveTargetOption(); 
 
    saveState(); 
 
    renderCountries(); 
 
    updateUI(); 
 
} 
 
 
/* ========================================================= 
   CLEAR COUNTRIES 
   ========================================================= */ 
 
function clearCountries() { 
 
    selectedCountries = 
        []; 
 
 
    targetingMode = 
        "specific"; 
 
 
    updateActiveTargetOption(); 
 
    saveState(); 
 
    renderCountries(); 
 
    updateUI(); 
 
} 
 
 
/* ========================================================= 
   SEARCH 
   ========================================================= */ 
 
function handleSearch() { 
 
    if ( 
        !DOM.countrySearch 
    ) { 
 
        return; 
 
    } 
 
 
    searchTerm = 
        DOM.countrySearch.value; 
 
 
    if ( 
        DOM.clearSearch 
    ) { 
 
        DOM.clearSearch.hidden = 
            !searchTerm; 
 
    } 
 
 
    renderCountries(); 
 
} 
 
 
/* ========================================================= 
   CLEAR SEARCH 
   ========================================================= */ 
 
function clearSearch() { 
 
    if ( 
        !DOM.countrySearch 
    ) { 
 
        return; 
 
    } 
 
 
    DOM.countrySearch.value = 
        ""; 
 
 
    searchTerm = 
        ""; 
 
 
    if ( 
        DOM.clearSearch 
    ) { 
 
        DOM.clearSearch.hidden = 
            true; 
 
    } 
 
 
    renderCountries(); 
 
    DOM.countrySearch.focus(); 
 
} 
 
 
/* ========================================================= 
   SELECTION COUNT 
   ========================================================= */ 
 
function updateSelectionCount() { 
 
    let count = 
        0; 
 
 
    if ( 
        targetingMode === 
        "language" 
    ) { 
 
        count = 
            getLanguageCountryCodes() 
                .length; 
 
    } 
 
 
    else if ( 
        targetingMode === 
        "official-language" 
    ) { 
 
        count = 
            getOfficialLanguageCountryCodes() 
                .length; 
 
    } 
 
 
    else if ( 
        targetingMode === 
        "arab-world" 
    ) { 
 
        count = 
            typeof ARAB_WORLD_CODES !== 
                "undefined" 
                ? ARAB_WORLD_CODES.length 
                : 0; 
 
    } 
 
 
    else if ( 
        targetingMode === 
        "specific" 
    ) { 
 
        count = 
            selectedCountries.length; 
 
    } 
 
 
    else if ( 
        targetingMode === 
        "world" 
    ) { 
 
        count = 
            getAllCountryCodes() 
                .length; 
 
    } 
 
 
    if ( 
        DOM.selectionCount 
    ) { 
 
        DOM.selectionCount.textContent = 
            count; 
 
    } 
 
} 
 
 
/* ========================================================= 
   SUMMARY 
   ========================================================= */ 
 
function updateSummaryText() { 
 
    if ( 
        !DOM.selectionSummary || 
        !DOM.summaryTitle || 
        !DOM.summaryDescription 
    ) { 
 
        return; 
 
    } 
 
 
    const hasSelection = 
        Boolean( 
            targetingMode 
        ); 
 
 
    DOM.selectionSummary.classList.toggle( 
        "ready", 
        hasSelection 
    ); 
 
 
    if ( 
        targetingMode === 
        "language" 
    ) { 
 
        DOM.summaryTitle.textContent = 
            t( 
                "selectedLanguageAudience" 
            ); 
 
 
        DOM.summaryDescription.textContent = 
            `${getLanguageCountryCodes().length} ${t( 
                "countryCount" 
            )}`; 
 
 
        return; 
 
    } 
 
 
    if ( 
        targetingMode === 
        "official-language" 
    ) { 
 
        DOM.summaryTitle.textContent = 
            t( 
                "officialLanguageSelected" 
            ); 
 
 
        DOM.summaryDescription.textContent = 
            `${getOfficialLanguageCountryCodes().length} ${t( 
                "countryCount" 
            )}`; 
 
 
        return; 
 
    } 
 
 
    if ( 
        targetingMode === 
        "arab-world" 
    ) { 
 
        const count = 
            typeof ARAB_WORLD_CODES !== 
                "undefined" 
                ? ARAB_WORLD_CODES.length 
                : 0; 
 
 
        DOM.summaryTitle.textContent = 
            t( 
                "arabWorldSelected" 
            ); 
 
 
        DOM.summaryDescription.textContent = 
            `${count} ${t( 
                "countryCount" 
            )}`; 
 
 
        return; 
 
    } 
 
 
    if ( 
        targetingMode === 
        "world" 
    ) { 
 
        DOM.summaryTitle.textContent = 
            t( 
                "worldSelected" 
            ); 
 
 
        DOM.summaryDescription.textContent = 
            `${getAllCountryCodes().length} ${t( 
                "countryCount" 
            )}`; 
 
 
        return; 
 
    } 
 
 
    if ( 
        targetingMode === 
            "specific" && 
        selectedCountries.length > 
            0 
    ) { 
 
        DOM.summaryTitle.textContent = 
            t( 
                "specificSelected" 
            ).replace( 
                "{count}", 
                selectedCountries.length 
            ); 
 
 
        DOM.summaryDescription.textContent = 
            t( 
                "selectCountriesDescription" 
            ); 
 
 
        return; 
 
    } 
 
 
    DOM.summaryTitle.textContent = 
        t( 
            "noAudience" 
        ); 
 
 
    DOM.summaryDescription.textContent = 
        t( 
            "chooseTargeting" 
        ); 
 
} 
 
 
/* ========================================================= 
   CONTINUE BUTTON 
   ========================================================= */ 
 
function updateContinueButton() { 
 
    if ( 
        !DOM.continueButton 
    ) { 
 
        return; 
 
    } 
 
 
    let enabled = 
        false; 
 
 
    if ( 
        targetingMode === 
        "language" 
    ) { 
 
        enabled = 
            getLanguageCountryCodes() 
                .length > 0; 
 
    } 
 
 
    else if ( 
        targetingMode === 
        "official-language" 
    ) { 
 
        enabled = 
            getOfficialLanguageCountryCodes() 
                .length > 0; 
 
    } 
 
 
    else if ( 
        targetingMode === 
        "arab-world" 
    ) { 
 
        enabled = 
            typeof ARAB_WORLD_CODES !== 
                "undefined" && 
            ARAB_WORLD_CODES.length > 0; 
 
    } 
 
 
    else if ( 
        targetingMode === 
        "specific" 
    ) { 
 
        enabled = 
            selectedCountries.length > 0; 
 
    } 
 
 
    else if ( 
        targetingMode === 
        "world" 
    ) { 
 
        enabled = 
            getAllCountryCodes() 
                .length > 0; 
 
    } 
 
 
    DOM.continueButton.disabled = 
        !enabled; 
 
} 
 
 
/* ========================================================= 
   UPDATE UI 
   ========================================================= */ 
 
function updateUI() { 
 
    updateActiveTargetOption(); 
 
    updateSelectionCount(); 
 
    updateSummaryText(); 
 
    updateContinueButton(); 
 
} 
 
 
/* ========================================================= 
   SAVE STATE 
   ========================================================= */ 
 
function saveState() { 
 
    const storyData = 
        readJSON( 
            STORAGE.STORY_DATA 
        ) || {}; 
 
 
    /* 
       ===================================================== 
       IMPORTANT 
 
       storyLanguage 
       = لغة القصة 
 
       interfaceLanguage 
       = لغة الواجهة 
 
       ولا يوجد أي استبدال بينهما. 
       ===================================================== 
    */ 
 
    storyData.storyLanguage = 
        storyLanguage; 
 
 
    storyData.interfaceLanguage = 
        interfaceLanguage; 
 
 
    storyData.targetingMode = 
        targetingMode; 
 
 
    storyData.countries = 
        [ 
            ...selectedCountries 
        ]; 
 
 
    /* 
       توافق مع الصفحات القديمة. 
    */ 
 
    storyData.targetCountries = 
        [ 
            ...selectedCountries 
        ]; 
 
 
    storyData.updatedAt = 
        new Date() 
            .toISOString(); 
 
 
    localStorage.setItem( 
        STORAGE.STORY_DATA, 
        JSON.stringify( 
            storyData 
        ) 
    ); 
 
 
    /* 
       ===================================================== 
       OFFICIAL STORY LANGUAGE KEY 
       ===================================================== 
 
       هذا هو المفتاح الرسمي: 
 
       sfvx_create_story_language 
    */ 
 
    if (storyLanguage) { 
 
        localStorage.setItem( 
            STORAGE.STORY_LANGUAGE, 
            storyLanguage 
        ); 
 
    } 
 
 
    /* 
       COUNTRY SELECTION 
    */ 
 
    localStorage.setItem( 
        STORAGE.COUNTRY_SELECTION, 
        JSON.stringify({ 
 
            language: 
                storyLanguage, 
 
            countries: 
                [ 
                    ...selectedCountries 
                ], 
 
            global: 
                targetingMode === 
                "world", 
 
            targetingMode: 
                targetingMode 
 
        }) 
    ); 
 
} 
 
 
/* ========================================================= 
   CHANGE STORY LANGUAGE 
   ========================================================= */ 
 
function changeStoryLanguage() { 
 
    /* 
       قبل الانتقال: 
 
       نحفظ لغة القصة الحالية 
       في sfvx_create_story_language. 
    */ 
 
    saveState(); 
 
 
    window.location.href = 
        "../language/language.html"; 
 
} 
 
 
/* ========================================================= 
   BACK 
   ========================================================= */ 
 
function goBack() { 
 
    saveState(); 
 
 
    window.location.href = 
        "../language/language.html"; 
 
} 
 
 
/* ========================================================= 
   CONTINUE 
   ========================================================= */ 
 
function continueToNextPage() { 
 
    if (!targetingMode) { 
 
        showToast( 
            t( 
                "chooseAudienceError" 
            ), 
            "!" 
        ); 
 
        return; 
 
    } 
 
 
    if ( 
        targetingMode === 
            "specific" && 
        selectedCountries.length === 
            0 
    ) { 
 
        showToast( 
            t( 
                "chooseCountryError" 
            ), 
            "!" 
        ); 
 
        return; 
 
    } 
 
 
    if ( 
        targetingMode === 
            "official-language" && 
        getOfficialLanguageCountryCodes() 
            .length === 0 
    ) { 
 
        showToast( 
            t( 
                "officialLanguageUnavailable" 
            ), 
            "!" 
        ); 
 
        return; 
 
    } 
 
 
    saveState(); 
 
 
    window.location.href = 
        "../details/details.html"; 
 
} 
 
 
/* ========================================================= 
   EVENTS 
   ========================================================= */ 
 
function bindEvents() { 
 
    /* 
       INTERFACE LANGUAGE 
    */ 
 
    if ( 
        DOM.interfaceLanguageButton 
    ) { 
 
        DOM.interfaceLanguageButton 
            .addEventListener( 
                "click", 
                toggleLanguageMenu 
            ); 
 
    } 
 
 
    if ( 
        DOM.closeLanguageMenu 
    ) { 
 
        DOM.closeLanguageMenu 
            .addEventListener( 
                "click", 
                closeLanguageMenu 
            ); 
 
    } 
 
 
    /* 
       STORY LANGUAGE 
    */ 
 
    if ( 
        DOM.changeStoryLanguageButton 
    ) { 
 
        DOM.changeStoryLanguageButton 
            .addEventListener( 
                "click", 
                changeStoryLanguage 
            ); 
 
    } 
 
 
    /* 
       LANGUAGE AUDIENCE 
    */ 
 
    if ( 
        DOM.languageAudienceOption 
    ) { 
 
        DOM.languageAudienceOption 
            .addEventListener( 
                "click", 
                () => { 
 
                    setTargetingMode( 
                        "language" 
                    ); 
 
                } 
            ); 
 
    } 
 
 
    /* 
       OFFICIAL LANGUAGE 
    */ 
 
    if ( 
        DOM.officialLanguageOption 
    ) { 
 
        DOM.officialLanguageOption 
            .addEventListener( 
                "click", 
                () => { 
 
                    setTargetingMode( 
                        "official-language" 
                    ); 
 
                } 
            ); 
 
    } 
 
 
    /* 
       ARAB WORLD 
    */ 
 
    if ( 
        DOM.arabWorldOption 
    ) { 
 
        DOM.arabWorldOption 
            .addEventListener( 
                "click", 
                () => { 
 
                    setTargetingMode( 
                        "arab-world" 
                    ); 
 
                } 
            ); 
 
    } 
 
 
    /* 
       SPECIFIC 
    */ 
 
    if ( 
        DOM.specificCountriesOption 
    ) { 
 
        DOM.specificCountriesOption 
            .addEventListener( 
                "click", 
                () => { 
 
                    setTargetingMode( 
                        "specific" 
                    ); 
 
                } 
            ); 
 
    } 
 
 
    /* 
       WORLD 
    */ 
 
    if ( 
        DOM.worldOption 
    ) { 
 
        DOM.worldOption 
            .addEventListener( 
                "click", 
                () => { 
 
                    setTargetingMode( 
                        "world" 
                    ); 
 
                } 
            ); 
 
    } 
 
 
    /* 
       SEARCH 
    */ 
 
    if ( 
        DOM.countrySearch 
    ) { 
 
        DOM.countrySearch 
            .addEventListener( 
                "input", 
                handleSearch 
            ); 
 
    } 
 
 
    if ( 
        DOM.clearSearch 
    ) { 
 
        DOM.clearSearch 
            .addEventListener( 
                "click", 
                clearSearch 
            ); 
 
    } 
 
 
    /* 
       SELECT ALL 
 
       كان موجودًا في HTML 
       لكنه غير مربوط في JS القديم. 
    */ 
 
    if ( 
        DOM.selectAllCountriesButton 
    ) { 
 
        DOM.selectAllCountriesButton 
            .addEventListener( 
                "click", 
                selectAllCountries 
            ); 
 
    } 
 
 
    /* 
       SELECT VISIBLE 
    */ 
 
    if ( 
        DOM.selectVisibleButton 
    ) { 
 
        DOM.selectVisibleButton 
            .addEventListener( 
                "click", 
                selectVisibleCountries 
            ); 
 
    } 
 
 
    /* 
       CLEAR 
    */ 
 
    if ( 
        DOM.clearCountriesButton 
    ) { 
 
        DOM.clearCountriesButton 
            .addEventListener( 
                "click", 
                clearCountries 
            ); 
 
    } 
 
 
    /* 
       BACK 
    */ 
 
    if ( 
        DOM.previousButton 
    ) { 
 
        DOM.previousButton 
            .addEventListener( 
                "click", 
                goBack 
            ); 
 
    } 
 
 
    if ( 
        DOM.backButton 
    ) { 
 
        DOM.backButton 
            .addEventListener( 
                "click", 
                goBack 
            ); 
 
    } 
 
 
    /* 
       CONTINUE 
    */ 
 
    if ( 
        DOM.continueButton 
    ) { 
 
        DOM.continueButton 
            .addEventListener( 
                "click", 
                continueToNextPage 
            ); 
 
    } 
 
 
    /* 
       CLOSE MENU OUTSIDE 
    */ 
 
    document.addEventListener( 
        "click", 
        event => { 
 
            if ( 
                !DOM.languageMenu || 
                !DOM.interfaceLanguageButton 
            ) { 
 
                return; 
 
            } 
 
 
            const clickedInsideMenu = 
                DOM.languageMenu.contains( 
                    event.target 
                ); 
 
 
            const clickedLanguageButton = 
                DOM.interfaceLanguageButton 
                    .contains( 
                        event.target 
                    ); 
 
 
            if ( 
                !clickedInsideMenu && 
                !clickedLanguageButton 
            ) { 
 
                closeLanguageMenu(); 
 
            } 
 
        } 
    ); 
 
 
    /* 
       ESC 
    */ 
 
    document.addEventListener( 
        "keydown", 
        event => { 
 
            if ( 
                event.key === 
                "Escape" 
            ) { 
 
                closeLanguageMenu(); 
 
            } 
 
        } 
    ); 
 
 
    /* 
       BEFORE UNLOAD 
    */ 
 
    window.addEventListener( 
        "beforeunload", 
        () => { 
 
            saveState(); 
 
        } 
    ); 
 
} 
 
 
/* ========================================================= 
   TOAST 
   ========================================================= */ 
 
function showToast( 
    message, 
    icon = "✓" 
) { 
 
    if ( 
        !DOM.toast || 
        !DOM.toastMessage || 
        !DOM.toastIcon 
    ) { 
 
        return; 
 
    } 
 
 
    DOM.toastMessage.textContent = 
        message; 
 
 
    DOM.toastIcon.textContent = 
        icon; 
 
 
    DOM.toast.classList.add( 
        "visible" 
    ); 
 
 
    clearTimeout( 
        toastTimer 
    ); 
 
 
    toastTimer = 
        setTimeout( 
            () => { 
 
                DOM.toast.classList.remove( 
                    "visible" 
                ); 
 
            }, 
            3200 
        ); 
 
} 
 
 
/* ========================================================= 
   HTML ESCAPE 
   ========================================================= */ 
 
function escapeHTML( 
    value 
) { 
 
    return String( 
        value 
    ) 
 
        .replace( 
            /&/g, 
            "&amp;" 
        ) 
 
        .replace( 
            /</g, 
            "&lt;" 
        ) 
 
        .replace( 
            />/g, 
            "&gt;" 
        ) 
 
        .replace( 
            /"/g, 
            "&quot;" 
        ) 
 
        .replace( 
            /'/g, 
            "&#039;" 
        ); 
 
} 
 
 
/* ========================================================= 
   INITIALIZATION 
   ========================================================= */ 
 
function initializeCountryPage() { 
 
    initializeLanguageState(); 
 
    restoreTargeting(); 
 
    renderInterfaceLanguageMenu(); 
 
    applyInterfaceLanguage(); 
 
    updateOfficialLanguageOption(); 
 
    updateActiveTargetOption(); 
 
    renderCountries(); 
 
    updateUI(); 
 
    saveState(); 
 
} 
 
 
/* ========================================================= 
   START 
   ========================================================= */ 
 
if ( 
    document.readyState === 
    "loading" 
) { 
 
    document.addEventListener( 
        "DOMContentLoaded", 
        () => { 
 
            bindEvents(); 
 
            initializeCountryPage(); 
 
        } 
    ); 
 
} else { 
 
    bindEvents(); 
 
    initializeCountryPage(); 
 
} 
 
 
/* ========================================================= 
   END 
   ========================================================= */