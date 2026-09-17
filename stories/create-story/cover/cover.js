/* =========================================================
   SFV-X GAMES
   STORY CREATION — COVER
   ========================================================= */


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

    COVER_STATE:
        getStorageKey(
            "COVER_STATE",
            "sfvx_cover_state"
        ),

    INTERFACE_LANGUAGE:
        getStorageKey(
            "INTERFACE_LANGUAGE",
            "sfvx_interface_language"
        )
};


/* =========================================================
   INTERFACE LANGUAGES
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

const TRANSLATIONS = {

    ar: {

        loading: "جاري التحميل...",

        coverEyebrow: "COVER",
        coverTitle: "غلاف قصتك",
        coverSubtitle:
            "اختر الطريقة التي تريد إنشاء غلاف قصتك بها",

        uploadTitle: "ارفع غلافك",
        uploadDescription:
            "استخدم غلافًا جاهزًا من جهازك",

        aiTitle: "أنشئ بالذكاء الاصطناعي",
        aiDescription:
            "صف الغلاف الذي تتخيله ودع الذكاء الاصطناعي ينشئه",

        designerTitle: "صمّم غلافك بنفسك",
        designerDescription:
            "أنشئ الغلاف يدويًا باستخدام محرر الغلاف",

        currentCover: "الغلاف الحالي",
        savedCoverTitle: "الغلاف المعتمد",

        remove: "إزالة",
        previous: "السابق",
        continue: "متابعة",

        uploadEyebrow: "UPLOAD",
        uploadScreenTitle: "ارفع غلافك",
        uploadScreenSubtitle:
            "اختر صورة الغلاف من جهازك",

        dropCover: "ارفع صورة الغلاف",
        dropCoverDescription:
            "PNG أو JPG أو WEBP",
        browseFiles: "اختيار ملف",

        preview: "معاينة",
        changeCover: "تغيير الغلاف",
        useCover: "استخدام هذا الغلاف",
        back: "رجوع",

        aiEyebrow: "AI COVER",
        aiScreenTitle:
            "أنشئ غلافك بالذكاء الاصطناعي",
        aiScreenSubtitle:
            "اكتب وصفًا واضحًا للغلاف الذي تريده",

        promptLabel: "وصف الغلاف",

        promptPlaceholder:
            "صف شكل الغلاف، الشخصيات، المكان، الإضاءة، الألوان والأسلوب...",

        generate: "إنشاء الغلاف",
        regenerate: "إعادة الإنشاء",

        aiEmptyTitle: "غلافك سيظهر هنا",
        aiEmptyDescription:
            "اكتب وصفك ثم اضغط إنشاء الغلاف",

        designerEyebrow: "COVER DESIGNER",
        designerScreenTitle:
            "صمّم غلافك بنفسك",
        designerScreenSubtitle:
            "أنشئ تصميم الغلاف الخاص بك",

        background: "الخلفية",
        uploadImage: "إضافة صورة",
        coverText: "النص",

        titlePlaceholder: "عنوان القصة",
        authorPlaceholder: "اسم المؤلف",

        titleSize: "حجم العنوان",

        noFile: "لم يتم اختيار ملف",
        invalidImage: "الملف المختار ليس صورة صالحة",
        fileTooLarge:
            "حجم الصورة أكبر من الحد المسموح",

        uploadSuccess:
            "تم اختيار الغلاف بنجاح",

        coverSaved:
            "تم حفظ الغلاف",

        coverRemoved:
            "تمت إزالة الغلاف",

        promptRequired:
            "اكتب وصف الغلاف أولًا",

        aiUnavailable:
            "خدمة إنشاء الأغلفة بالذكاء الاصطناعي غير متصلة حاليًا",

        aiFailed:
            "تعذر إنشاء الغلاف",

        designerSaved:
            "تم اعتماد تصميم الغلاف",

        nextUnavailable:
            "يجب اختيار غلاف أولًا"

    },


    en: {

        loading: "Loading...",

        coverEyebrow: "COVER",
        coverTitle: "Your Story Cover",
        coverSubtitle:
            "Choose how you want to create your story cover",

        uploadTitle: "Upload Your Cover",
        uploadDescription:
            "Use a cover already saved on your device",

        aiTitle: "Create with AI",
        aiDescription:
            "Describe the cover you imagine and let AI create it",

        designerTitle: "Design It Yourself",
        designerDescription:
            "Create your cover manually with the cover designer",

        currentCover: "CURRENT COVER",
        savedCoverTitle: "Approved Cover",

        remove: "Remove",
        previous: "Previous",
        continue: "Continue",

        uploadEyebrow: "UPLOAD",
        uploadScreenTitle: "Upload Your Cover",
        uploadScreenSubtitle:
            "Choose a cover image from your device",

        dropCover: "Upload Cover Image",
        dropCoverDescription:
            "PNG, JPG or WEBP",
        browseFiles: "Choose File",

        preview: "Preview",
        changeCover: "Change Cover",
        useCover: "Use This Cover",
        back: "Back",

        aiEyebrow: "AI COVER",
        aiScreenTitle:
            "Create Your Cover with AI",
        aiScreenSubtitle:
            "Write a clear description of the cover you want",

        promptLabel: "Cover Description",

        promptPlaceholder:
            "Describe the cover, characters, setting, lighting, colors and style...",

        generate: "Generate Cover",
        regenerate: "Regenerate",

        aiEmptyTitle: "Your Cover Will Appear Here",
        aiEmptyDescription:
            "Write your description and generate the cover",

        designerEyebrow: "COVER DESIGNER",
        designerScreenTitle:
            "Design Your Cover",
        designerScreenSubtitle:
            "Create your own cover design",

        background: "Background",
        uploadImage: "Add Image",
        coverText: "Text",

        titlePlaceholder: "Story Title",
        authorPlaceholder: "Author Name",

        titleSize: "Title Size",

        noFile: "No file selected",
        invalidImage: "The selected file is not a valid image",
        fileTooLarge:
            "The image exceeds the allowed size",

        uploadSuccess:
            "Cover selected successfully",

        coverSaved:
            "Cover saved",

        coverRemoved:
            "Cover removed",

        promptRequired:
            "Enter a cover description first",

        aiUnavailable:
            "The AI cover service is not connected",

        aiFailed:
            "Unable to generate the cover",

        designerSaved:
            "Cover design approved",

        nextUnavailable:
            "Please choose a cover first"

    }

};


/* =========================================================
   FALLBACK TRANSLATIONS
   ========================================================= */

Object.keys(INTERFACE_LANGUAGES).forEach((languageCode) => {

    if (!TRANSLATIONS[languageCode]) {

        TRANSLATIONS[languageCode] =
            TRANSLATIONS.en;

    }

});


/* =========================================================
   STATE
   ========================================================= */

const state = {

    interfaceLanguage: "ar",

    activeScreen: "main",

    coverType: null,

    coverData: null,

    uploadObjectURL: null,

    designerObjectURL: null,

    aiPrompt: "",

    aiGeneratedURL: null

};


/* =========================================================
   DOM
   ========================================================= */

const DOM = {};


/* =========================================================
   SAFE STORAGE
   ========================================================= */

function readJSON(key, fallback = null) {

    try {

        const value =
            localStorage.getItem(key);

        if (!value) {
            return fallback;
        }

        return JSON.parse(value);

    } catch (error) {

        console.error(
            "SFVX Cover storage read error:",
            error
        );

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

    } catch (error) {

        console.error(
            "SFVX Cover storage write error:",
            error
        );

        return false;
    }
}


/* =========================================================
   TRANSLATION
   ========================================================= */

function t(key) {

    const language =
        TRANSLATIONS[state.interfaceLanguage] ||
        TRANSLATIONS.en;

    return (
        language[key] ||
        TRANSLATIONS.en[key] ||
        key
    );
}


function applyTranslations() {

    document
        .querySelectorAll("[data-i18n]")
        .forEach((element) => {

            const key =
                element.dataset.i18n;

            element.textContent = t(key);

        });


    document
        .querySelectorAll("[data-i18n-placeholder]")
        .forEach((element) => {

            const key =
                element.dataset.i18nPlaceholder;

            element.placeholder = t(key);

        });


    document.documentElement.lang =
        state.interfaceLanguage;

    document.documentElement.dir =
        INTERFACE_LANGUAGES[
            state.interfaceLanguage
        ]?.direction || "ltr";


    updateAccessibilityLabels();
}


function updateAccessibilityLabels() {

    const backButtons =
        document.querySelectorAll(
            '[data-action="back-main"]'
        );

    backButtons.forEach((button) => {

        button.setAttribute(
            "aria-label",
            t("back")
        );

    });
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

    const storyData =
        readJSON(
            STORAGE.STORY_DATA,
            {}
        );

    if (
        storyData &&
        INTERFACE_LANGUAGES[
            storyData.interfaceLanguage
        ]
    ) {
        return storyData.interfaceLanguage;
    }

    return "ar";
}


