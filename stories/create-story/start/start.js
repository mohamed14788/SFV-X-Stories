/* ============================================================
   SFV-X STORIES
   CREATE STORY / START
   Main interaction controller
============================================================ */

"use strict";


/* ============================================================
   APPLICATION CONFIGURATION
============================================================ */

const SFVX_START_CONFIG = {

    storageKeys: {

        selectedOption:
            "sfvx_create_story_selected_option",

        /* Interface language, shared with the rest of
           the create-story flow. NOT the story language
           ("sfvx_create_story_language"). */
        language:
            "sfvx_interface_language",

        drafts:
            "sfvx_story_drafts",

        pendingImport:
            "sfvx_pending_story_import"

    },


    routes: {

        write:
            "../language/language.html?source=write",

        import:
            "../language/language.html?source=import",

        draft:
            "../language/language.html?source=draft"

    },


    supportedLanguages: [
        "ar",
        "en",
        "fr",
        "es"
    ]

};


/* ============================================================
   TRANSLATIONS
============================================================ */

const translations = {

    ar: {

        document: {
            title:
                "أنشئ قصتك | SFV-X Stories"
        },

        nav: {
            createStory:
                "إنشاء قصتك",

            back:
                "العودة"
        },

        language: {
            arabic:
                "العربية",

            english:
                "English",

            french:
                "Français",

            spanish:
                "Español"
        },

        hero: {

            badge:
                "SFV-X STORY CREATOR",

            smallTitle:
                "حوّل خيالك إلى",

            mainTitle:
                "عالم يُروى",

            description:
                "ابدأ قصتك بالطريقة التي تناسبك. اكتب من الصفر، استورد عملك، أو تابع مسودة توقفت عندها.",

            meta1:
                "كتابة مباشرة",

            meta2:
                "حفظ تلقائي",

            meta3:
                "فصول ومسودات"
        },

        creation: {

            eyebrow:
                "اختر نقطة البداية",

            title:
                "كيف تريد إنشاء قصتك؟",

            step:
                "البداية"
        },

        cards: {

            recommended:
                "الموصى به",

            write: {

                title:
                    "اكتب قصتك",

                description:
                    "ابدأ من صفحة بيضاء واكتب قصتك مباشرة داخل محرر SFV-X المتطور.",

                feature1:
                    "محرر كتابة متطور",

                feature2:
                    "حفظ تلقائي للمسودة",

                feature3:
                    "إضافة الفصول لاحقًا",

                button:
                    "ابدأ الكتابة"
            },

            import: {

                title:
                    "استورد قصتك",

                description:
                    "لديك قصة مكتوبة بالفعل؟ ارفع ملفك ودع SFV-X يساعدك على تنظيمها إلى فصول.",

                feature1:
                    "DOCX و PDF و TXT و EPUB",

                feature2:
                    "تنظيم الكتاب إلى فصول",

                feature3:
                    "مراجعة المحتوى قبل الحفظ",

                button:
                    "استيراد ملف"
            },

            draft: {

                title:
                    "أكمل مسودة",

                description:
                    "توقفت في منتصف الطريق؟ مسوداتك محفوظة. عد إلى آخر مكان توقفت عنده وأكمل الكتابة.",

                feature1:
                    "استكمال من آخر موضع",

                feature2:
                    "محفوظات الإصدارات",

                feature3:
                    "لا تفقد ما كتبته",

                button:
                    "عرض المسودات",

                saved:
                    "مسودة محفوظة"
            }
        },

        drafts: {

            eyebrow:
                "محفوظة لك",

            title:
                "استكمل من حيث توقفت",

            hide:
                "إخفاء",

            resume:
                "متابعة",

            empty:
                "لا توجد مسودات محفوظة حاليًا. ابدأ قصة جديدة وسيتم حفظها هنا.",

            words:
                "كلمة",

            chapter:
                "الفصل",

            lastSaved:
                "آخر حفظ"
        },

        info: {

            title:
                "لا تقلق بشأن إكمال القصة الآن",

            description:
                "يمكنك حفظ عملك كمسودة في أي وقت والعودة إليه لاحقًا. لن تحتاج إلى البدء من جديد."
        },

        footer: {

            text:
                "اصنع. اكتب. انشر. دع قصتك تعيش.",

            status:
                "نظام القصص متصل"
        },

        importModal: {

            title:
                "استيراد قصتك",

            description:
                "اختر ملف القصة من جهازك. يمكنك تنظيمه إلى فصول في الخطوات التالية.",

            dropTitle:
                "اسحب الملف هنا",

            dropSubtitle:
                "أو اضغط لاختيار ملف",

            cancel:
                "إلغاء",

            continue:
                "متابعة"
        },

        loader: {

            loading:
                "جاري تجهيز مساحة الكتابة..."
        },

        toast: {

            optionSelected:
                "تم اختيار طريقة إنشاء القصة",

            fileSelected:
                "تم اختيار الملف بنجاح",

            fileRemoved:
                "تمت إزالة الملف",

            noDrafts:
                "لا توجد مسودات محفوظة حاليًا",

            draftSelected:
                "تم اختيار المسودة",

            languageChanged:
                "تم تغيير لغة الواجهة",

            unsupportedFile:
                "نوع الملف غير مدعوم",

            fileTooLarge:
                "حجم الملف أكبر من الحد المسموح به",

            storageError:
                "تعذر الوصول إلى التخزين المحلي"
        }

    },


    en: {

        document: {
            title:
                "Create Your Story | SFV-X Stories"
        },

        nav: {
            createStory:
                "Create Your Story",

            back:
                "Back"
        },

        language: {

            arabic:
                "Arabic",

            english:
                "English",

            french:
                "French",

            spanish:
                "Spanish"
        },

        hero: {

            badge:
                "SFV-X STORY CREATOR",

            smallTitle:
                "Turn your imagination into",

            mainTitle:
                "A World Worth Telling",

            description:
                "Start your story your way. Write from scratch, import your work, or continue a saved draft.",

            meta1:
                "Direct writing",

            meta2:
                "Auto save",

            meta3:
                "Chapters & drafts"
        },

        creation: {

            eyebrow:
                "CHOOSE YOUR STARTING POINT",

            title:
                "How do you want to create your story?",

            step:
                "Start"
        },

        cards: {

            recommended:
                "Recommended",

            write: {

                title:
                    "Write Your Story",

                description:
                    "Start from a blank page and write directly inside the advanced SFV-X editor.",

                feature1:
                    "Advanced writing editor",

                feature2:
                    "Automatic draft saving",

                feature3:
                    "Add chapters later",

                button:
                    "Start Writing"
            },

            import: {

                title:
                    "Import Your Story",

                description:
                    "Already have a story? Upload your file and let SFV-X help organize it into chapters.",

                feature1:
                    "DOCX, PDF, TXT & EPUB",

                feature2:
                    "Organize into chapters",

                feature3:
                    "Review before saving",

                button:
                    "Import File"
            },

            draft: {

                title:
                    "Continue a Draft",

                description:
                    "Stopped halfway? Your drafts are saved. Return to where you left off and keep writing.",

                feature1:
                    "Resume from last position",

                feature2:
                    "Version history",

                feature3:
                    "Never lose your writing",

                button:
                    "View Drafts",

                saved:
                    "Saved Draft"
            }
        },

        drafts: {

            eyebrow:
                "SAVED FOR YOU",

            title:
                "Continue Where You Left Off",

            hide:
                "Hide",

            resume:
                "Resume",

            empty:
                "There are no saved drafts yet. Start a new story and it will appear here.",

            words:
                "words",

            chapter:
                "Chapter",

            lastSaved:
                "Last saved"
        },

        info: {

            title:
                "You don't have to finish your story today",

            description:
                "Save your work as a draft at any time and return later. You never have to start over."
        },

        footer: {

            text:
                "Create. Write. Publish. Let your story live.",

            status:
                "Story system online"
        },

        importModal: {

            title:
                "Import Your Story",

            description:
                "Choose your story file. You can organize it into chapters in the next steps.",

            dropTitle:
                "Drop your file here",

            dropSubtitle:
                "or click to choose a file",

            cancel:
                "Cancel",

            continue:
                "Continue"
        },

        loader: {

            loading:
                "Preparing your writing space..."
        },

        toast: {

            optionSelected:
                "Story creation method selected",

            fileSelected:
                "File selected successfully",

            fileRemoved:
                "File removed",

            noDrafts:
                "There are no saved drafts yet",

            draftSelected:
                "Draft selected",

            languageChanged:
                "Interface language changed",

            unsupportedFile:
                "Unsupported file type",

            fileTooLarge:
                "The file is larger than the allowed limit",

            storageError:
                "Unable to access local storage"
        }

    },


    fr: {

        document: {
            title:
                "Créer votre histoire | SFV-X Stories"
        },

        nav: {
            createStory:
                "Créer votre histoire",

            back:
                "Retour"
        },

        language: {

            arabic:
                "Arabe",

            english:
                "Anglais",

            french:
                "Français",

            spanish:
                "Espagnol"
        },

        hero: {

            badge:
                "SFV-X STORY CREATOR",

            smallTitle:
                "Transformez votre imagination en",

            mainTitle:
                "Un monde à raconter",

            description:
                "Commencez votre histoire comme vous le souhaitez. Écrivez, importez votre œuvre ou reprenez un brouillon.",

            meta1:
                "Écriture directe",

            meta2:
                "Sauvegarde automatique",

            meta3:
                "Chapitres et brouillons"
        },

        creation: {

            eyebrow:
                "CHOISISSEZ VOTRE DÉPART",

            title:
                "Comment voulez-vous créer votre histoire ?",

            step:
                "Départ"
        },

        cards: {

            recommended:
                "Recommandé",

            write: {

                title:
                    "Écrire votre histoire",

                description:
                    "Commencez sur une page blanche et écrivez directement dans l'éditeur SFV-X.",

                feature1:
                    "Éditeur avancé",

                feature2:
                    "Sauvegarde automatique",

                feature3:
                    "Ajoutez des chapitres plus tard",

                button:
                    "Commencer à écrire"
            },

            import: {

                title:
                    "Importer votre histoire",

                description:
                    "Vous avez déjà une histoire ? Importez votre fichier et organisez-le en chapitres.",

                feature1:
                    "DOCX, PDF, TXT et EPUB",

                feature2:
                    "Organisation en chapitres",

                feature3:
                    "Vérification avant sauvegarde",

                button:
                    "Importer un fichier"
            },

            draft: {

                title:
                    "Continuer un brouillon",

                description:
                    "Vous vous êtes arrêté ? Vos brouillons sont sauvegardés. Reprenez là où vous étiez.",

                feature1:
                    "Reprendre au dernier emplacement",

                feature2:
                    "Historique des versions",

                feature3:
                    "Ne perdez jamais votre travail",

                button:
                    "Voir les brouillons",

                saved:
                    "Brouillon sauvegardé"
            }
        },

        drafts: {

            eyebrow:
                "SAUVEGARDÉS POUR VOUS",

            title:
                "Reprendre là où vous vous êtes arrêté",

            hide:
                "Masquer",

            resume:
                "Continuer",

            empty:
                "Aucun brouillon sauvegardé. Commencez une histoire pour la retrouver ici.",

            words:
                "mots",

            chapter:
                "Chapitre",

            lastSaved:
                "Dernière sauvegarde"
        },

        info: {

            title:
                "Vous n'avez pas besoin de terminer aujourd'hui",

            description:
                "Sauvegardez votre travail comme brouillon et revenez plus tard. Vous n'aurez jamais à recommencer."
        },

        footer: {

            text:
                "Créez. Écrivez. Publiez. Faites vivre votre histoire.",

            status:
                "Système d'histoires en ligne"
        },

        importModal: {

            title:
                "Importer votre histoire",

            description:
                "Choisissez votre fichier. Vous pourrez l'organiser en chapitres dans les prochaines étapes.",

            dropTitle:
                "Déposez votre fichier ici",

            dropSubtitle:
                "ou cliquez pour choisir un fichier",

            cancel:
                "Annuler",

            continue:
                "Continuer"
        },

        loader: {

            loading:
                "Préparation de votre espace d'écriture..."
        },

        toast: {

            optionSelected:
                "Méthode de création sélectionnée",

            fileSelected:
                "Fichier sélectionné",

            fileRemoved:
                "Fichier supprimé",

            noDrafts:
                "Aucun brouillon sauvegardé",

            draftSelected:
                "Brouillon sélectionné",

            languageChanged:
                "Langue de l'interface modifiée",

            unsupportedFile:
                "Type de fichier non pris en charge",

            fileTooLarge:
                "Le fichier dépasse la taille autorisée",

            storageError:
                "Impossible d'accéder au stockage local"
        }

    },


    es: {

        document: {
            title:
                "Crea tu historia | SFV-X Stories"
        },

        nav: {
            createStory:
                "Crea tu historia",

            back:
                "Volver"
        },

        language: {

            arabic:
                "Árabe",

            english:
                "Inglés",

            french:
                "Francés",

            spanish:
                "Español"
        },

        hero: {

            badge:
                "SFV-X STORY CREATOR",

            smallTitle:
                "Convierte tu imaginación en",

            mainTitle:
                "Un mundo que contar",

            description:
                "Comienza tu historia como quieras. Escribe desde cero, importa tu trabajo o continúa un borrador guardado.",

            meta1:
                "Escritura directa",

            meta2:
                "Guardado automático",

            meta3:
                "Capítulos y borradores"
        },

        creation: {

            eyebrow:
                "ELIGE TU PUNTO DE PARTIDA",

            title:
                "¿Cómo quieres crear tu historia?",

            step:
                "Inicio"
        },

        cards: {

            recommended:
                "Recomendado",

            write: {

                title:
                    "Escribe tu historia",

                description:
                    "Empieza desde una página en blanco y escribe directamente en el editor avanzado de SFV-X.",

                feature1:
                    "Editor avanzado",

                feature2:
                    "Guardado automático",

                feature3:
                    "Añade capítulos después",

                button:
                    "Empezar a escribir"
            },

            import: {

                title:
                    "Importa tu historia",

                description:
                    "¿Ya tienes una historia? Sube tu archivo y SFV-X te ayudará a organizarlo en capítulos.",

                feature1:
                    "DOCX, PDF, TXT y EPUB",

                feature2:
                    "Organización por capítulos",

                feature3:
                    "Revisión antes de guardar",

                button:
                    "Importar archivo"
            },

            draft: {

                title:
                    "Continuar borrador",

                description:
                    "¿Te detuviste a mitad? Tus borradores están guardados. Vuelve al punto donde lo dejaste.",

                feature1:
                    "Continuar desde el último punto",

                feature2:
                    "Historial de versiones",

                feature3:
                    "Nunca pierdas tu trabajo",

                button:
                    "Ver borradores",

                saved:
                    "Borrador guardado"
            }
        },

        drafts: {

            eyebrow:
                "GUARDADOS PARA TI",

            title:
                "Continúa donde lo dejaste",

            hide:
                "Ocultar",

            resume:
                "Continuar",

            empty:
                "No hay borradores guardados. Comienza una historia y aparecerá aquí.",

            words:
                "palabras",

            chapter:
                "Capítulo",

            lastSaved:
                "Último guardado"
        },

        info: {

            title:
                "No tienes que terminar tu historia hoy",

            description:
                "Guarda tu trabajo como borrador y vuelve más tarde. Nunca tendrás que empezar de nuevo."
        },

        footer: {

            text:
                "Crea. Escribe. Publica. Haz que tu historia cobre vida.",

            status:
                "Sistema de historias conectado"
        },

        importModal: {

            title:
                "Importa tu historia",

            description:
                "Elige el archivo de tu historia. Podrás organizarlo en capítulos en los siguientes pasos.",

            dropTitle:
                "Arrastra tu archivo aquí",

            dropSubtitle:
                "o haz clic para elegir un archivo",

            cancel:
                "Cancelar",

            continue:
                "Continuar"
        },

        loader: {

            loading:
                "Preparando tu espacio de escritura..."
        },

        toast: {

            optionSelected:
                "Método de creación seleccionado",

            fileSelected:
                "Archivo seleccionado correctamente",

            fileRemoved:
                "Archivo eliminado",

            noDrafts:
                "No hay borradores guardados",

            draftSelected:
                "Borrador seleccionado",

            languageChanged:
                "Idioma de la interfaz cambiado",

            unsupportedFile:
                "Tipo de archivo no compatible",

            fileTooLarge:
                "El archivo supera el tamaño permitido",

            storageError:
                "No se puede acceder al almacenamiento local"
        }

    }

};


