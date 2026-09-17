/* =========================================================
   SFV-X GAMES
   STORIES & NOVELS
   SERIES STEP
   ========================================================= */


/* =========================================================
   CONFIG
   ========================================================= */

const SERIES_CONFIG = {

    CURRENT_STEP: "series",

    NEXT_STEP: "../cover/cover.html",

    PREVIOUS_STEP: "../details/details.html",

    CREATE_SERIES_STEP: "create/create.html",

    PROGRESS: 40

};


/* =========================================================
   STORAGE HELPERS
   ========================================================= */

function getStorageKey(name, fallback) {

    if (
        typeof STORAGE_KEYS !== "undefined" &&
        STORAGE_KEYS &&
        STORAGE_KEYS[name]
    ) {
        return STORAGE_KEYS[name];
    }

    return fallback;

}


function readJSON(key, fallback = null) {

    try {

        const value =
            localStorage.getItem(key);

        if (!value) {
            return fallback;
        }

        const parsed =
            JSON.parse(value);

        return parsed ?? fallback;

    } catch (error) {

        console.error(
            "SFVX Storage read error:",
            error
        );

        return fallback;

    }

}


/* =========================================================
   STORAGE
   ========================================================= */

const STORAGE = {

    STORY_DATA:
        getStorageKey(
            "STORY_DATA",
            "sfvx_story_data"
        ),

    STORY_STATE:
        getStorageKey(
            "STORY_STATE",
            "sfvx_story_state"
        ),

    STORY_LANGUAGE:
        getStorageKey(
            "STORY_LANGUAGE",
            "sfvx_story_language"
        ),

    INTERFACE_LANGUAGE:
        getStorageKey(
            "INTERFACE_LANGUAGE",
            "sfvx_interface_language"
        ),

    SERIES_STATE:
        getStorageKey(
            "SERIES_STATE",
            "sfvx_series_state"
        )

};


/* =========================================================
   INTERFACE LANGUAGES
   ========================================================= */

