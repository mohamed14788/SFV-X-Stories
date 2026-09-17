/* =========================================================
   SFV-X GAMES
   SERIES / CREATE
   ========================================================= */


/* =========================================================
   CONFIG
   ========================================================= */

const CREATE_CONFIG = {
    CURRENT_STEP: "series-create",

    SERIES_STEP: "../series.html",

    STORAGE_SERIES: "sfvx_series_state",

    STORAGE_STORY: "sfvx_story_data",

    MAX_KEYWORDS: 15,

    MAX_NAME_LENGTH: 120,

    MAX_DESCRIPTION_LENGTH: 1000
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
   TRANSLATIONS
   ========================================================= */

const UI_TRANSLATIONS = {

    ar: {

        back: "رجوع",

        eyebrow: "سلسلة جديدة",

        pageTitle: "إنشاء سلسلة جديدة",

        pageDescription:
            "أنشئ سلسلة تجمع كتبك وتمنحها هوية وتنظيمًا واضحًا.",

        basicInformation: "المعلومات الأساسية",

        basicInformationDescription:
            "المعلومات التي ستظهر للقارئ عن السلسلة.",

        seriesName: "اسم السلسلة",

        seriesNamePlaceholder:
            "اكتب اسم السلسلة",

        seriesDescription: "وصف السلسلة",

        seriesDescriptionPlaceholder:
            "اكتب وصفًا مختصرًا يعرّف القراء بالسلسلة...",

        organization: "تنظيم السلسلة",

        organizationDescription:
            "حدد الطريقة التي سيتم بها ترتيب كتب السلسلة.",

        sequentialOrder: "ترتيب متسلسل",

        sequentialOrderDescription:
            "كتاب 1، كتاب 2، كتاب 3...",

        independentOrder: "ترتيب مستقل",

        independentOrderDescription:
            "الكتب تنتمي للسلسلة دون ترتيب إلزامي.",

        keywords: "الكلمات المفتاحية",

        keywordsDescription:
            "أضف كلمات تساعد على تصنيف السلسلة والعثور عليها.",

        keywordPlaceholder:
            "اكتب كلمة ثم اضغط Enter",

        add: "إضافة",

        keywordsHint:
            "يمكنك إضافة حتى 15 كلمة.",

        seriesCover: "غلاف السلسلة",

        seriesCoverDescription:
            "أضف صورة تمثل هوية السلسلة.",

        noCover: "لم تتم إضافة غلاف",

        chooseCover: "اختيار صورة",

        removeCover: "إزالة الصورة",

        coverHint:
            "PNG أو JPG أو WEBP — يفضل صورة مربعة عالية الجودة.",

        livePreview: "معاينة",

        previewName: "اسم السلسلة",

        saveDraft: "حفظ كمسودة",

        createSeries: "إنشاء السلسلة",

        loading: "جاري الحفظ...",

        seriesNameRequired:
            "اكتب اسم السلسلة أولًا.",

        seriesNameTooLong:
            "اسم السلسلة طويل جدًا.",

        descriptionTooLong:
            "وصف السلسلة طويل جدًا.",

        keywordEmpty:
            "اكتب كلمة قبل إضافتها.",

        keywordDuplicate:
            "هذه الكلمة مضافة بالفعل.",

        keywordLimit:
            "وصلت إلى الحد الأقصى للكلمات المفتاحية.",

        coverInvalid:
            "يرجى اختيار صورة بصيغة PNG أو JPG أو WEBP.",

        coverTooLarge:
            "حجم الصورة كبير جدًا. الحد الأقصى 5MB.",

        savedDraft:
            "تم حفظ السلسلة كمسودة.",

        seriesCreated:
            "تم إنشاء السلسلة بنجاح.",

        saveError:
            "تعذر حفظ السلسلة حاليًا.",

        createError:
            "تعذر إنشاء السلسلة حاليًا.",

        draftTitle:
            "مسودة سلسلة",

        removedCover:
            "تمت إزالة الغلاف."

    },


    en: {

        back: "Back",

        eyebrow: "New Series",

        pageTitle: "Create a New Series",

        pageDescription:
            "Create a series that brings your books together with a clear identity and structure.",

        basicInformation: "Basic Information",

        basicInformationDescription:
            "Information readers will see about the series.",

        seriesName: "Series Name",

        seriesNamePlaceholder:
            "Enter the series name",

        seriesDescription: "Series Description",

        seriesDescriptionPlaceholder:
            "Write a short description that introduces the series to readers...",

        organization: "Series Organization",

        organizationDescription:
            "Choose how books in this series should be organized.",

        sequentialOrder: "Sequential Order",

        sequentialOrderDescription:
            "Book 1, Book 2, Book 3...",

        independentOrder: "Independent Order",

        independentOrderDescription:
            "Books belong to the series without a required order.",

        keywords: "Keywords",

        keywordsDescription:
            "Add keywords to help categorize and discover the series.",

        keywordPlaceholder:
            "Enter a keyword and press Enter",

        add: "Add",

        keywordsHint:
            "You can add up to 15 keywords.",

        seriesCover: "Series Cover",

        seriesCoverDescription:
            "Add an image representing the identity of your series.",

        noCover: "No cover added",

        chooseCover: "Choose Image",

        removeCover: "Remove Image",

        coverHint:
            "PNG, JPG or WEBP — a high-quality square image is recommended.",

        livePreview: "Preview",

        previewName: "Series Name",

        saveDraft: "Save Draft",

        createSeries: "Create Series",

        loading: "Saving...",

        seriesNameRequired:
            "Enter the series name first.",

        seriesNameTooLong:
            "The series name is too long.",

        descriptionTooLong:
            "The series description is too long.",

        keywordEmpty:
            "Enter a keyword first.",

        keywordDuplicate:
            "This keyword has already been added.",

        keywordLimit:
            "You have reached the keyword limit.",

        coverInvalid:
            "Please choose a PNG, JPG or WEBP image.",

        coverTooLarge:
            "The image is too large. Maximum size is 5MB.",

        savedDraft:
            "The series draft has been saved.",

        seriesCreated:
            "The series was created successfully.",

        saveError:
            "Unable to save the series right now.",

        createError:
            "Unable to create the series right now.",

        draftTitle:
            "Series Draft",

        removedCover:
            "The cover was removed."

    },


    de: {

        back: "Zurück",
        eyebrow: "Neue Serie",
        pageTitle: "Neue Serie erstellen",
        pageDescription: "Erstelle eine Serie mit einer klaren Identität und Struktur.",
        basicInformation: "Grundinformationen",
        basicInformationDescription: "Informationen, die Leser über die Serie sehen.",
        seriesName: "Serienname",
        seriesNamePlaceholder: "Serienname eingeben",
        seriesDescription: "Serienbeschreibung",
        seriesDescriptionPlaceholder: "Kurze Beschreibung der Serie...",
        organization: "Serienstruktur",
        organizationDescription: "Wähle die Reihenfolge der Bücher.",
        sequentialOrder: "Fortlaufende Reihenfolge",
        sequentialOrderDescription: "Buch 1, Buch 2, Buch 3...",
        independentOrder: "Unabhängige Reihenfolge",
        independentOrderDescription: "Keine feste Reihenfolge erforderlich.",
        keywords: "Schlagwörter",
        keywordsDescription: "Schlagwörter zur Kategorisierung.",
        keywordPlaceholder: "Schlagwort eingeben und Enter drücken",
        add: "Hinzufügen",
        keywordsHint: "Bis zu 15 Schlagwörter.",
        seriesCover: "Seriencover",
        seriesCoverDescription: "Füge ein Bild für die Serie hinzu.",
        noCover: "Kein Cover hinzugefügt",
        chooseCover: "Bild auswählen",
        removeCover: "Bild entfernen",
        coverHint: "PNG, JPG oder WEBP.",
        livePreview: "Vorschau",
        previewName: "Serienname",
        saveDraft: "Entwurf speichern",
        createSeries: "Serie erstellen",
        loading: "Wird gespeichert...",
        seriesNameRequired: "Bitte gib zuerst einen Seriennamen ein.",
        seriesNameTooLong: "Der Serienname ist zu lang.",
        descriptionTooLong: "Die Beschreibung ist zu lang.",
        keywordEmpty: "Gib zuerst ein Schlagwort ein.",
        keywordDuplicate: "Dieses Schlagwort wurde bereits hinzugefügt.",
        keywordLimit: "Das Schlagwortlimit wurde erreicht.",
        coverInvalid: "Bitte wähle ein PNG-, JPG- oder WEBP-Bild.",
        coverTooLarge: "Das Bild ist zu groß. Maximal 5 MB.",
        savedDraft: "Der Entwurf wurde gespeichert.",
        seriesCreated: "Die Serie wurde erfolgreich erstellt.",
        saveError: "Die Serie konnte nicht gespeichert werden.",
        createError: "Die Serie konnte nicht erstellt werden.",
        draftTitle: "Serienentwurf",
        removedCover: "Das Cover wurde entfernt."

    },


    fr: {

        back: "Retour",
        eyebrow: "Nouvelle série",
        pageTitle: "Créer une nouvelle série",
        pageDescription: "Créez une série avec une identité et une structure claires.",
        basicInformation: "Informations générales",
        basicInformationDescription: "Informations visibles par les lecteurs.",
        seriesName: "Nom de la série",
        seriesNamePlaceholder: "Entrez le nom de la série",
        seriesDescription: "Description de la série",
        seriesDescriptionPlaceholder: "Écrivez une courte description...",
        organization: "Organisation",
        organizationDescription: "Choisissez l'organisation des livres.",
        sequentialOrder: "Ordre séquentiel",
        sequentialOrderDescription: "Livre 1, Livre 2, Livre 3...",
        independentOrder: "Ordre indépendant",
        independentOrderDescription: "Aucun ordre obligatoire.",
        keywords: "Mots-clés",
        keywordsDescription: "Ajoutez des mots-clés pour faciliter la découverte.",
        keywordPlaceholder: "Écrivez un mot-clé puis appuyez sur Entrée",
        add: "Ajouter",
        keywordsHint: "Jusqu'à 15 mots-clés.",
        seriesCover: "Couverture",
        seriesCoverDescription: "Ajoutez une image représentant la série.",
        noCover: "Aucune couverture",
        chooseCover: "Choisir une image",
        removeCover: "Supprimer l'image",
        coverHint: "PNG, JPG ou WEBP.",
        livePreview: "Aperçu",
        previewName: "Nom de la série",
        saveDraft: "Enregistrer le brouillon",
        createSeries: "Créer la série",
        loading: "Enregistrement...",
        seriesNameRequired: "Entrez d'abord le nom de la série.",
        seriesNameTooLong: "Le nom est trop long.",
        descriptionTooLong: "La description est trop longue.",
        keywordEmpty: "Entrez d'abord un mot-clé.",
        keywordDuplicate: "Ce mot-clé existe déjà.",
        keywordLimit: "Limite de mots-clés atteinte.",
        coverInvalid: "Choisissez une image PNG, JPG ou WEBP.",
        coverTooLarge: "L'image est trop grande. Maximum 5 Mo.",
        savedDraft: "Le brouillon a été enregistré.",
        seriesCreated: "La série a été créée.",
        saveError: "Impossible d'enregistrer la série.",
        createError: "Impossible de créer la série.",
        draftTitle: "Brouillon de série",
        removedCover: "La couverture a été supprimée."

    },


    es: {

        back: "Volver",
        eyebrow: "Nueva serie",
        pageTitle: "Crear una nueva serie",
        pageDescription: "Crea una serie con una identidad y estructura claras.",
        basicInformation: "Información básica",
        basicInformationDescription: "Información que verán los lectores.",
        seriesName: "Nombre de la serie",
        seriesNamePlaceholder: "Escribe el nombre de la serie",
        seriesDescription: "Descripción de la serie",
        seriesDescriptionPlaceholder: "Escribe una breve descripción...",
        organization: "Organización",
        organizationDescription: "Elige cómo se organizarán los libros.",
        sequentialOrder: "Orden secuencial",
        sequentialOrderDescription: "Libro 1, Libro 2, Libro 3...",
        independentOrder: "Orden independiente",
        independentOrderDescription: "Sin orden obligatorio.",
        keywords: "Palabras clave",
        keywordsDescription: "Añade palabras para facilitar la búsqueda.",
        keywordPlaceholder: "Escribe una palabra y pulsa Enter",
        add: "Añadir",
        keywordsHint: "Hasta 15 palabras clave.",
        seriesCover: "Portada",
        seriesCoverDescription: "Añade una imagen para la serie.",
        noCover: "Sin portada",
        chooseCover: "Elegir imagen",
        removeCover: "Eliminar imagen",
        coverHint: "PNG, JPG o WEBP.",
        livePreview: "Vista previa",
        previewName: "Nombre de la serie",
        saveDraft: "Guardar borrador",
        createSeries: "Crear serie",
        loading: "Guardando...",
        seriesNameRequired: "Escribe primero el nombre.",
        seriesNameTooLong: "El nombre es demasiado largo.",
        descriptionTooLong: "La descripción es demasiado larga.",
        keywordEmpty: "Escribe primero una palabra.",
        keywordDuplicate: "Esta palabra ya existe.",
        keywordLimit: "Has alcanzado el límite.",
        coverInvalid: "Elige una imagen PNG, JPG o WEBP.",
        coverTooLarge: "La imagen es demasiado grande. Máximo 5 MB.",
        savedDraft: "Borrador guardado.",
        seriesCreated: "Serie creada correctamente.",
        saveError: "No se pudo guardar la serie.",
        createError: "No se pudo crear la serie.",
        draftTitle: "Borrador de serie",
        removedCover: "Portada eliminada."

    },


    it: {

        back: "Indietro",
        eyebrow: "Nuova serie",
        pageTitle: "Crea una nuova serie",
        pageDescription: "Crea una serie con un'identità e una struttura chiare.",
        basicInformation: "Informazioni di base",
        basicInformationDescription: "Informazioni visibili ai lettori.",
        seriesName: "Nome della serie",
        seriesNamePlaceholder: "Inserisci il nome della serie",
        seriesDescription: "Descrizione della serie",
        seriesDescriptionPlaceholder: "Scrivi una breve descrizione...",
        organization: "Organizzazione",
        organizationDescription: "Scegli l'organizzazione dei libri.",
        sequentialOrder: "Ordine sequenziale",
        sequentialOrderDescription: "Libro 1, Libro 2, Libro 3...",
        independentOrder: "Ordine indipendente",
        independentOrderDescription: "Nessun ordine obbligatorio.",
        keywords: "Parole chiave",
        keywordsDescription: "Aggiungi parole chiave per facilitare la ricerca.",
        keywordPlaceholder: "Inserisci una parola e premi Invio",
        add: "Aggiungi",
        keywordsHint: "Fino a 15 parole chiave.",
        seriesCover: "Copertina",
        seriesCoverDescription: "Aggiungi un'immagine per la serie.",
        noCover: "Nessuna copertina",
        chooseCover: "Scegli immagine",
        removeCover: "Rimuovi immagine",
        coverHint: "PNG, JPG o WEBP.",
        livePreview: "Anteprima",
        previewName: "Nome della serie",
        saveDraft: "Salva bozza",
        createSeries: "Crea serie",
        loading: "Salvataggio...",
        seriesNameRequired: "Inserisci prima il nome.",
        seriesNameTooLong: "Il nome è troppo lungo.",
        descriptionTooLong: "La descrizione è troppo lunga.",
        keywordEmpty: "Inserisci prima una parola.",
        keywordDuplicate: "Questa parola esiste già.",
        keywordLimit: "Limite raggiunto.",
        coverInvalid: "Scegli un'immagine PNG, JPG o WEBP.",
        coverTooLarge: "Immagine troppo grande. Massimo 5 MB.",
        savedDraft: "Bozza salvata.",
        seriesCreated: "Serie creata correttamente.",
        saveError: "Impossibile salvare la serie.",
        createError: "Impossibile creare la serie.",
        draftTitle: "Bozza della serie",
        removedCover: "Copertina rimossa."

    },


    pt: {

        back: "Voltar",
        eyebrow: "Nova série",
        pageTitle: "Criar uma nova série",
        pageDescription: "Crie uma série com identidade e estrutura claras.",
        basicInformation: "Informações básicas",
        basicInformationDescription: "Informações visíveis aos leitores.",
        seriesName: "Nome da série",
        seriesNamePlaceholder: "Digite o nome da série",
        seriesDescription: "Descrição da série",
        seriesDescriptionPlaceholder: "Escreva uma breve descrição...",
        organization: "Organização",
        organizationDescription: "Escolha como os livros serão organizados.",
        sequentialOrder: "Ordem sequencial",
        sequentialOrderDescription: "Livro 1, Livro 2, Livro 3...",
        independentOrder: "Ordem independente",
        independentOrderDescription: "Sem ordem obrigatória.",
        keywords: "Palavras-chave",
        keywordsDescription: "Adicione palavras para facilitar a descoberta.",
        keywordPlaceholder: "Digite uma palavra e pressione Enter",
        add: "Adicionar",
        keywordsHint: "Até 15 palavras-chave.",
        seriesCover: "Capa da série",
        seriesCoverDescription: "Adicione uma imagem para a série.",
        noCover: "Nenhuma capa",
        chooseCover: "Escolher imagem",
        removeCover: "Remover imagem",
        coverHint: "PNG, JPG ou WEBP.",
        livePreview: "Pré-visualização",
        previewName: "Nome da série",
        saveDraft: "Salvar rascunho",
        createSeries: "Criar série",
        loading: "Salvando...",
        seriesNameRequired: "Digite primeiro o nome.",
        seriesNameTooLong: "O nome é muito longo.",
        descriptionTooLong: "A descrição é muito longa.",
        keywordEmpty: "Digite primeiro uma palavra.",
        keywordDuplicate: "Esta palavra já foi adicionada.",
        keywordLimit: "Limite atingido.",
        coverInvalid: "Escolha uma imagem PNG, JPG ou WEBP.",
        coverTooLarge: "A imagem é muito grande. Máximo 5 MB.",
        savedDraft: "Rascunho salvo.",
        seriesCreated: "Série criada com sucesso.",
        saveError: "Não foi possível salvar a série.",
        createError: "Não foi possível criar a série.",
        draftTitle: "Rascunho da série",
        removedCover: "Capa removida."

    },


    tr: {

        back: "Geri",
        eyebrow: "Yeni Seri",
        pageTitle: "Yeni Seri Oluştur",
        pageDescription: "Kitaplarınızı net bir kimlik ve yapı altında birleştirin.",
        basicInformation: "Temel Bilgiler",
        basicInformationDescription: "Okuyucuların göreceği bilgiler.",
        seriesName: "Seri Adı",
        seriesNamePlaceholder: "Seri adını girin",
        seriesDescription: "Seri Açıklaması",
        seriesDescriptionPlaceholder: "Kısa bir açıklama yazın...",
        organization: "Seri Düzeni",
        organizationDescription: "Kitapların nasıl sıralanacağını seçin.",
        sequentialOrder: "Sıralı Düzen",
        sequentialOrderDescription: "Kitap 1, Kitap 2, Kitap 3...",
        independentOrder: "Bağımsız Düzen",
        independentOrderDescription: "Zorunlu bir sıra yok.",
        keywords: "Anahtar Kelimeler",
        keywordsDescription: "Seriyi kategorize etmek için kelimeler ekleyin.",
        keywordPlaceholder: "Kelime yazın ve Enter'a basın",
        add: "Ekle",
        keywordsHint: "En fazla 15 anahtar kelime.",
        seriesCover: "Seri Kapağı",
        seriesCoverDescription: "Seriyi temsil eden bir görsel ekleyin.",
        noCover: "Kapak eklenmedi",
        chooseCover: "Görsel Seç",
        removeCover: "Görseli Kaldır",
        coverHint: "PNG, JPG veya WEBP.",
        livePreview: "Önizleme",
        previewName: "Seri Adı",
        saveDraft: "Taslak Kaydet",
        createSeries: "Seri Oluştur",
        loading: "Kaydediliyor...",
        seriesNameRequired: "Önce seri adını girin.",
        seriesNameTooLong: "Seri adı çok uzun.",
        descriptionTooLong: "Açıklama çok uzun.",
        keywordEmpty: "Önce bir kelime girin.",
        keywordDuplicate: "Bu kelime zaten eklenmiş.",
        keywordLimit: "Kelime sınırına ulaştınız.",
        coverInvalid: "PNG, JPG veya WEBP seçin.",
        coverTooLarge: "Görsel çok büyük. Maksimum 5 MB.",
        savedDraft: "Taslak kaydedildi.",
        seriesCreated: "Seri başarıyla oluşturuldu.",
        saveError: "Seri kaydedilemedi.",
        createError: "Seri oluşturulamadı.",
        draftTitle: "Seri Taslağı",
        removedCover: "Kapak kaldırıldı."

    },


    ru: {

        back: "Назад",
        eyebrow: "Новая серия",
        pageTitle: "Создать новую серию",
        pageDescription: "Создайте серию с понятной структурой и общей идентичностью.",
        basicInformation: "Основная информация",
        basicInformationDescription: "Информация, которую увидят читатели.",
        seriesName: "Название серии",
        seriesNamePlaceholder: "Введите название серии",
        seriesDescription: "Описание серии",
        seriesDescriptionPlaceholder: "Напишите краткое описание...",
        organization: "Структура серии",
        organizationDescription: "Выберите порядок книг.",
        sequentialOrder: "Последовательный порядок",
        sequentialOrderDescription: "Книга 1, Книга 2, Книга 3...",
        independentOrder: "Независимый порядок",
        independentOrderDescription: "Обязательный порядок отсутствует.",
        keywords: "Ключевые слова",
        keywordsDescription: "Добавьте слова для категоризации.",
        keywordPlaceholder: "Введите слово и нажмите Enter",
        add: "Добавить",
        keywordsHint: "До 15 ключевых слов.",
        seriesCover: "Обложка серии",
        seriesCoverDescription: "Добавьте изображение серии.",
        noCover: "Обложка не добавлена",
        chooseCover: "Выбрать изображение",
        removeCover: "Удалить изображение",
        coverHint: "PNG, JPG или WEBP.",
        livePreview: "Предпросмотр",
        previewName: "Название серии",
        saveDraft: "Сохранить черновик",
        createSeries: "Создать серию",
        loading: "Сохранение...",
        seriesNameRequired: "Сначала введите название.",
        seriesNameTooLong: "Название слишком длинное.",
        descriptionTooLong: "Описание слишком длинное.",
        keywordEmpty: "Сначала введите слово.",
        keywordDuplicate: "Это слово уже добавлено.",
        keywordLimit: "Достигнут лимит.",
        coverInvalid: "Выберите PNG, JPG или WEBP.",
        coverTooLarge: "Изображение слишком большое. Максимум 5 МБ.",
        savedDraft: "Черновик сохранён.",
        seriesCreated: "Серия успешно создана.",
        saveError: "Не удалось сохранить серию.",
        createError: "Не удалось создать серию.",
        draftTitle: "Черновик серии",
        removedCover: "Обложка удалена."

    },


    zh: {

        back: "返回",
        eyebrow: "新系列",
        pageTitle: "创建新系列",
        pageDescription: "创建一个具有清晰身份和结构的系列。",
        basicInformation: "基本信息",
        basicInformationDescription: "读者将看到的系列信息。",
        seriesName: "系列名称",
        seriesNamePlaceholder: "输入系列名称",
        seriesDescription: "系列简介",
        seriesDescriptionPlaceholder: "写一段简短的系列介绍...",
        organization: "系列结构",
        organizationDescription: "选择书籍的排列方式。",
        sequentialOrder: "顺序排列",
        sequentialOrderDescription: "第1本、第2本、第3本……",
        independentOrder: "独立排列",
        independentOrderDescription: "书籍无需固定顺序。",
        keywords: "关键词",
        keywordsDescription: "添加关键词帮助分类和发现。",
        keywordPlaceholder: "输入关键词并按 Enter",
        add: "添加",
        keywordsHint: "最多15个关键词。",
        seriesCover: "系列封面",
        seriesCoverDescription: "添加代表系列的图片。",
        noCover: "未添加封面",
        chooseCover: "选择图片",
        removeCover: "删除图片",
        coverHint: "PNG、JPG 或 WEBP。",
        livePreview: "预览",
        previewName: "系列名称",
        saveDraft: "保存草稿",
        createSeries: "创建系列",
        loading: "正在保存...",
        seriesNameRequired: "请先输入系列名称。",
        seriesNameTooLong: "系列名称过长。",
        descriptionTooLong: "描述过长。",
        keywordEmpty: "请先输入关键词。",
        keywordDuplicate: "该关键词已存在。",
        keywordLimit: "已达到关键词上限。",
        coverInvalid: "请选择 PNG、JPG 或 WEBP 图片。",
        coverTooLarge: "图片太大，最大 5MB。",
        savedDraft: "草稿已保存。",
        seriesCreated: "系列创建成功。",
        saveError: "无法保存系列。",
        createError: "无法创建系列。",
        draftTitle: "系列草稿",
        removedCover: "封面已删除。"

    },


    ja: {

        back: "戻る",
        eyebrow: "新しいシリーズ",
        pageTitle: "新しいシリーズを作成",
        pageDescription: "明確なアイデンティティと構成を持つシリーズを作成します。",
        basicInformation: "基本情報",
        basicInformationDescription: "読者に表示されるシリーズ情報です。",
        seriesName: "シリーズ名",
        seriesNamePlaceholder: "シリーズ名を入力",
        seriesDescription: "シリーズ説明",
        seriesDescriptionPlaceholder: "シリーズの簡単な説明を入力...",
        organization: "シリーズ構成",
        organizationDescription: "本の並び方を選択します。",
        sequentialOrder: "連続順",
        sequentialOrderDescription: "第1巻、第2巻、第3巻...",
        independentOrder: "独立順",
        independentOrderDescription: "固定された順序はありません。",
        keywords: "キーワード",
        keywordsDescription: "分類や検索のためのキーワードを追加します。",
        keywordPlaceholder: "キーワードを入力してEnter",
        add: "追加",
        keywordsHint: "最大15個。",
        seriesCover: "シリーズカバー",
        seriesCoverDescription: "シリーズを表す画像を追加します。",
        noCover: "カバーなし",
        chooseCover: "画像を選択",
        removeCover: "画像を削除",
        coverHint: "PNG、JPG、WEBP。",
        livePreview: "プレビュー",
        previewName: "シリーズ名",
        saveDraft: "下書きを保存",
        createSeries: "シリーズを作成",
        loading: "保存中...",
        seriesNameRequired: "最初にシリーズ名を入力してください。",
        seriesNameTooLong: "シリーズ名が長すぎます。",
        descriptionTooLong: "説明が長すぎます。",
        keywordEmpty: "最初にキーワードを入力してください。",
        keywordDuplicate: "このキーワードは既に追加されています。",
        keywordLimit: "キーワード上限に達しました。",
        coverInvalid: "PNG、JPG、WEBPを選択してください。",
        coverTooLarge: "画像が大きすぎます。最大5MBです。",
        savedDraft: "下書きを保存しました。",
        seriesCreated: "シリーズを作成しました。",
        saveError: "シリーズを保存できませんでした。",
        createError: "シリーズを作成できませんでした。",
        draftTitle: "シリーズ下書き",
        removedCover: "カバーを削除しました。"

    },


    ko: {

        back: "뒤로",
        eyebrow: "새 시리즈",
        pageTitle: "새 시리즈 만들기",
        pageDescription: "명확한 정체성과 구조를 가진 시리즈를 만드세요.",
        basicInformation: "기본 정보",
        basicInformationDescription: "독자에게 표시되는 시리즈 정보입니다.",
        seriesName: "시리즈 이름",
        seriesNamePlaceholder: "시리즈 이름 입력",
        seriesDescription: "시리즈 설명",
        seriesDescriptionPlaceholder: "간단한 시리즈 설명을 입력하세요...",
        organization: "시리즈 구성",
        organizationDescription: "책의 정렬 방식을 선택하세요.",
        sequentialOrder: "순차 정렬",
        sequentialOrderDescription: "책 1, 책 2, 책 3...",
        independentOrder: "독립 정렬",
        independentOrderDescription: "필수 순서가 없습니다.",
        keywords: "키워드",
        keywordsDescription: "분류와 검색을 위한 키워드를 추가하세요.",
        keywordPlaceholder: "키워드를 입력하고 Enter",
        add: "추가",
        keywordsHint: "최대 15개.",
        seriesCover: "시리즈 표지",
        seriesCoverDescription: "시리즈를 나타내는 이미지를 추가하세요.",
        noCover: "표지가 없습니다",
        chooseCover: "이미지 선택",
        removeCover: "이미지 제거",
        coverHint: "PNG, JPG 또는 WEBP.",
        livePreview: "미리보기",
        previewName: "시리즈 이름",
        saveDraft: "초안 저장",
        createSeries: "시리즈 만들기",
        loading: "저장 중...",
        seriesNameRequired: "먼저 시리즈 이름을 입력하세요.",
        seriesNameTooLong: "시리즈 이름이 너무 깁니다.",
        descriptionTooLong: "설명이 너무 깁니다.",
        keywordEmpty: "먼저 키워드를 입력하세요.",
        keywordDuplicate: "이미 추가된 키워드입니다.",
        keywordLimit: "키워드 한도에 도달했습니다.",
        coverInvalid: "PNG, JPG 또는 WEBP를 선택하세요.",
        coverTooLarge: "이미지가 너무 큽니다. 최대 5MB입니다.",
        savedDraft: "초안이 저장되었습니다.",
        seriesCreated: "시리즈가 생성되었습니다.",
        saveError: "시리즈를 저장할 수 없습니다.",
        createError: "시리즈를 만들 수 없습니다.",
        draftTitle: "시리즈 초안",
        removedCover: "표지가 제거되었습니다."

    },


    hi: {

        back: "वापस",
        eyebrow: "नई श्रृंखला",
        pageTitle: "नई श्रृंखला बनाएँ",
        pageDescription: "स्पष्ट पहचान और संरचना वाली श्रृंखला बनाएँ।",
        basicInformation: "मूल जानकारी",
        basicInformationDescription: "पाठकों को दिखाई देने वाली जानकारी।",
        seriesName: "श्रृंखला का नाम",
        seriesNamePlaceholder: "श्रृंखला का नाम दर्ज करें",
        seriesDescription: "श्रृंखला का विवरण",
        seriesDescriptionPlaceholder: "संक्षिप्त विवरण लिखें...",
        organization: "श्रृंखला संरचना",
        organizationDescription: "पुस्तकों का क्रम चुनें।",
        sequentialOrder: "क्रमिक क्रम",
        sequentialOrderDescription: "पुस्तक 1, पुस्तक 2, पुस्तक 3...",
        independentOrder: "स्वतंत्र क्रम",
        independentOrderDescription: "कोई अनिवार्य क्रम नहीं।",
        keywords: "कीवर्ड",
        keywordsDescription: "वर्गीकरण और खोज के लिए कीवर्ड जोड़ें।",
        keywordPlaceholder: "कीवर्ड लिखें और Enter दबाएँ",
        add: "जोड़ें",
        keywordsHint: "अधिकतम 15 कीवर्ड।",
        seriesCover: "श्रृंखला कवर",
        seriesCoverDescription: "श्रृंखला का प्रतिनिधित्व करने वाली छवि जोड़ें।",
        noCover: "कोई कवर नहीं",
        chooseCover: "छवि चुनें",
        removeCover: "छवि हटाएँ",
        coverHint: "PNG, JPG या WEBP।",
        livePreview: "पूर्वावलोकन",
        previewName: "श्रृंखला का नाम",
        saveDraft: "ड्राफ्ट सहेजें",
        createSeries: "श्रृंखला बनाएँ",
        loading: "सहेजा जा रहा है...",
        seriesNameRequired: "पहले श्रृंखला का नाम दर्ज करें।",
        seriesNameTooLong: "नाम बहुत लंबा है।",
        descriptionTooLong: "विवरण बहुत लंबा है।",
        keywordEmpty: "पहले कीवर्ड दर्ज करें।",
        keywordDuplicate: "यह कीवर्ड पहले से मौजूद है।",
        keywordLimit: "कीवर्ड सीमा पूरी हो गई है।",
        coverInvalid: "PNG, JPG या WEBP छवि चुनें।",
        coverTooLarge: "छवि बहुत बड़ी है। अधिकतम 5MB।",
        savedDraft: "ड्राफ्ट सहेजा गया।",
        seriesCreated: "श्रृंखला सफलतापूर्वक बनाई गई।",
        saveError: "श्रृंखला सहेजी नहीं जा सकी।",
        createError: "श्रृंखला बनाई नहीं जा सकी।",
        draftTitle: "श्रृंखला ड्राफ्ट",
        removedCover: "कवर हटा दिया गया।"

    }

};


/* =========================================================
   STATE
   ========================================================= */

const state = {

    interfaceLanguage: "ar",

    seriesName: "",

    description: "",

    ordering: "sequential",

    keywords: [],

    cover: null,

    coverDataURL: null,

    saving: false

};


/* =========================================================
   DOM
   ========================================================= */

const DOM = {};


function cacheDOM() {

    DOM.html =
        document.documentElement;

    DOM.form =
        document.getElementById(
            "createSeriesForm"
        );

    DOM.backButton =
        document.getElementById(
            "backButton"
        );

    DOM.languageButton =
        document.getElementById(
            "interfaceLanguageButton"
        );

    DOM.languageSymbol =
        document.getElementById(
            "interfaceLanguageSymbol"
        );

    DOM.languageName =
        document.getElementById(
            "interfaceLanguageName"
        );

    DOM.languageMenu =
        document.getElementById(
            "interfaceLanguageMenu"
        );

    DOM.seriesName =
        document.getElementById(
            "seriesName"
        );

    DOM.seriesNameCount =
        document.getElementById(
            "seriesNameCount"
        );

    DOM.seriesNameError =
        document.getElementById(
            "seriesNameError"
        );

    DOM.description =
        document.getElementById(
            "seriesDescription"
        );

    DOM.descriptionCount =
        document.getElementById(
            "seriesDescriptionCount"
        );

    DOM.descriptionError =
        document.getElementById(
            "seriesDescriptionError"
        );

    DOM.keywordInput =
        document.getElementById(
            "keywordInput"
        );

    DOM.addKeywordButton =
        document.getElementById(
            "addKeywordButton"
        );

    DOM.keywordsList =
        document.getElementById(
            "keywordsList"
        );

    DOM.coverInput =
        document.getElementById(
            "coverInput"
        );

    DOM.coverImage =
        document.getElementById(
            "coverImage"
        );

    DOM.coverPlaceholder =
        document.getElementById(
            "coverPlaceholder"
        );

    DOM.removeCoverButton =
        document.getElementById(
            "removeCoverButton"
        );

    DOM.coverError =
        document.getElementById(
            "coverError"
        );

    DOM.previewCoverImage =
        document.getElementById(
            "previewCoverImage"
        );

    DOM.previewCoverPlaceholder =
        document.getElementById(
            "previewCoverPlaceholder"
        );

    DOM.previewSeriesName =
        document.getElementById(
            "previewSeriesName"
        );

    DOM.previewSeriesDescription =
        document.getElementById(
            "previewSeriesDescription"
        );

    DOM.previewKeywords =
        document.getElementById(
            "previewKeywords"
        );

    DOM.saveDraftButton =
        document.getElementById(
            "saveDraftButton"
        );

    DOM.createButton =
        document.getElementById(
            "createButton"
        );

    DOM.loadingOverlay =
        document.getElementById(
            "loadingOverlay"
        );

    DOM.loadingText =
        document.getElementById(
            "loadingText"
        );

    DOM.toast =
        document.getElementById(
            "toast"
        );
}


/* =========================================================
   STORAGE
   ========================================================= */

function readJSON(key, fallback = null) {

    try {

        const value =
            localStorage.getItem(key);

        if (!value) {
            return fallback;
        }

        return JSON.parse(value);

    } catch {

        return fallback;

    }

}


function writeJSON(key, value) {

    try {

        localStorage.setItem(
            key,
            JSON.stringify(value)
        );

        return true;

    } catch {

        return false;

    }

}


/* =========================================================
   TRANSLATION
   ========================================================= */

function t(key) {

    const languagePack =
        UI_TRANSLATIONS[state.interfaceLanguage];

    if (
        languagePack &&
        typeof languagePack[key] !== "undefined"
    ) {
        return languagePack[key];
    }

    return (
        UI_TRANSLATIONS.en[key] ||
        key
    );

}


function applyTranslations() {

    const language =
        INTERFACE_LANGUAGES[
            state.interfaceLanguage
        ] ||
        INTERFACE_LANGUAGES.ar;

    DOM.html.lang =
        state.interfaceLanguage;

    DOM.html.dir =
        language.direction;


    document
        .querySelectorAll("[data-i18n]")
        .forEach(element => {

            const key =
                element.dataset.i18n;

            element.textContent =
                t(key);

        });


    document
        .querySelectorAll("[data-i18n-placeholder]")
        .forEach(element => {

            const key =
                element.dataset.i18nPlaceholder;

            element.placeholder =
                t(key);

        });


    DOM.languageSymbol.textContent =
        language.symbol;

    DOM.languageName.textContent =
        language.nativeName;

    DOM.loadingText.textContent =
        t("loading");


    updateCharacterCounters();

    updatePreview();

}


/* =========================================================
   LANGUAGE MENU
   ========================================================= */

function renderLanguageMenu() {

    DOM.languageMenu.innerHTML = "";

    Object.entries(
        INTERFACE_LANGUAGES
    ).forEach(([code, language]) => {

        const button =
            document.createElement("button");

        button.type = "button";

        button.className =
            "language-option";

        if (
            code ===
            state.interfaceLanguage
        ) {
            button.classList.add("active");
        }

        button.innerHTML = `
            <span class="language-option-symbol">
                ${escapeHTML(language.symbol)}
            </span>

            <span>
                ${escapeHTML(language.nativeName)}
            </span>

            ${
                code === state.interfaceLanguage
                    ? `<span class="language-option-check">✓</span>`
                    : ""
            }
        `;

        button.addEventListener(
            "click",
            () => {

                setInterfaceLanguage(code);

                closeLanguageMenu();

            }
        );

        DOM.languageMenu.appendChild(
            button
        );

    });

}


function openLanguageMenu() {

    DOM.languageMenu.hidden = false;

    DOM.languageButton
        .setAttribute(
            "aria-expanded",
            "true"
        );

}


function closeLanguageMenu() {

    DOM.languageMenu.hidden = true;

    DOM.languageButton
        .setAttribute(
            "aria-expanded",
            "false"
        );

}


function toggleLanguageMenu() {

    if (DOM.languageMenu.hidden) {
        openLanguageMenu();
    } else {
        closeLanguageMenu();
    }

}


function setInterfaceLanguage(code) {

    if (
        !INTERFACE_LANGUAGES[code]
    ) {
        return;
    }

    state.interfaceLanguage =
        code;

    localStorage.setItem(
        "sfvx_interface_language",
        code
    );

    renderLanguageMenu();

    applyTranslations();

    saveState({
        silent: true
    });

}


/* =========================================================
   LOAD INTERFACE LANGUAGE
   ========================================================= */

function restoreInterfaceLanguage() {

    const stored =
        localStorage.getItem(
            "sfvx_interface_language"
        );

    if (
        stored &&
        INTERFACE_LANGUAGES[stored]
    ) {

        state.interfaceLanguage =
            stored;

        return;

    }


    const storyData =
        readJSON(
            CREATE_CONFIG.STORAGE_STORY,
            {}
        );

    if (
        storyData &&
        storyData.interfaceLanguage &&
        INTERFACE_LANGUAGES[
            storyData.interfaceLanguage
        ]
    ) {

        state.interfaceLanguage =
            storyData.interfaceLanguage;

    }

}


/* =========================================================
   FORM STATE
   ========================================================= */

function collectFormState() {

    state.seriesName =
        DOM.seriesName.value.trim();

    state.description =
        DOM.description.value.trim();

    const selectedOrdering =
        document.querySelector(
            'input[name="ordering"]:checked'
        );

    state.ordering =
        selectedOrdering
            ? selectedOrdering.value
            : "sequential";

}


function getSerializableState() {

    return {

        version: 1,

        type: "series",

        status: "draft",

        name: state.seriesName,

        description: state.description,

        ordering: state.ordering,

        keywords: [
            ...state.keywords
        ],

        cover: state.cover
            ? {
                name: state.cover.name,
                type: state.cover.type,
                size: state.cover.size
            }
            : null,

        coverDataURL:
            state.coverDataURL,

        updatedAt:
            new Date().toISOString()

    };

}


/* =========================================================
   RESTORE DRAFT
   ========================================================= */

function restoreState() {

    const stored =
        readJSON(
            CREATE_CONFIG.STORAGE_SERIES,
            null
        );

    if (
        !stored ||
        stored.type !== "series"
    ) {
        return;
    }


    state.seriesName =
        typeof stored.name === "string"
            ? stored.name
            : "";

    state.description =
        typeof stored.description === "string"
            ? stored.description
            : "";

    state.ordering =
        stored.ordering === "independent"
            ? "independent"
            : "sequential";

    state.keywords =
        Array.isArray(stored.keywords)
            ? stored.keywords.slice(
                0,
                CREATE_CONFIG.MAX_KEYWORDS
            )
            : [];

    state.coverDataURL =
        typeof stored.coverDataURL === "string"
            ? stored.coverDataURL
            : null;


    DOM.seriesName.value =
        state.seriesName;

    DOM.description.value =
        state.description;


    const orderingInput =
        document.querySelector(
            `input[name="ordering"][value="${state.ordering}"]`
        );

    if (orderingInput) {
        orderingInput.checked = true;
    }


    renderKeywords();

    updateCoverUI();

    updateCharacterCounters();

    updatePreview();

}


/* =========================================================
   SAVE STATE
   ========================================================= */

function saveState(options = {}) {

    collectFormState();


    const seriesState =
        getSerializableState();


    const saved =
        writeJSON(
            CREATE_CONFIG.STORAGE_SERIES,
            seriesState
        );


    /*
     * IMPORTANT:
     * Merge story data.
     * Never overwrite previous steps.
     */

    const storyData =
        readJSON(
            CREATE_CONFIG.STORAGE_STORY,
            {}
        ) || {};


    storyData.series = {
        name: state.seriesName,

        description: state.description,

        ordering: state.ordering,

        keywords: [
            ...state.keywords
        ],

        coverDataURL:
            state.coverDataURL,

        status: "draft",

        updatedAt:
            new Date().toISOString()
    };


    storyData.interfaceLanguage =
        state.interfaceLanguage;


    storyData.updatedAt =
        new Date().toISOString();


    writeJSON(
        CREATE_CONFIG.STORAGE_STORY,
        storyData
    );


    if (
        saved &&
        !options.silent
    ) {

        showToast(
            t("savedDraft")
        );

    }


    return saved;

}


/* =========================================================
   VALIDATION
   ========================================================= */

function clearErrors() {

    DOM.seriesNameError.hidden = true;

    DOM.descriptionError.hidden = true;

    DOM.coverError.hidden = true;

    DOM.seriesName.classList.remove(
        "field-invalid"
    );

    DOM.description.classList.remove(
        "field-invalid"
    );

}


function validateForm() {

    clearErrors();

    let valid = true;


    const name =
        DOM.seriesName.value.trim();


    if (!name) {

        DOM.seriesNameError.textContent =
            t("seriesNameRequired");

        DOM.seriesNameError.hidden =
            false;

        DOM.seriesName.classList.add(
            "field-invalid"
        );

        valid = false;

    }


    if (
        name.length >
        CREATE_CONFIG.MAX_NAME_LENGTH
    ) {

        DOM.seriesNameError.textContent =
            t("seriesNameTooLong");

        DOM.seriesNameError.hidden =
            false;

        DOM.seriesName.classList.add(
            "field-invalid"
        );

        valid = false;

    }


    const description =
        DOM.description.value.trim();


    if (
        description.length >
        CREATE_CONFIG.MAX_DESCRIPTION_LENGTH
    ) {

        DOM.descriptionError.textContent =
            t("descriptionTooLong");

        DOM.descriptionError.hidden =
            false;

        DOM.description.classList.add(
            "field-invalid"
        );

        valid = false;

    }


    return valid;

}


/* =========================================================
   CHARACTER COUNTERS
   ========================================================= */

function updateCharacterCounters() {

    if (!DOM.seriesName) {
        return;
    }

    DOM.seriesNameCount.textContent =
        `${DOM.seriesName.value.length} / ${CREATE_CONFIG.MAX_NAME_LENGTH}`;


    DOM.descriptionCount.textContent =
        `${DOM.description.value.length} / ${CREATE_CONFIG.MAX_DESCRIPTION_LENGTH}`;

}


/* =========================================================
   KEYWORDS
   ========================================================= */

function normalizeKeyword(value) {

    return value
        .trim()
        .replace(/\s+/g, " ");

}


function addKeyword() {

    const value =
        normalizeKeyword(
            DOM.keywordInput.value
        );


    if (!value) {

        showToast(
            t("keywordEmpty"),
            "error"
        );

        return;

    }


    if (
        state.keywords.some(
            keyword =>
                keyword.toLocaleLowerCase() ===
                value.toLocaleLowerCase()
        )
    ) {

        showToast(
            t("keywordDuplicate"),
            "error"
        );

        return;

    }


    if (
        state.keywords.length >=
        CREATE_CONFIG.MAX_KEYWORDS
    ) {

        showToast(
            t("keywordLimit"),
            "error"
        );

        return;

    }


    state.keywords.push(
        value
    );

    DOM.keywordInput.value = "";

    renderKeywords();

    updatePreview();

    saveState({
        silent: true
    });

}


function removeKeyword(index) {

    if (
        index < 0 ||
        index >= state.keywords.length
    ) {
        return;
    }

    state.keywords.splice(
        index,
        1
    );

    renderKeywords();

    updatePreview();

    saveState({
        silent: true
    });

}


function renderKeywords() {

    DOM.keywordsList.innerHTML = "";


    state.keywords.forEach(
        (keyword, index) => {

            const chip =
                document.createElement(
                    "span"
                );

            chip.className =
                "keyword-chip";


            const text =
                document.createElement(
                    "span"
                );

            text.textContent =
                keyword;


            const remove =
                document.createElement(
                    "button"
                );

            remove.type = "button";

            remove.className =
                "remove-keyword";

            remove.setAttribute(
                "aria-label",
                t("removeCover")
            );

            remove.textContent =
                "×";


            remove.addEventListener(
                "click",
                () => removeKeyword(index)
            );


            chip.appendChild(text);

            chip.appendChild(remove);

            DOM.keywordsList.appendChild(
                chip
            );

        }
    );

}


/* =========================================================
   COVER
   ========================================================= */

function handleCoverSelection(event) {

    const file =
        event.target.files &&
        event.target.files[0];


    if (!file) {
        return;
    }


    const allowedTypes = [
        "image/jpeg",
        "image/png",
        "image/webp"
    ];


    if (
        !allowedTypes.includes(
            file.type
        )
    ) {

        showToast(
            t("coverInvalid"),
            "error"
        );

        DOM.coverInput.value = "";

        return;

    }


    if (
        file.size >
        5 * 1024 * 1024
    ) {

        showToast(
            t("coverTooLarge"),
            "error"
        );

        DOM.coverInput.value = "";

        return;

    }


    state.cover =
        file;


    const reader =
        new FileReader();


    reader.onload = () => {

        state.coverDataURL =
            reader.result;

        updateCoverUI();

        updatePreview();

        saveState({
            silent: true
        });

    };


    reader.readAsDataURL(
        file
    );

}


function removeCover() {

    state.cover = null;

    state.coverDataURL = null;

    DOM.coverInput.value = "";

    updateCoverUI();

    updatePreview();

    saveState({
        silent: true
    });

    showToast(
        t("removedCover")
    );

}


function updateCoverUI() {

    if (
        state.coverDataURL
    ) {

        DOM.coverImage.src =
            state.coverDataURL;

        DOM.coverImage.hidden =
            false;

        DOM.coverPlaceholder.hidden =
            true;

        DOM.removeCoverButton.hidden =
            false;

        return;

    }


    DOM.coverImage.removeAttribute(
        "src"
    );

    DOM.coverImage.hidden =
        true;

    DOM.coverPlaceholder.hidden =
        false;

    DOM.removeCoverButton.hidden =
        true;

}


/* =========================================================
   PREVIEW
   ========================================================= */

function updatePreview() {

    const name =
        DOM.seriesName.value.trim();


    const description =
        DOM.description.value.trim();


    DOM.previewSeriesName.textContent =
        name ||
        t("previewName");


    DOM.previewSeriesDescription.textContent =
        description ||
        "—";


    DOM.previewKeywords.innerHTML =
        "";


    state.keywords
        .slice(0, 8)
        .forEach(keyword => {

            const element =
                document.createElement(
                    "span"
                );

            element.className =
                "preview-keyword";

            element.textContent =
                keyword;

            DOM.previewKeywords.appendChild(
                element
            );

        });


    if (
        state.coverDataURL
    ) {

        DOM.previewCoverImage.src =
            state.coverDataURL;

        DOM.previewCoverImage.hidden =
            false;

        DOM.previewCoverPlaceholder.hidden =
            true;

    } else {

        DOM.previewCoverImage.removeAttribute(
            "src"
        );

        DOM.previewCoverImage.hidden =
            true;

        DOM.previewCoverPlaceholder.hidden =
            false;

    }

}


/* =========================================================
   LOADING
   ========================================================= */

function setLoading(
    active,
    message = null
) {

    state.saving =
        active;


    DOM.loadingOverlay.hidden =
        !active;


    DOM.loadingOverlay.setAttribute(
        "aria-hidden",
        String(!active)
    );


    DOM.createButton.disabled =
        active;

    DOM.saveDraftButton.disabled =
        active;


    if (message) {

        DOM.loadingText.textContent =
            message;

    } else {

        DOM.loadingText.textContent =
            t("loading");

    }

}


/* =========================================================
   TOAST
   ========================================================= */

let toastTimer = null;


function showToast(
    message,
    type = "success"
) {

    DOM.toast.textContent =
        message;

    DOM.toast.hidden =
        false;


    if (type === "error") {

        DOM.toast.style.borderColor =
            "rgba(255, 60, 108, 0.35)";

    } else {

        DOM.toast.style.borderColor =
            "rgba(0, 245, 255, 0.22)";

    }


    clearTimeout(
        toastTimer
    );


    toastTimer =
        setTimeout(
            () => {

                DOM.toast.hidden =
                    true;

            },
            3200
        );

}


/* =========================================================
   CREATE SERIES PROVIDER
   ========================================================= */

/*
 * Backend/API integration point.
 *
 * No fake series is created here.
 *
 * Your real backend can provide:
 *
 * window.SFVXSeriesProvider.createSeries
 *
 */

const SeriesCreator = {

    async createSeries(payload) {

        if (
            window.SFVXSeriesProvider &&
            typeof
                window.SFVXSeriesProvider.createSeries ===
                "function"
        ) {

            return await
                window.SFVXSeriesProvider.createSeries(
                    payload
                );

        }


        /*
         * Until the real backend/provider exists,
         * create a local persistent series object.
         *
         * This is NOT fake/mock series data.
         * It is the actual user's submitted form data.
         */

        const id =
            "series_" +
            Date.now().toString(36) +
            "_" +
            Math.random()
                .toString(36)
                .slice(2, 8);


        return {

            id,

            name:
                payload.name,

            description:
                payload.description,

            ordering:
                payload.ordering,

            keywords:
                [...payload.keywords],

            coverDataURL:
                payload.coverDataURL,

            booksCount: 0,

            books: [],

            createdAt:
                new Date().toISOString(),

            updatedAt:
                new Date().toISOString()

        };

    }

};


/* =========================================================
   STORE CREATED SERIES LOCALLY
   ========================================================= */

function storeCreatedSeries(
    createdSeries
) {

    const existing =
        readJSON(
            "sfvx_user_series",
            []
        );


    const series =
        Array.isArray(existing)
            ? existing
            : [];


    const index =
        series.findIndex(
            item =>
                item.id ===
                createdSeries.id
        );


    if (index >= 0) {

        series[index] =
            createdSeries;

    } else {

        series.unshift(
            createdSeries
        );

    }


    writeJSON(
        "sfvx_user_series",
        series
    );

}


/* =========================================================
   CREATE
   ========================================================= */

async function createSeries() {

    if (
        state.saving
    ) {
        return;
    }


    if (
        !validateForm()
    ) {

        DOM.seriesName.focus();

        return;

    }


    collectFormState();


    const payload = {

        type: "series",

        name:
            state.seriesName,

        description:
            state.description,

        ordering:
            state.ordering,

        keywords:
            [...state.keywords],

        coverDataURL:
            state.coverDataURL,

        interfaceLanguage:
            state.interfaceLanguage

    };


    setLoading(
        true
    );


    try {

        const result =
            await SeriesCreator.createSeries(
                payload
            );


        if (
            !result ||
            !result.id
        ) {

            throw new Error(
                "INVALID_CREATE_RESULT"
            );

        }


        storeCreatedSeries(
            result
        );


        const storyData =
            readJSON(
                CREATE_CONFIG.STORAGE_STORY,
                {}
            ) || {};


        storyData.series = {

            id:
                result.id,

            name:
                result.name,

            description:
                result.description,

            ordering:
                result.ordering,

            keywords:
                Array.isArray(
                    result.keywords
                )
                    ? result.keywords
                    : [],

            coverDataURL:
                result.coverDataURL ||
                null,

            status:
                "created",

            createdAt:
                result.createdAt ||
                new Date().toISOString(),

            updatedAt:
                new Date().toISOString()

        };


        storyData.interfaceLanguage =
            state.interfaceLanguage;


        storyData.updatedAt =
            new Date().toISOString();


        writeJSON(
            CREATE_CONFIG.STORAGE_STORY,
            storyData
        );


        localStorage.removeItem(
            CREATE_CONFIG.STORAGE_SERIES
        );


        showToast(
            t("seriesCreated")
        );


        setTimeout(
            () => {

                window.location.href =
                    CREATE_CONFIG.SERIES_STEP;

            },
            650
        );


    } catch (error) {

        console.error(
            "SFVX create series error:",
            error
        );


        showToast(
            t("createError"),
            "error"
        );

    } finally {

        setLoading(
            false
        );

    }

}


/* =========================================================
   SAVE DRAFT
   ========================================================= */

function handleSaveDraft() {

    if (
        state.saving
    ) {
        return;
    }


    collectFormState();

    saveState();

}


/* =========================================================
   BACK
   ========================================================= */

function handleBack() {

    if (
        state.saving
    ) {
        return;
    }


    saveState({
        silent: true
    });


    window.location.href =
        CREATE_CONFIG.SERIES_STEP;

}


/* =========================================================
   ESCAPE HTML
   ========================================================= */

function escapeHTML(value) {

    return String(value)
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

    DOM.languageButton
        .addEventListener(
            "click",
            toggleLanguageMenu
        );


    DOM.backButton
        .addEventListener(
            "click",
            handleBack
        );


    DOM.form
        .addEventListener(
            "submit",
            event => {

                event.preventDefault();

                createSeries();

            }
        );


    DOM.saveDraftButton
        .addEventListener(
            "click",
            handleSaveDraft
        );


    DOM.seriesName
        .addEventListener(
            "input",
            () => {

                updateCharacterCounters();

                updatePreview();

            }
        );


    DOM.description
        .addEventListener(
            "input",
            () => {

                updateCharacterCounters();

                updatePreview();

            }
        );


    DOM.addKeywordButton
        .addEventListener(
            "click",
            addKeyword
        );


    DOM.keywordInput
        .addEventListener(
            "keydown",
            event => {

                if (
                    event.key === "Enter"
                ) {

                    event.preventDefault();

                    addKeyword();

                }

            }
        );


    DOM.coverInput
        .addEventListener(
            "change",
            handleCoverSelection
        );


    DOM.removeCoverButton
        .addEventListener(
            "click",
            removeCover
        );


    document.addEventListener(
        "click",
        event => {

            if (
                !event.target.closest(
                    ".language-control"
                )
            ) {

                closeLanguageMenu();

            }

        }
    );


    window.addEventListener(
        "beforeunload",
        () => {

            if (
                !state.saving
            ) {

                saveState({
                    silent: true
                });

            }

        }
    );

}


/* =========================================================
   INITIALIZE
   ========================================================= */

function initialize() {

    cacheDOM();

    restoreInterfaceLanguage();

    renderLanguageMenu();

    restoreState();

    applyTranslations();

    bindEvents();

    updateCharacterCounters();

    updatePreview();

}


/* =========================================================
   START
   ========================================================= */

if (
    document.readyState === "loading"
) {

    document.addEventListener(
        "DOMContentLoaded",
        initialize
    );

} else {

    initialize();

}


/* =========================================================
   PUBLIC API
   ========================================================= */

window.SFVXSeriesCreate = {

    state,

    saveState,

    createSeries,

    addKeyword,

    removeKeyword,

    removeCover,

    setInterfaceLanguage

};