/* ============================================================
   APPLICATION STATE
============================================================ */

const state = {

    currentLanguage:
        "ar",

    selectedOption:
        null,

    selectedFile:
        null,

    drafts:
        [],

    toastTimer:
        null,

    loaderTimer:
        null

};


/* ============================================================
   DOM REFERENCES
============================================================ */

const elements = {

    html:
        document.documentElement,

    pageLoader:
        document.getElementById("pageLoader"),

    languageButton:
        document.getElementById("languageButton"),

    languageMenu:
        document.getElementById("languageMenu"),

    currentLanguageLabel:
        document.getElementById("currentLanguageLabel"),

    languageOptions:
        document.querySelectorAll(".language-option"),

    cards:
        document.querySelectorAll(".creation-card"),

    actionButtons:
        document.querySelectorAll("[data-action]"),

    draftSection:
        document.getElementById("draftSection"),

    draftList:
        document.getElementById("draftList"),

    draftCount:
        document.getElementById("draftCount"),

    hideDraftsButton:
        document.getElementById("hideDraftsButton"),

    importModal:
        document.getElementById("importModal"),

    closeImportModal:
        document.getElementById("closeImportModal"),

    cancelImport:
        document.getElementById("cancelImport"),

    continueImport:
        document.getElementById("continueImport"),

    storyFileInput:
        document.getElementById("storyFileInput"),

    uploadZone:
        document.getElementById("uploadZone"),

    selectedFile:
        document.getElementById("selectedFile"),

    selectedFileName:
        document.getElementById("selectedFileName"),

    selectedFileSize:
        document.getElementById("selectedFileSize"),

    removeSelectedFile:
        document.getElementById("removeSelectedFile"),

    toast:
        document.getElementById("toast"),

    toastIcon:
        document.getElementById("toastIcon"),

    toastMessage:
        document.getElementById("toastMessage")

};