const INTERFACE_LANGUAGES = {

    ar: {
        name: "العربية",
        nativeName: "العربية",
        symbol: "AR",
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

        stepNumber: "5",

        stepTitle: "بنية العمل",

        pageTitle:
            "كيف تريد تنظيم عملك؟",

        pageDescription:
            "اختر البنية المناسبة لقصتك قبل الانتقال إلى الخطوات التالية.",

        workType:
            "نوع العمل",

        chooseOne:
            "اختر خيارًا واحدًا.",

        standalone:
            "كتاب مستقل",

        standaloneDescription:
            "كتاب مستقل لا ينتمي إلى سلسلة.",

        series:
            "جزء من سلسلة",

        seriesDescription:
            "هذا الكتاب ينتمي إلى سلسلة من الكتب.",

        chapters:
            "كتاب بفصول متعددة",

        chaptersDescription:
            "كتاب واحد مقسم إلى عدة فصول.",

        chooseSeries:
            "اختر السلسلة",

        chooseSeriesDescription:
            "اختر سلسلة موجودة لإضافة هذا الكتاب إليها.",

        createSeries:
            "إنشاء سلسلة جديدة",

        searchSeries:
            "ابحث عن سلسلة...",

        searchSeriesLabel:
            "البحث عن سلسلة",

        clearSearch:
            "مسح البحث",

        noSeries:
            "لا توجد سلاسل",

        noSeriesDescription:
            "لم يتم العثور على أي سلسلة مطابقة.",

        backToSeries:
            "العودة إلى السلاسل",

        books:
            "كتب السلسلة",

        ordered:
            "بالترتيب",

        noBooks:
            "لا توجد كتب",

        noBooksDescription:
            "لا توجد كتب مرتبطة بهذه السلسلة حاليًا.",

        currentSelection:
            "الاختيار الحالي",

        standaloneSummary:
            "كتاب مستقل",

        chaptersSummary:
            "كتاب بفصول متعددة",

        seriesSummary:
            "جزء من سلسلة",

        previous:
            "السابق",

        next:
            "التالي",

        loading:
            "جاري التحميل...",

        error:
            "حدث خطأ. حاول مرة أخرى.",

        selectSeriesFirst:
            "اختر سلسلة أولًا.",

        noSeriesAvailable:
            "لا توجد سلسلة متاحة حاليًا.",

        booksCount:
            "كتب",

        selected:
            "محدد"

    },


    en: {

        back: "Back",

        stepNumber: "4",

        stepTitle: "Work Structure",

        pageTitle:
            "How do you want to organize your work?",

        pageDescription:
            "Choose the structure that fits your story before continuing.",

        workType:
            "Work type",

        chooseOne:
            "Choose one option.",

        standalone:
            "Standalone book",

        standaloneDescription:
            "A standalone book that does not belong to a series.",

        series:
            "Part of a series",

        seriesDescription:
            "This book belongs to a series of books.",

        chapters:
            "Book with multiple chapters",

        chaptersDescription:
            "One book divided into multiple chapters.",

        chooseSeries:
            "Choose a series",

        chooseSeriesDescription:
            "Choose an existing series to add this book to.",

        createSeries:
            "Create new series",

        searchSeries:
            "Search for a series...",

        searchSeriesLabel:
            "Search for a series",

        clearSearch:
            "Clear search",

        noSeries:
            "No series found",

        noSeriesDescription:
            "No matching series were found.",

        backToSeries:
            "Back to series",

        books:
            "Series books",

        ordered:
            "In order",

        noBooks:
            "No books",

        noBooksDescription:
            "There are currently no books connected to this series.",

        currentSelection:
            "Current selection",

        standaloneSummary:
            "Standalone book",

        chaptersSummary:
            "Book with multiple chapters",

        seriesSummary:
            "Part of a series",

        previous:
            "Previous",

        next:
            "Next",

        loading:
            "Loading...",

        error:
            "Something went wrong. Please try again.",

        selectSeriesFirst:
            "Select a series first.",

        noSeriesAvailable:
            "No series are currently available.",

        booksCount:
            "books",

        selected:
            "Selected"

    },


    de: {

        back: "Zurück",
        stepNumber: "4",
        stepTitle: "Werkstruktur",
        pageTitle: "Wie möchtest du dein Werk strukturieren?",
        pageDescription: "Wähle die passende Struktur für deine Geschichte.",
        workType: "Werktyp",
        chooseOne: "Wähle eine Option.",
        standalone: "Eigenständiges Buch",
        standaloneDescription: "Ein eigenständiges Buch, das keiner Reihe angehört.",
        series: "Teil einer Reihe",
        seriesDescription: "Dieses Buch gehört zu einer Buchreihe.",
        chapters: "Buch mit mehreren Kapiteln",
        chaptersDescription: "Ein Buch, das in mehrere Kapitel aufgeteilt ist.",
        chooseSeries: "Reihe auswählen",
        chooseSeriesDescription: "Wähle eine bestehende Reihe.",
        createSeries: "Neue Reihe erstellen",
        searchSeries: "Reihe suchen...",
        searchSeriesLabel: "Reihe suchen",
        clearSearch: "Suche löschen",
        noSeries: "Keine Reihen gefunden",
        noSeriesDescription: "Keine passenden Reihen gefunden.",
        backToSeries: "Zurück zu den Reihen",
        books: "Bücher der Reihe",
        ordered: "Reihenfolge",
        noBooks: "Keine Bücher",
        noBooksDescription: "Diese Reihe enthält derzeit keine Bücher.",
        currentSelection: "Aktuelle Auswahl",
        standaloneSummary: "Eigenständiges Buch",
        chaptersSummary: "Buch mit mehreren Kapiteln",
        seriesSummary: "Teil einer Reihe",
        previous: "Zurück",
        next: "Weiter",
        loading: "Wird geladen...",
        error: "Ein Fehler ist aufgetreten.",
        selectSeriesFirst: "Wähle zuerst eine Reihe.",
        noSeriesAvailable: "Derzeit sind keine Reihen verfügbar.",
        booksCount: "Bücher",
        selected: "Ausgewählt"

    },


    fr: {

        back: "Retour",
        stepNumber: "4",
        stepTitle: "Structure de l’œuvre",
        pageTitle: "Comment souhaitez-vous organiser votre œuvre ?",
        pageDescription: "Choisissez la structure adaptée à votre histoire.",
        workType: "Type d’œuvre",
        chooseOne: "Choisissez une option.",
        standalone: "Livre indépendant",
        standaloneDescription: "Un livre indépendant qui ne fait pas partie d’une série.",
        series: "Partie d’une série",
        seriesDescription: "Ce livre appartient à une série.",
        chapters: "Livre à plusieurs chapitres",
        chaptersDescription: "Un seul livre divisé en plusieurs chapitres.",
        chooseSeries: "Choisir une série",
        chooseSeriesDescription: "Choisissez une série existante.",
        createSeries: "Créer une nouvelle série",
        searchSeries: "Rechercher une série...",
        searchSeriesLabel: "Rechercher une série",
        clearSearch: "Effacer la recherche",
        noSeries: "Aucune série",
        noSeriesDescription: "Aucune série correspondante trouvée.",
        backToSeries: "Retour aux séries",
        books: "Livres de la série",
        ordered: "Dans l’ordre",
        noBooks: "Aucun livre",
        noBooksDescription: "Cette série ne contient actuellement aucun livre.",
        currentSelection: "Sélection actuelle",
        standaloneSummary: "Livre indépendant",
        chaptersSummary: "Livre à plusieurs chapitres",
        seriesSummary: "Partie d’une série",
        previous: "Précédent",
        next: "Suivant",
        loading: "Chargement...",
        error: "Une erreur est survenue.",
        selectSeriesFirst: "Choisissez d’abord une série.",
        noSeriesAvailable: "Aucune série disponible.",
        booksCount: "livres",
        selected: "Sélectionné"

    },


    es: {

        back: "Atrás",
        stepNumber: "4",
        stepTitle: "Estructura de la obra",
        pageTitle: "¿Cómo quieres organizar tu obra?",
        pageDescription: "Elige la estructura adecuada para tu historia.",
        workType: "Tipo de obra",
        chooseOne: "Elige una opción.",
        standalone: "Libro independiente",
        standaloneDescription: "Un libro independiente que no pertenece a una serie.",
        series: "Parte de una serie",
        seriesDescription: "Este libro pertenece a una serie.",
        chapters: "Libro con varios capítulos",
        chaptersDescription: "Un solo libro dividido en varios capítulos.",
        chooseSeries: "Elegir serie",
        chooseSeriesDescription: "Elige una serie existente.",
        createSeries: "Crear nueva serie",
        searchSeries: "Buscar una serie...",
        searchSeriesLabel: "Buscar una serie",
        clearSearch: "Borrar búsqueda",
        noSeries: "No hay series",
        noSeriesDescription: "No se encontraron series coincidentes.",
        backToSeries: "Volver a las series",
        books: "Libros de la serie",
        ordered: "En orden",
        noBooks: "No hay libros",
        noBooksDescription: "Esta serie no tiene libros actualmente.",
        currentSelection: "Selección actual",
        standaloneSummary: "Libro independiente",
        chaptersSummary: "Libro con varios capítulos",
        seriesSummary: "Parte de una serie",
        previous: "Anterior",
        next: "Siguiente",
        loading: "Cargando...",
        error: "Ocurrió un error.",
        selectSeriesFirst: "Selecciona primero una serie.",
        noSeriesAvailable: "No hay series disponibles.",
        booksCount: "libros",
        selected: "Seleccionado"

    },


    it: {

        back: "Indietro",
        stepNumber: "4",
        stepTitle: "Struttura dell’opera",
        pageTitle: "Come vuoi organizzare la tua opera?",
        pageDescription: "Scegli la struttura adatta alla tua storia.",
        workType: "Tipo di opera",
        chooseOne: "Scegli un'opzione.",
        standalone: "Libro indipendente",
        standaloneDescription: "Un libro indipendente che non appartiene a una serie.",
        series: "Parte di una serie",
        seriesDescription: "Questo libro appartiene a una serie.",
        chapters: "Libro con più capitoli",
        chaptersDescription: "Un singolo libro diviso in più capitoli.",
        chooseSeries: "Scegli una serie",
        chooseSeriesDescription: "Scegli una serie esistente.",
        createSeries: "Crea nuova serie",
        searchSeries: "Cerca una serie...",
        searchSeriesLabel: "Cerca una serie",
        clearSearch: "Cancella ricerca",
        noSeries: "Nessuna serie",
        noSeriesDescription: "Nessuna serie corrispondente trovata.",
        backToSeries: "Torna alle serie",
        books: "Libri della serie",
        ordered: "In ordine",
        noBooks: "Nessun libro",
        noBooksDescription: "Questa serie non contiene libri al momento.",
        currentSelection: "Selezione attuale",
        standaloneSummary: "Libro indipendente",
        chaptersSummary: "Libro con più capitoli",
        seriesSummary: "Parte di una serie",
        previous: "Precedente",
        next: "Avanti",
        loading: "Caricamento...",
        error: "Si è verificato un errore.",
        selectSeriesFirst: "Seleziona prima una serie.",
        noSeriesAvailable: "Nessuna serie disponibile.",
        booksCount: "libri",
        selected: "Selezionato"

    },


    pt: {

        back: "Voltar",
        stepNumber: "4",
        stepTitle: "Estrutura da obra",
        pageTitle: "Como você quer organizar sua obra?",
        pageDescription: "Escolha a estrutura adequada para sua história.",
        workType: "Tipo de obra",
        chooseOne: "Escolha uma opção.",
        standalone: "Livro independente",
        standaloneDescription: "Um livro independente que não pertence a uma série.",
        series: "Parte de uma série",
        seriesDescription: "Este livro pertence a uma série.",
        chapters: "Livro com vários capítulos",
        chaptersDescription: "Um único livro dividido em vários capítulos.",
        chooseSeries: "Escolher série",
        chooseSeriesDescription: "Escolha uma série existente.",
        createSeries: "Criar nova série",
        searchSeries: "Pesquisar uma série...",
        searchSeriesLabel: "Pesquisar uma série",
        clearSearch: "Limpar pesquisa",
        noSeries: "Nenhuma série",
        noSeriesDescription: "Nenhuma série correspondente foi encontrada.",
        backToSeries: "Voltar às séries",
        books: "Livros da série",
        ordered: "Em ordem",
        noBooks: "Nenhum livro",
        noBooksDescription: "Esta série não possui livros atualmente.",
        currentSelection: "Seleção atual",
        standaloneSummary: "Livro independente",
        chaptersSummary: "Livro com vários capítulos",
        seriesSummary: "Parte de uma série",
        previous: "Anterior",
        next: "Próximo",
        loading: "Carregando...",
        error: "Ocorreu um erro.",
        selectSeriesFirst: "Selecione uma série primeiro.",
        noSeriesAvailable: "Nenhuma série disponível.",
        booksCount: "livros",
        selected: "Selecionado"

    },


    tr: {

        back: "Geri",
        stepNumber: "4",
        stepTitle: "Çalışma Yapısı",
        pageTitle: "Çalışmanızı nasıl düzenlemek istiyorsunuz?",
        pageDescription: "Hikâyenize uygun yapıyı seçin.",
        workType: "Çalışma türü",
        chooseOne: "Bir seçenek seçin.",
        standalone: "Bağımsız kitap",
        standaloneDescription: "Bir seriye ait olmayan bağımsız kitap.",
        series: "Bir serinin parçası",
        seriesDescription: "Bu kitap bir seriye aittir.",
        chapters: "Birden fazla bölümlü kitap",
        chaptersDescription: "Birden fazla bölüme ayrılmış tek kitap.",
        chooseSeries: "Seri seç",
        chooseSeriesDescription: "Mevcut bir seri seçin.",
        createSeries: "Yeni seri oluştur",
        searchSeries: "Seri ara...",
        searchSeriesLabel: "Seri ara",
        clearSearch: "Aramayı temizle",
        noSeries: "Seri bulunamadı",
        noSeriesDescription: "Eşleşen seri bulunamadı.",
        backToSeries: "Serilere dön",
        books: "Seri kitapları",
        ordered: "Sıralı",
        noBooks: "Kitap yok",
        noBooksDescription: "Bu seriye bağlı kitap bulunmuyor.",
        currentSelection: "Mevcut seçim",
        standaloneSummary: "Bağımsız kitap",
        chaptersSummary: "Birden fazla bölümlü kitap",
        seriesSummary: "Bir serinin parçası",
        previous: "Önceki",
        next: "Sonraki",
        loading: "Yükleniyor...",
        error: "Bir hata oluştu.",
        selectSeriesFirst: "Önce bir seri seçin.",
        noSeriesAvailable: "Şu anda seri bulunmuyor.",
        booksCount: "kitap",
        selected: "Seçildi"

    },


    ru: {

        back: "Назад",
        stepNumber: "4",
        stepTitle: "Структура произведения",
        pageTitle: "Как вы хотите организовать произведение?",
        pageDescription: "Выберите подходящую структуру для вашей истории.",
        workType: "Тип произведения",
        chooseOne: "Выберите один вариант.",
        standalone: "Отдельная книга",
        standaloneDescription: "Отдельная книга, не входящая в серию.",
        series: "Часть серии",
        seriesDescription: "Эта книга входит в серию.",
        chapters: "Книга с несколькими главами",
        chaptersDescription: "Одна книга, разделённая на несколько глав.",
        chooseSeries: "Выберите серию",
        chooseSeriesDescription: "Выберите существующую серию.",
        createSeries: "Создать новую серию",
        searchSeries: "Поиск серии...",
        searchSeriesLabel: "Поиск серии",
        clearSearch: "Очистить поиск",
        noSeries: "Серии не найдены",
        noSeriesDescription: "Подходящие серии не найдены.",
        backToSeries: "Назад к сериям",
        books: "Книги серии",
        ordered: "По порядку",
        noBooks: "Нет книг",
        noBooksDescription: "В этой серии пока нет книг.",
        currentSelection: "Текущий выбор",
        standaloneSummary: "Отдельная книга",
        chaptersSummary: "Книга с несколькими главами",
        seriesSummary: "Часть серии",
        previous: "Назад",
        next: "Далее",
        loading: "Загрузка...",
        error: "Произошла ошибка.",
        selectSeriesFirst: "Сначала выберите серию.",
        noSeriesAvailable: "Серии пока недоступны.",
        booksCount: "книг",
        selected: "Выбрано"

    },


    zh: {

        back: "返回",
        stepNumber: "4",
        stepTitle: "作品结构",
        pageTitle: "你希望如何组织作品？",
        pageDescription: "选择适合你故事的结构。",
        workType: "作品类型",
        chooseOne: "请选择一个选项。",
        standalone: "独立书籍",
        standaloneDescription: "不属于任何系列的独立书籍。",
        series: "系列的一部分",
        seriesDescription: "这本书属于一个系列。",
        chapters: "多章节书籍",
        chaptersDescription: "一本分为多个章节的书。",
        chooseSeries: "选择系列",
        chooseSeriesDescription: "选择一个现有系列。",
        createSeries: "创建新系列",
        searchSeries: "搜索系列...",
        searchSeriesLabel: "搜索系列",
        clearSearch: "清除搜索",
        noSeries: "没有找到系列",
        noSeriesDescription: "没有找到匹配的系列。",
        backToSeries: "返回系列",
        books: "系列书籍",
        ordered: "按顺序",
        noBooks: "没有书籍",
        noBooksDescription: "该系列目前没有关联书籍。",
        currentSelection: "当前选择",
        standaloneSummary: "独立书籍",
        chaptersSummary: "多章节书籍",
        seriesSummary: "系列的一部分",
        previous: "上一步",
        next: "下一步",
        loading: "加载中...",
        error: "发生错误。",
        selectSeriesFirst: "请先选择一个系列。",
        noSeriesAvailable: "目前没有可用系列。",
        booksCount: "本书",
        selected: "已选择"

    },


    ja: {

        back: "戻る",
        stepNumber: "4",
        stepTitle: "作品構成",
        pageTitle: "作品をどのように構成しますか？",
        pageDescription: "ストーリーに合った構成を選択してください。",
        workType: "作品タイプ",
        chooseOne: "1つ選択してください。",
        standalone: "独立した本",
        standaloneDescription: "シリーズに属さない独立した本。",
        series: "シリーズの一部",
        seriesDescription: "この本はシリーズに属しています。",
        chapters: "複数章の本",
        chaptersDescription: "複数の章に分かれた1冊の本。",
        chooseSeries: "シリーズを選択",
        chooseSeriesDescription: "既存のシリーズを選択してください。",
        createSeries: "新しいシリーズを作成",
        searchSeries: "シリーズを検索...",
        searchSeriesLabel: "シリーズを検索",
        clearSearch: "検索をクリア",
        noSeries: "シリーズがありません",
        noSeriesDescription: "一致するシリーズが見つかりません。",
        backToSeries: "シリーズに戻る",
        books: "シリーズの本",
        ordered: "順番",
        noBooks: "本がありません",
        noBooksDescription: "このシリーズには現在、本がありません。",
        currentSelection: "現在の選択",
        standaloneSummary: "独立した本",
        chaptersSummary: "複数章の本",
        seriesSummary: "シリーズの一部",
        previous: "前へ",
        next: "次へ",
        loading: "読み込み中...",
        error: "エラーが発生しました。",
        selectSeriesFirst: "先にシリーズを選択してください。",
        noSeriesAvailable: "現在利用できるシリーズはありません。",
        booksCount: "冊",
        selected: "選択済み"

    },


    ko: {

        back: "뒤로",
        stepNumber: "4",
        stepTitle: "작품 구조",
        pageTitle: "작품을 어떻게 구성하시겠습니까?",
        pageDescription: "스토리에 맞는 구조를 선택하세요.",
        workType: "작품 유형",
        chooseOne: "하나를 선택하세요.",
        standalone: "독립 도서",
        standaloneDescription: "시리즈에 속하지 않는 독립 도서입니다.",
        series: "시리즈의 일부",
        seriesDescription: "이 책은 시리즈에 속합니다.",
        chapters: "여러 장으로 구성된 책",
        chaptersDescription: "여러 장으로 나뉜 하나의 책입니다.",
        chooseSeries: "시리즈 선택",
        chooseSeriesDescription: "기존 시리즈를 선택하세요.",
        createSeries: "새 시리즈 만들기",
        searchSeries: "시리즈 검색...",
        searchSeriesLabel: "시리즈 검색",
        clearSearch: "검색 지우기",
        noSeries: "시리즈 없음",
        noSeriesDescription: "일치하는 시리즈를 찾을 수 없습니다.",
        backToSeries: "시리즈로 돌아가기",
        books: "시리즈 도서",
        ordered: "순서대로",
        noBooks: "도서 없음",
        noBooksDescription: "현재 이 시리즈에 연결된 책이 없습니다.",
        currentSelection: "현재 선택",
        standaloneSummary: "독립 도서",
        chaptersSummary: "여러 장으로 구성된 책",
        seriesSummary: "시리즈의 일부",
        previous: "이전",
        next: "다음",
        loading: "로딩 중...",
        error: "오류가 발생했습니다.",
        selectSeriesFirst: "먼저 시리즈를 선택하세요.",
        noSeriesAvailable: "현재 사용할 수 있는 시리즈가 없습니다.",
        booksCount: "권",
        selected: "선택됨"

    },


    hi: {

        back: "वापस",
        stepNumber: "4",
        stepTitle: "कार्य संरचना",
        pageTitle: "आप अपने कार्य को कैसे व्यवस्थित करना चाहते हैं?",
        pageDescription: "अपनी कहानी के लिए उपयुक्त संरचना चुनें।",
        workType: "कार्य का प्रकार",
        chooseOne: "एक विकल्प चुनें।",
        standalone: "स्वतंत्र पुस्तक",
        standaloneDescription: "एक स्वतंत्र पुस्तक जो किसी श्रृंखला का हिस्सा नहीं है।",
        series: "श्रृंखला का हिस्सा",
        seriesDescription: "यह पुस्तक एक श्रृंखला का हिस्सा है।",
        chapters: "कई अध्यायों वाली पुस्तक",
        chaptersDescription: "एक पुस्तक जो कई अध्यायों में विभाजित है।",
        chooseSeries: "श्रृंखला चुनें",
        chooseSeriesDescription: "मौजूदा श्रृंखला चुनें।",
        createSeries: "नई श्रृंखला बनाएं",
        searchSeries: "श्रृंखला खोजें...",
        searchSeriesLabel: "श्रृंखला खोजें",
        clearSearch: "खोज साफ़ करें",
        noSeries: "कोई श्रृंखला नहीं",
        noSeriesDescription: "कोई मेल खाने वाली श्रृंखला नहीं मिली।",
        backToSeries: "श्रृंखलाओं पर वापस जाएँ",
        books: "श्रृंखला की पुस्तकें",
        ordered: "क्रम में",
        noBooks: "कोई पुस्तक नहीं",
        noBooksDescription: "इस श्रृंखला से अभी कोई पुस्तक जुड़ी नहीं है।",
        currentSelection: "वर्तमान चयन",
        standaloneSummary: "स्वतंत्र पुस्तक",
        chaptersSummary: "कई अध्यायों वाली पुस्तक",
        seriesSummary: "श्रृंखला का हिस्सा",
        previous: "पिछला",
        next: "अगला",
        loading: "लोड हो रहा है...",
        error: "एक त्रुटि हुई।",
        selectSeriesFirst: "पहले एक श्रृंखला चुनें।",
        noSeriesAvailable: "अभी कोई श्रृंखला उपलब्ध नहीं है।",
        booksCount: "पुस्तकें",
        selected: "चयनित"

    }

};


