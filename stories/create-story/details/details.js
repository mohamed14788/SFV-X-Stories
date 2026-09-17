/* =========================================================
   SFV-X STORIES
   DETAILS PAGE
   ========================================================= */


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
   TRANSLATIONS
   ========================================================= */

const UI_TRANSLATIONS = {

    ar: {

        loading: "جاري التحميل...",

        stories: "STORIES",

        home: "الرئيسية",

        interfaceLanguage: "لغة الواجهة",

        createStory: "CREATE YOUR STORY",

        storyDetails: "تفاصيل القصة",

        storyDetailsDescription:
            "أخبر القراء عن قصتك واجعل عالمك يبدأ من هنا.",

        start: "البداية",
        language: "اللغة",
        country: "الجمهور",
        details: "التفاصيل",
        series: "السلسلة",

        step04: "STEP 04",

        basicInformation: "المعلومات الأساسية",

        basicInformationDescription:
            "أضف المعلومات التي ستعرّف القارئ بقصتك.",

        storyLanguage: "لغة القصة",

        targetAudience: "الجمهور المستهدف",

        storyTitle: "عنوان القصة",

        storyTitlePlaceholder:
            "اكتب عنوان قصتك...",

        storyTitleHint:
            "اختر عنوانًا واضحًا ومميزًا يجذب القارئ.",

        subtitle: "العنوان الفرعي",

        subtitlePlaceholder:
            "أضف عنوانًا فرعيًا...",

        subtitleHint:
            "يمكنك استخدامه لتوضيح فكرة القصة أو الجزء الخاص بها.",

        optional: "اختياري",

        description: "وصف القصة",

        descriptionPlaceholder:
            "اكتب وصفًا جذابًا لقصتك...",

        descriptionHint:
            "اكتب نبذة تساعد القارئ على معرفة عالم القصة دون كشف الأحداث المهمة.",

        genre: "نوع القصة",

        chooseGenre: "اختر نوع القصة",

        genreFantasy: "فانتازيا",
        genreRomance: "رومانسي",
        genreMystery: "غموض",
        genreThriller: "إثارة وتشويق",
        genreHorror: "رعب",
        genreAdventure: "مغامرة",
        genreScienceFiction: "خيال علمي",
        genreHistorical: "تاريخي",
        genreDrama: "دراما",
        genreCrime: "جريمة",
        genreComedy: "كوميديا",
        genreLiterary: "أدبي",
        genreOther: "أخرى",

        tags: "الكلمات المفتاحية",

        tagsPlaceholder:
            "اكتب كلمة واضغط Enter...",

        tagsHint:
            "أضف كلمات تساعد القراء على اكتشاف قصتك.",

        ageRating: "الفئة العمرية",

        ageAll: "لجميع الأعمار",

        ageAllDescription:
            "محتوى مناسب للجميع",

        age13: "+13",

        age13Description:
            "للمراهقين وما فوق",

        age16: "+16",

        age16Description:
            "محتوى ناضج",

        age18: "+18",

        age18Description:
            "للبالغين فقط",

        back: "رجوع",

        saveDraft: "حفظ كمسودة",

        continue: "متابعة",

        titleRequired:
            "يرجى إدخال عنوان القصة.",

        titleTooShort:
            "عنوان القصة قصير جدًا.",

        descriptionRequired:
            "يرجى كتابة وصف القصة.",

        descriptionTooShort:
            "وصف القصة قصير جدًا.",

        genreRequired:
            "يرجى اختيار نوع القصة.",

        ageRequired:
            "يرجى اختيار الفئة العمرية.",

        draftSaved:
            "تم حفظ المسودة بنجاح.",

        storySaved:
            "تم حفظ تفاصيل القصة.",

        languageLoaded:
            "تم تغيير لغة الواجهة.",

        noStoryLanguage:
            "غير محددة",

        noAudience:
            "غير محدد",

        tagsLimit:
            "يمكنك إضافة 10 كلمات مفتاحية كحد أقصى.",

        emptyTag:
            "لا يمكن إضافة كلمة فارغة."

    },


    en: {

        loading: "Loading...",

        stories: "STORIES",

        home: "Home",

        interfaceLanguage: "Interface Language",

        createStory: "CREATE YOUR STORY",

        storyDetails: "Story Details",

        storyDetailsDescription:
            "Tell readers about your story and let your world begin here.",

        start: "Start",
        language: "Language",
        country: "Audience",
        details: "Details",
        series: "Series",

        step04: "STEP 04",

        basicInformation: "Basic Information",

        basicInformationDescription:
            "Add the information that will introduce your story to readers.",

        storyLanguage: "Story Language",

        targetAudience: "Target Audience",

        storyTitle: "Story Title",

        storyTitlePlaceholder:
            "Write your story title...",

        storyTitleHint:
            "Choose a clear and memorable title that attracts readers.",

        subtitle: "Subtitle",

        subtitlePlaceholder:
            "Add a subtitle...",

        subtitleHint:
            "Use it to clarify the story concept or its specific part.",

        optional: "Optional",

        description: "Story Description",

        descriptionPlaceholder:
            "Write an engaging description for your story...",

        descriptionHint:
            "Give readers an idea about the story world without revealing important events.",

        genre: "Genre",

        chooseGenre: "Choose a genre",

        genreFantasy: "Fantasy",
        genreRomance: "Romance",
        genreMystery: "Mystery",
        genreThriller: "Thriller",
        genreHorror: "Horror",
        genreAdventure: "Adventure",
        genreScienceFiction: "Science Fiction",
        genreHistorical: "Historical",
        genreDrama: "Drama",
        genreCrime: "Crime",
        genreComedy: "Comedy",
        genreLiterary: "Literary",
        genreOther: "Other",

        tags: "Keywords",

        tagsPlaceholder:
            "Type a keyword and press Enter...",

        tagsHint:
            "Add keywords that help readers discover your story.",

        ageRating: "Age Rating",

        ageAll: "All Ages",

        ageAllDescription:
            "Content suitable for everyone",

        age13: "13+",

        age13Description:
            "For teenagers and above",

        age16: "16+",

        age16Description:
            "Mature content",

        age18: "18+",

        age18Description:
            "Adults only",

        back: "Back",

        saveDraft: "Save Draft",

        continue: "Continue",

        titleRequired:
            "Please enter a story title.",

        titleTooShort:
            "The story title is too short.",

        descriptionRequired:
            "Please write a story description.",

        descriptionTooShort:
            "The story description is too short.",

        genreRequired:
            "Please choose a genre.",

        ageRequired:
            "Please choose an age rating.",

        draftSaved:
            "Draft saved successfully.",

        storySaved:
            "Story details saved.",

        languageLoaded:
            "Interface language changed.",

        noStoryLanguage:
            "Not specified",

        noAudience:
            "Not specified",

        tagsLimit:
            "You can add up to 10 keywords.",

        emptyTag:
            "A keyword cannot be empty."

    },


    de: {

        loading: "Wird geladen...",
        stories: "GESCHICHTEN",
        home: "Startseite",
        interfaceLanguage: "Oberflächensprache",

        createStory: "DEINE GESCHICHTE ERSTELLEN",
        storyDetails: "Geschichtendetails",

        storyDetailsDescription:
            "Erzähle den Lesern von deiner Geschichte.",

        start: "Start",
        language: "Sprache",
        country: "Zielgruppe",
        details: "Details",
        series: "Serie",

        step04: "SCHRITT 04",

        basicInformation: "Grundinformationen",

        basicInformationDescription:
            "Füge die wichtigsten Informationen zu deiner Geschichte hinzu.",

        storyLanguage: "Geschichtensprache",
        targetAudience: "Zielgruppe",

        storyTitle: "Titel",

        storyTitlePlaceholder:
            "Titel deiner Geschichte...",

        storyTitleHint:
            "Wähle einen klaren und einprägsamen Titel.",

        subtitle: "Untertitel",
        subtitlePlaceholder: "Untertitel hinzufügen...",
        subtitleHint: "Optionaler Untertitel für deine Geschichte.",
        optional: "Optional",

        description: "Beschreibung",

        descriptionPlaceholder:
            "Schreibe eine ansprechende Beschreibung...",

        descriptionHint:
            "Gib den Lesern einen Eindruck von deiner Geschichte.",

        genre: "Genre",
        chooseGenre: "Genre auswählen",

        genreFantasy: "Fantasy",
        genreRomance: "Romantik",
        genreMystery: "Mystery",
        genreThriller: "Thriller",
        genreHorror: "Horror",
        genreAdventure: "Abenteuer",
        genreScienceFiction: "Science-Fiction",
        genreHistorical: "Historisch",
        genreDrama: "Drama",
        genreCrime: "Krimi",
        genreComedy: "Komödie",
        genreLiterary: "Literarisch",
        genreOther: "Andere",

        tags: "Schlagwörter",
        tagsPlaceholder: "Schlagwort eingeben und Enter drücken...",
        tagsHint: "Schlagwörter helfen Lesern, deine Geschichte zu finden.",

        ageRating: "Altersfreigabe",

        ageAll: "Alle Altersgruppen",
        ageAllDescription: "Für alle geeignet",

        age13: "13+",
        age13Description: "Für Jugendliche",

        age16: "16+",
        age16Description: "Reifer Inhalt",

        age18: "18+",
        age18Description: "Nur für Erwachsene",

        back: "Zurück",
        saveDraft: "Entwurf speichern",
        continue: "Weiter",

        titleRequired: "Bitte gib einen Titel ein.",
        titleTooShort: "Der Titel ist zu kurz.",
        descriptionRequired: "Bitte schreibe eine Beschreibung.",
        descriptionTooShort: "Die Beschreibung ist zu kurz.",
        genreRequired: "Bitte wähle ein Genre.",
        ageRequired: "Bitte wähle eine Altersfreigabe.",

        draftSaved: "Entwurf erfolgreich gespeichert.",
        storySaved: "Geschichtendetails gespeichert.",
        languageLoaded: "Oberflächensprache geändert.",

        noStoryLanguage: "Nicht angegeben",
        noAudience: "Nicht angegeben",

        tagsLimit: "Du kannst maximal 10 Schlagwörter hinzufügen.",
        emptyTag: "Ein Schlagwort darf nicht leer sein."

    },


    fr: {

        loading: "Chargement...",
        stories: "HISTOIRES",
        home: "Accueil",
        interfaceLanguage: "Langue de l’interface",

        createStory: "CRÉEZ VOTRE HISTOIRE",
        storyDetails: "Détails de l’histoire",

        storyDetailsDescription:
            "Présentez votre histoire aux lecteurs.",

        start: "Début",
        language: "Langue",
        country: "Public",
        details: "Détails",
        series: "Série",

        step04: "ÉTAPE 04",

        basicInformation: "Informations principales",

        basicInformationDescription:
            "Ajoutez les informations essentielles de votre histoire.",

        storyLanguage: "Langue de l’histoire",
        targetAudience: "Public cible",

        storyTitle: "Titre de l’histoire",
        storyTitlePlaceholder: "Écrivez le titre de votre histoire...",
        storyTitleHint: "Choisissez un titre clair et mémorable.",

        subtitle: "Sous-titre",
        subtitlePlaceholder: "Ajoutez un sous-titre...",
        subtitleHint: "Un sous-titre est facultatif.",
        optional: "Facultatif",

        description: "Description",
        descriptionPlaceholder: "Écrivez une description captivante...",
        descriptionHint:
            "Présentez l’univers de l’histoire sans révéler les événements importants.",

        genre: "Genre",
        chooseGenre: "Choisir un genre",

        genreFantasy: "Fantasy",
        genreRomance: "Romance",
        genreMystery: "Mystère",
        genreThriller: "Thriller",
        genreHorror: "Horreur",
        genreAdventure: "Aventure",
        genreScienceFiction: "Science-fiction",
        genreHistorical: "Historique",
        genreDrama: "Drame",
        genreCrime: "Crime",
        genreComedy: "Comédie",
        genreLiterary: "Littéraire",
        genreOther: "Autre",

        tags: "Mots-clés",
        tagsPlaceholder: "Écrivez un mot-clé puis appuyez sur Entrée...",
        tagsHint: "Ajoutez des mots-clés pour faciliter la découverte de votre histoire.",

        ageRating: "Âge recommandé",

        ageAll: "Tous les âges",
        ageAllDescription: "Convient à tous",

        age13: "13+",
        age13Description: "Adolescents et plus",

        age16: "16+",
        age16Description: "Contenu mature",

        age18: "18+",
        age18Description: "Adultes uniquement",

        back: "Retour",
        saveDraft: "Enregistrer le brouillon",
        continue: "Continuer",

        titleRequired: "Veuillez saisir un titre.",
        titleTooShort: "Le titre est trop court.",
        descriptionRequired: "Veuillez écrire une description.",
        descriptionTooShort: "La description est trop courte.",
        genreRequired: "Veuillez choisir un genre.",
        ageRequired: "Veuillez choisir une catégorie d’âge.",

        draftSaved: "Brouillon enregistré.",
        storySaved: "Détails de l’histoire enregistrés.",
        languageLoaded: "Langue de l’interface modifiée.",

        noStoryLanguage: "Non définie",
        noAudience: "Non défini",

        tagsLimit: "Vous pouvez ajouter jusqu’à 10 mots-clés.",
        emptyTag: "Le mot-clé ne peut pas être vide."

    },


    es: {

        loading: "Cargando...",
        stories: "HISTORIAS",
        home: "Inicio",
        interfaceLanguage: "Idioma de la interfaz",

        createStory: "CREA TU HISTORIA",
        storyDetails: "Detalles de la historia",

        storyDetailsDescription:
            "Presenta tu historia a los lectores.",

        start: "Inicio",
        language: "Idioma",
        country: "Público",
        details: "Detalles",
        series: "Serie",

        step04: "PASO 04",

        basicInformation: "Información básica",

        basicInformationDescription:
            "Añade la información principal de tu historia.",

        storyLanguage: "Idioma de la historia",
        targetAudience: "Público objetivo",

        storyTitle: "Título",
        storyTitlePlaceholder: "Escribe el título de tu historia...",
        storyTitleHint: "Elige un título claro y memorable.",

        subtitle: "Subtítulo",
        subtitlePlaceholder: "Añade un subtítulo...",
        subtitleHint: "Puedes añadir un subtítulo opcional.",
        optional: "Opcional",

        description: "Descripción",
        descriptionPlaceholder: "Escribe una descripción atractiva...",
        descriptionHint:
            "Presenta el mundo de la historia sin revelar eventos importantes.",

        genre: "Género",
        chooseGenre: "Elige un género",

        genreFantasy: "Fantasía",
        genreRomance: "Romance",
        genreMystery: "Misterio",
        genreThriller: "Suspenso",
        genreHorror: "Terror",
        genreAdventure: "Aventura",
        genreScienceFiction: "Ciencia ficción",
        genreHistorical: "Histórico",
        genreDrama: "Drama",
        genreCrime: "Crimen",
        genreComedy: "Comedia",
        genreLiterary: "Literario",
        genreOther: "Otro",

        tags: "Palabras clave",
        tagsPlaceholder: "Escribe una palabra y pulsa Enter...",
        tagsHint: "Añade palabras que ayuden a descubrir tu historia.",

        ageRating: "Clasificación por edad",

        ageAll: "Todas las edades",
        ageAllDescription: "Apto para todos",

        age13: "13+",
        age13Description: "Adolescentes y mayores",

        age16: "16+",
        age16Description: "Contenido maduro",

        age18: "18+",
        age18Description: "Solo adultos",

        back: "Atrás",
        saveDraft: "Guardar borrador",
        continue: "Continuar",

        titleRequired: "Introduce un título.",
        titleTooShort: "El título es demasiado corto.",
        descriptionRequired: "Escribe una descripción.",
        descriptionTooShort: "La descripción es demasiado corta.",
        genreRequired: "Elige un género.",
        ageRequired: "Elige una clasificación por edad.",

        draftSaved: "Borrador guardado correctamente.",
        storySaved: "Detalles guardados.",
        languageLoaded: "Idioma de la interfaz cambiado.",

        noStoryLanguage: "No especificado",
        noAudience: "No especificado",

        tagsLimit: "Puedes añadir hasta 10 palabras clave.",
        emptyTag: "La palabra clave no puede estar vacía."

    },


    it: {

        loading: "Caricamento...",
        stories: "STORIE",
        home: "Home",
        interfaceLanguage: "Lingua dell’interfaccia",

        createStory: "CREA LA TUA STORIA",
        storyDetails: "Dettagli della storia",

        storyDetailsDescription:
            "Presenta la tua storia ai lettori.",

        start: "Inizio",
        language: "Lingua",
        country: "Pubblico",
        details: "Dettagli",
        series: "Serie",

        step04: "PASSO 04",

        basicInformation: "Informazioni di base",

        basicInformationDescription:
            "Aggiungi le informazioni principali della tua storia.",

        storyLanguage: "Lingua della storia",
        targetAudience: "Pubblico di destinazione",

        storyTitle: "Titolo",
        storyTitlePlaceholder: "Scrivi il titolo della storia...",
        storyTitleHint: "Scegli un titolo chiaro e memorabile.",

        subtitle: "Sottotitolo",
        subtitlePlaceholder: "Aggiungi un sottotitolo...",
        subtitleHint: "Un sottotitolo è facoltativo.",
        optional: "Facoltativo",

        description: "Descrizione",
        descriptionPlaceholder: "Scrivi una descrizione coinvolgente...",
        descriptionHint:
            "Presenta il mondo della storia senza rivelare gli eventi importanti.",

        genre: "Genere",
        chooseGenre: "Scegli un genere",

        genreFantasy: "Fantasy",
        genreRomance: "Romantico",
        genreMystery: "Mistero",
        genreThriller: "Thriller",
        genreHorror: "Horror",
        genreAdventure: "Avventura",
        genreScienceFiction: "Fantascienza",
        genreHistorical: "Storico",
        genreDrama: "Drammatico",
        genreCrime: "Crimine",
        genreComedy: "Commedia",
        genreLiterary: "Letterario",
        genreOther: "Altro",

        tags: "Parole chiave",
        tagsPlaceholder: "Scrivi una parola e premi Invio...",
        tagsHint: "Aggiungi parole chiave per aiutare i lettori a trovare la storia.",

        ageRating: "Fascia d’età",

        ageAll: "Tutte le età",
        ageAllDescription: "Adatto a tutti",

        age13: "13+",
        age13Description: "Adolescenti e oltre",

        age16: "16+",
        age16Description: "Contenuto maturo",

        age18: "18+",
        age18Description: "Solo adulti",

        back: "Indietro",
        saveDraft: "Salva bozza",
        continue: "Continua",

        titleRequired: "Inserisci un titolo.",
        titleTooShort: "Il titolo è troppo corto.",
        descriptionRequired: "Scrivi una descrizione.",
        descriptionTooShort: "La descrizione è troppo breve.",
        genreRequired: "Scegli un genere.",
        ageRequired: "Scegli una fascia d’età.",

        draftSaved: "Bozza salvata correttamente.",
        storySaved: "Dettagli salvati.",
        languageLoaded: "Lingua dell’interfaccia modificata.",

        noStoryLanguage: "Non specificata",
        noAudience: "Non specificato",

        tagsLimit: "Puoi aggiungere massimo 10 parole chiave.",
        emptyTag: "La parola chiave non può essere vuota."

    },


    pt: {

        loading: "Carregando...",
        stories: "HISTÓRIAS",
        home: "Início",
        interfaceLanguage: "Idioma da interface",

        createStory: "CRIE SUA HISTÓRIA",
        storyDetails: "Detalhes da história",

        storyDetailsDescription:
            "Apresente sua história aos leitores.",

        start: "Início",
        language: "Idioma",
        country: "Público",
        details: "Detalhes",
        series: "Série",

        step04: "ETAPA 04",

        basicInformation: "Informações básicas",

        basicInformationDescription:
            "Adicione as informações principais da sua história.",

        storyLanguage: "Idioma da história",
        targetAudience: "Público-alvo",

        storyTitle: "Título",
        storyTitlePlaceholder: "Digite o título da sua história...",
        storyTitleHint: "Escolha um título claro e marcante.",

        subtitle: "Subtítulo",
        subtitlePlaceholder: "Adicione um subtítulo...",
        subtitleHint: "Um subtítulo é opcional.",
        optional: "Opcional",

        description: "Descrição",
        descriptionPlaceholder: "Escreva uma descrição envolvente...",
        descriptionHint:
            "Apresente o mundo da história sem revelar acontecimentos importantes.",

        genre: "Gênero",
        chooseGenre: "Escolha um gênero",

        genreFantasy: "Fantasia",
        genreRomance: "Romance",
        genreMystery: "Mistério",
        genreThriller: "Suspense",
        genreHorror: "Terror",
        genreAdventure: "Aventura",
        genreScienceFiction: "Ficção científica",
        genreHistorical: "Histórico",
        genreDrama: "Drama",
        genreCrime: "Crime",
        genreComedy: "Comédia",
        genreLiterary: "Literário",
        genreOther: "Outro",

        tags: "Palavras-chave",
        tagsPlaceholder: "Digite uma palavra e pressione Enter...",
        tagsHint: "Adicione palavras que ajudem os leitores a encontrar sua história.",

        ageRating: "Classificação etária",

        ageAll: "Todas as idades",
        ageAllDescription: "Adequado para todos",

        age13: "13+",
        age13Description: "Adolescentes e acima",

        age16: "16+",
        age16Description: "Conteúdo maduro",

        age18: "18+",
        age18Description: "Somente adultos",

        back: "Voltar",
        saveDraft: "Salvar rascunho",
        continue: "Continuar",

        titleRequired: "Digite um título.",
        titleTooShort: "O título é muito curto.",
        descriptionRequired: "Escreva uma descrição.",
        descriptionTooShort: "A descrição é muito curta.",
        genreRequired: "Escolha um gênero.",
        ageRequired: "Escolha uma classificação etária.",

        draftSaved: "Rascunho salvo com sucesso.",
        storySaved: "Detalhes salvos.",
        languageLoaded: "Idioma da interface alterado.",

        noStoryLanguage: "Não definido",
        noAudience: "Não definido",

        tagsLimit: "Você pode adicionar até 10 palavras-chave.",
        emptyTag: "A palavra-chave não pode estar vazia."

    },


    tr: {

        loading: "Yükleniyor...",
        stories: "HİKÂYELER",
        home: "Ana Sayfa",
        interfaceLanguage: "Arayüz Dili",

        createStory: "HİKÂYENİ OLUŞTUR",
        storyDetails: "Hikâye Detayları",

        storyDetailsDescription:
            "Hikâyenizi okuyuculara tanıtın.",

        start: "Başlangıç",
        language: "Dil",
        country: "Kitle",
        details: "Detaylar",
        series: "Seri",

        step04: "ADIM 04",

        basicInformation: "Temel Bilgiler",

        basicInformationDescription:
            "Hikâyenizin temel bilgilerini ekleyin.",

        storyLanguage: "Hikâye Dili",
        targetAudience: "Hedef Kitle",

        storyTitle: "Hikâye Başlığı",
        storyTitlePlaceholder: "Hikâyenizin başlığını yazın...",
        storyTitleHint: "Açık ve akılda kalıcı bir başlık seçin.",

        subtitle: "Alt Başlık",
        subtitlePlaceholder: "Alt başlık ekleyin...",
        subtitleHint: "İsteğe bağlı alt başlık.",
        optional: "İsteğe bağlı",

        description: "Hikâye Açıklaması",
        descriptionPlaceholder: "Etkileyici bir açıklama yazın...",
        descriptionHint:
            "Önemli olayları açıklamadan hikâyenin dünyasını tanıtın.",

        genre: "Tür",
        chooseGenre: "Tür seçin",

        genreFantasy: "Fantastik",
        genreRomance: "Romantik",
        genreMystery: "Gizem",
        genreThriller: "Gerilim",
        genreHorror: "Korku",
        genreAdventure: "Macera",
        genreScienceFiction: "Bilim Kurgu",
        genreHistorical: "Tarihî",
        genreDrama: "Drama",
        genreCrime: "Suç",
        genreComedy: "Komedi",
        genreLiterary: "Edebî",
        genreOther: "Diğer",

        tags: "Anahtar Kelimeler",
        tagsPlaceholder: "Kelime yazın ve Enter'a basın...",
        tagsHint: "Okuyucuların hikâyenizi bulmasına yardımcı olacak kelimeler ekleyin.",

        ageRating: "Yaş Sınırı",

        ageAll: "Tüm Yaşlar",
        ageAllDescription: "Herkes için uygun",

        age13: "13+",
        age13Description: "Gençler ve üzeri",

        age16: "16+",
        age16Description: "Yetişkin içerik",

        age18: "18+",
        age18Description: "Yalnızca yetişkinler",

        back: "Geri",
        saveDraft: "Taslak Kaydet",
        continue: "Devam",

        titleRequired: "Lütfen bir başlık girin.",
        titleTooShort: "Başlık çok kısa.",
        descriptionRequired: "Lütfen bir açıklama yazın.",
        descriptionTooShort: "Açıklama çok kısa.",
        genreRequired: "Lütfen bir tür seçin.",
        ageRequired: "Lütfen yaş sınırı seçin.",

        draftSaved: "Taslak başarıyla kaydedildi.",
        storySaved: "Hikâye detayları kaydedildi.",
        languageLoaded: "Arayüz dili değiştirildi.",

        noStoryLanguage: "Belirtilmemiş",
        noAudience: "Belirtilmemiş",

        tagsLimit: "En fazla 10 anahtar kelime ekleyebilirsiniz.",
        emptyTag: "Anahtar kelime boş olamaz."

    },


    ru: {

        loading: "Загрузка...",
        stories: "ИСТОРИИ",
        home: "Главная",
        interfaceLanguage: "Язык интерфейса",

        createStory: "СОЗДАЙТЕ СВОЮ ИСТОРИЮ",
        storyDetails: "Детали истории",

        storyDetailsDescription:
            "Расскажите читателям о своей истории.",

        start: "Начало",
        language: "Язык",
        country: "Аудитория",
        details: "Детали",
        series: "Серия",

        step04: "ШАГ 04",

        basicInformation: "Основная информация",

        basicInformationDescription:
            "Добавьте основную информацию о своей истории.",

        storyLanguage: "Язык истории",
        targetAudience: "Целевая аудитория",

        storyTitle: "Название истории",
        storyTitlePlaceholder: "Введите название истории...",
        storyTitleHint: "Выберите понятное и запоминающееся название.",

        subtitle: "Подзаголовок",
        subtitlePlaceholder: "Добавьте подзаголовок...",
        subtitleHint: "Необязательный подзаголовок.",
        optional: "Необязательно",

        description: "Описание",
        descriptionPlaceholder: "Напишите привлекательное описание...",
        descriptionHint:
            "Расскажите о мире истории, не раскрывая важные события.",

        genre: "Жанр",
        chooseGenre: "Выберите жанр",

        genreFantasy: "Фэнтези",
        genreRomance: "Романтика",
        genreMystery: "Детектив",
        genreThriller: "Триллер",
        genreHorror: "Ужасы",
        genreAdventure: "Приключения",
        genreScienceFiction: "Научная фантастика",
        genreHistorical: "Исторический",
        genreDrama: "Драма",
        genreCrime: "Криминал",
        genreComedy: "Комедия",
        genreLiterary: "Литературный",
        genreOther: "Другое",

        tags: "Ключевые слова",
        tagsPlaceholder: "Введите слово и нажмите Enter...",
        tagsHint: "Добавьте слова, по которым читатели смогут найти историю.",

        ageRating: "Возрастной рейтинг",

        ageAll: "Для всех возрастов",
        ageAllDescription: "Подходит всем",

        age13: "13+",
        age13Description: "Для подростков и старше",

        age16: "16+",
        age16Description: "Зрелый контент",

        age18: "18+",
        age18Description: "Только для взрослых",

        back: "Назад",
        saveDraft: "Сохранить черновик",
        continue: "Продолжить",

        titleRequired: "Введите название.",
        titleTooShort: "Название слишком короткое.",
        descriptionRequired: "Напишите описание.",
        descriptionTooShort: "Описание слишком короткое.",
        genreRequired: "Выберите жанр.",
        ageRequired: "Выберите возрастной рейтинг.",

        draftSaved: "Черновик успешно сохранён.",
        storySaved: "Детали истории сохранены.",
        languageLoaded: "Язык интерфейса изменён.",

        noStoryLanguage: "Не указано",
        noAudience: "Не указано",

        tagsLimit: "Можно добавить до 10 ключевых слов.",
        emptyTag: "Ключевое слово не может быть пустым."

    },


    zh: {

        loading: "正在加载...",
        stories: "故事",
        home: "首页",
        interfaceLanguage: "界面语言",

        createStory: "创建你的故事",
        storyDetails: "故事详情",

        storyDetailsDescription:
            "向读者介绍你的故事。",

        start: "开始",
        language: "语言",
        country: "受众",
        details: "详情",
        series: "系列",

        step04: "第 04 步",

        basicInformation: "基本信息",

        basicInformationDescription:
            "添加故事的主要信息。",

        storyLanguage: "故事语言",
        targetAudience: "目标受众",

        storyTitle: "故事标题",
        storyTitlePlaceholder: "输入故事标题...",
        storyTitleHint: "选择清晰且令人印象深刻的标题。",

        subtitle: "副标题",
        subtitlePlaceholder: "添加副标题...",
        subtitleHint: "可选的副标题。",
        optional: "可选",

        description: "故事简介",
        descriptionPlaceholder: "写一个吸引人的故事简介...",
        descriptionHint:
            "介绍故事世界，但不要透露重要情节。",

        genre: "类型",
        chooseGenre: "选择类型",

        genreFantasy: "奇幻",
        genreRomance: "爱情",
        genreMystery: "悬疑",
        genreThriller: "惊悚",
        genreHorror: "恐怖",
        genreAdventure: "冒险",
        genreScienceFiction: "科幻",
        genreHistorical: "历史",
        genreDrama: "剧情",
        genreCrime: "犯罪",
        genreComedy: "喜剧",
        genreLiterary: "文学",
        genreOther: "其他",

        tags: "关键词",
        tagsPlaceholder: "输入关键词并按 Enter...",
        tagsHint: "添加帮助读者发现故事的关键词。",

        ageRating: "年龄分级",

        ageAll: "全年龄",
        ageAllDescription: "适合所有人",

        age13: "13+",
        age13Description: "青少年及以上",

        age16: "16+",
        age16Description: "成熟内容",

        age18: "18+",
        age18Description: "仅限成年人",

        back: "返回",
        saveDraft: "保存草稿",
        continue: "继续",

        titleRequired: "请输入标题。",
        titleTooShort: "标题太短。",
        descriptionRequired: "请输入故事简介。",
        descriptionTooShort: "简介太短。",
        genreRequired: "请选择类型。",
        ageRequired: "请选择年龄分级。",

        draftSaved: "草稿已成功保存。",
        storySaved: "故事详情已保存。",
        languageLoaded: "界面语言已更改。",

        noStoryLanguage: "未指定",
        noAudience: "未指定",

        tagsLimit: "最多可以添加 10 个关键词。",
        emptyTag: "关键词不能为空。"

    },


    ja: {

        loading: "読み込み中...",
        stories: "ストーリーズ",
        home: "ホーム",
        interfaceLanguage: "インターフェース言語",

        createStory: "あなたの物語を作成",
        storyDetails: "物語の詳細",

        storyDetailsDescription:
            "読者にあなたの物語を紹介しましょう。",

        start: "開始",
        language: "言語",
        country: "対象",
        details: "詳細",
        series: "シリーズ",

        step04: "STEP 04",

        basicInformation: "基本情報",

        basicInformationDescription:
            "物語の基本情報を追加してください。",

        storyLanguage: "物語の言語",
        targetAudience: "対象読者",

        storyTitle: "タイトル",
        storyTitlePlaceholder: "物語のタイトルを入力...",
        storyTitleHint: "分かりやすく印象的なタイトルを選んでください。",

        subtitle: "サブタイトル",
        subtitlePlaceholder: "サブタイトルを追加...",
        subtitleHint: "任意のサブタイトルです。",
        optional: "任意",

        description: "あらすじ",
        descriptionPlaceholder: "魅力的なあらすじを書いてください...",
        descriptionHint:
            "重要な出来事を明かさずに物語の世界を紹介してください。",

        genre: "ジャンル",
        chooseGenre: "ジャンルを選択",

        genreFantasy: "ファンタジー",
        genreRomance: "恋愛",
        genreMystery: "ミステリー",
        genreThriller: "スリラー",
        genreHorror: "ホラー",
        genreAdventure: "冒険",
        genreScienceFiction: "SF",
        genreHistorical: "歴史",
        genreDrama: "ドラマ",
        genreCrime: "犯罪",
        genreComedy: "コメディ",
        genreLiterary: "文学",
        genreOther: "その他",

        tags: "キーワード",
        tagsPlaceholder: "キーワードを入力してEnter...",
        tagsHint: "読者が物語を見つけやすくするキーワードを追加してください。",

        ageRating: "年齢区分",

        ageAll: "全年齢",
        ageAllDescription: "すべての人に適しています",

        age13: "13+",
        age13Description: "13歳以上",

        age16: "16+",
        age16Description: "成人向け内容",

        age18: "18+",
        age18Description: "成人のみ",

        back: "戻る",
        saveDraft: "下書きを保存",
        continue: "続ける",

        titleRequired: "タイトルを入力してください。",
        titleTooShort: "タイトルが短すぎます。",
        descriptionRequired: "あらすじを入力してください。",
        descriptionTooShort: "あらすじが短すぎます。",
        genreRequired: "ジャンルを選択してください。",
        ageRequired: "年齢区分を選択してください。",

        draftSaved: "下書きを保存しました。",
        storySaved: "物語の詳細を保存しました。",
        languageLoaded: "インターフェース言語を変更しました。",

        noStoryLanguage: "未指定",
        noAudience: "未指定",

        tagsLimit: "キーワードは最大10個まで追加できます。",
        emptyTag: "キーワードを空にすることはできません。"

    },


    ko: {

        loading: "로드 중...",
        stories: "스토리",
        home: "홈",
        interfaceLanguage: "인터페이스 언어",

        createStory: "나만의 이야기를 만들어 보세요",
        storyDetails: "스토리 세부 정보",

        storyDetailsDescription:
            "독자에게 당신의 이야기를 소개하세요.",

        start: "시작",
        language: "언어",
        country: "대상",
        details: "세부 정보",
        series: "시리즈",

        step04: "4단계",

        basicInformation: "기본 정보",

        basicInformationDescription:
            "스토리의 기본 정보를 추가하세요.",

        storyLanguage: "스토리 언어",
        targetAudience: "대상 독자",

        storyTitle: "스토리 제목",
        storyTitlePlaceholder: "스토리 제목을 입력하세요...",
        storyTitleHint: "명확하고 기억에 남는 제목을 선택하세요.",

        subtitle: "부제목",
        subtitlePlaceholder: "부제목을 추가하세요...",
        subtitleHint: "선택 사항입니다.",
        optional: "선택 사항",

        description: "스토리 설명",
        descriptionPlaceholder: "매력적인 스토리 설명을 작성하세요...",
        descriptionHint:
            "중요한 사건을 공개하지 않고 스토리 세계를 소개하세요.",

        genre: "장르",
        chooseGenre: "장르 선택",

        genreFantasy: "판타지",
        genreRomance: "로맨스",
        genreMystery: "미스터리",
        genreThriller: "스릴러",
        genreHorror: "공포",
        genreAdventure: "모험",
        genreScienceFiction: "SF",
        genreHistorical: "역사",
        genreDrama: "드라마",
        genreCrime: "범죄",
        genreComedy: "코미디",
        genreLiterary: "문학",
        genreOther: "기타",

        tags: "키워드",
        tagsPlaceholder: "키워드를 입력하고 Enter를 누르세요...",
        tagsHint: "독자가 스토리를 찾는 데 도움이 되는 키워드를 추가하세요.",

        ageRating: "연령 등급",

        ageAll: "전체 이용가",
        ageAllDescription: "모든 연령에 적합",

        age13: "13+",
        age13Description: "청소년 이상",

        age16: "16+",
        age16Description: "성인 콘텐츠",

        age18: "18+",
        age18Description: "성인 전용",

        back: "뒤로",
        saveDraft: "초안 저장",
        continue: "계속",

        titleRequired: "제목을 입력하세요.",
        titleTooShort: "제목이 너무 짧습니다.",
        descriptionRequired: "설명을 입력하세요.",
        descriptionTooShort: "설명이 너무 짧습니다.",
        genreRequired: "장르를 선택하세요.",
        ageRequired: "연령 등급을 선택하세요.",

        draftSaved: "초안이 저장되었습니다.",
        storySaved: "스토리 세부 정보가 저장되었습니다.",
        languageLoaded: "인터페이스 언어가 변경되었습니다.",

        noStoryLanguage: "지정되지 않음",
        noAudience: "지정되지 않음",

        tagsLimit: "최대 10개의 키워드를 추가할 수 있습니다.",
        emptyTag: "키워드는 비워둘 수 없습니다."

    },


    hi: {

        loading: "लोड हो रहा है...",
        stories: "कहानियाँ",
        home: "होम",
        interfaceLanguage: "इंटरफ़ेस भाषा",

        createStory: "अपनी कहानी बनाएँ",
        storyDetails: "कहानी का विवरण",

        storyDetailsDescription:
            "पाठकों को अपनी कहानी के बारे में बताएं।",

        start: "शुरुआत",
        language: "भाषा",
        country: "दर्शक",
        details: "विवरण",
        series: "श्रृंखला",

        step04: "चरण 04",

        basicInformation: "मूल जानकारी",

        basicInformationDescription:
            "अपनी कहानी की मुख्य जानकारी जोड़ें।",

        storyLanguage: "कहानी की भाषा",
        targetAudience: "लक्षित दर्शक",

        storyTitle: "कहानी का शीर्षक",
        storyTitlePlaceholder: "कहानी का शीर्षक लिखें...",
        storyTitleHint: "एक स्पष्ट और यादगार शीर्षक चुनें।",

        subtitle: "उपशीर्षक",
        subtitlePlaceholder: "उपशीर्षक जोड़ें...",
        subtitleHint: "वैकल्पिक उपशीर्षक।",
        optional: "वैकल्पिक",

        description: "कहानी का विवरण",
        descriptionPlaceholder: "एक आकर्षक विवरण लिखें...",
        descriptionHint:
            "महत्वपूर्ण घटनाओं को बताए बिना कहानी की दुनिया का परिचय दें।",

        genre: "शैली",
        chooseGenre: "शैली चुनें",

        genreFantasy: "फैंटेसी",
        genreRomance: "रोमांस",
        genreMystery: "रहस्य",
        genreThriller: "थ्रिलर",
        genreHorror: "हॉरर",
        genreAdventure: "रोमांच",
        genreScienceFiction: "विज्ञान कथा",
        genreHistorical: "ऐतिहासिक",
        genreDrama: "ड्रामा",
        genreCrime: "अपराध",
        genreComedy: "कॉमेडी",
        genreLiterary: "साहित्यिक",
        genreOther: "अन्य",

        tags: "कीवर्ड",
        tagsPlaceholder: "कीवर्ड लिखें और Enter दबाएँ...",
        tagsHint: "पाठकों को कहानी खोजने में मदद करने वाले कीवर्ड जोड़ें।",

        ageRating: "आयु वर्ग",

        ageAll: "सभी उम्र",
        ageAllDescription: "सभी के लिए उपयुक्त",

        age13: "13+",
        age13Description: "किशोर और उससे ऊपर",

        age16: "16+",
        age16Description: "परिपक्व सामग्री",

        age18: "18+",
        age18Description: "केवल वयस्क",

        back: "वापस",
        saveDraft: "ड्राफ्ट सहेजें",
        continue: "जारी रखें",

        titleRequired: "कृपया शीर्षक दर्ज करें।",
        titleTooShort: "शीर्षक बहुत छोटा है।",
        descriptionRequired: "कृपया विवरण लिखें।",
        descriptionTooShort: "विवरण बहुत छोटा है।",
        genreRequired: "कृपया शैली चुनें।",
        ageRequired: "कृपया आयु वर्ग चुनें।",

        draftSaved: "ड्राफ्ट सफलतापूर्वक सहेजा गया।",
        storySaved: "कहानी का विवरण सहेजा गया।",
        languageLoaded: "इंटरफ़ेस भाषा बदल दी गई है।",

        noStoryLanguage: "निर्धारित नहीं",
        noAudience: "निर्धारित नहीं",

        tagsLimit: "आप अधिकतम 10 कीवर्ड जोड़ सकते हैं।",
        emptyTag: "कीवर्ड खाली नहीं हो सकता।"

    }

};