function setInterfaceLanguage(languageCode) {

    if (
        !INTERFACE_LANGUAGES[
            languageCode
        ]
    ) {
        return;
    }

    state.interfaceLanguage =
        languageCode;

    try {

        localStorage.setItem(
            STORAGE.INTERFACE_LANGUAGE,
            languageCode
        );

    } catch (error) {

        console.error(error);

    }

    applyTranslations();

    saveState();
}


/* =========================================================
   SCREEN NAVIGATION
   ========================================================= */

function getScreenElement(screenName) {

    const map = {

        main: DOM.mainScreen,
        upload: DOM.uploadScreen,
        ai: DOM.aiScreen,
        designer: DOM.designerScreen

    };

    return map[screenName] || null;
}


function showScreen(screenName) {

    const target =
        getScreenElement(screenName);

    if (!target) {
        return;
    }

    Object.keys({
        main: true,
        upload: true,
        ai: true,
        designer: true
    }).forEach((name) => {

        const screen =
            getScreenElement(name);

        if (!screen) {
            return;
        }

        const active =
            name === screenName;

        screen.hidden = !active;

        screen.classList.toggle(
            "active",
            active
        );

    });


    state.activeScreen =
        screenName;

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    saveState();
}


/* =========================================================
   LOADER
   ========================================================= */

function setLoading(isLoading) {

    state.loading =
        Boolean(isLoading);

    DOM.pageLoader.classList.toggle(
        "active",
        state.loading
    );

    DOM.pageLoader.setAttribute(
        "aria-hidden",
        state.loading
            ? "false"
            : "true"
    );
}


/* =========================================================
   TOAST
   ========================================================= */

let toastTimer = null;


function showToast(message) {

    if (!DOM.toast) {
        return;
    }

    DOM.toastMessage.textContent =
        message;

    DOM.toast.hidden = false;

    requestAnimationFrame(() => {

        DOM.toast.classList.add(
            "visible"
        );

    });


    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {

        DOM.toast.classList.remove(
            "visible"
        );

        setTimeout(() => {

            DOM.toast.hidden = true;

        }, 220);

    }, 3000);
}


/* =========================================================
   FILE VALIDATION
   ========================================================= */

const MAX_COVER_SIZE =
    15 * 1024 * 1024;


function validateImageFile(file) {

    if (!file) {

        return {
            valid: false,
            reason: "invalid"
        };

    }

    if (
        !file.type ||
        !file.type.startsWith("image/")
    ) {

        return {
            valid: false,
            reason: "invalid"
        };

    }

    if (
        file.size >
        MAX_COVER_SIZE
    ) {

        return {
            valid: false,
            reason: "large"
        };

    }

    return {
        valid: true
    };
}


/* =========================================================
   UPLOAD
   ========================================================= */

function handleCoverFile(file) {

    const validation =
        validateImageFile(file);

    if (!validation.valid) {

        showToast(
            validation.reason === "large"
                ? t("fileTooLarge")
                : t("invalidImage")
        );

        return;
    }


    if (state.uploadObjectURL) {

        URL.revokeObjectURL(
            state.uploadObjectURL
        );

    }


    const objectURL =
        URL.createObjectURL(file);

    state.uploadObjectURL =
        objectURL;


    DOM.uploadPreviewImage.src =
        objectURL;

    DOM.uploadFileName.textContent =
        file.name;

    DOM.uploadPreview.hidden =
        false;

    DOM.uploadZone.hidden =
        true;

    DOM.useUploadedButton.disabled =
        false;


    state.pendingUpload = {
        file,
        name: file.name,
        type: file.type,
        size: file.size,
        objectURL
    };


    showToast(
        t("uploadSuccess")
    );
}


function clearUpload() {

    if (state.uploadObjectURL) {

        URL.revokeObjectURL(
            state.uploadObjectURL
        );

        state.uploadObjectURL =
            null;
    }


    state.pendingUpload =
        null;

    DOM.uploadPreviewImage.src =
        "";

    DOM.uploadFileName.textContent =
        "";

    DOM.uploadPreview.hidden =
        true;

    DOM.uploadZone.hidden =
        false;

    DOM.useUploadedButton.disabled =
        true;

    DOM.coverFileInput.value =
        "";
}


/* =========================================================
   SAVE UPLOADED COVER
   ========================================================= */

async function useUploadedCover() {

    if (
        !state.pendingUpload ||
        !state.pendingUpload.file
    ) {

        return;
    }

    setLoading(true);

    try {

        const dataURL =
            await fileToDataURL(
                state.pendingUpload.file
            );


        state.coverType =
            "upload";

        state.coverData = {

            type: "upload",

            dataURL,

            name:
                state.pendingUpload.name,

            mimeType:
                state.pendingUpload.type,

            size:
                state.pendingUpload.size

        };


        saveState();

        renderSavedCover();

        showToast(
            t("coverSaved")
        );

        showScreen("main");

    } catch (error) {

        console.error(
            "SFVX upload cover error:",
            error
        );

        showToast(
            t("invalidImage")
        );

    } finally {

        setLoading(false);

    }
}


function fileToDataURL(file) {

    return new Promise(
        (resolve, reject) => {

            const reader =
                new FileReader();

            reader.onload = () => {

                resolve(
                    reader.result
                );

            };

            reader.onerror = () => {

                reject(
                    reader.error
                );

            };

            reader.readAsDataURL(file);

        }
    );
}


/* =========================================================
   AI COVER
   ========================================================= */

/*
    The actual AI provider is intentionally NOT faked.

    The page expects an external provider:

    window.SFVXCoverAI.generateCover(prompt)

    It must return either:

    {
        imageUrl: "..."
    }

    or

    {
        dataURL: "..."
    }
*/

async function generateAICover() {

    const prompt =
        DOM.aiPrompt.value.trim();

    state.aiPrompt =
        prompt;


    if (!prompt) {

        showToast(
            t("promptRequired")
        );

        DOM.aiPrompt.focus();

        return;
    }


    if (
        !window.SFVXCoverAI ||
        typeof
        window.SFVXCoverAI.generateCover !==
        "function"
    ) {

        showToast(
            t("aiUnavailable")
        );

        return;
    }


    setLoading(true);

    DOM.generateButton.disabled =
        true;


    try {

        const result =
            await window.SFVXCoverAI.generateCover(
                prompt
            );


        const imageURL =
            result?.imageUrl ||
            result?.dataURL ||
            null;


        if (!imageURL) {

            throw new Error(
                "AI provider returned no image"
            );

        }


        state.aiGeneratedURL =
            imageURL;

        DOM.generatedCoverImage.src =
            imageURL;

        DOM.aiEmptyState.hidden =
            true;

        DOM.generatedResult.hidden =
            false;

    } catch (error) {

        console.error(
            "SFVX AI cover error:",
            error
        );

        showToast(
            t("aiFailed")
        );

    } finally {

        DOM.generateButton.disabled =
            false;

        setLoading(false);

    }
}


async function useAICover() {

    if (
        !state.aiGeneratedURL
    ) {
        return;
    }


    state.coverType =
        "ai";

    state.coverData = {

        type: "ai",

        imageURL:
            state.aiGeneratedURL,

        prompt:
            state.aiPrompt

    };


    saveState();

    renderSavedCover();

    showToast(
        t("coverSaved")
    );

    showScreen("main");
}


/* =========================================================
   DESIGNER
   ========================================================= */

const DESIGNER_CONFIG = {
    WIDTH: 1600,
    HEIGHT: 2400,
    MAX_HISTORY: 40,
    MIN_ZOOM: 0.5,
    MAX_ZOOM: 2,
    ZOOM_STEP: 0.1,
    DEFAULT_FONT: "Arial",
    DEFAULT_COLOR: "#ffffff",
    DEFAULT_SIZE: 38,
    DEFAULT_OPACITY: 1,
    DEFAULT_ROTATION: 0,
    DEFAULT_WEIGHT: "400",
    DEFAULT_LETTER_SPACING: 0
};


/* =========================================================
   DESIGNER STATE
   ========================================================= */

const designerState = {
    background: {
        type: "color",
        value: "#111111",
        image: null,
        opacity: 1
    },

    elements: [],

    selectedId: null,

    zoom: 1,

    showGuides: true,

    snapToGuides: true,

    history: [],

    historyIndex: -1,

    dragging: null
};


/* =========================================================
   DESIGNER HELPERS
   ========================================================= */

function createDesignerId(prefix = "element") {

    return (
        prefix +
        "_" +
        Date.now().toString(36) +
        "_" +
        Math.random().toString(36).slice(2, 8)
    );
}