/* =========================================================
   STATE
   ========================================================= */

const state = {

    interfaceLanguage: "ar",

    workType: null,

    selectedSeriesId: null,

    selectedSeries: null,

    selectedBookOrder: null,

    series: [],

    filteredSeries: [],

    seriesSearch: "",

    loading: false

};


/* =========================================================
   DOM
   ========================================================= */

const DOM = {};


function cacheDOM() {

    DOM.app =
        document.getElementById("seriesApp");

    DOM.pageLoader =
        document.getElementById("pageLoader");

    DOM.loaderText =
        document.getElementById("loaderText");

    DOM.toast =
        document.getElementById("toast");

    DOM.backButton =
        document.getElementById("backButton");

    DOM.interfaceLanguageButton =
        document.getElementById(
            "interfaceLanguageButton"
        );

    DOM.interfaceLanguageSymbol =
        document.getElementById(
            "interfaceLanguageSymbol"
        );

    DOM.interfaceLanguageName =
        document.getElementById(
            "interfaceLanguageName"
        );

    DOM.languageMenu =
        document.getElementById(
            "languageMenu"
        );

    DOM.languageMenuList =
        document.getElementById(
            "languageMenuList"
        );

    DOM.progressBar =
        document.getElementById(
            "progressBar"
        );

    DOM.stepLabel =
        document.getElementById(
            "stepLabel"
        );

    DOM.stepTitle =
        document.getElementById(
            "stepTitle"
        );

    DOM.pageTitle =
        document.getElementById(
            "pageTitle"
        );

    DOM.pageDescription =
        document.getElementById(
            "pageDescription"
        );

    DOM.workTypesTitle =
        document.getElementById(
            "workTypesTitle"
        );

    DOM.workTypesDescription =
        document.getElementById(
            "workTypesDescription"
        );

    DOM.workTypeStandalone =
        document.getElementById(
            "workTypeStandalone"
        );

    DOM.workTypeSeries =
        document.getElementById(
            "workTypeSeries"
        );

    DOM.workTypeChapters =
        document.getElementById(
            "workTypeChapters"
        );

    DOM.standaloneTitle =
        document.getElementById(
            "standaloneTitle"
        );

    DOM.standaloneDescription =
        document.getElementById(
            "standaloneDescription"
        );

    DOM.seriesTitle =
        document.getElementById(
            "seriesTitle"
        );

    DOM.seriesDescription =
        document.getElementById(
            "seriesDescription"
        );

    DOM.chaptersTitle =
        document.getElementById(
            "chaptersTitle"
        );

    DOM.chaptersDescription =
        document.getElementById(
            "chaptersDescription"
        );

    DOM.seriesPanel =
        document.getElementById(
            "seriesPanel"
        );

    DOM.seriesPanelTitle =
        document.getElementById(
            "seriesPanelTitle"
        );

    DOM.seriesPanelDescription =
        document.getElementById(
            "seriesPanelDescription"
        );

    DOM.createSeriesButton =
        document.getElementById(
            "createSeriesButton"
        );

    DOM.createSeriesText =
        document.getElementById(
            "createSeriesText"
        );

    DOM.seriesSearchInput =
        document.getElementById(
            "seriesSearchInput"
        );

    DOM.clearSeriesSearch =
        document.getElementById(
            "clearSeriesSearch"
        );

    DOM.seriesList =
        document.getElementById(
            "seriesList"
        );

    DOM.seriesEmptyState =
        document.getElementById(
            "seriesEmptyState"
        );

    DOM.seriesEmptyTitle =
        document.getElementById(
            "seriesEmptyTitle"
        );

    DOM.seriesEmptyDescription =
        document.getElementById(
            "seriesEmptyDescription"
        );

    DOM.selectedSeriesPanel =
        document.getElementById(
            "selectedSeriesPanel"
        );

    DOM.backToSeriesList =
        document.getElementById(
            "backToSeriesList"
        );

    DOM.backToSeriesText =
        document.getElementById(
            "backToSeriesText"
        );

    DOM.selectedSeriesIcon =
        document.getElementById(
            "selectedSeriesIcon"
        );

    DOM.selectedSeriesName =
        document.getElementById(
            "selectedSeriesName"
        );

    DOM.selectedSeriesCount =
        document.getElementById(
            "selectedSeriesCount"
        );

    DOM.booksTitle =
        document.getElementById(
            "booksTitle"
        );

    DOM.booksOrderHint =
        document.getElementById(
            "booksOrderHint"
        );

    DOM.seriesBooksList =
        document.getElementById(
            "seriesBooksList"
        );

    DOM.seriesBooksEmpty =
        document.getElementById(
            "seriesBooksEmpty"
        );

    DOM.booksEmptyTitle =
        document.getElementById(
            "booksEmptyTitle"
        );

    DOM.booksEmptyDescription =
        document.getElementById(
            "booksEmptyDescription"
        );

    DOM.selectionSummary =
        document.getElementById(
            "selectionSummary"
        );

    DOM.summaryLabel =
        document.getElementById(
            "summaryLabel"
        );

    DOM.summaryValue =
        document.getElementById(
            "summaryValue"
        );

    DOM.previousButton =
        document.getElementById(
            "previousButton"
        );

    DOM.previousText =
        document.getElementById(
            "previousText"
        );

    DOM.nextButton =
        document.getElementById(
            "nextButton"
        );

    DOM.nextText =
        document.getElementById(
            "nextText"
        );

}