/* =========================================================
   STATE
   ========================================================= */

const DETAILS_STORAGE_KEY =
    "sfvx_story_details";

const INTERFACE_LANGUAGE_KEY =
    "sfvx_interface_language";

let interfaceLanguage =
    localStorage.getItem(
        INTERFACE_LANGUAGE_KEY
    ) || "ar";

let tags = [];


/*
   =========================================================
   STORY LANGUAGE STORAGE
   =========================================================

   لغة القصة تأتي من صفحة:

   language/language.html

   والمفتاح الرسمي المستخدم حاليًا:
   sfvx_create_story
*/

const STORY_LANGUAGE_STORAGE_KEY =
    "sfvx_create_story";


/* =========================================================
   STORY AUDIENCE STORAGE
   ========================================================= */

function getStoryDataStorageKey() {

    if (
        typeof STORAGE_KEYS !== "undefined" &&
        STORAGE_KEYS &&
        STORAGE_KEYS.STORY_DATA
    ) {

        return STORAGE_KEYS.STORY_DATA;

    }

    return "sfvx_story_data";

}


/* =========================================================
   DOM
   ========================================================= */

const pageLoader =
    document.getElementById(
        "pageLoader"
    );

const languageButton =
    document.getElementById(
        "languageButton"
    );

const languageMenu =
    document.getElementById(
        "languageMenu"
    );