/* ============================================================
   INITIALIZATION
============================================================ */

document.addEventListener(
    "DOMContentLoaded",
    initializeApplication
);


function initializeApplication() {

    loadStoredState();

    initializeLanguage();

    initializeCreationCards();

    initializeActionButtons();

    initializeLanguageMenu();

    initializeDraftSystem();

    initializeImportSystem();

    initializeGlobalEvents();

    initializePageLoader();

    exposePublicAPI();

}


/* ============================================================
   STORAGE
============================================================ */

function loadStoredState() {

    try {

        const storedLanguage =
            localStorage.getItem(
                SFVX_START_CONFIG.storageKeys.language
            );

        if (
            storedLanguage &&
            SFVX_START_CONFIG.supportedLanguages.includes(
                storedLanguage
            )
        ) {

            state.currentLanguage =
                storedLanguage;

        } else {

            /* Default Arabic, like every other
               create-story page; the user can switch
               from the language menu. */
            state.currentLanguage =
                "ar";

        }


        const storedOption =
            localStorage.getItem(
                SFVX_START_CONFIG.storageKeys.selectedOption
            );

        if (
            storedOption === "write" ||
            storedOption === "import" ||
            storedOption === "draft"
        ) {

            state.selectedOption =
                storedOption;

        }


        const storedDrafts =
            localStorage.getItem(
                SFVX_START_CONFIG.storageKeys.drafts
            );

        if (storedDrafts) {

            const parsedDrafts =
                JSON.parse(storedDrafts);

            if (Array.isArray(parsedDrafts)) {

                state.drafts =
                    parsedDrafts;

            }

        }

    } catch (error) {

        console.warn(
            "SFV-X storage could not be loaded.",
            error
        );

        state.drafts = [];

        showToast(
            getTranslation(
                "toast.storageError"
            ),
            "!"
        );

    }

}