function clamp(value, min, max) {

    return Math.min(
        Math.max(value, min),
        max
    );
}


function cloneDesignerState() {

    return JSON.parse(
        JSON.stringify({
            background: designerState.background,
            elements: designerState.elements,
            selectedId: designerState.selectedId,
            showGuides: designerState.showGuides,
            snapToGuides: designerState.snapToGuides
        })
    );
}


function restoreDesignerSnapshot(snapshot) {

    if (!snapshot) {
        return;
    }

    designerState.background =
        snapshot.background
            ? JSON.parse(JSON.stringify(snapshot.background))
            : {
                type: "color",
                value: "#111111",
                image: null,
                opacity: 1
            };

    designerState.elements =
        Array.isArray(snapshot.elements)
            ? JSON.parse(JSON.stringify(snapshot.elements))
            : [];

    designerState.selectedId =
        snapshot.selectedId || null;

    designerState.showGuides =
        snapshot.showGuides !== false;

    designerState.snapToGuides =
        snapshot.snapToGuides !== false;

    renderDesigner();

    updateDesignerControls();
}


function saveDesignerHistory() {

    const snapshot = cloneDesignerState();

    if (designerState.historyIndex <
        designerState.history.length - 1) {

        designerState.history =
            designerState.history.slice(
                0,
                designerState.historyIndex + 1
            );
    }

    designerState.history.push(snapshot);

    if (
        designerState.history.length >
        DESIGNER_CONFIG.MAX_HISTORY
    ) {

        designerState.history.shift();

    } else {

        designerState.historyIndex++;

    }

    if (
        designerState.historyIndex <
        designerState.history.length - 1
    ) {

        designerState.historyIndex =
            designerState.history.length - 1;
    }

    updateHistoryButtons();
}


function undoDesigner() {

    if (designerState.historyIndex <= 0) {
        return;
    }

    designerState.historyIndex--;

    const snapshot =
        designerState.history[
            designerState.historyIndex
        ];

    restoreDesignerSnapshot(snapshot);

    updateHistoryButtons();
}


function redoDesigner() {

    if (
        designerState.historyIndex >=
        designerState.history.length - 1
    ) {
        return;
    }

    designerState.historyIndex++;

    const snapshot =
        designerState.history[
            designerState.historyIndex
        ];

    restoreDesignerSnapshot(snapshot);

    updateHistoryButtons();
}


function updateHistoryButtons() {

    if (DOM.undoButton) {

        DOM.undoButton.disabled =
            designerState.historyIndex <= 0;
    }

    if (DOM.redoButton) {

        DOM.redoButton.disabled =
            designerState.historyIndex >=
            designerState.history.length - 1;
    }
}


/* =========================================================
   DESIGNER ELEMENTS
   ========================================================= */

function createDesignerElement(options = {}) {

    return {

        id:
            options.id ||
            createDesignerId("text"),

        type: "text",

        text:
            typeof options.text === "string"
                ? options.text
                : "",

        x:
            Number.isFinite(options.x)
                ? options.x
                : 50,

        y:
            Number.isFinite(options.y)
                ? options.y
                : 50,

        width:
            Number.isFinite(options.width)
                ? options.width
                : 80,

        font:
            options.font ||
            DESIGNER_CONFIG.DEFAULT_FONT,

        color:
            options.color ||
            DESIGNER_CONFIG.DEFAULT_COLOR,

        size:
            Number.isFinite(options.size)
                ? options.size
                : DESIGNER_CONFIG.DEFAULT_SIZE,

        opacity:
            Number.isFinite(options.opacity)
                ? options.opacity
                : DESIGNER_CONFIG.DEFAULT_OPACITY,

        rotation:
            Number.isFinite(options.rotation)
                ? options.rotation
                : DESIGNER_CONFIG.DEFAULT_ROTATION,

        weight:
            options.weight ||
            DESIGNER_CONFIG.DEFAULT_WEIGHT,

        align:
            options.align ||
            "center",

        shadow:
            Boolean(options.shadow),

        letterSpacing:
            Number.isFinite(options.letterSpacing)
                ? options.letterSpacing
                : DESIGNER_CONFIG.DEFAULT_LETTER_SPACING
    };
}


function addDesignerText() {

    const element =
        createDesignerElement({
            text:
                t("newText") !== "newText"
                    ? t("newText")
                    : "نص جديد",

            x: 50,

            y: 50,

            width: 80,

            size: 38
        });

    designerState.elements.push(element);

    designerState.selectedId =
        element.id;

    saveDesignerHistory();

    renderDesigner();

    updateDesignerControls();
}


function duplicateSelectedElement() {

    const selected =
        getSelectedDesignerElement();

    if (!selected) {
        return;
    }

    const duplicate =
        createDesignerElement({
            ...selected,

            id: createDesignerId("text"),

            x:
                clamp(
                    selected.x + 4,
                    5,
                    95
                ),

            y:
                clamp(
                    selected.y + 4,
                    5,
                    95
                )
        });

    designerState.elements.push(
        duplicate
    );

    designerState.selectedId =
        duplicate.id;

    saveDesignerHistory();

    renderDesigner();

    updateDesignerControls();
}


function deleteSelectedElement() {

    const selected =
        getSelectedDesignerElement();

    if (!selected) {
        return;
    }

    designerState.elements =
        designerState.elements.filter(
            element =>
                element.id !== selected.id
        );

    designerState.selectedId = null;

    saveDesignerHistory();

    renderDesigner();

    updateDesignerControls();
}


function getSelectedDesignerElement() {

    if (!designerState.selectedId) {
        return null;
    }

    return designerState.elements.find(
        element =>
            element.id ===
            designerState.selectedId
    ) || null;
}


/* =========================================================
   DESIGNER DEFAULT TITLE / AUTHOR
   ========================================================= */

function initializeDesignerElements() {

    if (
        designerState.elements.length
    ) {
        return;
    }

    const title =
        DOM.designerTitle &&
        DOM.designerTitle.value
            ? DOM.designerTitle.value.trim()
            : "";

    const author =
        DOM.designerAuthor &&
        DOM.designerAuthor.value
            ? DOM.designerAuthor.value.trim()
            : "";

    if (title) {

        designerState.elements.push(
            createDesignerElement({
                id: "story-title",
                text: title,
                x: 50,
                y: 67,
                width: 80,
                size: 58,
                weight: "700"
            })
        );
    }

    if (author) {

        designerState.elements.push(
            createDesignerElement({
                id: "story-author",
                text: author,
                x: 50,
                y: 88,
                width: 70,
                size: 28,
                weight: "400"
            })
        );
    }
}


/* =========================================================
   DESIGNER TEXT INPUT
   ========================================================= */

function updateDesignerText() {

    const title =
        DOM.designerTitle
            ? DOM.designerTitle.value.trim()
            : "";

    const author =
        DOM.designerAuthor
            ? DOM.designerAuthor.value.trim()
            : "";

    const titleElement =
        designerState.elements.find(
            element =>
                element.id === "story-title"
        );

    const authorElement =
        designerState.elements.find(
            element =>
                element.id === "story-author"
        );


    if (titleElement) {

        titleElement.text =
            title;
    }


    if (authorElement) {

        authorElement.text =
            author;
    }


    renderDesigner();
}


/* =========================================================
   DESIGNER BACKGROUND IMAGE
   ========================================================= */

function handleDesignerImage(file) {

    if (!file) {
        return;
    }

    if (
        typeof validateImageFile ===
        "function"
    ) {

        const validation =
            validateImageFile(file);

        if (!validation.valid) {

            showToast(
                validation.message ||
                t("invalidImage")
            );

            return;
        }
    }


    const reader =
        new FileReader();


    reader.onload = event => {

        designerState.background = {

            type: "image",

            value: event.target.result,

            image: event.target.result,

            opacity: 1
        };


        saveDesignerHistory();

        renderDesigner();
    };


    reader.onerror = () => {

        showToast(
            t("imageReadError") !==
            "imageReadError"
                ? t("imageReadError")
                : "تعذر قراءة الصورة"
        );
    };


    reader.readAsDataURL(file);
}


/* =========================================================
   DESIGNER BACKGROUND COLOR
   ========================================================= */

function updateDesignerBackgroundColor(value) {

    if (!value) {
        return;
    }

    designerState.background = {

        type: "color",

        value: value,

        image: null,

        opacity:
            Number(
                designerState.background.opacity
            ) || 1
    };


    saveDesignerHistory();

    renderDesigner();
}


/* =========================================================
   DESIGNER BACKGROUND OPACITY
   ========================================================= */