/* =========================================================
   SAFE DOM HELPER
   ========================================================= */

function setText(element, value) {

    if (!element) {
        return;
    }

    element.textContent =
        value ?? "";

}


function setHidden(element, hidden) {

    if (!element) {
        return;
    }

    element.hidden =
        Boolean(hidden);

}


/* =========================================================
   TRANSLATION
   ========================================================= */

function t(key) {

    const language =
        UI_TRANSLATIONS[
            state.interfaceLanguage
        ] ||
        UI_TRANSLATIONS.en;

    return (
        language[key] ??
        UI_TRANSLATIONS.en[key] ??
        key
    );

}


/* =========================================================
   INTERFACE LANGUAGE
   ========================================================= */

function getStoredInterfaceLanguage() {

    const stored =
        localStorage.getItem(
            STORAGE.INTERFACE_LANGUAGE
        );

    if (
        stored &&
        INTERFACE_LANGUAGES[stored]
    ) {

        return stored;

    }

    return "ar";

}


function setInterfaceLanguage(languageCode) {

    if (
        !INTERFACE_LANGUAGES[languageCode]
    ) {
        return;
    }


    state.interfaceLanguage =
        languageCode;


    localStorage.setItem(
        STORAGE.INTERFACE_LANGUAGE,
        languageCode
    );


    applyInterfaceLanguage();

    renderLanguageMenu();

    renderSeries();

    renderSelectedSeries();

    updateSummary();

    updateNextButton();

    saveState();

}