/* ============================================================
   INITIAL LANGUAGE DETECTION
============================================================ */

function detectInitialLanguage() {

    const browserLanguage =
        (
            navigator.language ||
            navigator.userLanguage ||
            "ar"
        ).toLowerCase();


    if (browserLanguage.startsWith("ar")) {
        return "ar";
    }


    if (browserLanguage.startsWith("en")) {
        return "en";
    }


    if (browserLanguage.startsWith("fr")) {
        return "fr";
    }


    if (browserLanguage.startsWith("es")) {
        return "es";
    }


    return "ar";

}


/* ============================================================
   LANGUAGE INITIALIZATION
============================================================ */

function initializeLanguage() {

    applyLanguage(
        state.currentLanguage,
        false
    );

}


/* ============================================================
   APPLY LANGUAGE
============================================================ */

function applyLanguage(
    language,
    showNotification = true
) {

    if (
        !SFVX_START_CONFIG.supportedLanguages.includes(
            language
        )
    ) {
        language = "ar";
    }


    state.currentLanguage =
        language;


    const translation =
        translations[language];


    if (!translation) {
        return;
    }


    elements.html.lang =
        language;


    elements.html.dir =
        language === "ar"
            ? "rtl"
            : "ltr";


    document.title =
        translation.document.title;


    const translationElements =
        document.querySelectorAll(
            "[data-i18n]"
        );


    translationElements.forEach(
        element => {

            const key =
                element.getAttribute(
                    "data-i18n"
                );

            const value =
                getTranslation(
                    key,
                    language
                );


            if (value !== null) {

                element.textContent =
                    value;

            }

        }
    );


    const ariaElements =
        document.querySelectorAll(
            "[data-i18n-aria]"
        );


    ariaElements.forEach(
        element => {

            const key =
                element.getAttribute(
                    "data-i18n-aria"
                );

            const value =
                getTranslation(
                    key,
                    language
                );


            if (value !== null) {

                element.setAttribute(
                    "aria-label",
                    value
                );

            }

        }
    );


    updateLanguageButton(
        language
    );


    updateLanguageOptions(
        language
    );


    /* Persist only a user-initiated switch, so merely
       opening this page never overwrites a stored
       interface language it does not support. */
    if (showNotification) {

    try {

        localStorage.setItem(
            SFVX_START_CONFIG.storageKeys.language,
            language
        );

    } catch (error) {

        console.warn(
            "Could not save language preference.",
            error
        );

    }

    }


    if (showNotification) {

        showToast(
            translation.toast.languageChanged,
            "✓"
        );

    }

}