function updateDesignerBackgroundOpacity(value) {

    const opacity =
        clamp(
            Number(value) / 100,
            0,
            1
        );


    designerState.background.opacity =
        opacity;


    if (DOM.backgroundOpacityValue) {

        DOM.backgroundOpacityValue.textContent =
            `${Math.round(opacity * 100)}%`;
    }


    renderDesigner();
}


/* =========================================================
   DESIGNER ELEMENT RENDERING
   ========================================================= */

function renderDesigner() {

    if (!DOM.designerCanvas) {
        return;
    }


    renderDesignerBackground();

    renderDesignerElements();

    updateDesignerGuides();

    applyDesignerZoom();

    updateDesignerStageStatus();
}


function renderDesignerBackground() {

    if (!DOM.designerBackground) {
        return;
    }

    const background =
        designerState.background;


    DOM.designerBackground.style.backgroundColor =
        background.type === "color"
            ? background.value
            : "#111111";


    DOM.designerBackground.style.backgroundImage =
        background.type === "image" &&
        background.image
            ? `url("${background.image}")`
            : "none";


    DOM.designerBackground.style.opacity =
        clamp(
            Number(background.opacity) || 1,
            0,
            1
        );
}


function renderDesignerElements() {

    if (!DOM.designerElementsLayer) {
        return;
    }


    DOM.designerElementsLayer.innerHTML =
        "";


    designerState.elements.forEach(
        element => {

            const node =
                document.createElement("div");


            node.className =
                "designer-element";


            node.dataset.elementId =
                element.id;


            node.textContent =
                element.text || "";


            node.style.position =
                "absolute";


            node.style.left =
                `${element.x}%`;


            node.style.top =
                `${element.y}%`;


            node.style.width =
                `${element.width}%`;


            node.style.fontFamily =
                element.font;


            node.style.color =
                element.color;


            node.style.fontSize =
                `${element.size}px`;


            node.style.fontWeight =
                element.weight;


            node.style.opacity =
                element.opacity;


            node.style.textAlign =
                element.align;


            node.style.letterSpacing =
                `${element.letterSpacing}px`;


            node.style.transform =
                `translate(-50%, -50%) rotate(${element.rotation}deg)`;


            node.style.transformOrigin =
                "center center";


            node.style.cursor =
                "grab";


            node.style.userSelect =
                "none";


            node.style.whiteSpace =
                "pre-wrap";


            node.style.wordBreak =
                "break-word";


            node.style.pointerEvents =
                "auto";


            if (element.shadow) {

                node.style.textShadow =
                    "0 4px 18px rgba(0,0,0,.85)";

            } else {

                node.style.textShadow =
                    "none";
            }


            if (
                element.id ===
                designerState.selectedId
            ) {

                node.classList.add(
                    "selected"
                );
            }


            node.addEventListener(
                "pointerdown",
                event => {

                    startDesignerDrag(
                        event,
                        element.id
                    );
                }
            );


            node.addEventListener(
                "dblclick",
                event => {

                    event.stopPropagation();

                    editDesignerElement(
                        element.id
                    );
                }
            );


            DOM.designerElementsLayer.appendChild(
                node
            );
        }
    );
}


/* =========================================================
   DESIGNER ELEMENT EDITING
   ========================================================= */

function editDesignerElement(id) {

    const element =
        designerState.elements.find(
            item =>
                item.id === id
        );

    if (!element) {
        return;
    }


    const value =
        window.prompt(
            t("editText") !== "editText"
                ? t("editText")
                : "تعديل النص",
            element.text
        );


    if (value === null) {
        return;
    }


    element.text =
        value;


    designerState.selectedId =
        id;


    saveDesignerHistory();

    renderDesigner();

    updateDesignerControls();
}


/* =========================================================
   DESIGNER DRAGGING
   ========================================================= */

function startDesignerDrag(
    event,
    elementId
) {

    event.preventDefault();

    event.stopPropagation();


    const element =
        designerState.elements.find(
            item =>
                item.id ===
                elementId
        );


    if (!element) {
        return;
    }


    designerState.selectedId =
        elementId;


    const rect =
        DOM.designerCanvas.getBoundingClientRect();


    designerState.dragging = {

        id: elementId,

        startX: event.clientX,

        startY: event.clientY,

        originalX: element.x,

        originalY: element.y,

        rect
    };


    try {

        event.currentTarget.setPointerCapture(
            event.pointerId
        );

    } catch (_) {}


    event.currentTarget.style.cursor =
        "grabbing";


    renderDesigner();

    updateDesignerControls();


    const moveHandler =
        moveEvent => {

            handleDesignerDrag(
                moveEvent
            );
        };


    const upHandler =
        upEvent => {

            stopDesignerDrag(
                upEvent,
                moveHandler,
                upHandler
            );
        };


    document.addEventListener(
        "pointermove",
        moveHandler
    );


    document.addEventListener(
        "pointerup",
        upHandler,
        {
            once: true
        }
    );
}


function handleDesignerDrag(event) {

    const drag =
        designerState.dragging;


    if (!drag) {
        return;
    }


    const element =
        designerState.elements.find(
            item =>
                item.id ===
                drag.id
        );


    if (!element) {
        return;
    }


    const rect =
        drag.rect;


    const deltaX =
        (
            event.clientX -
            drag.startX
        ) /
        rect.width *
        100;


    const deltaY =
        (
            event.clientY -
            drag.startY
        ) /
        rect.height *
        100;


    let x =
        drag.originalX +
        deltaX;


    let y =
        drag.originalY +
        deltaY;


    x =
        clamp(
            x,
            3,
            97
        );


    y =
        clamp(
            y,
            3,
            97
        );


    if (
        designerState.snapToGuides
    ) {

        if (
            Math.abs(x - 50) <= 1.5
        ) {

            x = 50;
        }


        if (
            Math.abs(y - 50) <= 1.5
        ) {

            y = 50;
        }


        if (
            Math.abs(x - 7) <= 1.5
        ) {

            x = 7;
        }


        if (
            Math.abs(x - 93) <= 1.5
        ) {

            x = 93;
        }


        if (
            Math.abs(y - 7) <= 1.5
        ) {

            y = 7;
        }


        if (
            Math.abs(y - 93) <= 1.5
        ) {

            y = 93;
        }
    }


    element.x = x;

    element.y = y;


    renderDesigner();
}


function stopDesignerDrag(
    event,
    moveHandler,
    upHandler
) {

    document.removeEventListener(
        "pointermove",
        moveHandler
    );


    document.removeEventListener(
        "pointerup",
        upHandler
    );


    if (
        designerState.dragging
    ) {

        const element =
            designerState.elements.find(
                item =>
                    item.id ===
                    designerState.dragging.id
            );


        if (element) {

            saveDesignerHistory();
        }
    }


    designerState.dragging =
        null;


    renderDesigner();

    updateDesignerControls();
}


/* =========================================================
   DESIGNER SELECTION
   ========================================================= */

function selectDesignerElement(id) {

    designerState.selectedId =
        id || null;


    renderDesigner();

    updateDesignerControls();
}


function deselectDesignerElement() {

    designerState.selectedId =
        null;


    renderDesigner();

    updateDesignerControls();
}


/* =========================================================
   DESIGNER CONTROLS
   ========================================================= */

function updateDesignerControls() {

    const element =
        getSelectedDesignerElement();


    if (!element) {

        if (DOM.elementFont) {
            DOM.elementFont.value =
                DESIGNER_CONFIG.DEFAULT_FONT;
        }

        if (DOM.elementColor) {
            DOM.elementColor.value =
                DESIGNER_CONFIG.DEFAULT_COLOR;
        }

        if (DOM.elementSize) {
            DOM.elementSize.value =
                DESIGNER_CONFIG.DEFAULT_SIZE;
        }

        if (DOM.elementSizeValue) {
            DOM.elementSizeValue.textContent =
                `${DESIGNER_CONFIG.DEFAULT_SIZE}px`;
        }

        if (DOM.elementOpacity) {
            DOM.elementOpacity.value =
                100;
        }

        if (DOM.elementOpacityValue) {
            DOM.elementOpacityValue.textContent =
                "100%";
        }

        if (DOM.elementRotation) {
            DOM.elementRotation.value =
                0;
        }

        if (DOM.elementRotationValue) {
            DOM.elementRotationValue.textContent =
                "0°";
        }

        if (DOM.elementWeight) {
            DOM.elementWeight.value =
                "400";
        }

        if (DOM.letterSpacing) {
            DOM.letterSpacing.value =
                0;
        }

        if (DOM.letterSpacingValue) {
            DOM.letterSpacingValue.textContent =
                "0px";
        }

        return;
    }


    if (DOM.elementFont) {

        DOM.elementFont.value =
            element.font;
    }


    if (DOM.elementColor) {

        DOM.elementColor.value =
            element.color;
    }


    if (DOM.elementSize) {

        DOM.elementSize.value =
            element.size;
    }


    if (DOM.elementSizeValue) {

        DOM.elementSizeValue.textContent =
            `${element.size}px`;
    }


    if (DOM.elementOpacity) {

        DOM.elementOpacity.value =
            Math.round(
                element.opacity * 100
            );
    }


    if (DOM.elementOpacityValue) {

        DOM.elementOpacityValue.textContent =
            `${Math.round(
                element.opacity * 100
            )}%`;
    }


    if (DOM.elementRotation) {

        DOM.elementRotation.value =
            element.rotation;
    }


    if (DOM.elementRotationValue) {

        DOM.elementRotationValue.textContent =
            `${element.rotation}°`;
    }


    if (DOM.elementWeight) {

        DOM.elementWeight.value =
            element.weight;
    }


    if (DOM.letterSpacing) {

        DOM.letterSpacing.value =
            element.letterSpacing;
    }


    if (DOM.letterSpacingValue) {

        DOM.letterSpacingValue.textContent =
            `${element.letterSpacing}px`;
    }


    if (DOM.elementShadow) {

        DOM.elementShadow.checked =
            element.shadow;
    }


    document
        .querySelectorAll(
            "[data-alignment]"
        )
        .forEach(button => {

            button.classList.toggle(
                "active",
                button.dataset.alignment ===
                element.align
            );
        });
}