function applyInterfaceLanguage() {

    const language =
        INTERFACE_LANGUAGES[
            state.interfaceLanguage
        ] ||
        INTERFACE_LANGUAGES.ar;


    document.documentElement.lang =
        state.interfaceLanguage;


    document.documentElement.dir =
        language.direction;


    setText(
        DOM.interfaceLanguageSymbol,
        language.symbol
    );


    setText(
        DOM.interfaceLanguageName,
        language.nativeName
    );


    if (DOM.backButton) {

        DOM.backButton.setAttribute(
            "aria-label",
            t("back")
        );

    }


    setText(
        DOM.stepLabel,
        t("stepNumber")
    );


    setText(
        DOM.stepTitle,
        t("stepTitle")
    );


    setText(
        DOM.pageTitle,
        t("pageTitle")
    );


    setText(
        DOM.pageDescription,
        t("pageDescription")
    );


    setText(
        DOM.workTypesTitle,
        t("workType")
    );


    setText(
        DOM.workTypesDescription,
        t("chooseOne")
    );


    setText(
        DOM.standaloneTitle,
        t("standalone")
    );


    setText(
        DOM.standaloneDescription,
        t("standaloneDescription")
    );


    setText(
        DOM.seriesTitle,
        t("series")
    );


    setText(
        DOM.seriesDescription,
        t("seriesDescription")
    );


    setText(
        DOM.chaptersTitle,
        t("chapters")
    );


    setText(
        DOM.chaptersDescription,
        t("chaptersDescription")
    );


    setText(
        DOM.seriesPanelTitle,
        t("chooseSeries")
    );


    setText(
        DOM.seriesPanelDescription,
        t("chooseSeriesDescription")
    );


    setText(
        DOM.createSeriesText,
        t("createSeries")
    );


    if (DOM.seriesSearchInput) {

        DOM.seriesSearchInput.placeholder =
            t("searchSeries");

        DOM.seriesSearchInput.setAttribute(
            "aria-label",
            t("searchSeriesLabel")
        );

    }


    if (DOM.clearSeriesSearch) {

        DOM.clearSeriesSearch.setAttribute(
            "aria-label",
            t("clearSearch")
        );

    }


    setText(
        DOM.backToSeriesText,
        t("backToSeries")
    );


    setText(
        DOM.booksTitle,
        t("books")
    );


    setText(
        DOM.booksOrderHint,
        t("ordered")
    );


    setText(
        DOM.booksEmptyTitle,
        t("noBooks")
    );


    setText(
        DOM.booksEmptyDescription,
        t("noBooksDescription")
    );


    setText(
        DOM.seriesEmptyTitle,
        t("noSeries")
    );


    setText(
        DOM.seriesEmptyDescription,
        t("noSeriesDescription")
    );


    setText(
        DOM.summaryLabel,
        t("currentSelection")
    );


    setText(
        DOM.previousText,
        t("previous")
    );


    setText(
        DOM.nextText,
        t("next")
    );


    setText(
        DOM.loaderText,
        t("loading")
    );

}


/* =========================================================
   LANGUAGE MENU
   ========================================================= */

function renderLanguageMenu() {

    if (!DOM.languageMenuList) {
        return;
    }


    DOM.languageMenuList.innerHTML =
        "";


    Object.entries(
        INTERFACE_LANGUAGES
    ).forEach(
        ([code, language]) => {

            const button =
                document.createElement(
                    "button"
                );


            button.type =
                "button";


            button.className =
                "language-option";


            button.dataset.language =
                code;


            if (
                code ===
                state.interfaceLanguage
            ) {

                button.classList.add(
                    "active"
                );

            }


            button.innerHTML = `

                <span
                    class="language-option-symbol"
                    aria-hidden="true"
                >
                    ${escapeHTML(
                        language.symbol
                    )}
                </span>

                <span>
                    ${escapeHTML(
                        language.nativeName
                    )}
                </span>

            `;


            DOM.languageMenuList.appendChild(
                button
            );

        }
    );

}


function toggleLanguageMenu() {

    if (
        !DOM.languageMenu ||
        !DOM.interfaceLanguageButton
    ) {
        return;
    }


    const isOpen =
        DOM.languageMenu.hidden === false;


    DOM.languageMenu.hidden =
        isOpen;


    DOM.interfaceLanguageButton
        .setAttribute(
            "aria-expanded",
            String(!isOpen)
        );

}


function closeLanguageMenu() {

    if (!DOM.languageMenu) {
        return;
    }


    DOM.languageMenu.hidden =
        true;


    if (DOM.interfaceLanguageButton) {

        DOM.interfaceLanguageButton
            .setAttribute(
                "aria-expanded",
                "false"
            );

    }

}


/* =========================================================
   STORY DATA
   =========================================================

   ملاحظة:

   نحن لا نعرض لغة القصة أو الجمهور هنا.

   البيانات السابقة تبقى محفوظة كما هي،
   والصفحة الحالية تحتاج فقط إلى معرفة الحالة
   العامة عند الحاجة دون إعادة عرضها للمستخدم.

   ========================================================= */

function getStoryData() {

    return (
        readJSON(
            STORAGE.STORY_DATA,
            {}
        ) || {}
    );

}


function getStoryState() {

    return (
        readJSON(
            STORAGE.STORY_STATE,
            {}
        ) || {}
    );

}


/* =========================================================
   SERIES DATA PROVIDER
   =========================================================

   لا توجد بيانات وهمية.

   يجب أن يوفر مشروع SFV-X الكائن:

   window.SFVXSeriesProvider

   مع:

   getUserSeries()

   getSeriesBooks(seriesId)

   ========================================================= */