/* ============================================================
   GET TRANSLATION
============================================================ */

function getTranslation(
    key,
    language = state.currentLanguage
) {

    const source =
        translations[language];

    if (!source) {
        return null;
    }


    const parts =
        key.split(".");


    let value =
        source;


    for (const part of parts) {

        if (
            value &&
            Object.prototype.hasOwnProperty.call(
                value,
                part
            )
        ) {

            value =
                value[part];

        } else {

            return null;

        }

    }


    return typeof value === "string"
        ? value
        : null;

}


/* ============================================================
   LANGUAGE BUTTON
============================================================ */

function updateLanguageButton(
    language
) {

    const labels = {

        ar:
            getTranslation(
                "language.arabic",
                language
            ),

        en:
            getTranslation(
                "language.english",
                language
            ),

        fr:
            getTranslation(
                "language.french",
                language
            ),

        es:
            getTranslation(
                "language.spanish",
                language
            )

    };


    elements.currentLanguageLabel.textContent =
        labels[language] ||
        language;

}


/* ============================================================
   LANGUAGE OPTIONS
============================================================ */

function updateLanguageOptions(
    language
) {

    elements.languageOptions.forEach(
        option => {

            const optionLanguage =
                option.dataset.language;

            option.classList.toggle(
                "active",
                optionLanguage === language
            );

        }
    );

}


/* ============================================================
   LANGUAGE MENU
============================================================ */

function initializeLanguageMenu() {

    elements.languageButton.addEventListener(
        "click",
        event => {

            event.stopPropagation();

            toggleLanguageMenu();

        }
    );


    elements.languageOptions.forEach(
        option => {

            option.addEventListener(
                "click",
                () => {

                    const language =
                        option.dataset.language;

                    applyLanguage(
                        language
                    );

                    closeLanguageMenu();

                }
            );

        }
    );


    document.addEventListener(
        "click",
        event => {

            if (
                !elements.languageMenu.contains(
                    event.target
                ) &&
                !elements.languageButton.contains(
                    event.target
                )
            ) {

                closeLanguageMenu();

            }

        }
    );

}


function toggleLanguageMenu() {

    const isOpen =
        elements.languageMenu.classList.contains(
            "open"
        );


    if (isOpen) {

        closeLanguageMenu();

    } else {

        openLanguageMenu();

    }

}


function openLanguageMenu() {

    elements.languageMenu.classList.add(
        "open"
    );

    elements.languageMenu.setAttribute(
        "aria-hidden",
        "false"
    );

    elements.languageButton.setAttribute(
        "aria-expanded",
        "true"
    );

}


function closeLanguageMenu() {

    elements.languageMenu.classList.remove(
        "open"
    );

    elements.languageMenu.setAttribute(
        "aria-hidden",
        "true"
    );

    elements.languageButton.setAttribute(
        "aria-expanded",
        "false"
    );

}


/* ============================================================
   CREATION CARDS
============================================================ */

function initializeCreationCards() {

    elements.cards.forEach(
        card => {

            card.addEventListener(
                "click",
                event => {

                    if (
                        event.target.closest(
                            "button"
                        )
                    ) {
                        return;
                    }


                    selectCard(
                        card.dataset.option
                    );

                }
            );


            card.addEventListener(
                "keydown",
                event => {

                    if (
                        event.key === "Enter" ||
                        event.key === " "
                    ) {

                        event.preventDefault();

                        selectCard(
                            card.dataset.option
                        );

                    }

                }
            );

        }
    );


    restoreSelectedCard();

}


function selectCard(
    option
) {

    state.selectedOption =
        option;


    elements.cards.forEach(
        card => {

            card.classList.toggle(
                "selected",
                card.dataset.option === option
            );

        }
    );


    try {

        localStorage.setItem(
            SFVX_START_CONFIG.storageKeys.selectedOption,
            option
        );

    } catch (error) {

        console.warn(
            "Could not save selected option.",
            error
        );

    }


    showToast(
        getTranslation(
            "toast.optionSelected"
        ),
        "✓"
    );

}


function restoreSelectedCard() {

    if (!state.selectedOption) {
        return;
    }


    elements.cards.forEach(
        card => {

            card.classList.toggle(
                "selected",
                card.dataset.option === state.selectedOption
            );

        }
    );

}