/* =========================================================
   UPDATE SELECTED ELEMENT
   ========================================================= */

function updateSelectedElement(
    property,
    value,
    options = {}
) {

    const element =
        getSelectedDesignerElement();


    if (!element) {
        return;
    }


    element[property] =
        value;


    if (!options.skipHistory) {

        saveDesignerHistory();
    }


    renderDesigner();

    updateDesignerControls();
}


function updateSelectedFont(value) {

    updateSelectedElement(
        "font",
        value
    );
}


function updateSelectedColor(value) {

    updateSelectedElement(
        "color",
        value
    );
}


function updateSelectedSize(value) {

    const size =
        clamp(
            Number(value),
            8,
            180
        );


    updateSelectedElement(
        "size",
        size
    );
}


function updateSelectedOpacity(value) {

    const opacity =
        clamp(
            Number(value) / 100,
            0,
            1
        );


    updateSelectedElement(
        "opacity",
        opacity
    );
}


function updateSelectedRotation(value) {

    const rotation =
        clamp(
            Number(value),
            -180,
            180
        );


    updateSelectedElement(
        "rotation",
        rotation
    );
}


function updateSelectedWeight(value) {

    updateSelectedElement(
        "weight",
        value
    );
}


function updateSelectedAlignment(
    alignment
) {

    if (
        ![
            "left",
            "center",
            "right"
        ].includes(alignment)
    ) {

        return;
    }


    updateSelectedElement(
        "align",
        alignment
    );
}


function updateSelectedShadow(
    enabled
) {

    updateSelectedElement(
        "shadow",
        Boolean(enabled)
    );
}


function updateSelectedLetterSpacing(
    value
) {

    const spacing =
        clamp(
            Number(value),
            -10,
            30
        );


    updateSelectedElement(
        "letterSpacing",
        spacing
    );
}


/* =========================================================
   CENTER / RESET ELEMENT
   ========================================================= */

function centerSelectedElement() {

    const element =
        getSelectedDesignerElement();


    if (!element) {
        return;
    }


    element.x = 50;

    element.y = 50;


    saveDesignerHistory();

    renderDesigner();

    updateDesignerControls();
}


function resetSelectedElement() {

    const element =
        getSelectedDesignerElement();


    if (!element) {
        return;
    }


    element.x = 50;

    element.y = 50;

    element.rotation = 0;

    element.opacity = 1;

    element.size =
        DESIGNER_CONFIG.DEFAULT_SIZE;

    element.weight =
        DESIGNER_CONFIG.DEFAULT_WEIGHT;

    element.align =
        "center";

    element.shadow =
        false;

    element.letterSpacing =
        0;


    saveDesignerHistory();

    renderDesigner();

    updateDesignerControls();
}


/* =========================================================
   DESIGNER GUIDES
   ========================================================= */

function updateDesignerGuides() {

    const visible =
        designerState.showGuides;


    if (DOM.designerSafeArea) {

        DOM.designerSafeArea.style.display =
            visible
                ? "block"
                : "none";
    }


    if (DOM.verticalGuide) {

        DOM.verticalGuide.style.display =
            visible
                ? "block"
                : "none";
    }


    if (DOM.horizontalGuide) {

        DOM.horizontalGuide.style.display =
            visible
                ? "block"
                : "none";
    }


    if (DOM.showGuides) {

        DOM.showGuides.checked =
            designerState.showGuides;
    }


    if (DOM.snapToGuides) {

        DOM.snapToGuides.checked =
            designerState.snapToGuides;
    }
}


function setDesignerGuides(
    enabled
) {

    designerState.showGuides =
        Boolean(enabled);


    renderDesigner();
}


function setDesignerSnap(
    enabled
) {

    designerState.snapToGuides =
        Boolean(enabled);
}


/* =========================================================
   DESIGNER ZOOM
   ========================================================= */

function applyDesignerZoom() {

    if (!DOM.designerCanvasWrapper) {
        return;
    }


    const zoom =
        clamp(
            designerState.zoom,
            DESIGNER_CONFIG.MIN_ZOOM,
            DESIGNER_CONFIG.MAX_ZOOM
        );


    DOM.designerCanvasWrapper.style.transform =
        `scale(${zoom})`;


    if (DOM.designerZoom) {

        DOM.designerZoom.value =
            Math.round(
                zoom * 100
            );
    }
}


function setDesignerZoom(value) {

    designerState.zoom =
        clamp(
            Number(value) / 100,
            DESIGNER_CONFIG.MIN_ZOOM,
            DESIGNER_CONFIG.MAX_ZOOM
        );


    applyDesignerZoom();
}


function zoomDesignerIn() {

    setDesignerZoom(
        (
            designerState.zoom +
            DESIGNER_CONFIG.ZOOM_STEP
        ) * 100
    );
}


function zoomDesignerOut() {

    setDesignerZoom(
        (
            designerState.zoom -
            DESIGNER_CONFIG.ZOOM_STEP
        ) * 100
    );
}


function resetDesignerView() {

    designerState.zoom = 1;

    applyDesignerZoom();
}


/* =========================================================
   DESIGNER STAGE STATUS
   ========================================================= */

function updateDesignerStageStatus() {

    if (!DOM.designerStageStatus) {
        return;
    }


    const selected =
        getSelectedDesignerElement();


    if (!selected) {

        DOM.designerStageStatus.textContent =
            t("noElementSelected") !==
            "noElementSelected"
                ? t("noElementSelected")
                : "لم يتم تحديد عنصر";

        return;
    }


    DOM.designerStageStatus.textContent =
        selected.text ||
        t("selectedElement") ||
        "العنصر المحدد";
}


/* =========================================================
   SERIALIZE DESIGNER
   ========================================================= */

function serializeDesignerState() {

    return {

        background:
            JSON.parse(
                JSON.stringify(
                    designerState.background
                )
            ),

        elements:
            JSON.parse(
                JSON.stringify(
                    designerState.elements
                )
            ),

        showGuides:
            designerState.showGuides,

        snapToGuides:
            designerState.snapToGuides,

        zoom:
            designerState.zoom
    };
}


/* =========================================================
   RESTORE DESIGNER
   ========================================================= */

function restoreDesignerState(
    saved
) {

    if (!saved) {

        initializeDesignerElements();

        designerState.history = [];

        designerState.historyIndex =
            -1;

        saveDesignerHistory();

        renderDesigner();

        updateDesignerControls();

        return;
    }


    designerState.background =
        saved.background
            ? JSON.parse(
                JSON.stringify(
                    saved.background
                )
            )
            : {
                type: "color",
                value: "#111111",
                image: null,
                opacity: 1
            };


    designerState.elements =
        Array.isArray(
            saved.elements
        )
            ? JSON.parse(
                JSON.stringify(
                    saved.elements
                )
            )
            : [];


    designerState.showGuides =
        saved.showGuides !== false;


    designerState.snapToGuides =
        saved.snapToGuides !== false;


    designerState.zoom =
        Number.isFinite(
            saved.zoom
        )
            ? saved.zoom
            : 1;


    designerState.selectedId =
        null;


    designerState.history = [];

    designerState.historyIndex =
        -1;


    saveDesignerHistory();

    renderDesigner();

    updateDesignerControls();
}


/* =========================================================
   CANVAS IMAGE HELPERS
   ========================================================= */