const SeriesRepository = {

    async getUserSeries() {

        if (
            window.SFVXSeriesProvider &&
            typeof
                window.SFVXSeriesProvider
                    .getUserSeries ===
                "function"
        ) {

            const result =
                await window
                    .SFVXSeriesProvider
                    .getUserSeries();


            return Array.isArray(result)
                ? result
                : [];

        }


        return [];

    },


    async getSeriesBooks(seriesId) {

        if (
            window.SFVXSeriesProvider &&
            typeof
                window.SFVXSeriesProvider
                    .getSeriesBooks ===
                "function"
        ) {

            const result =
                await window
                    .SFVXSeriesProvider
                    .getSeriesBooks(
                        seriesId
                    );


            return Array.isArray(result)
                ? result
                : [];

        }


        return [];

    }

};


/* =========================================================
   SERIES NORMALIZATION
   ========================================================= */

function normalizeSeries(series) {

    if (!series) {
        return null;
    }


    const id =
        series.id ??
        series.seriesId ??
        null;


    const name =
        series.name ??
        series.title ??
        "";


    const icon =
        series.icon ??
        "📚";


    let booksCount =
        series.booksCount ??
        series.bookCount;


    if (
        booksCount === undefined &&
        Array.isArray(series.books)
    ) {

        booksCount =
            series.books.length;

    }


    booksCount =
        Number(booksCount);


    if (
        !Number.isFinite(
            booksCount
        ) ||
        booksCount < 0
    ) {

        booksCount =
            0;

    }


    return {

        id,

        name:
            String(name),

        icon:
            String(icon),

        booksCount,

        books:
            Array.isArray(series.books)
                ? series.books
                : null

    };

}


function normalizeBook(
    book,
    index = 0
) {

    if (!book) {
        return null;
    }


    const id =
        book.id ??
        book.bookId ??
        null;


    const title =
        book.title ??
        book.name ??
        "";


    let order =
        book.order ??
        book.position ??
        index + 1;


    order =
        Number(order);


    if (
        !Number.isFinite(order)
    ) {

        order =
            index + 1;

    }


    return {

        id,

        title:
            String(title),

        order,

        status:
            book.status ??
            null

    };

}


/* =========================================================
   LOAD SERIES
   ========================================================= */

async function loadSeries() {

    if (state.loading) {
        return;
    }


    setLoading(
        true,
        t("loading")
    );


    try {

        const rawSeries =
            await SeriesRepository
                .getUserSeries();


        state.series =
            rawSeries
                .map(
                    normalizeSeries
                )
                .filter(
                    series =>
                        series &&
                        series.id !== null &&
                        series.name.trim()
                );


        filterSeries();


    } catch (error) {

        console.error(
            "SFVX Series load error:",
            error
        );


        state.series =
            [];


        state.filteredSeries =
            [];


        renderSeries();


        showToast(
            t("error"),
            "error"
        );


    } finally {

        setLoading(false);

    }

}


/* =========================================================
   SERIES SEARCH
   ========================================================= */

function filterSeries() {

    const query =
        state.seriesSearch
            .trim()
            .toLocaleLowerCase();


    if (!query) {

        state.filteredSeries =
            [...state.series];

    } else {

        state.filteredSeries =
            state.series.filter(
                series => {

                    const name =
                        String(
                            series.name
                        )
                        .toLocaleLowerCase();


                    return name.includes(
                        query
                    );

                }
            );

    }


    renderSeries();

}


function handleSeriesSearch(value) {

    state.seriesSearch =
        String(value ?? "");


    if (DOM.clearSeriesSearch) {

        DOM.clearSeriesSearch.hidden =
            !state.seriesSearch.length;

    }


    filterSeries();

}


/* =========================================================
   RENDER SERIES
   ========================================================= */

function renderSeries() {

    if (!DOM.seriesList) {
        return;
    }


    DOM.seriesList.innerHTML =
        "";


    const seriesList =
        state.filteredSeries;


    if (!seriesList.length) {

        setHidden(
            DOM.seriesEmptyState,
            false
        );

        return;

    }


    setHidden(
        DOM.seriesEmptyState,
        true
    );


    const direction =
        document.documentElement.dir;


    seriesList.forEach(
        series => {

            const card =
                document.createElement(
                    "button"
                );


            card.type =
                "button";


            card.className =
                "series-card";


            card.dataset.seriesId =
                String(series.id);


            const isSelected =
                String(
                    state.selectedSeriesId
                ) ===
                String(series.id);


            if (isSelected) {

                card.classList.add(
                    "selected"
                );

            }


            const booksCount =
                Number.isFinite(
                    series.booksCount
                )
                    ? series.booksCount
                    : 0;


            card.innerHTML = `

                <span
                    class="series-card-icon"
                    aria-hidden="true"
                >
                    ${escapeHTML(
                        series.icon
                    )}
                </span>

                <span
                    class="series-card-content"
                >

                    <strong
                        class="series-card-name"
                    >
                        ${escapeHTML(
                            series.name
                        )}
                    </strong>

                    <span
                        class="series-card-meta"
                    >
                        ${escapeHTML(
                            String(
                                booksCount
                            )
                        )}
                        ${escapeHTML(
                            t("booksCount")
                        )}
                    </span>

                </span>

                <span
                    class="series-card-arrow"
                    aria-hidden="true"
                >
                    ${
                        direction === "rtl"
                            ? "←"
                            : "→"
                    }
                </span>

            `;


            DOM.seriesList.appendChild(
                card
            );

        }
    );

}


/* =========================================================
   SELECT SERIES
   ========================================================= */

async function selectSeries(
    seriesId
) {

    const series =
        state.series.find(
            item =>
                String(item.id) ===
                String(seriesId)
        );


    if (!series) {
        return;
    }


    state.selectedSeriesId =
        series.id;


    state.selectedSeries =
        series;


    state.selectedBookOrder =
        null;


    saveState();


    setHidden(
        DOM.seriesPanel,
        true
    );


    setHidden(
        DOM.selectedSeriesPanel,
        false
    );


    await renderSelectedSeries();


    updateSummary();

    updateNextButton();

}


/* =========================================================
   RENDER SELECTED SERIES
   ========================================================= */

async function renderSelectedSeries() {

    const series =
        state.selectedSeries;


    if (!series) {

        setHidden(
            DOM.selectedSeriesPanel,
            true
        );

        return;

    }


    setText(
        DOM.selectedSeriesName,
        series.name
    );


    setText(
        DOM.selectedSeriesIcon,
        series.icon || "📚"
    );


    setLoading(
        true,
        t("loading")
    );


    try {

        let books;


        if (
            Array.isArray(
                series.books
            )
        ) {

            books =
                series.books;

        } else {

            books =
                await SeriesRepository
                    .getSeriesBooks(
                        series.id
                    );

        }


        books =
            books
                .map(
                    (
                        book,
                        index
                    ) =>
                        normalizeBook(
                            book,
                            index
                        )
                )
                .filter(
                    Boolean
                )
                .sort(
                    (
                        a,
                        b
                    ) =>
                        a.order -
                        b.order
                );


        setText(
            DOM.selectedSeriesCount,
            `${books.length} ${t("booksCount")}`
        );


        renderSeriesBooks(
            books
        );


    } catch (error) {

        console.error(
            "SFVX Series books error:",
            error
        );


        renderSeriesBooks(
            []
        );


        showToast(
            t("error"),
            "error"
        );


    } finally {

        setLoading(false);

    }

}


/* =========================================================
   RENDER BOOKS
   ========================================================= */