/* ============================================================
   ACTION BUTTONS
============================================================ */

function initializeActionButtons() {

    elements.actionButtons.forEach(
        button => {

            button.addEventListener(
                "click",
                event => {

                    event.preventDefault();

                    const action =
                        button.dataset.action;

                    handleCreationAction(
                        action
                    );

                }
            );

        }
    );

}


function handleCreationAction(
    action
) {

    selectCard(
        action
    );


    switch (action) {

        case "write":

            navigateToNextStep(
                "write"
            );

            break;


        case "import":

            openImportModal();

            break;


        case "draft":

            showDrafts();

            break;


        default:

            break;

    }

}


/* ============================================================
   NAVIGATION
============================================================ */

function navigateToNextStep(
    action
) {

    const route =
        SFVX_START_CONFIG.routes[action];


    if (!route) {
        return;
    }


    startPageTransition(
        route
    );

}


function startPageTransition(
    destination
) {

    document.body.classList.add(
        "navigating"
    );


    if (elements.pageLoader) {

        elements.pageLoader.classList.remove(
            "loaded"
        );

        elements.pageLoader.setAttribute(
            "aria-hidden",
            "false"
        );

    }


    window.setTimeout(
        () => {

            window.location.href =
                destination;

        },
        350
    );

}


/* ============================================================
   DRAFT SYSTEM
============================================================ */

function initializeDraftSystem() {

    renderDrafts();

    updateDraftCount();


    elements.hideDraftsButton.addEventListener(
        "click",
        hideDrafts
    );

}


function updateDraftCount() {

    elements.draftCount.textContent =
        state.drafts.length;

}


function showDrafts() {

    if (!state.drafts.length) {

        elements.draftSection.classList.remove(
            "hidden"
        );

        renderDrafts();

        showToast(
            getTranslation(
                "toast.noDrafts"
            ),
            "i"
        );

        scrollToDrafts();

        return;

    }


    renderDrafts();

    elements.draftSection.classList.remove(
        "hidden"
    );

    scrollToDrafts();

}


function hideDrafts() {

    elements.draftSection.classList.add(
        "hidden"
    );

}


function scrollToDrafts() {

    window.setTimeout(
        () => {

            elements.draftSection.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        },
        80
    );

}


function renderDrafts() {

    updateDraftCount();


    if (!state.drafts.length) {

        elements.draftList.innerHTML = `
            <div class="empty-drafts">
                ${escapeHTML(
                    getTranslation(
                        "drafts.empty"
                    )
                )}
            </div>
        `;

        return;

    }


    elements.draftList.innerHTML =
        state.drafts
            .slice(0, 6)
            .map(
                draft =>
                    createDraftHTML(
                        draft
                    )
            )
            .join("");


    const resumeButtons =
        elements.draftList.querySelectorAll(
            "[data-resume-draft]"
        );


    resumeButtons.forEach(
        button => {

            button.addEventListener(
                "click",
                () => {

                    const draftId =
                        button.dataset.resumeDraft;

                    resumeDraft(
                        draftId
                    );

                }
            );

        }
    );

}


function createDraftHTML(
    draft
) {

    const title =
        draft.title ||
        "Untitled Story";


    const chapter =
        draft.chapter ||
        1;


    const words =
        Number.isFinite(
            Number(draft.words)
        )
            ? Number(draft.words)
            : 0;


    const lastSaved =
        formatDate(
            draft.updatedAt
        );


    return `
        <article class="draft-item">

            <div class="draft-cover">
                SFV-X
            </div>

            <div class="draft-info">

                <h3 class="draft-title">
                    ${escapeHTML(title)}
                </h3>

                <p class="draft-chapter">
                    ${escapeHTML(
                        getTranslation("drafts.chapter")
                    )}
                    ${escapeHTML(String(chapter))}
                    ·
                    ${escapeHTML(String(words))}
                    ${escapeHTML(
                        getTranslation("drafts.words")
                    )}
                </p>

                <div class="draft-meta">
                    ${escapeHTML(
                        getTranslation("drafts.lastSaved")
                    )}
                    :
                    ${escapeHTML(lastSaved)}
                </div>

            </div>

            <button
                type="button"
                class="resume-button"
                data-resume-draft="${escapeHTML(
                    String(draft.id)
                )}"
            >
                ${escapeHTML(
                    getTranslation("drafts.resume")
                )}
            </button>

        </article>
    `;

}


function resumeDraft(
    draftId
) {

    const draft =
        state.drafts.find(
            item =>
                String(item.id) ===
                String(draftId)
        );


    if (!draft) {

        showToast(
            getTranslation(
                "toast.noDrafts"
            ),
            "!"
        );

        return;

    }


    try {

        localStorage.setItem(
            "sfvx_active_story_draft",
            JSON.stringify(draft)
        );

    } catch (error) {

        console.warn(
            "Could not save active draft.",
            error
        );

    }


    selectCard(
        "draft"
    );


    showToast(
        getTranslation(
            "toast.draftSelected"
        ),
        "✓"
    );


    window.setTimeout(
        () => {

            navigateToNextStep(
                "draft"
            );

        },
        450
    );

}


/* ============================================================
   DATE FORMATTER
============================================================ */