function loadDesignerImage(
    src
) {

    return new Promise(
        (resolve, reject) => {

            if (!src) {

                resolve(null);

                return;
            }


            const image =
                new Image();


            image.onload = () => {

                resolve(image);
            };


            image.onerror = () => {

                reject(
                    new Error(
                        "Unable to load image"
                    )
                );
            };


            image.src = src;
        }
    );
}


function drawDesignerBackground(
    ctx,
    image
) {

    const background =
        designerState.background;


    ctx.save();


    ctx.globalAlpha =
        clamp(
            Number(background.opacity) || 1,
            0,
            1
        );


    if (
        background.type === "image" &&
        image
    ) {

        const canvasWidth =
            DESIGNER_CONFIG.WIDTH;

        const canvasHeight =
            DESIGNER_CONFIG.HEIGHT;


        const scale =
            Math.max(
                canvasWidth / image.width,
                canvasHeight / image.height
            );


        const width =
            image.width * scale;


        const height =
            image.height * scale;


        const x =
            (
                canvasWidth -
                width
            ) / 2;


        const y =
            (
                canvasHeight -
                height
            ) / 2;


        ctx.drawImage(
            image,
            x,
            y,
            width,
            height
        );

    } else {

        ctx.fillStyle =
            background.value ||
            "#111111";


        ctx.fillRect(
            0,
            0,
            DESIGNER_CONFIG.WIDTH,
            DESIGNER_CONFIG.HEIGHT
        );
    }


    ctx.restore();
}


/* =========================================================
   CANVAS TEXT HELPERS
   ========================================================= */

function canvasFont(
    element
) {

    return `${element.weight} ${element.size}px "${element.font}"`;
}


function drawDesignerText(
    ctx,
    element
) {

    if (!element.text) {
        return;
    }


    const x =
        DESIGNER_CONFIG.WIDTH *
        (
            element.x / 100
        );


    const y =
        DESIGNER_CONFIG.HEIGHT *
        (
            element.y / 100
        );


    const width =
        DESIGNER_CONFIG.WIDTH *
        (
            element.width / 100
        );


    ctx.save();


    ctx.translate(
        x,
        y
    );


    ctx.rotate(
        (
            element.rotation *
            Math.PI
        ) / 180
    );


    ctx.globalAlpha =
        clamp(
            element.opacity,
            0,
            1
        );


    ctx.font =
        canvasFont(element);


    ctx.fillStyle =
        element.color;


    ctx.textAlign =
        element.align;


    ctx.textBaseline =
        "middle";


    if (
        element.shadow
    ) {

        ctx.shadowColor =
            "rgba(0,0,0,.85)";

        ctx.shadowBlur =
            18;

        ctx.shadowOffsetX =
            0;

        ctx.shadowOffsetY =
            5;
    }


    const words =
        String(element.text)
            .split(/\s+/);


    const lines = [];

    let currentLine = "";


    words.forEach(
        word => {

            const testLine =
                currentLine
                    ? `${currentLine} ${word}`
                    : word;


            const metrics =
                ctx.measureText(
                    testLine
                );


            if (
                metrics.width >
                width &&
                currentLine
            ) {

                lines.push(
                    currentLine
                );

                currentLine =
                    word;

            } else {

                currentLine =
                    testLine;
            }
        }
    );


    if (currentLine) {

        lines.push(
            currentLine
        );
    }


    const lineHeight =
        element.size * 1.25;


    const totalHeight =
        lines.length *
        lineHeight;


    let startY =
        -(
            totalHeight -
            lineHeight
        ) / 2;


    lines.forEach(
        line => {

            if (
                element.letterSpacing === 0
            ) {

                ctx.fillText(
                    line,
                    0,
                    startY
                );

            } else {

                drawLetterSpacedText(
                    ctx,
                    line,
                    0,
                    startY,
                    element
                );
            }


            startY +=
                lineHeight;
        }
    );


    ctx.restore();
}


function drawLetterSpacedText(
    ctx,
    text,
    x,
    y,
    element
) {

    const chars =
        Array.from(text);


    const spacing =
        Number(
            element.letterSpacing
        ) || 0;


    const widths =
        chars.map(
            char =>
                ctx.measureText(
                    char
                ).width
        );


    const totalWidth =
        widths.reduce(
            (sum, width) =>
                sum + width,
            0
        ) +
        (
            Math.max(
                chars.length - 1,
                0
            ) *
            spacing
        );


    let cursor =
        x -
        (
            element.align === "center"
                ? totalWidth / 2
                : element.align === "right"
                    ? totalWidth
                    : 0
        );


    chars.forEach(
        (char, index) => {

            ctx.fillText(
                char,
                cursor,
                y
            );


            cursor +=
                widths[index] +
                spacing;
        }
    );
}


/* =========================================================
   RENDER FINAL COVER
   ========================================================= */

async function renderDesignerCanvas() {

    const canvas =
        document.createElement(
            "canvas"
        );


    canvas.width =
        DESIGNER_CONFIG.WIDTH;


    canvas.height =
        DESIGNER_CONFIG.HEIGHT;


    const ctx =
        canvas.getContext(
            "2d"
        );


    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );


    let backgroundImage =
        null;


    if (
        designerState.background.type ===
            "image" &&
        designerState.background.image
    ) {

        try {

            backgroundImage =
                await loadDesignerImage(
                    designerState.background.image
                );

        } catch (_) {

            backgroundImage =
                null;
        }
    }


    drawDesignerBackground(
        ctx,
        backgroundImage
    );


    designerState.elements.forEach(
        element => {

            drawDesignerText(
                ctx,
                element
            );
        }
    );


    return canvas;
}


/* =========================================================
   SAVE DESIGNER COVER
   ========================================================= */

async function saveDesignerCover() {

    try {

        setLoading(
            true,
            t("saving") !== "saving"
                ? t("saving")
                : "جاري الحفظ..."
        );


        const canvas =
            await renderDesignerCanvas();


        const dataURL =
            canvas.toDataURL(
                "image/png",
                1
            );


        const title =
            DOM.designerTitle
                ? DOM.designerTitle.value.trim()
                : "";


        const author =
            DOM.designerAuthor
                ? DOM.designerAuthor.value.trim()
                : "";


        state.coverType =
            "designer";


        state.coverData = {

            type: "designer",

            dataURL,

            mimeType:
                "image/png",

            title,

            author,

            design:
                serializeDesignerState(),

            updatedAt:
                new Date().toISOString()
        };


        saveState();


        renderSavedCover();


        showToast(
            t("designerSaved") !==
            "designerSaved"
                ? t("designerSaved")
                : "تم حفظ الغلاف بنجاح"
        );


        showScreen(
            "main"
        );

    } catch (error) {

        console.error(
            "Designer save error:",
            error
        );


        showToast(
            t("saveError") !==
            "saveError"
                ? t("saveError")
                : "حدث خطأ أثناء حفظ الغلاف"
        );

    } finally {

        setLoading(false);
    }
}


/* =========================================================
   DESIGNER PREVIEW
   ========================================================= */

async function previewDesignerCover() {

    try {

        setLoading(
            true,
            t("preparingPreview") !==
            "preparingPreview"
                ? t("preparingPreview")
                : "جاري تجهيز المعاينة..."
        );


        const canvas =
            await renderDesignerCanvas();


        const dataURL =
            canvas.toDataURL(
                "image/png",
                1
            );


        openDesignerPreview(
            dataURL
        );

    } catch (error) {

        console.error(
            "Designer preview error:",
            error
        );


        showToast(
            t("previewError") !==
            "previewError"
                ? t("previewError")
                : "تعذر تجهيز المعاينة"
        );

    } finally {

        setLoading(false);
    }
}


/* =========================================================
   DESIGNER PREVIEW MODAL
   ========================================================= */

function openDesignerPreview(
    dataURL
) {

    let modal =
        document.getElementById(
            "designerPreviewModal"
        );


    if (modal) {

        modal.remove();
    }


    modal =
        document.createElement(
            "div"
        );


    modal.id =
        "designerPreviewModal";


    modal.style.position =
        "fixed";


    modal.style.inset =
        "0";


    modal.style.zIndex =
        "99999";


    modal.style.background =
        "rgba(0,0,0,.92)";


    modal.style.display =
        "flex";


    modal.style.alignItems =
        "center";


    modal.style.justifyContent =
        "center";


    modal.style.padding =
        "30px";


    modal.innerHTML = `

        <div
            style="
                position:relative;
                max-width:90vw;
                max-height:92vh;
                display:flex;
                align-items:center;
                justify-content:center;
            "
        >

            <button
                type="button"
                id="closeDesignerPreview"
                aria-label="${t("close") !== "close" ? t("close") : "إغلاق"}"
                style="
                    position:absolute;
                    top:-16px;
                    right:-16px;
                    width:42px;
                    height:42px;
                    border:0;
                    border-radius:50%;
                    background:rgba(255,255,255,.12);
                    color:#fff;
                    font-size:22px;
                    cursor:pointer;
                    z-index:2;
                "
            >
                ×
            </button>

            <img
                src="${dataURL}"
                alt="${t("coverPreview") !== "coverPreview" ? t("coverPreview") : "معاينة الغلاف"}"
                style="
                    display:block;
                    max-width:88vw;
                    max-height:88vh;
                    width:auto;
                    height:auto;
                    object-fit:contain;
                    border-radius:12px;
                    box-shadow:0 25px 80px rgba(0,0,0,.7);
                "
            >

        </div>
    `;


    document.body.appendChild(
        modal
    );


    const close =
        () => {

            modal.remove();
        };


    document
        .getElementById(
            "closeDesignerPreview"
        )
        ?.addEventListener(
            "click",
            close
        );


    modal.addEventListener(
        "click",
        event => {

            if (
                event.target ===
                modal
            ) {

                close();
            }
        }
    );
}