function renderSeriesBooks(
    books
) {

    if (!DOM.seriesBooksList) {
        return;
    }


    DOM.seriesBooksList.innerHTML =
        "";


    if (!books.length) {

        setHidden(
            DOM.seriesBooksEmpty,
            false
        );

        return;

    }


    setHidden(
        DOM.seriesBooksEmpty,
        true
    );


    books.forEach(
        book => {

            const item =
                document.createElement(
                    "div"
                );


            item.className =
                "series-book-card";


            item.dataset.bookId =
                book.id !== null
                    ? String(book.id)
                    : "";


            item.dataset.bookOrder =
                String(book.order);


            if (
                state.selectedBookOrder ===
                book.order
            ) {

                item.classList.add(
                    "selected"
                );

            }


            const statusHTML =
                book.status
                    ? `
                        <div
                            class="series-book-meta"
                        >
                            ${escapeHTML(
                                String(
                                    book.status
                                )
                            )}
                        </div>
                      `
                    : "";


            item.innerHTML = `

                <span
                    class="series-book-order"
                    aria-hidden="true"
                >
                    ${escapeHTML(
                        String(
                            book.order
                        )
                    )}
                </span>

                <div
                    class="series-book-content"
                >

                    <div
                        class="series-book-title"
                    >
                        ${escapeHTML(
                            book.title
                        )}
                    </div>

                    ${statusHTML}

                </div>

            `;


            DOM.seriesBooksList.appendChild(
                item
            );

        }
    );

}


/* =========================================================
   WORK TYPE
   ========================================================= */

function setWorkType(type) {

    const allowedTypes = [

        "standalone",

        "series",

        "chapters"

    ];


    if (
        !allowedTypes.includes(
            type
        )
    ) {

        return;

    }


    state.workType =
        type;


    if (
        type !== "series"
    ) {

        state.selectedSeriesId =
            null;


        state.selectedSeries =
            null;


        state.selectedBookOrder =
            null;

    }


    updateWorkTypeUI();


    if (
        type === "series"
    ) {

        setHidden(
            DOM.seriesPanel,
            false
        );


        setHidden(
            DOM.selectedSeriesPanel,
            !state.selectedSeries
        );


        if (
            !state.series.length
        ) {

            loadSeries();

        } else {

            filterSeries();

        }

    } else {

        setHidden(
            DOM.seriesPanel,
            true
        );


        setHidden(
            DOM.selectedSeriesPanel,
            true
        );

    }


    saveState();

    updateSummary();

    updateNextButton();

}


/* =========================================================
   WORK TYPE UI
   ========================================================= */

function updateWorkTypeUI() {

    const cards = [

        DOM.workTypeStandalone,

        DOM.workTypeSeries,

        DOM.workTypeChapters

    ];


    cards.forEach(
        card => {

            if (!card) {
                return;
            }


            const selected =
                card.dataset.workType ===
                state.workType;


            card.classList.toggle(
                "selected",
                selected
            );


            card.setAttribute(
                "aria-pressed",
                String(selected)
            );

        }
    );

}


/* =========================================================
   SUMMARY
   ========================================================= */

function updateSummary() {

    if (!DOM.selectionSummary) {
        return;
    }


    if (!state.workType) {

        DOM.selectionSummary.hidden =
            true;

        return;

    }


    DOM.selectionSummary.hidden =
        false;


    if (
        state.workType ===
        "standalone"
    ) {

        setText(
            DOM.summaryValue,
            t("standaloneSummary")
        );

        return;

    }


    if (
        state.workType ===
        "chapters"
    ) {

        setText(
            DOM.summaryValue,
            t("chaptersSummary")
        );

        return;

    }


    if (
        state.workType ===
        "series"
    ) {

        if (
            state.selectedSeries
        ) {

            setText(
                DOM.summaryValue,
                `${t("seriesSummary")} — ${state.selectedSeries.name}`
            );

        } else {

            setText(
                DOM.summaryValue,
                t("seriesSummary")
            );

        }

    }

}


/* =========================================================
   VALIDATION
   ========================================================= */

function validateBeforeNext() {

    if (!state.workType) {

        showToast(
            t("chooseOne"),
            "error"
        );


        return false;

    }


    if (
        state.workType ===
        "series" &&
        (
            state.selectedSeriesId ===
            null ||
            state.selectedSeriesId ===
            undefined
        )
    ) {

        showToast(
            t("selectSeriesFirst"),
            "error"
        );


        return false;

    }


    return true;

}


/* =========================================================
   NEXT
   ========================================================= */

function goNext() {

    if (
        !validateBeforeNext()
    ) {

        return;

    }


    saveState();


    window.location.href =
        SERIES_CONFIG.NEXT_STEP;

}


/* =========================================================
   PREVIOUS
   ========================================================= */

function goPrevious() {

    saveState();


    window.location.href =
        SERIES_CONFIG.PREVIOUS_STEP;

}


/* =========================================================
   CREATE NEW SERIES
   ========================================================= */

function createNewSeries() {

    /*
        إنشاء السلسلة ليس Work Type مستقل.

        المسار:

        جزء من سلسلة
        ↓
        إنشاء سلسلة جديدة
    */


    saveState();


    window.location.href =
        SERIES_CONFIG.CREATE_SERIES_STEP;

}


/* =========================================================
   BACK TO SERIES LIST
   ========================================================= */

function backToSeriesList() {

    state.selectedSeries =
        null;


    state.selectedSeriesId =
        null;


    state.selectedBookOrder =
        null;


    setHidden(
        DOM.selectedSeriesPanel,
        true
    );


    setHidden(
        DOM.seriesPanel,
        false
    );


    saveState();

    updateSummary();

    updateNextButton();

    renderSeries();

}


/* =========================================================
   SAVE STATE
   ========================================================= */

function saveState() {

    const data = {

        workType:
            state.workType,

        selectedSeriesId:
            state.selectedSeriesId,

        selectedBookOrder:
            state.selectedBookOrder,

        updatedAt:
            new Date().toISOString()

    };


    localStorage.setItem(
        STORAGE.SERIES_STATE,
        JSON.stringify(data)
    );


    /*
        نحافظ على بيانات المراحل السابقة.
        لا نقوم باستبدال STORY_DATA بالكامل.
    */

    const storyData =
        getStoryData();


    storyData.series =
        data;


    storyData.updatedAt =
        new Date().toISOString();


    localStorage.setItem(
        STORAGE.STORY_DATA,
        JSON.stringify(
            storyData
        )
    );


    /*
        نحافظ على STORY_STATE الموجود.
    */

    const storyState =
        getStoryState();


    storyState.series =
        data;


    storyState.currentStep =
        SERIES_CONFIG.CURRENT_STEP;


    storyState.updatedAt =
        new Date().toISOString();


    localStorage.setItem(
        STORAGE.STORY_STATE,
        JSON.stringify(
            storyState
        )
    );

}


/* =========================================================
   RESTORE STATE
   ========================================================= */

function restoreState() {

    const saved =
        readJSON(
            STORAGE.SERIES_STATE,
            null
        );


    if (
        !saved ||
        typeof saved !== "object"
    ) {

        return;

    }


    const allowedTypes = [

        "standalone",

        "series",

        "chapters"

    ];


    if (
        allowedTypes.includes(
            saved.workType
        )
    ) {

        state.workType =
            saved.workType;

    }


    if (
        saved.selectedSeriesId !==
        undefined &&
        saved.selectedSeriesId !==
        null
    ) {

        state.selectedSeriesId =
            saved.selectedSeriesId;

    }


    if (
        saved.selectedBookOrder !==
        undefined &&
        saved.selectedBookOrder !==
        null
    ) {

        state.selectedBookOrder =
            saved.selectedBookOrder;

    }

}


/* =========================================================
   RESTORE SELECTED SERIES
   ========================================================= */