function formatDate(
    value
) {

    if (!value) {
        return "—";
    }


    const date =
        new Date(value);


    if (
        Number.isNaN(
            date.getTime()
        )
    ) {
        return "—";
    }


    const localeMap = {

        ar:
            "ar-EG",

        en:
            "en-US",

        fr:
            "fr-FR",

        es:
            "es-ES"

    };


    try {

        return new Intl.DateTimeFormat(
            localeMap[state.currentLanguage] ||
            "ar-EG",
            {
                dateStyle: "medium",
                timeStyle: "short"
            }
        ).format(
            date
        );

    } catch (error) {

        return date.toLocaleString();

    }

}


/* ============================================================
   IMPORT SYSTEM
============================================================ */

function initializeImportSystem() {

    elements.closeImportModal.addEventListener(
        "click",
        closeImportModal
    );


    elements.cancelImport.addEventListener(
        "click",
        closeImportModal
    );


    elements.continueImport.addEventListener(
        "click",
        continueImport
    );


    elements.storyFileInput.addEventListener(
        "change",
        handleFileInput
    );


    elements.removeSelectedFile.addEventListener(
        "click",
        removeSelectedFile
    );


    initializeDragAndDrop();

}


function openImportModal() {

    elements.importModal.classList.add(
        "open"
    );

    elements.importModal.setAttribute(
        "aria-hidden",
        "false"
    );


    document.body.style.overflow =
        "hidden";


    window.setTimeout(
        () => {

            elements.storyFileInput.focus();

        },
        150
    );

}


function closeImportModal() {

    elements.importModal.classList.remove(
        "open"
    );

    elements.importModal.setAttribute(
        "aria-hidden",
        "true"
    );


    document.body.style.overflow =
        "";

}


function handleFileInput(
    event
) {

    const file =
        event.target.files &&
        event.target.files[0];


    if (!file) {
        return;
    }


    processSelectedFile(
        file
    );

}


function processSelectedFile(
    file
) {

    const maxFileSize =
        50 *
        1024 *
        1024;


    const allowedExtensions = [
        "docx",
        "pdf",
        "txt",
        "epub"
    ];


    const extension =
        getFileExtension(
            file.name
        );


    if (
        !allowedExtensions.includes(
            extension
        )
    ) {

        showToast(
            getTranslation(
                "toast.unsupportedFile"
            ),
            "!"
        );

        resetFileInput();

        return;

    }


    if (
        file.size >
        maxFileSize
    ) {

        showToast(
            getTranslation(
                "toast.fileTooLarge"
            ),
            "!"
        );

        resetFileInput();

        return;

    }


    state.selectedFile =
        file;


    elements.selectedFileName.textContent =
        file.name;


    elements.selectedFileSize.textContent =
        formatFileSize(
            file.size
        );


    elements.selectedFile.classList.remove(
        "hidden"
    );


    elements.continueImport.disabled =
        false;


    showToast(
        getTranslation(
            "toast.fileSelected"
        ),
        "✓"
    );

}


function getFileExtension(
    filename
) {

    const parts =
        filename.split(".");


    if (
        parts.length < 2
    ) {
        return "";
    }


    return parts
        .pop()
        .toLowerCase();

}


function formatFileSize(
    bytes
) {

    if (
        !Number.isFinite(bytes) ||
        bytes <= 0
    ) {
        return "0 KB";
    }


    const units = [
        "B",
        "KB",
        "MB",
        "GB"
    ];


    const exponent =
        Math.min(
            Math.floor(
                Math.log(bytes) /
                Math.log(1024)
            ),
            units.length - 1
        );


    const value =
        bytes /
        Math.pow(
            1024,
            exponent
        );


    return `${value.toFixed(
        exponent === 0
            ? 0
            : 1
    )} ${units[exponent]}`;

}


function removeSelectedFile() {

    state.selectedFile =
        null;


    resetFileInput();


    elements.selectedFile.classList.add(
        "hidden"
    );


    elements.continueImport.disabled =
        true;


    showToast(
        getTranslation(
            "toast.fileRemoved"
        ),
        "✓"
    );

}


function resetFileInput() {

    elements.storyFileInput.value =
        "";

}


/* ============================================================
   DRAG AND DROP
============================================================ */

function initializeDragAndDrop() {

    const zone =
        elements.uploadZone;


    [
        "dragenter",
        "dragover"
    ].forEach(
        eventName => {

            zone.addEventListener(
                eventName,
                event => {

                    event.preventDefault();

                    event.stopPropagation();

                    zone.classList.add(
                        "dragging"
                    );

                }
            );

        }
    );


    [
        "dragleave",
        "dragend"
    ].forEach(
        eventName => {

            zone.addEventListener(
                eventName,
                event => {

                    event.preventDefault();

                    event.stopPropagation();

                    zone.classList.remove(
                        "dragging"
                    );

                }
            );

        }
    );


    zone.addEventListener(
        "drop",
        event => {

            event.preventDefault();

            event.stopPropagation();

            zone.classList.remove(
                "dragging"
            );


            const files =
                event.dataTransfer.files;


            if (
                files &&
                files.length
            ) {

                processSelectedFile(
                    files[0]
                );

            }

        }
    );

}


/* ============================================================
   CONTINUE IMPORT
============================================================ */

function continueImport() {

    if (!state.selectedFile) {
        return;
    }


    const file =
        state.selectedFile;


    const fileInformation = {

        name:
            file.name,

        size:
            file.size,

        type:
            file.type,

        extension:
            getFileExtension(
                file.name
            ),

        selectedAt:
            new Date().toISOString()

    };


    try {

        localStorage.setItem(
            SFVX_START_CONFIG.storageKeys.pendingImport,
            JSON.stringify(
                fileInformation
            )
        );

    } catch (error) {

        console.warn(
            "Could not save import metadata.",
            error
        );

    }


    closeImportModal();


    navigateToNextStep(
        "import"
    );

}