/* =========================================================
   DESIGNER RESET
   ========================================================= */

function resetDesigner() {

    designerState.background = {

        type: "color",

        value: "#111111",

        image: null,

        opacity: 1
    };


    designerState.elements = [];

    designerState.selectedId =
        null;

    designerState.zoom = 1;

    designerState.showGuides =
        true;

    designerState.snapToGuides =
        true;

    initializeDesignerElements();


    designerState.history = [];

    designerState.historyIndex =
        -1;


    saveDesignerHistory();

    renderDesigner();

    updateDesignerControls();
}


/* =========================================================
   DESIGNER INITIALIZATION
   ========================================================= */

function initializeDesigner() {

    const savedDesign =
        state.coverData &&
        state.coverData.type ===
            "designer"
            ? state.coverData.design
            : null;


    if (savedDesign) {

        restoreDesignerState(
            savedDesign
        );

    } else {

        initializeDesignerElements();

        designerState.history = [];

        designerState.historyIndex =
            -1;

        saveDesignerHistory();

        renderDesigner();

        updateDesignerControls();
    }


    if (DOM.backgroundColor) {

        DOM.backgroundColor.value =
            designerState.background.value ||
            "#111111";
    }


    if (DOM.backgroundOpacity) {

        DOM.backgroundOpacity.value =
            Math.round(
                (
                    Number(
                        designerState.background.opacity
                    ) || 1
                ) * 100
            );
    }


    if (DOM.backgroundOpacityValue) {

        DOM.backgroundOpacityValue.textContent =
            `${Math.round(
                (
                    Number(
                        designerState.background.opacity
                    ) || 1
                ) * 100
            )}%`;
    }


    applyDesignerZoom();

    updateDesignerControls();

    updateDesignerGuides();

    updateHistoryButtons();
}


/* =========================================================
   DESIGNER SCREEN OPEN
   ========================================================= */

function openDesigner() {

    showScreen(
        "designer"
    );


    if (
        state.coverData &&
        state.coverData.type ===
            "designer" &&
        state.coverData.design
    ) {

        restoreDesignerState(
            state.coverData.design
        );

    } else {

        initializeDesigner();
    }


    updateDesignerText();

    renderDesigner();
}


/* =========================================================
   DESIGNER CANVAS CLICK
   ========================================================= */

function handleDesignerCanvasClick(
    event
) {

    if (
        event.target ===
        DOM.designerCanvas ||
        event.target ===
        DOM.designerBackground ||
        event.target ===
        DOM.designerOverlay ||
        event.target ===
        DOM.designerElementsLayer
    ) {

        deselectDesignerElement();
    }
}


/* =========================================================
   DESIGNER KEYBOARD SHORTCUTS
   ========================================================= */

function handleDesignerKeyboard(
    event
) {

    const designerScreen =
        document.getElementById(
            "designerScreen"
        );


    if (
        !designerScreen ||
        designerScreen.hidden
    ) {

        return;
    }


    const active =
        document.activeElement;


    if (
        active &&
        (
            active.tagName ===
                "INPUT" ||
            active.tagName ===
                "TEXTAREA" ||
            active.tagName ===
                "SELECT"
        )
    ) {

        return;
    }


    if (
        (
            event.ctrlKey ||
            event.metaKey
        ) &&
        event.key.toLowerCase() ===
            "z"
    ) {

        event.preventDefault();

        if (event.shiftKey) {

            redoDesigner();

        } else {

            undoDesigner();
        }

        return;
    }


    if (
        (
            event.ctrlKey ||
            event.metaKey
        ) &&
        event.key.toLowerCase() ===
            "y"
    ) {

        event.preventDefault();

        redoDesigner();

        return;
    }


    if (
        event.key ===
        "Delete"
    ) {

        event.preventDefault();

        deleteSelectedElement();

        return;
    }


    const element =
        getSelectedDesignerElement();


    if (!element) {
        return;
    }


    const step =
        event.shiftKey
            ? 2
            : 0.5;


    if (
        event.key ===
        "ArrowLeft"
    ) {

        event.preventDefault();

        element.x =
            clamp(
                element.x - step,
                3,
                97
            );

        saveDesignerHistory();

        renderDesigner();

        return;
    }


    if (
        event.key ===
        "ArrowRight"
    ) {

        event.preventDefault();

        element.x =
            clamp(
                element.x + step,
                3,
                97
            );

        saveDesignerHistory();

        renderDesigner();

        return;
    }


    if (
        event.key ===
        "ArrowUp"
    ) {

        event.preventDefault();

        element.y =
            clamp(
                element.y - step,
                3,
                97
            );

        saveDesignerHistory();

        renderDesigner();

        return;
    }


    if (
        event.key ===
        "ArrowDown"
    ) {

        event.preventDefault();

        element.y =
            clamp(
                element.y + step,
                3,
                97
            );

        saveDesignerHistory();

        renderDesigner();
    }
}


/* =========================================================
   DESIGNER DOWNLOAD / EXPORT
   ========================================================= */

async function exportDesignerCover() {

    try {

        const canvas =
            await renderDesignerCanvas();


        const link =
            document.createElement(
                "a"
            );


        link.download =
            "sfvx-cover.png";


        link.href =
            canvas.toDataURL(
                "image/png",
                1
            );


        link.click();

    } catch (error) {

        console.error(
            "Designer export error:",
            error
        );
    }
}


/* =========================================================
   DESIGNER PUBLIC API
   ========================================================= */

window.SFVXCoverDesigner = {

    state:
        designerState,

    addText:
        addDesignerText,

    duplicate:
        duplicateSelectedElement,

    delete:
        deleteSelectedElement,

    undo:
        undoDesigner,

    redo:
        redoDesigner,

    reset:
        resetDesigner,

    preview:
        previewDesignerCover,

    save:
        saveDesignerCover,

    export:
        exportDesignerCover,

    render:
        renderDesigner
};
/* =========================================================
   RENDER SAVED COVER
   ========================================================= */

function renderSavedCover() {

    if (
        !state.coverData
    ) {

        DOM.savedCoverSection.hidden =
            true;

        DOM.continueButton.disabled =
            true;

        return;
    }


    let imageURL =
        null;


    if (
        state.coverData.type ===
        "upload"
    ) {

        imageURL =
            state.coverData.dataURL;

    }


    if (
        state.coverData.type ===
        "ai"
    ) {

        imageURL =
            state.coverData.imageURL;

    }


    if (
        state.coverData.type ===
        "designer"
    ) {

        renderDesignerAsCurrent();

        return;

    }


    if (!imageURL) {

        DOM.savedCoverSection.hidden =
            true;

        DOM.continueButton.disabled =
            true;

        return;
    }


    DOM.savedCoverImage.src =
        imageURL;

    DOM.savedCoverImage.alt =
        t("savedCoverTitle");

    DOM.savedCoverSection.hidden =
        false;

    DOM.continueButton.disabled =
        false;
}


/* =========================================================
   REMOVE COVER
   ========================================================= */

function removeCover() {

    state.coverType =
        null;

    state.coverData =
        null;

    state.aiGeneratedURL =
        null;

    saveState();

    DOM.savedCoverImage.src =
        "";

    DOM.savedCoverSection.hidden =
        true;

    DOM.continueButton.disabled =
        true;

    showToast(
        t("coverRemoved")
    );
}


/* =========================================================
   SAVE STATE
   ========================================================= */