async function restoreSelectedSeries() {

    if (
        state.selectedSeriesId ===
        null ||
        state.selectedSeriesId ===
        undefined
    ) {

        return;

    }


    const found =
        state.series.find(
            series =>
                String(
                    series.id
                ) ===
                String(
                    state.selectedSeriesId
                )
        );


    if (found) {

        state.selectedSeries =
            found;

        return;

    }


    /*
        إذا كانت السلسلة المحفوظة لم تعد
        موجودة في مصدر البيانات الحالي،
        يتم تنظيف الاختيار حتى لا يبقى
        ID قديم غير صالح.
    */

    state.selectedSeriesId =
        null;


    state.selectedSeries =
        null;


    state.selectedBookOrder =
        null;

}


/* =========================================================
   NEXT BUTTON
   ========================================================= */

function updateNextButton() {

    if (!DOM.nextButton) {
        return;
    }


    const valid =
        state.workType !== null &&
        (
            state.workType !== "series" ||
            (
                state.selectedSeriesId !==
                null &&
                state.selectedSeriesId !==
                undefined
            )
        );


    DOM.nextButton.disabled =
        !valid;

}


/* =========================================================
   LOADING
   ========================================================= */

function setLoading(
    loading,
    message = null
) {

    state.loading =
        Boolean(loading);


    setText(
        DOM.loaderText,
        message || t("loading")
    );


    if (DOM.pageLoader) {

        DOM.pageLoader.classList.toggle(
            "visible",
            state.loading
        );

    }

}


/* =========================================================
   TOAST
   ========================================================= */

let toastTimer =
    null;


function showToast(
    message,
    type = "success"
) {

    if (!DOM.toast) {
        return;
    }


    clearTimeout(
        toastTimer
    );


    DOM.toast.textContent =
        message;


    DOM.toast.className =
        `toast visible ${type}`;


    toastTimer =
        setTimeout(
            () => {

                DOM.toast.classList.remove(
                    "visible"
                );

            },
            3000
        );

}


/* =========================================================
   ESCAPE HTML
   ========================================================= */

function escapeHTML(value) {

    return String(
        value ?? ""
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
   EVENTS
   ========================================================= */

function bindEvents() {

    if (DOM.backButton) {

        DOM.backButton.addEventListener(
            "click",
            goPrevious
        );

    }


    if (DOM.previousButton) {

        DOM.previousButton.addEventListener(
            "click",
            goPrevious
        );

    }


    if (DOM.nextButton) {

        DOM.nextButton.addEventListener(
            "click",
            goNext
        );

    }


    if (
        DOM.interfaceLanguageButton
    ) {

        DOM.interfaceLanguageButton
            .addEventListener(
                "click",
                toggleLanguageMenu
            );

    }


    if (DOM.languageMenuList) {

        DOM.languageMenuList
            .addEventListener(
                "click",
                event => {

                    const option =
                        event.target.closest(
                            ".language-option"
                        );


                    if (!option) {
                        return;
                    }


                    setInterfaceLanguage(
                        option.dataset.language
                    );


                    closeLanguageMenu();

                }
            );

    }


    document.addEventListener(
        "click",
        event => {

            if (
                !DOM.interfaceLanguageButton ||
                !DOM.languageMenu
            ) {

                return;

            }


            if (
                !DOM.interfaceLanguageButton
                    .contains(
                        event.target
                    ) &&
                !DOM.languageMenu
                    .contains(
                        event.target
                    )
            ) {

                closeLanguageMenu();

            }

        }
    );


    if (
        DOM.workTypeStandalone
    ) {

        DOM.workTypeStandalone
            .addEventListener(
                "click",
                () => {

                    setWorkType(
                        "standalone"
                    );

                }
            );

    }


    if (
        DOM.workTypeSeries
    ) {

        DOM.workTypeSeries
            .addEventListener(
                "click",
                () => {

                    setWorkType(
                        "series"
                    );

                }
            );

    }


    if (
        DOM.workTypeChapters
    ) {

        DOM.workTypeChapters
            .addEventListener(
                "click",
                () => {

                    setWorkType(
                        "chapters"
                    );

                }
            );

    }


    if (
        DOM.seriesSearchInput
    ) {

        DOM.seriesSearchInput
            .addEventListener(
                "input",
                event => {

                    handleSeriesSearch(
                        event.target.value
                    );

                }
            );

    }


    if (
        DOM.clearSeriesSearch
    ) {

        DOM.clearSeriesSearch
            .addEventListener(
                "click",
                () => {

                    if (
                        DOM.seriesSearchInput
                    ) {

                        DOM.seriesSearchInput.value =
                            "";

                    }


                    handleSeriesSearch(
                        ""
                    );


                    if (
                        DOM.seriesSearchInput
                    ) {

                        DOM.seriesSearchInput.focus();

                    }

                }
            );

    }


    if (DOM.seriesList) {

        DOM.seriesList
            .addEventListener(
                "click",
                event => {

                    const card =
                        event.target.closest(
                            ".series-card"
                        );


                    if (!card) {
                        return;
                    }


                    selectSeries(
                        card.dataset.seriesId
                    );

                }
            );

    }


    if (
        DOM.backToSeriesList
    ) {

        DOM.backToSeriesList
            .addEventListener(
                "click",
                backToSeriesList
            );

    }


    if (
        DOM.createSeriesButton
    ) {

        DOM.createSeriesButton
            .addEventListener(
                "click",
                createNewSeries
            );

    }

}


/* =========================================================
   INITIAL UI STATE
   ========================================================= */

function initializeUIState() {

    setHidden(
        DOM.seriesPanel,
        true
    );


    setHidden(
        DOM.selectedSeriesPanel,
        true
    );


    setHidden(
        DOM.selectionSummary,
        true
    );


    if (
        DOM.seriesEmptyState
    ) {

        DOM.seriesEmptyState.hidden =
            true;

    }


    if (
        DOM.seriesBooksEmpty
    ) {

        DOM.seriesBooksEmpty.hidden =
            true;

    }


    if (
        DOM.clearSeriesSearch
    ) {

        DOM.clearSeriesSearch.hidden =
            true;

    }

}


/* =========================================================
   INITIALIZATION
   ========================================================= */

async function initialize() {

    cacheDOM();


    initializeUIState();


    state.interfaceLanguage =
        getStoredInterfaceLanguage();


    restoreState();


    applyInterfaceLanguage();

    renderLanguageMenu();

    updateWorkTypeUI();

    updateSummary();

    updateNextButton();


    if (
        DOM.progressBar
    ) {

        DOM.progressBar.style.width =
            `${SERIES_CONFIG.PROGRESS}%`;

    }


    /*
        ربط الأحداث بعد التأكد من وجود DOM.
    */

    bindEvents();


    /*
        إذا كانت الصفحة مستعادة على
        "جزء من سلسلة"، نحمل السلاسل
        ونستعيد السلسلة المحددة.
    */

    if (
        state.workType ===
        "series"
    ) {

        setHidden(
            DOM.seriesPanel,
            false
        );


        await loadSeries();


        await restoreSelectedSeries();


        if (
            state.selectedSeries
        ) {

            setHidden(
                DOM.seriesPanel,
                true
            );


            setHidden(
                DOM.selectedSeriesPanel,
                false
            );


            await renderSelectedSeries();

        } else {

            setHidden(
                DOM.seriesPanel,
                false
            );


            setHidden(
                DOM.selectedSeriesPanel,
                true
            );

        }

    }


    updateWorkTypeUI();

    updateSummary();

    updateNextButton();


    /*
        حفظ الحالة النهائية بعد الاستعادة.
    */

    saveState();

}


/* =========================================================
   START
   ========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    initialize
);


/* =========================================================
   PUBLIC API
   ========================================================= */

window.SFVXSeries = {

    state,

    setWorkType,

    selectSeries,

    loadSeries,

    saveState,

    goNext,

    goPrevious,

    setInterfaceLanguage,

    backToSeriesList

};