const languageList =
    document.getElementById(
        "languageList"
    );

const currentLanguageSymbol =
    document.getElementById(
        "currentLanguageSymbol"
    );

const currentLanguageName =
    document.getElementById(
        "currentLanguageName"
    );

const detailsForm =
    document.getElementById(
        "detailsForm"
    );

const storyTitle =
    document.getElementById(
        "storyTitle"
    );

const storySubtitle =
    document.getElementById(
        "storySubtitle"
    );

const storyDescription =
    document.getElementById(
        "storyDescription"
    );

const storyGenre =
    document.getElementById(
        "storyGenre"
    );

const tagInput =
    document.getElementById(
        "tagInput"
    );

const tagsContainer =
    document.getElementById(
        "tagsContainer"
    );

const titleCounter =
    document.getElementById(
        "titleCounter"
    );

const subtitleCounter =
    document.getElementById(
        "subtitleCounter"
    );

const descriptionCounter =
    document.getElementById(
        "descriptionCounter"
    );

const storyLanguageDisplay =
    document.getElementById(
        "storyLanguageDisplay"
    );

const targetAudienceDisplay =
    document.getElementById(
        "targetAudienceDisplay"
    );

const toast =
    document.getElementById(
        "toast"
    );

const toastMessage =
    document.getElementById(
        "toastMessage"
    );