function saveState() {

    const coverState = {

        coverType:
            state.coverType,

        coverData:
            state.coverData,

        aiPrompt:
            state.aiPrompt,

        updatedAt:
            new Date().toISOString()

    };


    writeJSON(
        STORAGE.COVER_STATE,
        coverState
    );


    const previousStoryData =
        readJSON(
            STORAGE.STORY_DATA,
            {}
        );


    const storyData = {

        ...(
            previousStoryData &&
            typeof previousStoryData === "object"
                ? previousStoryData
                : {}
        ),

        cover: coverState,

        interfaceLanguage:
            state.interfaceLanguage,

        updatedAt:
            new Date().toISOString()

    };


    writeJSON(
        STORAGE.STORY_DATA,
        storyData
    );


    const previousStoryState =
        readJSON(
            STORAGE.STORY_STATE,
            {}
        );


    writeJSON(
        STORAGE.STORY_STATE,
        {

            ...(
                previousStoryState &&
                typeof previousStoryState === "object"
                    ? previousStoryState
                    : {}
            ),

            currentStep: "cover",

            updatedAt:
                new Date().toISOString()

        }
    );
}


/* =========================================================
   RESTORE STATE
   ========================================================= */

function restoreState() {

    const saved =
        readJSON(
            STORAGE.COVER_STATE,
            null
        );


    if (
        saved &&
        typeof saved === "object"
    ) {

        state.coverType =
            saved.coverType || null;

        state.coverData =
            saved.coverData || null;

        state.aiPrompt =
            saved.aiPrompt || "";

    }


    /*
        If the cover state is not found, try the main
        story data as a fallback.
    */

    if (
        !state.coverData
    ) {

        const storyData =
            readJSON(
                STORAGE.STORY_DATA,
                {}
            );


        if (
            storyData &&
            storyData.cover
        ) {

            state.coverType =
                storyData.cover.coverType ||
                null;

            state.coverData =
                storyData.cover.coverData ||
                null;

            state.aiPrompt =
                storyData.cover.aiPrompt ||
                "";

        }

    }
}


/* =========================================================
   NAVIGATION TO NEXT STEP
   ========================================================= */

const COVER_CONFIG = {

    CURRENT_STEP: "cover",

    NEXT_STEP:
        "../editor/editor.html",

    PREVIOUS_STEP:
        "../series/series.html"

};


function goPrevious() {

    saveState();

    window.location.href =
        COVER_CONFIG.PREVIOUS_STEP;
}


function goNext() {

    if (
        !state.coverData
    ) {

        showToast(
            t("nextUnavailable")
        );

        return;
    }


    saveState();

    window.location.href =
        COVER_CONFIG.NEXT_STEP;
}


/* =========================================================
   EVENT BINDING
   ========================================================= */

function bindEvents() {

    document.addEventListener(
        "click",
        handleDocumentClick
    );


    DOM.coverFileInput.addEventListener(
        "change",
        (event) => {

            const file =
                event.target.files?.[0];

            handleCoverFile(file);

        }
    );


    DOM.uploadZone.addEventListener(
        "dragover",
        (event) => {

            event.preventDefault();

            DOM.uploadZone.classList.add(
                "drag-over"
            );

        }
    );


    DOM.uploadZone.addEventListener(
        "dragleave",
        () => {

            DOM.uploadZone.classList.remove(
                "drag-over"
            );

        }
    );


    DOM.uploadZone.addEventListener(
        "drop",
        (event) => {

            event.preventDefault();

            DOM.uploadZone.classList.remove(
                "drag-over"
            );

            const file =
                event.dataTransfer.files?.[0];

            handleCoverFile(file);

        }
    );


    DOM.aiPrompt.addEventListener(
        "input",
        updatePromptCounter
    );


    DOM.designerImageInput.addEventListener(
        "change",
        (event) => {

            const file =
                event.target.files?.[0];

            handleDesignerImage(file);

        }
    );


    DOM.designerTitle.addEventListener(
        "input",
        updateDesignerText
    );


    DOM.designerAuthor.addEventListener(
        "input",
        updateDesignerText
    );


    DOM.titleSize.addEventListener(
        "input",
        updateDesignerTitleSize
    );


    window.addEventListener(
        "beforeunload",
        () => {

            if (
                state.uploadObjectURL
            ) {

                URL.revokeObjectURL(
                    state.uploadObjectURL
                );

            }

            if (
                state.designerObjectURL
            ) {

                URL.revokeObjectURL(
                    state.designerObjectURL
                );

            }

        }
    );

}


function handleDocumentClick(event) {

    const actionElement =
        event.target.closest(
            "[data-action]"
        );

    if (!actionElement) {
        return;
    }


    const action =
        actionElement.dataset.action;


    switch (action) {

        case "open-upload":
            clearUpload();
            showScreen("upload");
            break;


        case "open-ai":
            showScreen("ai");
            break;


        case "open-designer":
            showScreen("designer");
            break;


        case "back-main":
            showScreen("main");
            break;


        case "clear-upload":
            clearUpload();
            break;


        case "use-uploaded":
            useUploadedCover();
            break;


        case "generate-ai":
            generateAICover();
            break;


        case "use-ai-cover":
            useAICover();
            break;


        case "save-designer":
            saveDesignerCover();
            break;


        case "remove-cover":
            removeCover();
            break;


        case "previous":
            goPrevious();
            break;


        case "continue":
            goNext();
            break;

    }

}


/* =========================================================
   PROMPT COUNTER
   ========================================================= */

function updatePromptCounter() {

    const length =
        DOM.aiPrompt.value.length;

    DOM.promptCounter.textContent =
        `${length} / 3000`;

    state.aiPrompt =
        DOM.aiPrompt.value;

    saveState();
}


/* =========================================================
   DOM CACHE
   ========================================================= */

function cacheDOM() {

    DOM.pageLoader =
        document.getElementById(
            "pageLoader"
        );

    DOM.loaderText =
        document.getElementById(
            "loaderText"
        );

    DOM.mainScreen =
        document.getElementById(
            "mainScreen"
        );

    DOM.uploadScreen =
        document.getElementById(
            "uploadScreen"
        );

    DOM.aiScreen =
        document.getElementById(
            "aiScreen"
        );

    DOM.designerScreen =
        document.getElementById(
            "designerScreen"
        );

    DOM.savedCoverSection =
        document.getElementById(
            "savedCoverSection"
        );

    DOM.savedCoverImage =
        document.getElementById(
            "savedCoverImage"
        );

    DOM.continueButton =
        document.getElementById(
            "continueButton"
        );

    DOM.coverFileInput =
        document.getElementById(
            "coverFileInput"
        );

    DOM.uploadZone =
        document.getElementById(
            "uploadZone"
        );

    DOM.uploadPreview =
        document.getElementById(
            "uploadPreview"
        );

    DOM.uploadPreviewImage =
        document.getElementById(
            "uploadPreviewImage"
        );

    DOM.uploadFileName =
        document.getElementById(
            "uploadFileName"
        );

    DOM.useUploadedButton =
        document.getElementById(
            "useUploadedButton"
        );

    DOM.aiPrompt =
        document.getElementById(
            "aiPrompt"
        );

    DOM.promptCounter =
        document.getElementById(
            "promptCounter"
        );

    DOM.generateButton =
        document.getElementById(
            "generateButton"
        );

    DOM.aiEmptyState =
        document.getElementById(
            "aiEmptyState"
        );

    DOM.generatedResult =
        document.getElementById(
            "generatedResult"
        );

    DOM.generatedCoverImage =
        document.getElementById(
            "generatedCoverImage"
        );

    DOM.designerImageInput =
        document.getElementById(
            "designerImageInput"
        );

    DOM.designerTitle =
        document.getElementById(
            "designerTitle"
        );

    DOM.designerAuthor =
        document.getElementById(
            "designerAuthor"
        );

    DOM.titleSize =
        document.getElementById(
            "titleSize"
        );

    DOM.designerBackground =
        document.getElementById(
            "designerBackground"
        );

    DOM.designerTitlePreview =
        document.getElementById(
            "designerTitlePreview"
        );

    DOM.designerAuthorPreview =
        document.getElementById(
            "designerAuthorPreview"
        );

    DOM.toast =
        document.getElementById(
            "toast"
        );

    DOM.toastMessage =
        document.getElementById(
            "toastMessage"
        );

}


/* =========================================================
   INITIALIZE
   ========================================================= */

function initialize() {

    cacheDOM();

    state.interfaceLanguage =
        getStoredInterfaceLanguage();

    restoreState();

    applyTranslations();

    bindEvents();

    renderSavedCover();

    DOM.aiPrompt.value =
        state.aiPrompt || "";

    updatePromptCounter();

    updateDesignerText();

    updateDesignerTitleSize();

    setLoading(false);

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
        initialize,
        {
            once: true
        }
    );

} else {

    initialize();

}


/* =========================================================
   OPTIONAL PUBLIC API
   ========================================================= */

window.SFVXCover = {

    state,

    showScreen,

    setInterfaceLanguage,

    renderSavedCover,

    removeCover,

    saveState

};