/* ============================================================
   GLOBAL EVENTS
============================================================ */

function initializeGlobalEvents() {

    document.addEventListener(
        "keydown",
        handleGlobalKeyboard
    );


    elements.importModal.addEventListener(
        "click",
        event => {

            if (
                event.target ===
                elements.importModal
            ) {

                closeImportModal();

            }

        }
    );


    window.addEventListener(
        "pageshow",
        () => {

            document.body.classList.remove(
                "navigating"
            );

        }
    );

}


function handleGlobalKeyboard(
    event
) {

    if (
        event.key === "Escape"
    ) {

        closeLanguageMenu();

        if (
            elements.importModal.classList.contains(
                "open"
            )
        ) {

            closeImportModal();

        }

    }

}


/* ============================================================
   PAGE LOADER
============================================================ */

function initializePageLoader() {

    state.loaderTimer =
        window.setTimeout(
            () => {

                if (
                    elements.pageLoader
                ) {

                    elements.pageLoader.classList.add(
                        "loaded"
                    );

                    elements.pageLoader.setAttribute(
                        "aria-hidden",
                        "true"
                    );

                }

            },
            500
        );

}


/* ============================================================
   TOAST
============================================================ */

function showToast(
    message,
    icon = "✓"
) {

    if (
        !elements.toast ||
        !elements.toastMessage
    ) {
        return;
    }


    if (state.toastTimer) {

        window.clearTimeout(
            state.toastTimer
        );

    }


    elements.toastIcon.textContent =
        icon;


    elements.toastMessage.textContent =
        message;


    elements.toast.classList.add(
        "show"
    );


    elements.toast.setAttribute(
        "aria-hidden",
        "false"
    );


    state.toastTimer =
        window.setTimeout(
            () => {

                elements.toast.classList.remove(
                    "show"
                );

                elements.toast.setAttribute(
                    "aria-hidden",
                    "true"
                );

            },
            3000
        );

}


/* ============================================================
   HTML ESCAPING
============================================================ */

function escapeHTML(
    value
) {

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


/* ============================================================
   PUBLIC API
   Future modules can use this without rewriting this file.
============================================================ */

function exposePublicAPI() {

    window.SFVXStoryCreatorStart = {

        getState() {

            return {
                language:
                    state.currentLanguage,

                selectedOption:
                    state.selectedOption,

                drafts:
                    [...state.drafts],

                selectedFile:
                    state.selectedFile
                        ? {
                            name:
                                state.selectedFile.name,

                            size:
                                state.selectedFile.size,

                            type:
                                state.selectedFile.type
                        }
                        : null
            };

        },


        setLanguage(
            language
        ) {

            applyLanguage(
                language
            );

        },


        selectOption(
            option
        ) {

            if (
                option === "write" ||
                option === "import" ||
                option === "draft"
            ) {

                selectCard(
                    option
                );

            }

        },


        showDrafts() {

            showDrafts();

        },


        addDraft(
            draft
        ) {

            addDraft(
                draft
            );

        },


        removeDraft(
            draftId
        ) {

            removeDraft(
                draftId
            );

        }

    };

}


/* ============================================================
   DRAFT MANAGEMENT API
============================================================ */

function addDraft(
    draft
) {

    if (
        !draft ||
        typeof draft !== "object"
    ) {
        return false;
    }


    const normalizedDraft = {

        id:
            draft.id ||
            `draft-${Date.now()}`,

        title:
            draft.title ||
            "Untitled Story",

        chapter:
            draft.chapter ||
            1,

        words:
            Number(draft.words) || 0,

        updatedAt:
            draft.updatedAt ||
            new Date().toISOString()

    };


    const existingIndex =
        state.drafts.findIndex(
            item =>
                String(item.id) ===
                String(normalizedDraft.id)
        );


    if (
        existingIndex >= 0
    ) {

        state.drafts[
            existingIndex
        ] =
            normalizedDraft;

    } else {

        state.drafts.unshift(
            normalizedDraft
        );

    }


    saveDrafts();

    renderDrafts();

    return true;

}


function removeDraft(
    draftId
) {

    const initialLength =
        state.drafts.length;


    state.drafts =
        state.drafts.filter(
            draft =>
                String(draft.id) !==
                String(draftId)
        );


    if (
        state.drafts.length !==
        initialLength
    ) {

        saveDrafts();

        renderDrafts();

        return true;

    }


    return false;

}


function saveDrafts() {

    try {

        localStorage.setItem(
            SFVX_START_CONFIG.storageKeys.drafts,
            JSON.stringify(
                state.drafts
            )
        );

    } catch (error) {

        console.warn(
            "Could not save drafts.",
            error
        );

        showToast(
            getTranslation(
                "toast.storageError"
            ),
            "!"
        );

    }

}


/* ============================================================
   OPTIONAL DEMO DRAFTS
   Disabled by default.
============================================================ */

function createDemoDraftsIfNeeded() {

    /*
        This function intentionally does not run automatically.

        When the real Story Editor is connected later,
        it will write real drafts into:

        sfvx_story_drafts

        Example structure:

        {
            id: "story-001",
            title: "مدينة الظلال",
            chapter: 3,
            words: 2184,
            updatedAt: "2026-08-28T18:30:00.000Z"
        }
    */

}


/* ============================================================
   END OF FILE
============================================================ */