const saveDraftButton =
    document.getElementById(
        "saveDraftButton"
    );

const backButton =
    document.getElementById(
        "backButton"
    );

const homeButton =
    document.getElementById(
        "homeButton"
    );


/* =========================================================
   TRANSLATION HELPER
   ========================================================= */

function t(key) {

    return (
        UI_TRANSLATIONS[
            interfaceLanguage
        ]?.[key] ??
        UI_TRANSLATIONS.en?.[key] ??
        key
    );

}


/* =========================================================
   APPLY INTERFACE LANGUAGE
   ========================================================= */

function applyInterfaceLanguage() {

    const language =
        INTERFACE_LANGUAGES[
            interfaceLanguage
        ] ||
        INTERFACE_LANGUAGES.en;


    document.documentElement.lang =
        interfaceLanguage;


    document.documentElement.dir =
        language.direction;


    document.title =
        `${t(
            "storyDetails"
        )} | SFV-X Stories`;


    document
        .querySelectorAll(
            "[data-i18n]"
        )
        .forEach(
            element => {

                const key =
                    element.dataset.i18n;

                const value =
                    t(key);

                if (
                    value !==
                    undefined
                ) {

                    element.textContent =
                        value;

                }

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


    document
        .querySelectorAll(
            "[data-i18n-aria]"
        )
        .forEach(
            element => {

                const key =
                    element.dataset
                        .i18nAria;

                element.setAttribute(
                    "aria-label",
                    t(key)
                );

            }
        );


    if (
        currentLanguageSymbol
    ) {

        currentLanguageSymbol.textContent =
            language.symbol;

    }


    if (
        currentLanguageName
    ) {

        currentLanguageName.textContent =
            language.nativeName;

    }


    renderLanguageMenu();

    updateContextDisplay();

    updateCharacterCounters();

}


/* =========================================================
   RENDER LANGUAGE MENU
   ========================================================= */

function renderLanguageMenu() {

    if (!languageList) {
        return;
    }


    languageList.innerHTML =
        "";


    Object.entries(
        INTERFACE_LANGUAGES
    )
        .forEach(
            ([code, language]) => {

                const button =
                    document.createElement(
                        "button"
                    );


                button.type =
                    "button";


                button.className =
                    "language-option";


                if (
                    code ===
                    interfaceLanguage
                ) {

                    button.classList.add(
                        "active"
                    );

                }


                button.innerHTML = `

                    <span class="language-option-symbol">
                        ${language.symbol}
                    </span>

                    <span class="language-option-content">

                        <span class="language-option-name">
                            ${language.name}
                        </span>

                        <span class="language-option-native">
                            ${language.nativeName}
                        </span>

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


                languageList.appendChild(
                    button
                );

            }
        );

}


/* =========================================================
   CHANGE INTERFACE LANGUAGE
   ========================================================= */

function changeInterfaceLanguage(
    code
) {

    if (
        !INTERFACE_LANGUAGES[code]
    ) {

        return;

    }


    interfaceLanguage =
        code;


    localStorage.setItem(
        INTERFACE_LANGUAGE_KEY,
        interfaceLanguage
    );


    applyInterfaceLanguage();

    closeLanguageMenu();


    showToast(
        t("languageLoaded")
    );

}


/* =========================================================
   LANGUAGE MENU
   ========================================================= */

function toggleLanguageMenu() {

    if (!languageMenu) {
        return;
    }


    const isOpen =
        !languageMenu.hidden;


    if (isOpen) {

        closeLanguageMenu();

    } else {

        languageMenu.hidden =
            false;


        if (
            languageButton
        ) {

            languageButton.setAttribute(
                "aria-expanded",
                "true"
            );

        }

    }

}


function closeLanguageMenu() {

    if (
        languageMenu
    ) {

        languageMenu.hidden =
            true;

    }


    if (
        languageButton
    ) {

        languageButton.setAttribute(
            "aria-expanded",
            "false"
        );

    }

}


if (
    languageButton
) {

    languageButton.addEventListener(
        "click",
        event => {

            event.stopPropagation();

            toggleLanguageMenu();

        }
    );

}


document.addEventListener(
    "click",
    event => {

        if (
            !event.target.closest(
                ".language-selector"
            )
        ) {

            closeLanguageMenu();

        }

    }
);


/* =========================================================
   STORY LANGUAGE
   IMPORTANT:
   This is NOT the interface language.
   ========================================================= */

/*
   لغة القصة تأتي من:

   language/language.html

   المفتاح:
   sfvx_create_story

   ولا نأخذها من:
   sfvx_story_state
*/

function getStoryLanguage() {

    const savedState =
        localStorage.getItem(
            STORY_LANGUAGE_STORAGE_KEY
        );


    if (!savedState) {

        return null;

    }


    try {

        const state =
            JSON.parse(
                savedState
            );


        return (
            state.storyLanguage ||
            state.language ||
            null
        );

    } catch (error) {

        console.warn(
            "Unable to read story language.",
            error
        );


        return null;

    }

}


/* =========================================================
   STORY LANGUAGE DETAILS
   ========================================================= */

/*
   بيانات إضافية مرتبطة بلغة القصة
   يتم أخذها أيضًا من:

   sfvx_create_story
*/

function getStoryLanguageDetails() {

    const savedState =
        localStorage.getItem(
            STORY_LANGUAGE_STORAGE_KEY
        );


    if (!savedState) {

        return null;

    }


    try {

        const state =
            JSON.parse(
                savedState
            );


        return (
            state.languageDetails ||
            null
        );

    } catch (error) {

        console.warn(
            "Unable to read story language details.",
            error
        );


        return null;

    }

}


/* =========================================================
   READ STORY AUDIENCE DATA
   ========================================================= */

function getAudienceStoryData() {

    const storageKey =
        getStoryDataStorageKey();

    const savedState =
        localStorage.getItem(
            storageKey
        );

    if (!savedState) {

        return {};

    }

    try {

        return (
            JSON.parse(
                savedState
            ) || {}
        );

    } catch (error) {

        console.warn(
            "Unable to read story audience data.",
            error
        );

        return {};

    }

}


/* =========================================================
   TARGETING MODE
   ========================================================= */

function getTargetingMode() {

    const state =
        getAudienceStoryData();


    return (
        state.targetingMode ||
        null
    );

}


/* ========================================================= 
   TARGET COUNTRIES 
   ========================================================= */ 
 
function getTargetCountries() { 
 
    const state = 
        getAudienceStoryData(); 
 
 
    /* 
       country.js يحفظ الاسم الرسمي: 
 
       countries 
 
       ويوجد أيضًا: 
 
       targetCountries 
 
       للتوافق مع الصفحات القديمة. 
    */ 
 
    if ( 
        Array.isArray(state.countries) && 
        state.countries.length > 0 
    ) { 
 
        return [ 
            ...state.countries 
        ]; 
 
    } 
 
 
    if ( 
        Array.isArray(state.targetCountries) && 
        state.targetCountries.length > 0 
    ) { 
 
        return [ 
            ...state.targetCountries 
        ]; 
 
    } 
 
 
    return []; 
 
}
/* =========================================================
   TARGET AUDIENCE
   ========================================================= */

function getTargetAudience() {

    return getTargetCountries();

}


/* =========================================================
   CONTEXT DISPLAY
   ========================================================= */

function updateContextDisplay() {

    const storyLanguage =
        getStoryLanguage();

    const audience =
        getTargetAudience();

    const targetingMode =
        getTargetingMode();


    /* =====================================================
       STORY LANGUAGE
       ===================================================== */

    if (storyLanguageDisplay) {

        if (storyLanguage) {

            storyLanguageDisplay.textContent =
                formatStoryLanguage(
                    storyLanguage
                );

        } else {

            storyLanguageDisplay.textContent =
                t(
                    "noStoryLanguage"
                );

        }

    }


    /* =====================================================
       TARGET AUDIENCE
       ===================================================== */

    if (targetAudienceDisplay) {

        if (
            targetingMode === "language"
        ) {

            targetAudienceDisplay.textContent =
                `جميع الدول الناطقة بـ ${formatStoryLanguage(storyLanguage)}`;

        }

        else if (
            targetingMode === "arab-world"
        ) {

            targetAudienceDisplay.textContent =
                "العالم العربي";

        }

        else if (
            targetingMode === "world"
        ) {

            targetAudienceDisplay.textContent =
                "جميع الدول";

        }

        else if (
            targetingMode === "specific" &&
            Array.isArray(audience) &&
            audience.length > 0
        ) {

            targetAudienceDisplay.textContent =
                `${audience.length} دول محددة`;

        }

        else {

            targetAudienceDisplay.textContent =
                t(
                    "noAudience"
                );

        }

    }

}


/* =========================================================
   STORY LANGUAGE FORMATTER
   ========================================================= */

function formatStoryLanguage(
    code
) {

    const languages = {

        ar:
            "العربية",

        en:
            "English",

        fr:
            "Français",

        de:
            "Deutsch",

        es:
            "Español",

        it:
            "Italiano",

        pt:
            "Português",

        tr:
            "Türkçe",

        ru:
            "Русский",

        zh:
            "中文",

        ja:
            "日本語",

        ko:
            "한국어",

        hi:
            "हिन्दी"

    };


    return (
        languages[code] ||
        code
    );

}
/* =========================================================
   CHARACTER COUNTERS
   ========================================================= */

function updateCharacterCounters() {

    if (
        titleCounter &&
        storyTitle
    ) {

        titleCounter.textContent =
            `${storyTitle.value.length} / 120`;

    }


    if (
        subtitleCounter &&
        storySubtitle
    ) {

        subtitleCounter.textContent =
            `${storySubtitle.value.length} / 180`;

    }


    if (
        descriptionCounter &&
        storyDescription
    ) {

        descriptionCounter.textContent =
            `${storyDescription.value.length} / 2000`;

    }

}


if (storyTitle) {

    storyTitle.addEventListener(
        "input",
        updateCharacterCounters
    );

}


if (storySubtitle) {

    storySubtitle.addEventListener(
        "input",
        updateCharacterCounters
    );

}


if (storyDescription) {

    storyDescription.addEventListener(
        "input",
        updateCharacterCounters
    );

}


/* =========================================================
   TAGS
   ========================================================= */

if (tagInput) {

    tagInput.addEventListener(
        "keydown",
        event => {

            if (
                event.key !== "Enter" &&
                event.key !== ","
            ) {

                return;

            }


            event.preventDefault();


            addTag(
                tagInput.value
            );

        }
    );

}


function addTag(value) {

    const normalized =
        value
            .trim()
            .replace(
                /^#/,
                ""
            );


    if (!normalized) {

        showToast(
            t("emptyTag")
        );

        return;

    }


    if (
        tags.length >= 10
    ) {

        showToast(
            t("tagsLimit")
        );

        return;

    }


    const exists =
        tags.some(
            tag =>
                tag.toLowerCase() ===
                normalized.toLowerCase()
        );


    if (exists) {

        tagInput.value =
            "";

        return;

    }


    tags.push(
        normalized
    );


    tagInput.value =
        "";


    renderTags();

}


function removeTag(index) {

    tags.splice(
        index,
        1
    );


    renderTags();

}


function renderTags() {

    if (!tagsContainer) {
        return;
    }


    tagsContainer.innerHTML =
        "";


    tags.forEach(
        (tag, index) => {

            const element =
                document.createElement(
                    "span"
                );


            element.className =
                "tag";


            element.innerHTML = `

                <span>
                    ${escapeHTML(tag)}
                </span>

                <button
                    type="button"
                    class="tag-remove"
                    aria-label="Remove"
                >
                    ×
                </button>

            `;


            const removeButton =
                element.querySelector(
                    ".tag-remove"
                );


            if (
                removeButton
            ) {

                removeButton.addEventListener(
                    "click",
                    () =>
                        removeTag(
                            index
                        )
                );

            }


            tagsContainer.appendChild(
                element
            );

        }
    );

}


/* =========================================================
   ESCAPE HTML
   ========================================================= */

function escapeHTML(value) {

    return String(value)
        .replaceAll(
            "&",
            "&amp;"
        )
        .replaceAll(
            "<",
            "&lt;"
        )
        .replaceAll(
            ">",
            "&gt;"
        )
        .replaceAll(
            '"',
            "&quot;"
        )
        .replaceAll(
            "'",
            "&#039;"
        );

}


/* =========================================================
   AGE RATING
   ========================================================= */

function getSelectedAgeRating() {

    const selected =
        document.querySelector(
            'input[name="ageRating"]:checked'
        );


    return selected
        ? selected.value
        : "";

}


/* =========================================================
   VALIDATION
   ========================================================= */

function validateForm() {

    clearErrors();


    let valid =
        true;


    const title =
        storyTitle.value.trim();


    const description =
        storyDescription.value.trim();


    if (!title) {

        showFieldError(
            "titleError",
            "storyTitle",
            t("titleRequired")
        );


        valid =
            false;

    }

    else if (
        title.length < 2
    ) {

        showFieldError(
            "titleError",
            "storyTitle",
            t("titleTooShort")
        );


        valid =
            false;

    }


    if (!description) {

        showFieldError(
            "descriptionError",
            "storyDescription",
            t("descriptionRequired")
        );


        valid =
            false;

    }

    else if (
        description.length < 10
    ) {

        showFieldError(
            "descriptionError",
            "storyDescription",
            t("descriptionTooShort")
        );


        valid =
            false;

    }


    if (
        !storyGenre.value
    ) {

        showFieldError(
            "genreError",
            "storyGenre",
            t("genreRequired")
        );


        valid =
            false;

    }


    if (
        !getSelectedAgeRating()
    ) {

        showFieldError(
            "ageError",
            null,
            t("ageRequired")
        );


        valid =
            false;

    }


    return valid;

}


function showFieldError(
    errorId,
    fieldId,
    message
) {

    const error =
        document.getElementById(
            errorId
        );


    if (!error) {
        return;
    }


    error.textContent =
        message;


    error.classList.add(
        "visible"
    );


    if (fieldId) {

        const field =
            document.getElementById(
                fieldId
            );


        if (field) {

            field
                .closest(
                    ".form-group"
                )
                ?.classList.add(
                    "has-error"
                );

        }

    }

}


function clearErrors() {

    document
        .querySelectorAll(
            ".field-error"
        )
        .forEach(
            element => {

                element.textContent =
                    "";

                element.classList.remove(
                    "visible"
                );

            }
        );


    document
        .querySelectorAll(
            ".form-group"
        )
        .forEach(
            element => {

                element.classList.remove(
                    "has-error"
                );

            }
        );

}


/* =========================================================
   COLLECT DATA
   ========================================================= */

function collectDetailsData() {

    return {

        title:
            storyTitle.value.trim(),

        subtitle:
            storySubtitle.value.trim(),

        description:
            storyDescription.value.trim(),

        genre:
            storyGenre.value,

        tags:
            [...tags],

        ageRating:
            getSelectedAgeRating(),

        updatedAt:
            new Date().toISOString()

    };

}


/* =========================================================
   SAVE DETAILS
   ========================================================= */

function saveDetails() {

    const data =
        collectDetailsData();


    localStorage.setItem(
        DETAILS_STORAGE_KEY,
        JSON.stringify(
            data
        )
    );


    /*
       Also merge the data into the global
       story state if it exists.
    */

    mergeIntoStoryState(
        data
    );

}


/* =========================================================
   GLOBAL STORY STATE
   ========================================================= */

function mergeIntoStoryState(
    details
) {

    const key =
        "sfvx_story_state";


    let state =
        {};


    const existing =
        localStorage.getItem(
            key
        );


    if (existing) {

        try {

            state =
                JSON.parse(
                    existing
                ) || {};

        } catch (error) {

            state =
                {};

        }

    }


    state.details = {

        ...(state.details || {}),

        ...details

    };


    /*
       Keep direct fields too.
       This makes the data easier for
       future modules to consume.
    */

    state.title =
        details.title;


    state.subtitle =
        details.subtitle;


    state.description =
        details.description;


    state.genre =
        details.genre;


    state.tags =
        details.tags;


    state.ageRating =
        details.ageRating;


    state.currentStep =
        "details";


    state.updatedAt =
        details.updatedAt;


    localStorage.setItem(
        key,
        JSON.stringify(
            state
        )
    );

}


/* =========================================================
   RESTORE DETAILS
   ========================================================= */

function restoreDetails() {

    const saved =
        localStorage.getItem(
            DETAILS_STORAGE_KEY
        );


    if (!saved) {
        return;
    }


    try {

        const data =
            JSON.parse(
                saved
            );


        storyTitle.value =
            data.title ||
            "";


        storySubtitle.value =
            data.subtitle ||
            "";


        storyDescription.value =
            data.description ||
            "";


        storyGenre.value =
            data.genre ||
            "";


        tags =
            Array.isArray(
                data.tags
            )
                ? data.tags
                : [];


        if (
            data.ageRating
        ) {

            const radio =
                document.querySelector(
                    `input[name="ageRating"][value="${data.ageRating}"]`
                );


            if (radio) {

                radio.checked =
                    true;

            }

        }


        renderTags();

        updateCharacterCounters();

    } catch (error) {

        console.warn(
            "Unable to restore story details.",
            error
        );

    }

}


/* =========================================================
   SAVE DRAFT
   ========================================================= */

function saveDraft() {

    saveDetails();


    const key =
        "sfvx_story_state";


    let state =
        {};


    try {

        state =
            JSON.parse(
                localStorage.getItem(
                    key
                )
            ) || {};

    } catch (error) {

        state =
            {};

    }


    state.status =
        "draft";


    state.lastSavedStep =
        "details";


    state.lastSavedAt =
        new Date().toISOString();


    localStorage.setItem(
        key,
        JSON.stringify(
            state
        )
    );


    showToast(
        t("draftSaved")
    );

}


if (
    saveDraftButton
) {

    saveDraftButton.addEventListener(
        "click",
        saveDraft
    );

}


/* =========================================================
   FORM SUBMIT
   ========================================================= */

if (
    detailsForm
) {

    detailsForm.addEventListener(
        "submit",
        event => {

            event.preventDefault();


            if (
                !validateForm()
            ) {

                return;

            }


            saveDetails();


            showToast(
                t("storySaved")
            );


            /*
               Next module:
               series
            */

            setTimeout(
                () => {

                    window.location.href =
                        "../series/series.html";

                },
                350
            );

        }
    );

}


/* =========================================================
   BACK
   ========================================================= */

if (
    backButton
) {

    backButton.addEventListener(
        "click",
        () => {

            window.location.href =
                "../country/country.html";

        }
    );

}


/* =========================================================
   HOME
   ========================================================= */

if (
    homeButton
) {

    homeButton.addEventListener(
        "click",
        () => {

            window.location.href =
                "../../index.html";

        }
    );

}


/* =========================================================
   AUTO SAVE
   ========================================================= */

let autoSaveTimer;


function scheduleAutoSave() {

    clearTimeout(
        autoSaveTimer
    );


    autoSaveTimer =
        setTimeout(
            () => {

                saveDetails();

            },
            700
        );

}


[
    storyTitle,
    storySubtitle,
    storyDescription,
    storyGenre,
    tagInput
]
.forEach(
    element => {

        if (!element) {
            return;
        }


        element.addEventListener(
            "input",
            scheduleAutoSave
        );


        element.addEventListener(
            "change",
            scheduleAutoSave
        );

    }
);


document
    .querySelectorAll(
        'input[name="ageRating"]'
    )
    .forEach(
        element => {

            element.addEventListener(
                "change",
                scheduleAutoSave
            );

        }
    );


/* =========================================================
   TOAST
   ========================================================= */

let toastTimer;


function showToast(
    message
) {

    if (
        !toast ||
        !toastMessage
    ) {

        return;

    }


    clearTimeout(
        toastTimer
    );


    toastMessage.textContent =
        message;


    toast.classList.add(
        "show"
    );


    toastTimer =
        setTimeout(
            () => {

                toast.classList.remove(
                    "show"
                );

            },
            2500
        );

}


/* =========================================================
   LOADER
   ========================================================= */

function hideLoader() {

    setTimeout(
        () => {

            if (
                pageLoader
            ) {

                pageLoader.classList.add(
                    "hidden"
                );

            }

        },
        250
    );

}


/* =========================================================
   INITIALIZATION
   ========================================================= */

function initializeDetailsPage() {

    renderLanguageMenu();

    restoreDetails();

    applyInterfaceLanguage();

    renderTags();

    updateCharacterCounters();

    updateContextDisplay();

    hideLoader();

}


document.addEventListener(
    "DOMContentLoaded",
    initializeDetailsPage
);