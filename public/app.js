/**
 * Shamela Viewer Frontend Application
 * Vanilla JS | Zero Dependencies | Bilingual (EN/AR)
 * Multi-Tab Isolated RAM Architecture | Markdown Document Engine
 */

// UI Translations
const I18N = {
  ar: {
    brandTitle: "الشاملة Extended",
    brandBadge: "30,177 كتاب",
    verifyPlaceholder: "تحقق من إحالة الذكاء الاصطناعي أو اسم الكتاب (مثال: 1003:81)...",
    verifyBtn: "فحص",
    goldenToggle: "الكتب الذهبية (OCR)",
    cat43Toggle: "أبو عبيد (43)",
    langToggle: "English",
    librarySections: "أقسام المكتبة",
    allSections: "جميع الأقسام (42 قسماً)",
    bookSearchPlaceholder: "ابحث في عناوين الكتب والمؤلفين...",
    loadingIndex: "جاري تحميل الفهرس...",
    noBooksFound: "لم يتم العثور على كتب مطابقة.",
    prevBtn: "السابق",
    nextBtn: "التالي",
    chooseBook: "اختر كتاباً للقراءة",
    authorLabel: "المؤلف",
    harakatOn: "تَشْكِيل: مفعّل",
    harakatOff: "تشكيل: معطّل",
    searchInBook: "🔍 بحث",
    tocBtn: "📑 الفهرس",
    exportBtn: "تصدير ▾",
    exportSingleTitle: "📄 الصفحة المعروضة (Single Page)",
    exportFullTitle: "📚 الكتاب كاملاً (Whole Book)",
    exportPageMd: "تصدير الصفحة (Markdown .md)",
    exportPagePrint: "طباعة الصفحة (PDF)",
    exportBookMd: "تصدير الكتاب كاملاً (Markdown .md)",
    exportBookPrint: "تصدير / طباعة الكتاب كاملاً (PDF)",
    userFolderTitle: "👤 مجلد بيانات المستخدم والتصدير:",
    btnInitUserFolder: "إنشاء / التحقق من المجلد",
    statBookmarks: "العلامات المحفوظة",
    statExportsMd: "كتب ماركداون مصدّرة",
    statExportsPdf: "كتب PDF/طباعة مصدّرة",
    bookmarksBtn: "العلامات",
    bookmarkAddBtn: "حفظ علامة",
    bmPopoverTitle: "🔖 إضافة علامة مرجعية لهذه الصفحة",
    bmNameLabel: "اسم العلامة:",
    bmNameHint: "يمكنك تعديل هذا الاسم بحرية في أي وقت",
    bmGroupLabel: "اختر المجموعة / التبويب:",
    bmNewGroupPlaceholder: "+ اسم مجموعة جديدة...",
    btnAddGroup: "+ إضافة مجموعة",
    bmNoteLabel: "ملاحظة علمية (اختياري):",
    btnSaveBookmark: "حفظ في العلامات",
    btnCancel: "إلغاء",
    bmModalTitle: "🔖 مكتبة العلامات والبحوث المحفوظة",
    allBookmarksTab: "الكل",
    searchBookmarksPlaceholder: "ابحث في العلامات المحفوظة أو النصوص...",
    noBookmarksFound: "لا توجد علامات مرجعية محفوظة في هذا التبويب.",
    bookmarkSavedSuccess: "تم حفظ العلامة المرجعية بنجاح في مجلد المستخدم!",
    bookmarkRenamedSuccess: "تم تحديث اسم العلامة بنجاح!",
    bookmarkDeletedSuccess: "تم حذف العلامة المرجعية.",
    confirmDeleteBookmark: "هل أنت متأكد من حذف هذه العلامة المرجعية؟",
    promptRenameBookmark: "أدخل الاسم الجديد للعلامة المرجعية:",
    exportingBookNotice: "جاري تجميع الكتاب كاملاً للتصدير... يرجى الانتظار",
    notesBtn: "ملاحظات البحث",
    notesStudioTitle: "📝 ملاحظات البحث وملفات التحقيق الشخصية",
    createNewFile: "+ ملف جديد ▾",
    newMdNote: "📄 ملف ماركداون جديد (.md)",
    newTxtNote: "📝 ملف نص عادي جديد (.txt)",
    uploadAsset: "📤 رفع ملف أو صورة",
    searchNotesPlaceholder: "ابحث في الملاحظات أو الصور...",
    notesEmptyTitle: "اختر ملفاً أو أنشئ ملاحظة بحثية جديدة",
    notesEmptyDesc: "يمكنك إنشاء ملاحظات ماركداون (.md) أو نصوص عادية (.txt) والتبديل بينهما، ورفع صور المخطوطات والوثائق.",
    noteSavedSuccess: "تم حفظ الملاحظة بنجاح في مجلد المستخدم!",
    assetUploadedSuccess: "تم رفع الملف بنجاح وحفظه في مجلد المستخدم!",
    noteDeletedSuccess: "تم حذف الملف بنجاح.",
    confirmDeleteNote: "هل أنت متأكد من حذف هذا الملف نهائياً؟",
    promptRenameNote: "أدخل الاسم الجديد للملف:",
    copyImgTagSuccess: "تم نسخ كود الصورة لماركداون إلى الحافظة!",
    shamelaRefInserted: "تم إدراج إحالة الشاملة بنجاح!",
    inBookPlaceholder: "ابحث عن كلمة أو عبارة داخل هذا المستند...",
    runSearch: "بحث",
    noMatches: "لا توجد نتائج مطابقة داخل هذا المستند.",
    ocrNotice: "تنبيه تحقيقي: هذا الكتاب مستخرج من الشاملة الذهبية (نص ممسوح ضوئياً / OCR قد يحتوي على تصحيف أو سقط).",
    welcomeTitle: "مرحباً بك في قارئ الشاملة Extended",
    welcomeDesc: "اختر قسماً وكتاباً من القائمة الجانبية، أو الصق إحالة الذكاء الاصطناعي في شريط الفحص أعلاه، أو اسحب أي ملف ماركداون (.md) هنا.",
    statOfficial: "كتاب رسمي موثق",
    statGolden: "كتاب ذهبي فريد",
    statSciences: "علماً شرعياً ولغوياً",
    partPrefix: "الجزء:",
    pagePrefix: "الصفحة:",
    pageWord: "صفحة",
    ofWord: "من",
    tocTitle: "فهرس المحتويات",
    tocPlaceholder: "ابحث في الفهرس...",
    tocEmpty: "لا يوجد فهرس معروض لهذا الكتاب",
    searchingBook: "جاري البحث داخل المستند...",
    pageBadgePrefix: "ص ",
    settingsTitle: "⚙️ إعدادات مسار المكتبة (Shamela Extended)",
    settingsPathLabel: "مسار مجلد المكتبة الفعلي (Shamela_Extended):",
    settingsSaveBtn: "حفظ وتوصيل",
    settingsSuggestedTitle: "المسارات المكتشفة محلياً:",
    settingsHint: "حدد المجلد الذي يحتوي على ملف master.db والمجلدات التصنيفية.",
    connectedStatus: "متصل: تم فهرسة {count} كتاباً",
    markdownTitle: "مستند ماركداون محلي",
    markdownBadge: "ماركداون",
    linesLabel: "الأسطر:",
    wordsLabel: "الكلمات:",
    noHeadings: "لا توجد عناوين في هذا المستند",
    openMdBtn: "📄 ماركداون",
    dragDropTitle: "أفلت ملف الماركداون (.md) هنا لعرضه",
    dragDropDesc: "اسحب وأفلت أي ملف ماركداون من حاسوبك لعرضه مستقلاً في هذه الصفحة"
  },
  en: {
    brandTitle: "Shamela Extended",
    brandBadge: "30,177 Books",
    verifyPlaceholder: "Verify AI reference or book name (e.g. 1003:81)...",
    verifyBtn: "Verify",
    goldenToggle: "Golden Shamela (OCR)",
    cat43Toggle: "Abu 'Ubayd (43)",
    langToggle: "العربية",
    librarySections: "Library Categories",
    allSections: "All Categories (42 disciplines)",
    bookSearchPlaceholder: "Search titles and authors...",
    loadingIndex: "Loading catalog index...",
    noBooksFound: "No matching books found.",
    prevBtn: "Previous",
    nextBtn: "Next",
    chooseBook: "Select a book to read",
    authorLabel: "Author",
    harakatOn: "Vowels: ON",
    harakatOff: "Vowels: OFF",
    searchInBook: "🔍 Search",
    tocBtn: "📑 Contents",
    exportBtn: "Export ▾",
    exportSingleTitle: "📄 Single Page",
    exportFullTitle: "📚 Whole Book",
    exportPageMd: "Export Page (Markdown .md)",
    exportPagePrint: "Print Page (PDF)",
    exportBookMd: "Export Whole Book (Markdown .md)",
    exportBookPrint: "Export / Print Whole Book (PDF)",
    userFolderTitle: "👤 User Data & Exports Folder:",
    btnInitUserFolder: "Create / Verify Folder",
    statBookmarks: "Saved Bookmarks",
    statExportsMd: "Exported Books (.md)",
    statExportsPdf: "Exported Books (PDF)",
    bookmarksBtn: "Bookmarks",
    bookmarkAddBtn: "Bookmark",
    bmPopoverTitle: "🔖 Bookmark Current Page",
    bmNameLabel: "Bookmark Name:",
    bmNameHint: "You can change or rename this anytime",
    bmGroupLabel: "Select Group / Tab:",
    bmNewGroupPlaceholder: "+ New Group Name...",
    btnAddGroup: "+ Add Group",
    bmNoteLabel: "Personal Research Note (optional):",
    btnSaveBookmark: "Save Bookmark",
    btnCancel: "Cancel",
    bmModalTitle: "🔖 Bookmarks & Saved Research Library",
    allBookmarksTab: "All",
    searchBookmarksPlaceholder: "Search bookmarks or excerpts...",
    noBookmarksFound: "No bookmarks saved in this group.",
    bookmarkSavedSuccess: "Bookmark saved successfully to User folder!",
    bookmarkRenamedSuccess: "Bookmark renamed successfully!",
    bookmarkDeletedSuccess: "Bookmark removed.",
    confirmDeleteBookmark: "Are you sure you want to delete this bookmark?",
    promptRenameBookmark: "Enter new name for this bookmark:",
    exportingBookNotice: "Compiling entire book... Please wait a moment",
    notesBtn: "Research Notes",
    notesStudioTitle: "📝 Personal Research Notes & Documents",
    createNewFile: "+ New File ▾",
    newMdNote: "📄 New Markdown (.md)",
    newTxtNote: "📝 New Plain Text (.txt)",
    uploadAsset: "📤 Upload Asset",
    searchNotesPlaceholder: "Search notes or assets...",
    notesEmptyTitle: "Select a note or create a new one",
    notesEmptyDesc: "Create Markdown notes (.md) or plain text (.txt) and switch between them anytime, or upload manuscript images.",
    noteSavedSuccess: "Research note saved successfully to User folder!",
    assetUploadedSuccess: "Asset uploaded successfully to User folder!",
    noteDeletedSuccess: "File deleted successfully.",
    confirmDeleteNote: "Are you sure you want to permanently delete this file?",
    promptRenameNote: "Enter new filename:",
    copyImgTagSuccess: "Image Markdown tag copied to clipboard!",
    shamelaRefInserted: "Current Shamela reference inserted!",
    inBookPlaceholder: "Search phrase inside this document...",
    runSearch: "Search",
    noMatches: "No matches found in this document.",
    ocrNotice: "Scholarly Notice: This book is from Golden Shamela (OCR scanned / may contain minor typos).",
    welcomeTitle: "Welcome to Shamela Extended Reader",
    welcomeDesc: "Select a category and book from the sidebar, paste an AI reference into the bar, or drag & drop any Markdown (.md) file here.",
    statOfficial: "Official Verified Books",
    statGolden: "Unique Golden Books",
    statSciences: "Islamic Sciences & Arts",
    partPrefix: "Vol:",
    pagePrefix: "Page:",
    pageWord: "Page",
    ofWord: "of",
    tocTitle: "Table of Contents",
    tocPlaceholder: "Filter contents...",
    tocEmpty: "No table of contents for this book",
    searchingBook: "Searching inside document...",
    pageBadgePrefix: "p. ",
    settingsTitle: "⚙️ Library Database Settings",
    settingsPathLabel: "Active Shamela_Extended Directory Path:",
    settingsSaveBtn: "Save & Connect",
    settingsSuggestedTitle: "Detected Local Databases:",
    settingsHint: "Point this to any directory containing master.db and category folders.",
    connectedStatus: "Connected: {count} books indexed",
    markdownTitle: "Local Markdown Document",
    markdownBadge: "Markdown",
    linesLabel: "Lines:",
    wordsLabel: "Words:",
    noHeadings: "No headings in this document",
    openMdBtn: "📄 Markdown",
    dragDropTitle: "Drop Markdown File (.md) to View",
    dragDropDesc: "Drag & drop any markdown file from your computer to view it in this tab"
  }
};

// Application State (Completely Isolated per Browser Tab)
const state = {
  lang: "ar",
  theme: "light",
  includeGolden: false,
  includeCat43: false,
  activeCatId: "",
  bookFilterQuery: "",
  catalogPage: 1,
  catalogTotalPages: 1,
  cachedCategories: [],
  cachedBooks: [],
  activeBookId: null,
  activeBookMeta: null,
  currentSeq: 1,
  currentPageNum: 1,
  currentPagePart: 1,
  totalPages: 1,
  currentPageRawText: "",
  harakatEnabled: true,
  fontSizePercent: 100,
  tocList: [],
  debounceTimer: null,
  // Bookmarks & User Folder State
  savedBookmarks: [],
  bookmarkGroups: ["General", "Aqeedah", "Fiqh", "Hadith Studies"],
  activeBmGroupFilter: "all",
  bmSearchQuery: "",
  editingBookmarkId: null,
  // Personal Research Notes Studio State
  notesList: [],
  uploadsList: [],
  activeNoteFile: null,
  notesActiveFilter: "all",
  notesSearchQuery: "",
  notesViewMode: "edit",
  noteIsDirty: false,
  imageZoomLevel: 100,
  // Markdown Document Mode State
  isMarkdownMode: false,
  isDraggingInternal: false,
  markdownFilename: "",
  markdownRawText: "",
  markdownHeadings: [],
  markdownPages: [],
  markdownPageIndex: 0,
  markdownPageHeadingOffsets: [],
  markdownDocDir: "ltr",
  markdownBannerHtml: "",
  markdownSourceMeta: null,
  markdownRenderToken: 0,
  historyNavDepth: 0,
  // Translation & Quick Translate In-Place State
  isPageQuickTranslated: false,
  currentPageOriginalHtml: "",
  defaultTranslationSettings: {
    provider: "groq",
    model: "qwen/qwen3.8-27b",
    target_lang: "en"
  },
  cachedTranslationData: null
};

// DOM Elements Cache
const dom = {};

document.addEventListener("DOMContentLoaded", () => {
  initDomReferences();
  initThemeAndLang();
  initEventListeners();
  loadBookmarks();
  loadUserNotes();
  loadUserApiKeys();
  loadCategories();
  loadBooks();
  handleUrlParams();
  window.addEventListener("hashchange", handleUrlParams);
});

function initDomReferences() {
  dom.html = document.documentElement;
  dom.brandTitle = document.getElementById("t-brand-title");
  dom.brandBadge = document.getElementById("t-brand-badge");
  dom.verifyInput = document.getElementById("ai-verify-input");
  dom.btnVerify = document.getElementById("btn-verify");
  dom.chkGolden = document.getElementById("chk-golden-toggle");
  dom.goldenLabel = document.getElementById("t-golden-toggle");
  dom.chkCat43 = document.getElementById("chk-cat43-toggle");
  dom.cat43Label = document.getElementById("t-cat43-toggle");
  dom.btnSettingsToggle = document.getElementById("btn-settings-toggle");
  dom.btnLang = document.getElementById("btn-lang-toggle");
  dom.langIndicator = document.getElementById("lang-indicator");
  dom.btnTheme = document.getElementById("btn-theme-toggle");
  dom.themeIcon = document.getElementById("theme-icon");

  dom.sidebarCatalog = document.getElementById("sidebar-catalog");
  dom.btnToggleCatalog = document.getElementById("btn-toggle-catalog");
  dom.selectCategory = document.getElementById("select-category");
  dom.bookFilterInput = document.getElementById("book-filter-input");
  dom.bookList = document.getElementById("book-list");
  dom.booksLoading = document.getElementById("books-loading");
  dom.btnPrevBooks = document.getElementById("btn-prev-books");
  dom.btnNextBooks = document.getElementById("btn-next-books");
  dom.catalogPageInfo = document.getElementById("catalog-page-info");

  dom.activeBookTitle = document.getElementById("active-book-title");
  dom.activeBookAuthor = document.getElementById("active-book-author");
  dom.activeBookBadge = document.getElementById("active-book-badge");
  dom.btnToggleHarakat = document.getElementById("btn-toggle-harakat");
  dom.btnToggleBookSearch = document.getElementById("btn-toggle-book-search");
  dom.btnFontDec = document.getElementById("btn-font-dec");
  dom.btnFontInc = document.getElementById("btn-font-inc");
  dom.fontSizeLabel = document.getElementById("font-size-label");
  dom.btnToggleToc = document.getElementById("btn-toggle-toc");
  dom.btnExportDropdown = document.getElementById("btn-export-dropdown");
  dom.exportMenu = document.getElementById("export-menu");
  dom.btnExportMd = document.getElementById("btn-export-md");
  dom.btnExportPrint = document.getElementById("btn-export-print");

  dom.bookSearchDrawer = document.getElementById("in-book-search-drawer");
  dom.bookSearchInput = document.getElementById("book-search-input");
  dom.btnRunBookSearch = document.getElementById("btn-run-book-search");
  dom.btnCloseBookSearch = document.getElementById("btn-close-book-search");
  dom.bookSearchResults = document.getElementById("book-search-results");

  dom.ocrBanner = document.getElementById("ocr-banner");
  dom.emptyState = document.getElementById("empty-state");
  dom.pageContent = document.getElementById("page-content");
  dom.pagePartIndicator = document.getElementById("page-part-indicator");
  dom.pageNumIndicator = document.getElementById("page-num-indicator");
  dom.pageBodyText = document.getElementById("page-body-text");
  dom.pageFootnotesContainer = document.getElementById("page-footnotes-container");
  dom.pageFootnotesText = document.getElementById("page-footnotes-text");

  dom.btnFirstPage = document.getElementById("btn-first-page");
  dom.btnPrevPage = document.getElementById("btn-prev-page");
  dom.inputJumpPage = document.getElementById("input-jump-page");
  dom.totalPagesLabel = document.getElementById("total-pages-label");
  dom.btnNextPage = document.getElementById("btn-next-page");
  dom.btnLastPage = document.getElementById("btn-last-page");

  dom.sidebarToc = document.getElementById("sidebar-toc");
  dom.btnCloseToc = document.getElementById("btn-close-toc");
  dom.tocFilterInput = document.getElementById("toc-filter-input");
  dom.tocTree = document.getElementById("toc-tree");

  // Bookmark Buttons & Popover
  dom.btnOpenBookmarks = document.getElementById("btn-open-bookmarks");
  dom.btnBookmarkCurrentPage = document.getElementById("btn-bookmark-current-page");
  dom.bookmarkCountBadge = document.getElementById("bookmark-count-badge");
  dom.tBookmarksBtn = document.getElementById("t-bookmarks-btn");
  dom.tBookmarkAddBtn = document.getElementById("t-bookmark-add-btn");

  dom.popoverAddBookmark = document.getElementById("popover-add-bookmark");
  dom.btnCloseBookmarkPopover = document.getElementById("btn-close-bookmark-popover");
  dom.btnCancelBookmarkPopover = document.getElementById("btn-cancel-bookmark-popover");
  dom.bmInputTitle = document.getElementById("bm-input-title");
  dom.bmSelectGroup = document.getElementById("bm-select-group");
  dom.bmInputNewGroup = document.getElementById("bm-input-new-group");
  dom.btnCreateGroupInline = document.getElementById("btn-create-group-inline");
  dom.bmInputNote = document.getElementById("bm-input-note");
  dom.bmPreviewBox = document.getElementById("bm-preview-box");
  dom.bmPreviewMeta = document.getElementById("bm-preview-meta");
  dom.bmPreviewText = document.getElementById("bm-preview-text");
  dom.btnSaveBookmarkConfirm = document.getElementById("btn-save-bookmark-confirm");

  // Bookmarks & Research Groups Workspace (Level 1 & Level 2)
  dom.modalBookmarks = document.getElementById("modal-bookmarks");
  dom.modalGroupsCountBadge = document.getElementById("modal-groups-count-badge");
  dom.btnCloseBookmarksModal = document.getElementById("btn-close-bookmarks-modal");
  dom.bmViewGroupsList = document.getElementById("bm-view-groups-list");
  dom.bmViewGroupDetail = document.getElementById("bm-view-group-detail");
  dom.bmGroupsSearchInput = document.getElementById("bm-groups-search-input");
  dom.btnCreateGroupModal = document.getElementById("btn-create-group-modal");
  dom.bmGroupsGrid = document.getElementById("bm-groups-grid");

  // Level 2 (Group Detail)
  dom.btnBackToGroups = document.getElementById("btn-back-to-groups");
  dom.bmActiveGroupName = document.getElementById("bm-active-group-name");
  dom.btnRenameActiveGroup = document.getElementById("btn-rename-active-group");
  dom.btnCloseDetailModal = document.getElementById("btn-close-detail-modal");
  dom.btnGroupNewNoteDropdown = document.getElementById("btn-group-new-note-dropdown");
  dom.groupNewNoteMenu = document.getElementById("group-new-note-menu");
  dom.btnGroupNewNoteMd = document.getElementById("btn-group-new-note-md");
  dom.btnGroupNewNoteTxt = document.getElementById("btn-group-new-note-txt");
  dom.btnGroupUploadPhoto = document.getElementById("btn-group-upload-photo");
  dom.groupPhotoFileInput = document.getElementById("group-photo-file-input");
  dom.btnExportGroupZip = document.getElementById("btn-export-group-zip");

  dom.modalExportZip = document.getElementById("modal-export-zip");
  dom.btnCloseZipExport = document.getElementById("btn-close-zip-export");
  dom.btnCancelZipExport = document.getElementById("btn-cancel-zip-export");
  dom.btnConfirmZipExport = document.getElementById("btn-confirm-zip-export");
  dom.exportZipGroupName = document.getElementById("export-zip-group-name");
  dom.chkZipPages = document.getElementById("chk-zip-pages");
  dom.chkZipNotes = document.getElementById("chk-zip-notes");
  dom.chkZipPhotos = document.getElementById("chk-zip-photos");

  dom.bmDetailSubtabs = document.getElementById("bm-detail-subtabs");
  dom.subtabBookmarks = document.getElementById("subtab-bookmarks");
  dom.subtabNotes = document.getElementById("subtab-notes");
  dom.subtabPhotos = document.getElementById("subtab-photos");
  dom.badgeTabPages = document.getElementById("badge-tab-pages");
  dom.badgeTabNotes = document.getElementById("badge-tab-notes");
  dom.badgeTabPhotos = document.getElementById("badge-tab-photos");

  dom.bmPanePages = document.getElementById("bm-pane-pages");
  dom.bmPaneNotes = document.getElementById("bm-pane-notes");
  dom.bmPanePhotos = document.getElementById("bm-pane-photos");
  dom.bmPagesSearchInput = document.getElementById("bm-pages-search-input");
  dom.bmCardsList = document.getElementById("bm-cards-list");

  dom.bmNotesListView = document.getElementById("bm-notes-list-view");
  dom.bmNotesGrid = document.getElementById("bm-notes-grid");
  dom.bmNoteEditorView = document.getElementById("bm-note-editor-view");
  dom.groupNoteTypeBadge = document.getElementById("group-note-type-badge");
  dom.groupNoteTitleInput = document.getElementById("group-note-title-input");
  dom.groupNoteFormatSelect = document.getElementById("group-note-format-select");
  dom.groupNoteTimestamp = document.getElementById("group-note-timestamp");
  dom.btnGroupNoteTabEdit = document.getElementById("btn-group-note-tab-edit");
  dom.btnGroupNoteTabPreview = document.getElementById("btn-group-note-tab-preview");
  dom.btnGroupSaveNote = document.getElementById("btn-group-save-note");
  dom.btnGroupCancelNote = document.getElementById("btn-group-cancel-note");
  dom.groupNoteTextarea = document.getElementById("group-note-textarea");
  dom.groupNotePreviewPane = document.getElementById("group-note-preview-pane");

  dom.groupPhotoDropzone = document.getElementById("group-photo-dropzone");
  dom.bmPhotosGrid = document.getElementById("bm-photos-grid");

  // Lightbox
  dom.modalPhotoLightbox = document.getElementById("modal-photo-lightbox");
  dom.btnCloseLightbox = document.getElementById("btn-close-lightbox");
  dom.lightboxImg = document.getElementById("lightbox-img");
  dom.lightboxTitle = document.getElementById("lightbox-title");
  dom.lightboxMeta = document.getElementById("lightbox-meta");
  dom.btnLightboxCopyEmbed = document.getElementById("btn-lightbox-copy-embed");

  // Export buttons
  dom.btnExportPageMd = document.getElementById("btn-export-page-md") || document.getElementById("btn-export-md");
  dom.btnExportPagePrint = document.getElementById("btn-export-page-print") || document.getElementById("btn-export-print");
  dom.btnExportBookMd = document.getElementById("btn-export-book-md");
  dom.btnExportBookPdf = document.getElementById("btn-export-book-pdf");
  dom.btnExportBookPrint = document.getElementById("btn-export-book-print");
  dom.btnExportMd = dom.btnExportPageMd;
  dom.btnExportPrint = dom.btnExportPagePrint;

  // Settings Modal Elements
  dom.modalSettings = document.getElementById("modal-settings");
  dom.btnCloseSettings = document.getElementById("btn-close-settings");
  dom.inputDbPath = document.getElementById("input-db-path");
  dom.btnSaveDbPath = document.getElementById("btn-save-db-path");
  dom.settingsStatusText = document.getElementById("settings-status-text");
  dom.settingsFeedbackHint = document.getElementById("settings-feedback-hint");
  dom.suggestedPathsList = document.getElementById("suggested-paths-list");

  // User Data Folder Elements in Settings
  dom.inputUserFolderPath = document.getElementById("input-user-folder-path");
  dom.btnInitUserFolder = document.getElementById("btn-init-user-folder");
  dom.userFolderStatusPill = document.getElementById("user-folder-status-pill");
  dom.statUserBookmarks = document.getElementById("stat-user-bookmarks");
  dom.statUserExportsMd = document.getElementById("stat-user-exports-md");
  dom.statUserExportsPdf = document.getElementById("stat-user-exports-pdf");

  // API Keys Elements in Settings
  dom.apiKeysTbody = document.getElementById("api-keys-tbody");
  dom.inputApiName = document.getElementById("input-api-name");
  dom.selectApiProvider = document.getElementById("select-api-provider");
  dom.inputApiKey = document.getElementById("input-api-key");
  dom.btnSaveApiKey = document.getElementById("btn-save-api-key");

  // Markdown Document Elements
  dom.btnOpenMarkdownToolbar = document.getElementById("btn-open-markdown-toolbar");
  dom.inputFileMarkdown = document.getElementById("input-file-markdown");
  dom.dragDropOverlay = document.getElementById("drag-drop-overlay");
  dom.inputMdFilePath = document.getElementById("input-md-file-path");
  dom.btnLoadMdPath = document.getElementById("btn-load-md-path");
  dom.btnBrowseMdFile = document.getElementById("btn-browse-md-file");

  // Personal Research Notes Studio Elements
  dom.btnOpenNotes = document.getElementById("btn-open-notes");
  dom.notesCountBadge = document.getElementById("notes-count-badge");
  dom.tNotesBtn = document.getElementById("t-notes-btn");
  dom.modalResearchNotes = document.getElementById("modal-research-notes");
  dom.btnCloseNotesModal = document.getElementById("btn-close-notes-modal");
  dom.notesTotalBadge = document.getElementById("notes-total-badge");
  dom.btnCreateNoteDropdown = document.getElementById("btn-create-note-dropdown");
  dom.createNoteMenu = document.getElementById("create-note-menu");
  dom.btnCreateMdNote = document.getElementById("btn-create-md-note");
  dom.btnCreateTxtNote = document.getElementById("btn-create-txt-note");
  dom.btnUploadNoteAsset = document.getElementById("btn-upload-note-asset");
  dom.inputUploadAsset = document.getElementById("input-upload-asset");
  dom.notesSearchInput = document.getElementById("notes-search-input");
  dom.notesFilterTabs = document.getElementById("notes-filter-tabs");
  dom.notesFilesList = document.getElementById("notes-files-list");
  dom.notesDropHint = document.getElementById("notes-drop-hint");
  dom.notesEditorPane = document.getElementById("notes-editor-pane");
  dom.notesEditorEmpty = document.getElementById("notes-editor-empty");
  dom.notesEditorContainer = document.getElementById("notes-editor-container");
  dom.btnEmptyCreateMd = document.getElementById("btn-empty-create-md");
  dom.btnEmptyCreateTxt = document.getElementById("btn-empty-create-txt");
  dom.btnEmptyUploadImg = document.getElementById("btn-empty-upload-img");
  dom.activeNoteTitleInput = document.getElementById("active-note-title-input");
  dom.activeNoteTypeIcon = document.getElementById("active-note-type-icon");
  dom.selectNoteFormat = document.getElementById("select-note-format");
  dom.noteViewModeGroup = document.getElementById("note-view-mode-group");
  dom.btnModeEdit = document.getElementById("btn-mode-edit");
  dom.btnModeSplit = document.getElementById("btn-mode-split");
  dom.btnModePreview = document.getElementById("btn-mode-preview");
  dom.noteSaveStatus = document.getElementById("note-save-status");
  dom.btnSaveNote = document.getElementById("btn-save-note");
  dom.btnDownloadNote = document.getElementById("btn-download-note");
  dom.notesMarkdownToolbar = document.getElementById("notes-markdown-toolbar");
  dom.noteEditorPaneRaw = document.getElementById("note-editor-pane-raw");
  dom.noteRawTextarea = document.getElementById("note-raw-textarea");
  dom.noteWordCharCount = document.getElementById("note-word-char-count");
  dom.notePreviewPane = document.getElementById("note-preview-pane");
  dom.notePreviewRender = document.getElementById("note-preview-render");
  dom.notesImageViewer = document.getElementById("notes-image-viewer");
  dom.activeImagePreview = document.getElementById("active-image-preview");
  dom.btnImgZoomIn = document.getElementById("btn-img-zoom-in");
  dom.btnImgZoomOut = document.getElementById("btn-img-zoom-out");
  dom.btnImgZoomReset = document.getElementById("btn-img-zoom-reset");
  dom.btnCopyImgMarkdown = document.getElementById("btn-copy-img-markdown");
  dom.btnInsertShamelaRef = document.getElementById("btn-insert-shamela-ref");
  dom.btnInsertImagePicker = document.getElementById("btn-insert-image-picker");

  // Instant Translation Studio Elements
  dom.btnOpenTranslate = document.getElementById("btn-open-translate");
  dom.modalTranslate = document.getElementById("modal-translate");
  dom.btnCloseTranslateModal = document.getElementById("btn-close-translate-modal");
  dom.translatePageMeta = document.getElementById("translate-page-meta");
  dom.translateCacheStatusBadge = document.getElementById("translate-cache-status-badge");
  dom.translateCachedIndicator = document.getElementById("translate-cached-indicator");
  dom.selectTranslateProvider = document.getElementById("select-translate-provider");
  dom.colTranslateModel = document.getElementById("col-translate-model");
  dom.selectTranslateModel = document.getElementById("select-translate-model");
  dom.btnExecuteTranslate = document.getElementById("btn-execute-translate");
  dom.transBtnIcon = document.getElementById("trans-btn-icon");
  dom.tBtnRunTranslate = document.getElementById("t-btn-run-translate");
  dom.transApiKeyStatus = document.getElementById("trans-api-key-status");
  dom.transApiKeyText = document.getElementById("trans-api-key-text");
  dom.transCacheTimestamp = document.getElementById("trans-cache-timestamp");
  dom.btnRefreshTranslate = document.getElementById("btn-refresh-translate");
  dom.btnCopyTranslation = document.getElementById("btn-copy-translation");
  dom.btnExportTranslationMd = document.getElementById("btn-export-translation-md");
  dom.translateArabicSource = document.getElementById("translate-arabic-source");
  dom.translateEnglishResult = document.getElementById("translate-english-result");
  dom.translatePlaceholder = document.getElementById("translate-placeholder");
  dom.translateArWordsCount = document.getElementById("translate-ar-words-count");
  dom.translateEnWordsCount = document.getElementById("translate-en-words-count");
  dom.btnReaderTranslate = document.getElementById("btn-reader-translate");
  dom.btnQuickTranslate = document.getElementById("btn-quick-translate");
  dom.btnQuickTransLabel = document.getElementById("btn-quick-trans-label");
  dom.selectTranslateLang = document.getElementById("select-translate-lang");
  dom.selectDefaultTransProvider = document.getElementById("select-default-trans-provider");
  dom.selectDefaultTransModel = document.getElementById("select-default-trans-model");
  dom.selectDefaultTransLang = document.getElementById("select-default-trans-lang");
  dom.btnSaveDefaultTransSettings = document.getElementById("btn-save-default-trans-settings");
  dom.selectNetworkAccess = document.getElementById("select-network-access");
  dom.btnSaveNetworkAccess = document.getElementById("btn-save-network-access");
  dom.settingsNetworkHint = document.getElementById("settings-network-hint");
  dom.settingsLanUrls = document.getElementById("settings-lan-urls");
  dom.defaultTransSaveStatus = document.getElementById("default-trans-save-status");
  dom.btnQuickOpenTranslate = document.getElementById("btn-quick-open-translate");
  dom.btnToggleKeyVisibility = document.getElementById("btn-toggle-key-visibility");
  dom.apiKeysCountPill = document.getElementById("api-keys-count-pill");
  dom.apiKeySaveStatus = document.getElementById("api-key-save-status");

  // Backup & Restore ZIP Elements
  dom.settingsDbPathGroup = document.getElementById("settings-db-path-group");
  dom.settingsSuggestedPathsGroup = document.getElementById("settings-suggested-paths-group");
  dom.settingsNetworkGroup = document.getElementById("settings-network-group");
  dom.settingsNetworkDivider = document.getElementById("settings-network-divider");
  dom.backupStatsText = document.getElementById("backup-stats-text");
  dom.chkBackupIncludeKeys = document.getElementById("chk-backup-include-keys");
  dom.btnBackupExportZip = document.getElementById("btn-backup-export-zip");
  dom.selectBackupImportMode = document.getElementById("select-backup-import-mode");
  dom.btnBackupImportZip = document.getElementById("btn-backup-import-zip");
  dom.inputBackupImportZip = document.getElementById("input-backup-import-zip");
  dom.btnBackupClearTrans = document.getElementById("btn-backup-clear-trans");
  dom.btnHfCheck = document.getElementById("btn-hf-check");
  dom.backupStatusMsg = document.getElementById("backup-status-msg");
}

function initThemeAndLang() {
  const savedTheme = localStorage.getItem("shamela_theme") || "light";
  setTheme(savedTheme);

  const savedLang = localStorage.getItem("shamela_lang") || "ar";
  setLanguage(savedLang);
}

function setTheme(theme) {
  state.theme = theme;
  if (theme === "dark") {
    document.body.classList.add("theme-dark");
    dom.themeIcon.textContent = "☀️";
  } else {
    document.body.classList.remove("theme-dark");
    dom.themeIcon.textContent = "🌙";
  }
  localStorage.setItem("shamela_theme", theme);
}

function setLanguage(lang) {
  state.lang = lang;
  dom.html.setAttribute("lang", lang);
  dom.html.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
  localStorage.setItem("shamela_lang", lang);

  const dict = I18N[lang];
  dom.brandTitle.textContent = dict.brandTitle;
  dom.brandBadge.textContent = dict.brandBadge;
  dom.verifyInput.placeholder = dict.verifyPlaceholder;
  dom.btnVerify.textContent = dict.verifyBtn;
  dom.goldenLabel.textContent = dict.goldenToggle;
  if (dom.cat43Label) dom.cat43Label.textContent = dict.cat43Toggle;
  dom.langIndicator.textContent = dict.langToggle;

  document.getElementById("t-library-sections").textContent = dict.librarySections;
  dom.bookFilterInput.placeholder = dict.bookSearchPlaceholder;
  dom.btnPrevBooks.textContent = dict.prevBtn;
  dom.btnNextBooks.textContent = dict.nextBtn;

  dom.btnToggleHarakat.querySelector("span").textContent = state.harakatEnabled ? dict.harakatOn : dict.harakatOff;
  dom.btnToggleBookSearch.querySelector("span").textContent = dict.searchInBook;
  dom.btnToggleToc.querySelector("span").textContent = dict.tocBtn;
  dom.btnExportDropdown.textContent = dict.exportBtn;
  if (dom.btnExportPageMd) dom.btnExportPageMd.textContent = dict.exportPageMd;
  if (dom.btnExportPagePrint) dom.btnExportPagePrint.textContent = dict.exportPagePrint;
  if (dom.btnExportBookMd) dom.btnExportBookMd.textContent = dict.exportBookMd;
  if (dom.btnExportBookPrint) dom.btnExportBookPrint.textContent = dict.exportBookPrint;
  const tExpSingle = document.getElementById("t-export-single-title");
  if (tExpSingle) tExpSingle.textContent = dict.exportSingleTitle;
  const tExpFull = document.getElementById("t-export-full-title");
  if (tExpFull) tExpFull.textContent = dict.exportFullTitle;

  // Bookmarks Header Buttons
  if (dom.tBookmarksBtn) dom.tBookmarksBtn.textContent = dict.bookmarksBtn;
  if (dom.tBookmarkAddBtn) dom.tBookmarkAddBtn.textContent = dict.bookmarkAddBtn;

  // Bookmark popover labels
  const tBmPopoverTitle = document.getElementById("t-bm-popover-title");
  if (tBmPopoverTitle) tBmPopoverTitle.textContent = dict.bmPopoverTitle;
  const tBmNameLabel = document.getElementById("t-bm-name-label");
  if (tBmNameLabel) tBmNameLabel.textContent = dict.bmNameLabel;
  const tBmNameHint = document.getElementById("t-bm-name-hint");
  if (tBmNameHint) tBmNameHint.textContent = dict.bmNameHint;
  const tBmGroupLabel = document.getElementById("t-bm-group-label");
  if (tBmGroupLabel) tBmGroupLabel.textContent = dict.bmGroupLabel;
  if (dom.bmInputNewGroup) dom.bmInputNewGroup.placeholder = dict.bmNewGroupPlaceholder;
  if (dom.btnCreateGroupInline) dom.btnCreateGroupInline.textContent = dict.btnAddGroup;
  const tBmNoteLabel = document.getElementById("t-bm-note-label");
  if (tBmNoteLabel) tBmNoteLabel.textContent = dict.bmNoteLabel;
  if (dom.btnSaveBookmarkConfirm) dom.btnSaveBookmarkConfirm.textContent = dict.btnSaveBookmark;
  if (dom.btnCancelBookmarkPopover) dom.btnCancelBookmarkPopover.textContent = dict.btnCancel;

  // Bookmark modal labels
  const tBmModalTitle = document.getElementById("t-bm-modal-title");
  if (tBmModalTitle) tBmModalTitle.textContent = dict.bmModalTitle;
  if (dom.bmFilterSearch) dom.bmFilterSearch.placeholder = dict.searchBookmarksPlaceholder;
  if (dom.btnAddGroupModal) dom.btnAddGroupModal.textContent = dict.btnAddGroup;

  // Personal Research Notes labels
  if (dom.tNotesBtn) dom.tNotesBtn.textContent = dict.notesBtn;
  const tNotesTitle = document.getElementById("t-notes-studio-title");
  if (tNotesTitle) tNotesTitle.textContent = dict.notesStudioTitle;
  if (dom.btnCreateNoteDropdown) dom.btnCreateNoteDropdown.textContent = dict.createNewFile;
  if (dom.btnCreateMdNote) dom.btnCreateMdNote.textContent = dict.newMdNote;
  if (dom.btnCreateTxtNote) dom.btnCreateTxtNote.textContent = dict.newTxtNote;
  if (dom.btnUploadNoteAsset) dom.btnUploadNoteAsset.textContent = dict.uploadAsset;
  if (dom.notesSearchInput) dom.notesSearchInput.placeholder = dict.searchNotesPlaceholder;
  const tEmptyNotesTitle = document.getElementById("t-notes-empty-title");
  if (tEmptyNotesTitle) tEmptyNotesTitle.textContent = dict.notesEmptyTitle;
  const tEmptyNotesDesc = document.getElementById("t-notes-empty-desc");
  if (tEmptyNotesDesc) tEmptyNotesDesc.textContent = dict.notesEmptyDesc;

  // User folder in settings
  const tUserFolderTitle = document.getElementById("t-settings-user-folder-title");
  if (tUserFolderTitle) tUserFolderTitle.textContent = dict.userFolderTitle;
  if (dom.btnInitUserFolder) dom.btnInitUserFolder.textContent = dict.btnInitUserFolder;
  const tStatBm = document.getElementById("t-stat-bm");
  if (tStatBm) tStatBm.textContent = dict.statBookmarks;
  const tStatMd = document.getElementById("t-stat-md");
  if (tStatMd) tStatMd.textContent = dict.statExportsMd;
  const tStatPdf = document.getElementById("t-stat-pdf");
  if (tStatPdf) tStatPdf.textContent = dict.statExportsPdf;

  dom.bookSearchInput.placeholder = dict.inBookPlaceholder;
  dom.btnRunBookSearch.textContent = dict.runSearch;
  document.getElementById("t-ocr-banner-text").textContent = dict.ocrNotice;

  document.getElementById("t-empty-title").textContent = dict.welcomeTitle;
  document.getElementById("t-empty-desc").textContent = dict.welcomeDesc;
  document.getElementById("t-stat-official").textContent = dict.statOfficial;
  document.getElementById("t-stat-golden").textContent = dict.statGolden;
  document.getElementById("t-stat-sciences").textContent = dict.statSciences;

  document.getElementById("t-pager-page-label").textContent = dict.pageWord;
  document.getElementById("t-pager-of-label").textContent = dict.ofWord;

  document.getElementById("t-toc-title").textContent = dict.tocTitle;
  dom.tocFilterInput.placeholder = dict.tocPlaceholder;

  dom.btnPrevPage.textContent = lang === "ar" ? "◄ السابق" : "◄ Previous";
  dom.btnNextPage.textContent = lang === "ar" ? "التالي ►" : "Next ►";

  // Settings labels
  document.getElementById("t-settings-title").textContent = dict.settingsTitle;
  document.getElementById("t-settings-path-label").textContent = dict.settingsPathLabel;
  dom.btnSaveDbPath.textContent = dict.settingsSaveBtn;
  document.getElementById("t-settings-suggested").textContent = dict.settingsSuggestedTitle;

  // Markdown controls labels
  if (dom.btnOpenMarkdownToolbar) {
    dom.btnOpenMarkdownToolbar.querySelector("span").textContent = dict.openMdBtn;
  }
  const dragTitle = document.getElementById("t-drag-title");
  const dragDesc = document.getElementById("t-drag-desc");
  if (dragTitle) dragTitle.textContent = dict.dragDropTitle;
  if (dragDesc) dragDesc.textContent = dict.dragDropDesc;

  // Re-populate categories with selected language names
  renderCategoriesDropdown();

  // Re-render book list titles and author names
  renderBooksList();

  // If active in Markdown mode, re-render markdown header and TOC
  if (state.isMarkdownMode) {
    dom.activeBookAuthor.textContent = dict.markdownTitle;
    dom.activeBookBadge.textContent = dict.markdownBadge;
    const lines = state.markdownRawText ? state.markdownRawText.split("\n") : [];
    const words = state.markdownRawText ? state.markdownRawText.trim().split(/\s+/).length : 0;
    dom.pagePartIndicator.textContent = `${dict.linesLabel} ${lines.length.toLocaleString()}`;
    dom.pageNumIndicator.textContent = `${dict.wordsLabel} ${words.toLocaleString()}`;
    renderMarkdownToc(state.markdownHeadings);
  } else if (state.activeBookMeta) {
    // Re-render active book headers if loaded
    if (lang === "en") {
      dom.activeBookTitle.textContent = state.activeBookMeta.book_name_en || state.activeBookMeta.book_name;
      dom.activeBookAuthor.textContent = state.activeBookMeta.author_en || state.activeBookMeta.author;
    } else {
      dom.activeBookTitle.textContent = state.activeBookMeta.book_name;
      dom.activeBookAuthor.textContent = state.activeBookMeta.author;
    }
    if (state.tocList && state.tocList.length > 0) {
      renderTocTree(state.tocList);
    }
  }
}

function initEventListeners() {
  // Theme & Lang
  dom.btnTheme.addEventListener("click", () => {
    setTheme(state.theme === "dark" ? "light" : "dark");
  });

  dom.btnLang.addEventListener("click", () => {
    setLanguage(state.lang === "ar" ? "en" : "ar");
  });

  // Golden Shamela toggle
  dom.chkGolden.addEventListener("change", (e) => {
    state.includeGolden = e.target.checked;
    state.catalogPage = 1;
    loadBooks();
  });

  // Category 43 (Abu 'Ubayd al-Jaza'iri) Opt-In toggle
  if (dom.chkCat43) {
    dom.chkCat43.addEventListener("change", (e) => {
      state.includeCat43 = e.target.checked;
      if (state.includeCat43) {
        state.activeCatId = "43";
        if (dom.selectCategory) dom.selectCategory.value = "43";
      } else if (String(state.activeCatId) === "43") {
        state.activeCatId = "";
        if (dom.selectCategory) dom.selectCategory.value = "";
      }
      state.catalogPage = 1;
      loadBooks();
    });
  }

  // Settings Modal Toggles
  dom.btnSettingsToggle.addEventListener("click", openSettingsModal);
  dom.btnCloseSettings.addEventListener("click", closeSettingsModal);
  dom.btnSaveDbPath.addEventListener("click", saveDatabasePath);

  // Markdown Document Toolbars & Pickers
  if (dom.btnOpenMarkdownToolbar) {
    dom.btnOpenMarkdownToolbar.addEventListener("click", () => {
      dom.inputFileMarkdown.click();
    });
  }

  if (dom.btnBrowseMdFile) {
    dom.btnBrowseMdFile.addEventListener("click", () => {
      dom.inputFileMarkdown.click();
    });
  }

  if (dom.btnLoadMdPath) {
    dom.btnLoadMdPath.addEventListener("click", () => {
      loadMarkdownFromPathInput();
    });
  }

  if (dom.inputMdFilePath) {
    dom.inputMdFilePath.addEventListener("keydown", (e) => {
      if (e.key === "Enter") loadMarkdownFromPathInput();
    });
  }

  if (dom.inputFileMarkdown) {
    dom.inputFileMarkdown.addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (file) {
        loadMarkdownFromFileObject(file);
        e.target.value = ""; // Reset for re-selection
      }
    });
  }

  // Full-Window Drag and Drop support
  setupDragAndDrop();

  // Category change
  dom.selectCategory.addEventListener("change", (e) => {
    state.activeCatId = e.target.value;
    if (String(state.activeCatId) === "42" && !state.includeGolden) {
      state.includeGolden = true;
      if (dom.chkGolden) dom.chkGolden.checked = true;
    }
    if (String(state.activeCatId) === "43" && !state.includeCat43) {
      state.includeCat43 = true;
      if (dom.chkCat43) dom.chkCat43.checked = true;
    }
    state.catalogPage = 1;
    loadBooks();
  });

  // Book search filtering (debounced)
  dom.bookFilterInput.addEventListener("input", (e) => {
    clearTimeout(state.debounceTimer);
    state.debounceTimer = setTimeout(() => {
      state.bookFilterQuery = e.target.value.trim();
      state.catalogPage = 1;
      loadBooks();
    }, 250);
  });

  // Catalog pagination
  dom.btnPrevBooks.addEventListener("click", () => {
    if (state.catalogPage > 1) {
      state.catalogPage--;
      loadBooks();
    }
  });

  dom.btnNextBooks.addEventListener("click", () => {
    if (state.catalogPage < state.catalogTotalPages) {
      state.catalogPage++;
      loadBooks();
    }
  });

  // AI Verification bar
  dom.btnVerify.addEventListener("click", runVerifyReference);
  dom.verifyInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") runVerifyReference();
  });

  // Toggle sidebars
  dom.btnToggleCatalog.addEventListener("click", () => {
    dom.sidebarCatalog.classList.toggle("collapsed");
  });

  dom.btnToggleToc.addEventListener("click", () => {
    dom.sidebarToc.classList.toggle("collapsed");
  });

  dom.btnCloseToc.addEventListener("click", () => {
    dom.sidebarToc.classList.add("collapsed");
  });

  // Harakat toggle
  dom.btnToggleHarakat.addEventListener("click", () => {
    state.harakatEnabled = !state.harakatEnabled;
    const dict = I18N[state.lang];
    dom.btnToggleHarakat.querySelector("span").textContent = state.harakatEnabled ? dict.harakatOn : dict.harakatOff;
    dom.btnToggleHarakat.classList.toggle("active", !state.harakatEnabled);
    if (!state.isMarkdownMode) {
      renderCurrentPageText();
    }
  });

  // Font size
  dom.btnFontDec.addEventListener("click", () => {
    if (state.fontSizePercent > 70) {
      state.fontSizePercent -= 10;
      updateFontSize();
    }
  });

  dom.btnFontInc.addEventListener("click", () => {
    if (state.fontSizePercent < 220) {
      state.fontSizePercent += 10;
      updateFontSize();
    }
  });

  // Export dropdown
  dom.btnExportDropdown.addEventListener("click", (e) => {
    e.stopPropagation();
    dom.exportMenu.classList.toggle("show");
  });

  document.addEventListener("click", () => {
    dom.exportMenu.classList.remove("show");
  });

  // Single Page Markdown Export
  if (dom.btnExportPageMd) {
    dom.btnExportPageMd.addEventListener("click", () => {
      dom.exportMenu.classList.remove("show");
      if (state.isMarkdownMode) {
        downloadTextFile(state.markdownFilename || "document.md", state.markdownRawText);
        return;
      }
      if (!state.activeBookId) return;
      window.location.href = `/api/export/markdown?bkid=${state.activeBookId}&seq=${state.currentSeq}`;
    });
  }

  // Single Page Print
  if (dom.btnExportPagePrint) {
    dom.btnExportPagePrint.addEventListener("click", () => {
      dom.exportMenu.classList.remove("show");
      window.print();
    });
  }

  // Whole Book Markdown Export (Saves to user/exports/markdown and downloads)
  if (dom.btnExportBookMd) {
    dom.btnExportBookMd.addEventListener("click", () => {
      dom.exportMenu.classList.remove("show");
      exportWholeBookMarkdown();
    });
  }

  // Whole Book PDF Direct Download (Compiles via headless Edge)
  if (dom.btnExportBookPdf) {
    dom.btnExportBookPdf.addEventListener("click", () => {
      dom.exportMenu.classList.remove("show");
      exportWholeBookPdf();
    });
  }

  // Whole Book Print / PDF Export (Saves to user/exports/pdf and opens print-ready view)
  if (dom.btnExportBookPrint) {
    dom.btnExportBookPrint.addEventListener("click", () => {
      dom.exportMenu.classList.remove("show");
      exportWholeBookPrint();
    });
  }

  // Bookmarks Header Buttons
  if (dom.btnOpenBookmarks) {
    dom.btnOpenBookmarks.addEventListener("click", openBookmarksModal);
  }
  if (dom.btnBookmarkCurrentPage) {
    dom.btnBookmarkCurrentPage.addEventListener("click", openAddBookmarkPopover);
  }

  // Add Bookmark Popover
  if (dom.btnCloseBookmarkPopover) {
    dom.btnCloseBookmarkPopover.addEventListener("click", closeAddBookmarkPopover);
  }
  if (dom.btnCancelBookmarkPopover) {
    dom.btnCancelBookmarkPopover.addEventListener("click", closeAddBookmarkPopover);
  }
  if (dom.btnCreateGroupInline) {
    dom.btnCreateGroupInline.addEventListener("click", addGroupInline);
  }
  if (dom.bmInputNewGroup) {
    dom.bmInputNewGroup.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        addGroupInline();
      }
    });
  }
  if (dom.btnSaveBookmarkConfirm) {
    dom.btnSaveBookmarkConfirm.addEventListener("click", saveBookmarkConfirm);
  }

  // Bookmarks & Research Groups Workspace Listeners (Level 1 & Level 2)
  if (dom.btnCloseBookmarksModal) {
    dom.btnCloseBookmarksModal.addEventListener("click", closeBookmarksModal);
  }
  if (dom.btnCloseDetailModal) {
    dom.btnCloseDetailModal.addEventListener("click", closeBookmarksModal);
  }
  if (dom.btnBackToGroups) {
    dom.btnBackToGroups.addEventListener("click", () => {
      state.currentGroupLevel = "groups";
      state.activeGroupId = null;
      if (dom.bmViewGroupsList) dom.bmViewGroupsList.style.display = "flex";
      if (dom.bmViewGroupDetail) dom.bmViewGroupDetail.style.display = "none";
      renderGroupsView();
    });
  }
  if (dom.bmGroupsSearchInput) {
    dom.bmGroupsSearchInput.addEventListener("input", (e) => {
      state.groupsSearchQuery = e.target.value;
      renderGroupsView();
    });
  }
  if (dom.btnCreateGroupModal) {
    dom.btnCreateGroupModal.addEventListener("click", promptCreateNewGroup);
  }
  if (dom.btnRenameActiveGroup) {
    dom.btnRenameActiveGroup.addEventListener("click", () => {
      if (state.activeGroupId) renameGroupPrompt(state.activeGroupId);
    });
  }

  // Subtabs switching
  if (dom.bmDetailSubtabs) {
    dom.bmDetailSubtabs.addEventListener("click", (e) => {
      const btn = e.target.closest(".bm-subtab");
      if (!btn) return;
      const tab = btn.getAttribute("data-tab");
      switchGroupSubtab(tab);
    });
  }

  // Search inside group bookmarks
  if (dom.bmPagesSearchInput) {
    dom.bmPagesSearchInput.addEventListener("input", (e) => {
      state.bmSearchQuery = e.target.value;
      renderGroupBookmarksPane();
    });
  }

  // Group New Note Dropdown
  if (dom.btnGroupNewNoteDropdown) {
    dom.btnGroupNewNoteDropdown.addEventListener("click", (e) => {
      e.stopPropagation();
      if (dom.groupNewNoteMenu) dom.groupNewNoteMenu.classList.toggle("show");
    });
  }
  if (dom.btnGroupNewNoteMd) {
    dom.btnGroupNewNoteMd.addEventListener("click", () => createGroupNote("markdown"));
  }
  if (dom.btnGroupNewNoteTxt) {
    dom.btnGroupNewNoteTxt.addEventListener("click", () => createGroupNote("text"));
  }

  // Group Note Editor Controls
  if (dom.groupNoteFormatSelect) {
    dom.groupNoteFormatSelect.addEventListener("change", (e) => {
      const fmt = e.target.value;
      if (dom.groupNoteTypeBadge) dom.groupNoteTypeBadge.textContent = fmt === "markdown" ? "MD" : "TXT";
      const subtabs = document.getElementById("group-note-subtabs");
      if (subtabs) subtabs.style.display = fmt === "markdown" ? "flex" : "none";
      if (fmt !== "markdown") {
        if (dom.groupNoteTextarea) dom.groupNoteTextarea.style.display = "block";
        if (dom.groupNotePreviewPane) dom.groupNotePreviewPane.style.display = "none";
      }
    });
  }
  if (dom.btnGroupNoteTabEdit) {
    dom.btnGroupNoteTabEdit.addEventListener("click", () => {
      dom.btnGroupNoteTabEdit.classList.add("active");
      if (dom.btnGroupNoteTabPreview) dom.btnGroupNoteTabPreview.classList.remove("active");
      if (dom.groupNoteTextarea) dom.groupNoteTextarea.style.display = "block";
      if (dom.groupNotePreviewPane) dom.groupNotePreviewPane.style.display = "none";
    });
  }
  if (dom.btnGroupNoteTabPreview) {
    dom.btnGroupNoteTabPreview.addEventListener("click", () => {
      dom.btnGroupNoteTabPreview.classList.add("active");
      if (dom.btnGroupNoteTabEdit) dom.btnGroupNoteTabEdit.classList.remove("active");
      if (dom.groupNoteTextarea) dom.groupNoteTextarea.style.display = "none";
      if (dom.groupNotePreviewPane) {
        dom.groupNotePreviewPane.style.display = "block";
        const raw = dom.groupNoteTextarea ? dom.groupNoteTextarea.value : "";
        dom.groupNotePreviewPane.innerHTML = renderMarkdown(raw);
      }
    });
  }
  if (dom.btnGroupSaveNote) {
    dom.btnGroupSaveNote.addEventListener("click", saveGroupNote);
  }
  if (dom.btnGroupCancelNote) {
    dom.btnGroupCancelNote.addEventListener("click", closeGroupNoteEditor);
  }

  // Group Photo Upload
  if (dom.btnGroupUploadPhoto) {
    dom.btnGroupUploadPhoto.addEventListener("click", () => {
      if (dom.groupPhotoFileInput) dom.groupPhotoFileInput.click();
    });
  }
  if (dom.btnExportGroupZip) {
    dom.btnExportGroupZip.addEventListener("click", () => {
      openZipExportModal(state.activeGroupId);
    });
  }
  if (dom.btnCloseZipExport) {
    dom.btnCloseZipExport.addEventListener("click", closeZipExportModal);
  }
  if (dom.btnCancelZipExport) {
    dom.btnCancelZipExport.addEventListener("click", closeZipExportModal);
  }
  if (dom.btnConfirmZipExport) {
    dom.btnConfirmZipExport.addEventListener("click", executeZipExport);
  }
  if (dom.groupPhotoFileInput) {
    dom.groupPhotoFileInput.addEventListener("change", (e) => {
      if (e.target.files && e.target.files[0]) {
        uploadGroupPhotoFile(e.target.files[0]);
        e.target.value = "";
      }
    });
  }
  if (dom.groupPhotoDropzone) {
    dom.groupPhotoDropzone.addEventListener("click", () => {
      if (dom.groupPhotoFileInput) dom.groupPhotoFileInput.click();
    });
    dom.groupPhotoDropzone.addEventListener("dragover", (e) => {
      e.preventDefault();
      dom.groupPhotoDropzone.classList.add("dragover");
    });
    dom.groupPhotoDropzone.addEventListener("dragleave", () => {
      dom.groupPhotoDropzone.classList.remove("dragover");
    });
    dom.groupPhotoDropzone.addEventListener("drop", (e) => {
      e.preventDefault();
      dom.groupPhotoDropzone.classList.remove("dragover");
      if (e.dataTransfer.files && e.dataTransfer.files[0]) {
        uploadGroupPhotoFile(e.dataTransfer.files[0]);
      }
    });
  }

  // Lightbox
  if (dom.btnCloseLightbox) {
    dom.btnCloseLightbox.addEventListener("click", closePhotoLightbox);
  }
  if (dom.modalPhotoLightbox) {
    dom.modalPhotoLightbox.addEventListener("click", (e) => {
      if (e.target === dom.modalPhotoLightbox) closePhotoLightbox();
    });
  }
  if (dom.btnLightboxCopyEmbed) {
    dom.btnLightboxCopyEmbed.addEventListener("click", copyLightboxEmbedCode);
  }

  // User Data Folder & API Keys in Settings
  if (dom.btnInitUserFolder) {
    dom.btnInitUserFolder.addEventListener("click", initUserFolder);
  }
  if (dom.btnSaveApiKey) {
    dom.btnSaveApiKey.addEventListener("click", saveApiKey);
  }

  // Personal Research Notes Studio Listeners
  if (dom.btnOpenNotes) {
    dom.btnOpenNotes.addEventListener("click", openResearchNotesModal);
  }
  if (dom.btnCloseNotesModal) {
    dom.btnCloseNotesModal.addEventListener("click", closeResearchNotesModal);
  }

  // Instant Translation Studio Listeners
  if (dom.btnOpenTranslate) {
    dom.btnOpenTranslate.addEventListener("click", openTranslateModal);
  }
  if (dom.btnReaderTranslate) {
    dom.btnReaderTranslate.addEventListener("click", openTranslateModal);
  }
  if (dom.btnQuickTranslate) {
    dom.btnQuickTranslate.addEventListener("click", toggleQuickTranslation);
  }
  if (dom.selectDefaultTransProvider) {
    dom.selectDefaultTransProvider.addEventListener("change", onDefaultTransProviderChange);
  }
  if (dom.btnSaveDefaultTransSettings) {
    dom.btnSaveDefaultDefaultSettings = dom.btnSaveDefaultTransSettings;
    dom.btnSaveDefaultTransSettings.addEventListener("click", saveDefaultTranslationSettings);
  }
  if (dom.btnSaveNetworkAccess) {
    dom.btnSaveNetworkAccess.addEventListener("click", saveNetworkAccess);
  }
  if (dom.btnBackupExportZip) {
    dom.btnBackupExportZip.addEventListener("click", exportAllBackupZip);
  }
  if (dom.btnBackupImportZip && dom.inputBackupImportZip) {
    dom.btnBackupImportZip.addEventListener("click", () => dom.inputBackupImportZip.click());
    dom.inputBackupImportZip.addEventListener("change", (e) => {
      const f = e.target.files && e.target.files[0];
      if (f) importAllBackupZip(f);
    });
  }
  if (dom.btnBackupClearTrans) {
    dom.btnBackupClearTrans.addEventListener("click", clearAllTranslationsCache);
  }
  if (dom.btnHfCheck) {
    dom.btnHfCheck.addEventListener("click", testHfConnection);
  }
  if (dom.selectTranslateLang) {
    dom.selectTranslateLang.addEventListener("change", () => {
      if (typeof checkCachedTranslationForActivePage === "function") {
        checkCachedTranslationForActivePage();
      }
    });
  }
  if (dom.btnQuickOpenTranslate) {
    dom.btnQuickOpenTranslate.addEventListener("click", () => {
      closeSettingsModal();
      openTranslateModal();
    });
  }
  if (dom.btnCloseTranslateModal) {
    dom.btnCloseTranslateModal.addEventListener("click", closeTranslateModal);
  }
  if (dom.selectTranslateProvider) {
    dom.selectTranslateProvider.addEventListener("change", onTranslateProviderChange);
  }
  if (dom.btnExecuteTranslate) {
    dom.btnExecuteTranslate.addEventListener("click", () => executeTranslate(false));
  }
  if (dom.btnRefreshTranslate) {
    dom.btnRefreshTranslate.addEventListener("click", () => executeTranslate(true));
  }
  if (dom.btnCopyTranslation) {
    dom.btnCopyTranslation.addEventListener("click", copyTranslationToClipboard);
  }
  if (dom.btnExportTranslationMd) {
    dom.btnExportTranslationMd.addEventListener("click", exportTranslationAsMarkdown);
  }
  if (dom.btnToggleKeyVisibility && dom.inputApiKey) {
    dom.btnToggleKeyVisibility.addEventListener("click", () => {
      if (dom.inputApiKey.type === "password") {
        dom.inputApiKey.type = "text";
        dom.btnToggleKeyVisibility.textContent = "🔒";
      } else {
        dom.inputApiKey.type = "password";
        dom.btnToggleKeyVisibility.textContent = "🔓";
      }
    });
  }
  if (dom.inputApiKey) {
    dom.inputApiKey.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        saveApiKey();
      }
    });
  }

  // Prevent any clicks inside modal cards from bubbling to backdrops
  document.querySelectorAll(".modal-card").forEach((card) => {
    card.addEventListener("click", (e) => {
      e.stopPropagation();
    });
  });

  // Create Note Dropdown
  if (dom.btnCreateNoteDropdown) {
    dom.btnCreateNoteDropdown.addEventListener("click", (e) => {
      e.stopPropagation();
      dom.createNoteMenu.classList.toggle("show");
    });
  }
  document.addEventListener("click", () => {
    if (dom.createNoteMenu) dom.createNoteMenu.classList.remove("show");
  });

  if (dom.btnCreateMdNote) {
    dom.btnCreateMdNote.addEventListener("click", () => createNewNote("markdown"));
  }
  if (dom.btnCreateTxtNote) {
    dom.btnCreateTxtNote.addEventListener("click", () => createNewNote("text"));
  }
  if (dom.btnEmptyCreateMd) {
    dom.btnEmptyCreateMd.addEventListener("click", () => createNewNote("markdown"));
  }
  if (dom.btnEmptyCreateTxt) {
    dom.btnEmptyCreateTxt.addEventListener("click", () => createNewNote("text"));
  }
  if (dom.btnEmptyUploadImg) {
    dom.btnEmptyUploadImg.addEventListener("click", () => dom.inputUploadAsset.click());
  }

  // Upload Asset
  if (dom.btnUploadNoteAsset) {
    dom.btnUploadNoteAsset.addEventListener("click", () => dom.inputUploadAsset.click());
  }
  if (dom.inputUploadAsset) {
    dom.inputUploadAsset.addEventListener("change", (e) => {
      const files = e.target.files;
      if (files && files.length > 0) {
        handleAssetUpload(files);
        e.target.value = "";
      }
    });
  }

  // Search and Filter Tabs
  if (dom.notesSearchInput) {
    dom.notesSearchInput.addEventListener("input", (e) => {
      state.notesSearchQuery = e.target.value;
      renderNotesExplorer();
    });
  }
  if (dom.notesFilterTabs) {
    dom.notesFilterTabs.querySelectorAll(".notes-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        dom.notesFilterTabs.querySelectorAll(".notes-tab").forEach((t) => t.classList.remove("active"));
        tab.classList.add("active");
        state.notesActiveFilter = tab.getAttribute("data-filter") || "all";
        renderNotesExplorer();
      });
    });
  }

  // Format Switcher (Markdown vs Plain Text)
  if (dom.selectNoteFormat) {
    dom.selectNoteFormat.addEventListener("change", (e) => {
      switchNoteFormat(e.target.value);
    });
  }

  // View Mode Switcher
  if (dom.btnModeEdit) {
    dom.btnModeEdit.addEventListener("click", () => setNoteViewMode("edit"));
  }
  if (dom.btnModeSplit) {
    dom.btnModeSplit.addEventListener("click", () => setNoteViewMode("split"));
  }
  if (dom.btnModePreview) {
    dom.btnModePreview.addEventListener("click", () => setNoteViewMode("preview"));
  }

  // Save and Download
  if (dom.btnSaveNote) {
    dom.btnSaveNote.addEventListener("click", saveActiveNote);
  }
  if (dom.btnDownloadNote) {
    dom.btnDownloadNote.addEventListener("click", downloadActiveNote);
  }

  // Textarea input tracking
  if (dom.noteRawTextarea) {
    dom.noteRawTextarea.addEventListener("input", onNoteTextareaInput);
    dom.noteRawTextarea.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "s") {
        e.preventDefault();
        saveActiveNote();
      }
    });
  }

  // Note title editing
  if (dom.activeNoteTitleInput) {
    dom.activeNoteTitleInput.addEventListener("change", onNoteTitleChanged);
  }

  // Formatting Toolbar Buttons
  if (dom.notesMarkdownToolbar) {
    dom.notesMarkdownToolbar.querySelectorAll(".md-tool-btn[data-action]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const action = btn.getAttribute("data-action");
        applyMarkdownToolbarAction(action);
      });
    });
  }

  // Current Shamela Dalil reference button
  if (dom.btnInsertShamelaRef) {
    dom.btnInsertShamelaRef.addEventListener("click", insertCurrentShamelaRef);
  }

  // Insert Image Picker button
  if (dom.btnInsertImagePicker) {
    dom.btnInsertImagePicker.addEventListener("click", insertImagePickerPrompt);
  }

  // Image viewer zoom controls
  if (dom.btnImgZoomIn) {
    dom.btnImgZoomIn.addEventListener("click", () => adjustImageZoom(25));
  }
  if (dom.btnImgZoomOut) {
    dom.btnImgZoomOut.addEventListener("click", () => adjustImageZoom(-25));
  }
  if (dom.btnImgZoomReset) {
    dom.btnImgZoomReset.addEventListener("click", () => resetImageZoom());
  }
  if (dom.btnCopyImgMarkdown) {
    dom.btnCopyImgMarkdown.addEventListener("click", copyActiveImageMarkdownTag);
  }

  // Drag and drop onto notes explorer
  setupNotesDragAndDrop();

  // In-Document Search (Works for both Books and Markdown files)
  dom.btnToggleBookSearch.addEventListener("click", () => {
    const isHidden = dom.bookSearchDrawer.style.display === "none";
    dom.bookSearchDrawer.style.display = isHidden ? "flex" : "none";
    if (isHidden) dom.bookSearchInput.focus();
  });

  dom.btnCloseBookSearch.addEventListener("click", () => {
    dom.bookSearchDrawer.style.display = "none";
  });

  dom.btnRunBookSearch.addEventListener("click", runInBookSearch);
  dom.bookSearchInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") runInBookSearch();
  });

  // Pager navigation
  dom.btnFirstPage.addEventListener("click", () => {
    if (state.isMarkdownMode) {
      if (state.markdownPages && state.markdownPages.length > 1) {
        renderMarkdownPage(0);
      } else {
        document.getElementById("page-viewport").scrollTop = 0;
      }
    } else {
      loadPageBySeq(1);
    }
  });
  dom.btnLastPage.addEventListener("click", () => {
    if (state.isMarkdownMode) {
      if (state.markdownPages && state.markdownPages.length > 1) {
        renderMarkdownPage(state.markdownPages.length - 1);
      } else {
        const vp = document.getElementById("page-viewport");
        vp.scrollTop = vp.scrollHeight;
      }
    } else {
      loadPageBySeq(state.totalPages);
    }
  });
  dom.btnPrevPage.addEventListener("click", prevPage);
  dom.btnNextPage.addEventListener("click", nextPage);

  dom.inputJumpPage.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      const p = parseInt(e.target.value);
      if (state.isMarkdownMode) {
        if (!isNaN(p) && state.markdownPages && state.markdownPages.length > 1) {
          const targetIdx = Math.max(0, Math.min(state.markdownPages.length - 1, p - 1));
          renderMarkdownPage(targetIdx);
        }
        return;
      }
      if (!isNaN(p)) loadPageBySeq(p);
    }
  });

  // TOC filter
  dom.tocFilterInput.addEventListener("input", (e) => {
    filterTocTree(e.target.value.trim());
  });

  // Keyboard navigation
  document.addEventListener("keydown", (e) => {
    if (e.target.tagName === "INPUT" || e.target.tagName === "SELECT" || e.target.tagName === "TEXTAREA" || e.target.isContentEditable) return;
    if (e.key === "ArrowRight") {
      state.lang === "ar" ? prevPage() : nextPage();
    } else if (e.key === "ArrowLeft") {
      state.lang === "ar" ? nextPage() : prevPage();
    } else if (e.key === "h" || e.key === "H" || e.key === "ى") {
      dom.btnToggleHarakat.click();
    } else if (e.key === "t" || e.key === "T" || e.key === "ف") {
      dom.btnToggleToc.click();
    }
  });
}

function updateFontSize() {
  dom.fontSizeLabel.textContent = `${state.fontSizePercent}%`;
  dom.pageBodyText.style.fontSize = `calc(var(--page-font-size) * ${state.fontSizePercent / 100})`;
}

// ==========================================
// Drag and Drop & Markdown Document Handlers
// ==========================================

function setupDragAndDrop() {
  let dragCounter = 0;

  const isExternalFileDrag = (e) => {
    if (state.isDraggingInternal) return false;
    const dt = e.dataTransfer;
    if (!dt || !dt.types) return false;
    return Array.from(dt.types).includes("Files");
  };

  window.addEventListener("dragenter", (e) => {
    if (!isExternalFileDrag(e)) return;
    e.preventDefault();
    e.stopPropagation();
    dragCounter++;
    if (dom.dragDropOverlay) {
      dom.dragDropOverlay.style.display = "flex";
    }
  });

  window.addEventListener("dragover", (e) => {
    if (!isExternalFileDrag(e)) return;
    e.preventDefault();
    e.stopPropagation();
    if (e.dataTransfer) {
      e.dataTransfer.dropEffect = "copy";
    }
  });

  window.addEventListener("dragleave", (e) => {
    if (!isExternalFileDrag(e)) return;
    e.preventDefault();
    e.stopPropagation();
    dragCounter--;
    if (dragCounter <= 0) {
      dragCounter = 0;
      if (dom.dragDropOverlay) {
        dom.dragDropOverlay.style.display = "none";
      }
    }
  });

  window.addEventListener("drop", (e) => {
    dragCounter = 0;
    if (dom.dragDropOverlay) {
      dom.dragDropOverlay.style.display = "none";
    }
    if (!isExternalFileDrag(e)) return;
    e.preventDefault();
    e.stopPropagation();

    // Close settings modal if it was open during drop
    closeSettingsModal();

    const dt = e.dataTransfer;
    if (dt && dt.files && dt.files.length > 0) {
      const file = dt.files[0];
      loadMarkdownFromFileObject(file);
    }
  });
}

function updateHistoryHash(newHash, push = true) {
  if (!newHash || state.historyNavDepth > 0) return;
  try {
    if (window.location.hash !== newHash) {
      if (push) {
        history.pushState(null, "", newHash);
      } else {
        history.replaceState(null, "", newHash);
      }
    }
  } catch (_) {}
}

function getActiveMarkdownHash(pageIdx = 0) {
  const meta = state.markdownSourceMeta;
  if (!meta) return "";
  const pageSuffix = (state.markdownPages && state.markdownPages.length > 1) ? `&mdpage=${pageIdx + 1}` : "";
  if (meta.kind === "note") {
    const grp = encodeURIComponent(meta.groupName || "");
    const idPart = meta.noteId ? `&id=${encodeURIComponent(meta.noteId)}` : `&title=${encodeURIComponent(meta.title || "")}`;
    return `#note=${grp}${idPart}${pageSuffix}`;
  }
  if (meta.kind === "path" && meta.path) {
    return `#md=${encodeURIComponent(meta.path)}${pageSuffix}`;
  }
  if (meta.kind === "local" && meta.filename) {
    return `#mdlocal=${encodeURIComponent(meta.filename)}${pageSuffix}`;
  }
  return "";
}

/**
 * Loads a local Markdown file into this specific tab's RAM via FileReader.
 * Leaves all other browser tabs completely independent and unaffected.
 */
function loadMarkdownFromFileObject(file) {
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (event) => {
    const content = event.target.result || "";
    state.markdownSourceMeta = { kind: "local", filename: file.name };
    try {
      if (content.length <= 2500000) {
        localStorage.setItem("shamela_md_cache_" + file.name, content);
      }
    } catch (_) {}
    displayMarkdownContent(file.name, content, null, 0);
  };
  reader.onerror = () => {
    alert("Error reading file: " + file.name);
  };
  reader.readAsText(file, "UTF-8");
}

/**
 * Loads a Markdown file via the backend API /api/markdown/file?path=...
 */
async function loadMarkdownByPath(filePath, targetMdPage = 0) {
  if (!filePath) return;
  try {
    const res = await fetch(`/api/markdown/file?path=${encodeURIComponent(filePath)}`);
    const data = await res.json();
    if (data.error) {
      alert("Error loading markdown: " + data.error);
      return;
    }
    closeSettingsModal();
    const fname = data.filename || filePath.split(/[\\/]/).pop();
    state.markdownSourceMeta = { kind: "path", path: filePath };
    displayMarkdownContent(fname, data.content || "", null, targetMdPage);
  } catch (err) {
    alert("Failed to load markdown file from server.");
    console.error(err);
  }
}

function loadMarkdownFromPathInput() {
  const p = dom.inputMdFilePath ? dom.inputMdFilePath.value.trim() : "";
  if (p) {
    loadMarkdownByPath(p);
  }
}

/**
 * Displays rendered Markdown text (or Research Note) in the main reading canvas ("Home") and populates the TOC.
 */
function displayMarkdownContent(filename, text, noteMeta = null, targetMdPage = 0) {
  state.isMarkdownMode = true;
  state.isPageQuickTranslated = false;
  if (typeof updateQuickTranslateButtonState === "function") {
    updateQuickTranslateButtonState(false);
  }
  state.activeBookId = null;
  state.markdownFilename = filename;
  state.markdownRawText = text;
  state.activeMarkdownNoteMeta = noteMeta || null;
  state.markdownHeadings = [];

  // Remove active highlight from catalog books
  document.querySelectorAll(".book-item").forEach((el) => el.classList.remove("active"));

  // Update Canvas Visibility
  dom.emptyState.style.display = "none";
  dom.pageContent.style.display = "block";
  dom.ocrBanner.style.display = "none";
  dom.pageFootnotesContainer.style.display = "none";

  // Disable Whole Book exports while viewing a Markdown / Research Note
  ["btn-export-book-pdf", "btn-export-book-md", "btn-export-book-print"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.classList.add("btn-disabled-mode");
  });

  // Reader Header
  const dict = I18N[state.lang];
  const isGroupNote = !!(noteMeta && noteMeta.groupName);
  const noteType = (noteMeta && noteMeta.type) ? noteMeta.type : "markdown";
  dom.activeBookTitle.textContent = `${noteType === "text" ? "📝" : "📄"} ${filename}`;
  dom.activeBookAuthor.textContent = isGroupNote
    ? `${state.lang === "ar" ? "ملاحظة بحثية · المجموعة:" : "Research Note · Group:"} ${noteMeta.groupName}`
    : dict.markdownTitle;
  dom.activeBookBadge.style.display = "inline-block";
  dom.activeBookBadge.textContent = noteType === "text" ? "TEXT" : dict.markdownBadge;

  // Document Metrics in pager bar (zero-allocation fast count for multi-MB files)
  const rawStr = text || "";
  let lineCount = 1;
  let wordCount = 0;
  let inWord = false;
  for (let i = 0; i < rawStr.length; i++) {
    const c = rawStr.charCodeAt(i);
    if (c === 10) lineCount++;
    const isWs = c === 32 || c === 10 || c === 13 || c === 9;
    if (isWs) {
      inWord = false;
    } else if (!inWord) {
      inWord = true;
      wordCount++;
    }
  }
  if (!rawStr.trim()) wordCount = 0;
  dom.pagePartIndicator.textContent = `${dict.linesLabel} ${lineCount.toLocaleString()}`;
  dom.pageNumIndicator.textContent = `${dict.wordsLabel} ${wordCount.toLocaleString()}`;

  // Cancel any in-progress render & prepare pagination for large documents
  state.markdownRenderToken = (state.markdownRenderToken || 0) + 1;
  const docDir = detectTextDirection(rawStr);
  state.markdownDocDir = docDir;

  const isLargeMarkdown = noteType !== "text" && rawStr.length > 40000;
  if (noteType === "text") {
    state.markdownPages = [rawStr];
    state.markdownPageHeadingOffsets = [0];
    state.markdownHeadings = [];
  } else if (isLargeMarkdown) {
    state.markdownPages = splitMarkdownIntoChunks(rawStr, 220);
    extractMarkdownHeadingsFromChunks(state.markdownPages);
  } else {
    state.markdownPages = [rawStr];
    state.markdownPageHeadingOffsets = [0];
    state.markdownHeadings = [];
  }
  const startPageIdx = Math.max(0, Math.min(state.markdownPages.length - 1, targetMdPage || 0));
  state.markdownPageIndex = startPageIdx;
  dom.inputJumpPage.value = startPageIdx + 1;
  dom.totalPagesLabel.textContent = state.markdownPages.length;

  // Build top action banner in Home Reader (including Edit button on top)
  const subParts = [];
  if (isGroupNote) subParts.push(`📁 ${escapeHtml(noteMeta.groupName)}`);
  if (noteMeta && (noteMeta.updated_at || noteMeta.created_at)) subParts.push(`🕒 ${escapeHtml(noteMeta.updated_at || noteMeta.created_at)}`);
  subParts.push(noteType === "text" ? "Plain Text" : "Markdown");
  if (state.markdownPages.length > 1) {
    subParts.push(`${state.markdownPages.length} Pages`);
  }

  const editBtnHtml = isGroupNote
    ? `<button class="btn-primary btn-sm" id="btn-home-edit-note" title="Edit this research note">✏️ ${state.lang === "ar" ? "تحرير الملاحظة" : "Edit Note"}</button>`
    : `<button class="btn-secondary btn-sm" id="btn-home-add-to-bookmark" title="Save as Research Note in a Bookmark Group">🔖 ${state.lang === "ar" ? "حفظ في الملاحظات" : "Add to Bookmark Group"}</button>`;

  const pagerControlsHtml = state.markdownPages.length > 1
    ? `<button class="btn-secondary btn-sm" id="btn-md-prev-page" title="Previous Page">◄</button><span id="md-banner-page-label" style="font-size:0.8rem;font-weight:600;padding:0 4px;">1 / ${state.markdownPages.length}</span><button class="btn-secondary btn-sm" id="btn-md-next-page" title="Next Page">►</button>`
    : "";

  state.markdownBannerHtml = `
    <div class="md-home-banner">
      <div class="md-home-banner-meta">
        <span class="md-home-banner-title">${noteType === "text" ? "📝" : "📄"} ${escapeHtml(filename)}</span>
        <span class="md-home-banner-sub">${subParts.join(" · ")}</span>
      </div>
      <div class="md-home-banner-actions">
        ${pagerControlsHtml}
        ${editBtnHtml}
      </div>
    </div>
  `;

  renderMarkdownPage(startPageIdx, noteType, filename, noteMeta);

  // Populate TOC with Markdown Headings
  renderMarkdownToc(state.markdownHeadings);

  // Automatically open TOC sidebar if markdown has headings
  if (state.markdownHeadings.length > 0) {
    dom.sidebarToc.classList.remove("collapsed");
  }
}

function renderMarkdownPage(pageIdx, noteTypeOverride = null, filenameOverride = null, noteMetaOverride = null) {
  if (!state.markdownPages || state.markdownPages.length === 0) return;
  const idx = Math.max(0, Math.min(state.markdownPages.length - 1, pageIdx));
  state.markdownPageIndex = idx;

  const mdHash = getActiveMarkdownHash(idx);
  if (mdHash) {
    updateHistoryHash(mdHash, true);
  }

  const noteMeta = noteMetaOverride !== null ? noteMetaOverride : state.activeMarkdownNoteMeta;
  const noteType = noteTypeOverride || ((noteMeta && noteMeta.type) ? noteMeta.type : "markdown");
  const filename = filenameOverride || state.markdownFilename;
  const docDir = state.markdownDocDir || "ltr";
  const pageRaw = state.markdownPages[idx] || "";
  const isPaginated = state.markdownPages.length > 1;

  let bodyInnerHtml = "";
  if (noteType === "text") {
    bodyInnerHtml = `<pre class="md-code-block" dir="${docDir}" style="white-space: pre-wrap; font-family: inherit; line-height: 1.9; direction:${docDir}; text-align:${docDir === 'rtl' ? 'right' : 'left'};">${escapeHtml(pageRaw)}</pre>`;
  } else if (isPaginated) {
    const offset = (state.markdownPageHeadingOffsets && state.markdownPageHeadingOffsets[idx]) || 0;
    bodyInnerHtml = renderMarkdown(pageRaw, { collectHeadings: false, headingIdOffset: offset });
  } else {
    bodyInnerHtml = renderMarkdown(pageRaw, { resetHeadings: true });
  }

  dom.pageBodyText.dir = docDir;
  dom.pageBodyText.style.direction = docDir;
  dom.pageBodyText.style.textAlign = docDir === "rtl" ? "right" : "left";
  dom.pageBodyText.innerHTML = `${state.markdownBannerHtml}<div id="md-rendered-doc" class="md-rendered-document md-dir-${docDir}" dir="${docDir}">${bodyInnerHtml}</div>`;

  dom.inputJumpPage.value = idx + 1;
  dom.totalPagesLabel.textContent = state.markdownPages.length;
  const bannerLabel = document.getElementById("md-banner-page-label");
  if (bannerLabel) bannerLabel.textContent = `${idx + 1} / ${state.markdownPages.length}`;
  const mdPrev = document.getElementById("btn-md-prev-page");
  const mdNext = document.getElementById("btn-md-next-page");
  if (mdPrev) {
    mdPrev.disabled = idx === 0;
    mdPrev.addEventListener("click", () => renderMarkdownPage(idx - 1));
  }
  if (mdNext) {
    mdNext.disabled = idx >= state.markdownPages.length - 1;
    mdNext.addEventListener("click", () => renderMarkdownPage(idx + 1));
  }

  // Wire top banner actions
  const homeEditBtn = document.getElementById("btn-home-edit-note");
  if (homeEditBtn && noteMeta) {
    homeEditBtn.addEventListener("click", async () => {
      await openBookmarksModal();
      openGroupDetail(noteMeta.groupName);
      switchGroupSubtab("notes");
      const groupsData = (state.bookmarkData && state.bookmarkData.groups_data) ? state.bookmarkData.groups_data : {};
      const grpInfo = groupsData[noteMeta.groupName] || { notes: [] };
      const freshNote = (grpInfo.notes || []).find(item => item.id === noteMeta.noteId) || {
        id: noteMeta.noteId,
        title: filename,
        type: noteType,
        content: state.markdownRawText,
        created_at: noteMeta.created_at,
        updated_at: noteMeta.updated_at
      };
      openGroupNoteEditor(freshNote);
    });
  }
  const homeAddBtn = document.getElementById("btn-home-add-to-bookmark");
  if (homeAddBtn) {
    homeAddBtn.addEventListener("click", () => openAddBookmarkPopover());
  }

  // Scroll reader surface to top
  const viewport = document.getElementById("page-viewport");
  if (viewport) viewport.scrollTop = 0;
}

/**
 * Alias for inline Markdown preview panels so all previews share the same upgraded renderer.
 */
function parseMarkdownToHtml(mdText) {
  return renderMarkdown(mdText);
}

/**
 * Opens a group's Personal Note directly in the main Home reader.
 */
function openGroupNoteInReader(note, groupName, targetMdPage = 0) {
  closeBookmarksModal();
  const grp = groupName || state.activeGroupId || "Default / عام";
  state.markdownSourceMeta = {
    kind: "note",
    groupName: grp,
    noteId: note.id || "",
    title: note.title || "Research Note"
  };
  displayMarkdownContent(note.title || "Research Note", note.content || "", {
    groupName: grp,
    noteId: note.id || "",
    title: note.title || "Research Note",
    type: note.type || "markdown",
    created_at: note.created_at || "",
    updated_at: note.updated_at || ""
  }, targetMdPage);
}

/**
 * Downloads a text file (such as exported markdown) to the user's computer.
 */
function downloadTextFile(filename, text) {
  const blob = new Blob([text], { type: "text/markdown;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

// ==========================================
// High-Craft Pure JS Markdown Parser Engine
// ==========================================

/**
 * Detects dominant script direction ('rtl' for Arabic/Persian, 'ltr' for English/Latin).
 */
function detectTextDirection(text) {
  const sample = (text && text.length > 1500) ? text.slice(0, 1500) : (text || "");
  const s = sample.replace(/https?:\/\/\S+/g, "").replace(/@@[A-Z]+\d+@@/g, "");
  const arMatches = s.match(/[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF]/g) || [];
  const enMatches = s.match(/[A-Za-z]/g) || [];
  if (arMatches.length === 0 && enMatches.length === 0) return "ltr";
  return arMatches.length > enMatches.length ? "rtl" : "ltr";
}

function splitMarkdownIntoChunks(rawText, targetLinesPerChunk = 220) {
  const lines = rawText.replace(/\r\n/g, "\n").replace(/\r/g, "\n").split("\n");
  if (lines.length <= targetLinesPerChunk) return [rawText];

  const chunks = [];
  let start = 0;
  let inFence = false;

  for (let i = 0; i < lines.length; i++) {
    const trimmed = lines[i].trim();
    if (trimmed.startsWith("```")) {
      // Ignore single-line inline triple-backtick spans like ```foo```
      if (inFence || !trimmed.slice(3).includes("```")) {
        inFence = !inFence;
      }
    }
    const len = i - start + 1;
    if (!inFence && ((len >= targetLinesPerChunk && trimmed === "") || len >= targetLinesPerChunk * 2)) {
      chunks.push(lines.slice(start, i + 1).join("\n"));
      start = i + 1;
    }
  }
  if (start < lines.length) {
    chunks.push(lines.slice(start).join("\n"));
  }
  return chunks;
}

function extractMarkdownHeadingsFromChunks(chunks) {
  state.markdownHeadings = [];
  state.markdownPageHeadingOffsets = [];
  for (let p = 0; p < chunks.length; p++) {
    state.markdownPageHeadingOffsets.push(state.markdownHeadings.length);
    const lines = chunks[p].split("\n");
    let inFence = false;
    for (let i = 0; i < lines.length; i++) {
      const trimmed = lines[i].trim();
      if (trimmed.startsWith("```")) {
        if (inFence || !trimmed.slice(3).includes("```")) inFence = !inFence;
        continue;
      }
      if (inFence) continue;
      const m = lines[i].match(/^(#{1,6})\s+(.+)$/);
      if (m) {
        const level = m[1].length;
        const rawTitle = m[2].trim();
        const headingId = `md-heading-${state.markdownHeadings.length}`;
        const hDir = detectTextDirection(rawTitle);
        const cleanTitle = rawTitle.replace(/`([^`\n]+)`/g, "$1").replace(/\*\*\*|\*\*|\*|~~/g, "");
        state.markdownHeadings.push({ id: headingId, level, text: cleanTitle, dir: hDir, pageIndex: p });
      }
    }
  }
}

function renderMarkdown(mdText, options = {}) {
  if (!mdText) return "";

  const collectHeadings = options.collectHeadings !== false;
  let localHeadingCounter = options.headingIdOffset || 0;
  if (collectHeadings && options.resetHeadings !== false) {
    state.markdownHeadings = [];
  }

  // Normalize line endings
  let text = mdText.replace(/\r\n/g, "\n").replace(/\r/g, "\n");

  // 1. Extract fenced code blocks into underscore-free placeholders
  const codeBlocks = [];
  text = text.replace(/```([a-zA-Z0-9_-]*)\n([\s\S]*?)```/g, (match, lang, code) => {
    const placeholder = `@@CODEBLOCK${codeBlocks.length}@@`;
    codeBlocks.push({ lang, code });
    return placeholder;
  });

  // 2. Extract inline code into underscore-free placeholders
  const inlineCodes = [];
  text = text.replace(/`([^`\n]+)`/g, (match, code) => {
    const placeholder = `@@INLINECODE${inlineCodes.length}@@`;
    inlineCodes.push(code);
    return placeholder;
  });

  // 3. Process structural blocks
  const lines = text.split("\n");
  const outputBlocks = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    // Empty line
    if (!trimmed) {
      i++;
      continue;
    }

    // Code block placeholder
    if (/^@@CODEBLOCK\d+@@$/.test(trimmed)) {
      outputBlocks.push(trimmed);
      i++;
      continue;
    }

    // Horizontal Rule: --- or *** or ___ (at least 3 characters)
    if (/^(?:-{3,}|\*{3,}|_{3,})$/.test(trimmed)) {
      outputBlocks.push('<hr class="md-hr">');
      i++;
      continue;
    }

    // Headings: # through ######
    const headingMatch = line.match(/^(#{1,6})\s+(.+)$/);
    if (headingMatch) {
      const level = headingMatch[1].length;
      const rawTitle = headingMatch[2].trim();
      const headingId = collectHeadings
        ? `md-heading-${state.markdownHeadings.length}`
        : `md-heading-${localHeadingCounter++}`;
      const hDir = detectTextDirection(rawTitle);

      if (collectHeadings) {
        // Clean title for TOC label (restore inline code text and strip markdown markers)
        const cleanTitle = rawTitle
          .replace(/@@INLINECODE(\d+)@@/g, (m, idx) => inlineCodes[parseInt(idx)] || "")
          .replace(/\*\*\*|\*\*|\*|~~/g, "");
        state.markdownHeadings.push({ id: headingId, level, text: cleanTitle, dir: hDir });
      }

      const formattedTitle = formatInlineElements(rawTitle);
      outputBlocks.push(`<h${level} id="${headingId}" class="md-h${level}" dir="${hDir}" style="direction:${hDir}; text-align:${hDir === 'rtl' ? 'right' : 'left'};">${formattedTitle}</h${level}>`);
      i++;
      continue;
    }

    // Blockquote or GitHub-style Callout (> [!NOTE], > [!TIP], > [!IMPORTANT], > [!WARNING], > [!CAUTION])
    if (trimmed.startsWith(">")) {
      const quoteLines = [];
      while (i < lines.length && (lines[i].trim().startsWith(">") || (lines[i].trim() && quoteLines.length > 0 && !lines[i].trim().startsWith("#") && !lines[i].trim().startsWith("|")))) {
        if (lines[i].trim().startsWith(">")) {
          quoteLines.push(lines[i].trim().replace(/^>\s?/, ""));
        } else {
          quoteLines.push(lines[i].trim());
        }
        i++;
      }
      const firstLine = (quoteLines[0] || "").trim();
      const calloutMatch = firstLine.match(/^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]\s*(.*)$/i);
      if (calloutMatch) {
        const kind = calloutMatch[1].toLowerCase();
        const extraFirst = calloutMatch[2] ? calloutMatch[2].trim() : "";
        const restLines = extraFirst ? [extraFirst, ...quoteLines.slice(1)] : quoteLines.slice(1);
        const qDir = detectTextDirection(restLines.join(" "));
        const labels = {
          note: "ℹ️ NOTE",
          tip: "💡 TIP",
          important: "❗ IMPORTANT",
          warning: "⚠️ WARNING",
          caution: "🛑 CAUTION"
        };
        const bodyHtml = restLines.map(formatInlineElements).join("<br>");
        outputBlocks.push(`<div class="md-callout md-callout-${kind}" dir="${qDir}" style="direction:${qDir}; text-align:${qDir === 'rtl' ? 'right' : 'left'};"><div class="md-callout-title">${labels[kind] || kind.toUpperCase()}</div><div class="md-callout-body">${bodyHtml}</div></div>`);
      } else {
        const qDir = detectTextDirection(quoteLines.join(" "));
        const quoteContent = quoteLines.map(l => {
          const lDir = detectTextDirection(l);
          return `<span class="md-quote-line" dir="${lDir}" style="display:block; direction:${lDir}; text-align:${lDir === 'rtl' ? 'right' : 'left'};">${formatInlineElements(l)}</span>`;
        }).join("");
        outputBlocks.push(`<blockquote class="md-blockquote" dir="${qDir}" style="direction:${qDir}; text-align:${qDir === 'rtl' ? 'right' : 'left'};">${quoteContent}</blockquote>`);
      }
      continue;
    }

    // Table: header row + separator row
    if (trimmed.includes("|") && i + 1 < lines.length && /^\s*\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)+\|?\s*$/.test(lines[i + 1])) {
      const tableLines = [];
      while (i < lines.length && lines[i].trim().includes("|")) {
        tableLines.push(lines[i].trim());
        i++;
      }
      outputBlocks.push(parseMarkdownTable(tableLines));
      continue;
    }

    // Unordered List (supports task lists - [ ] / - [x] and indented sub-items): - or * or +
    if (/^[-*+]\s+/.test(trimmed)) {
      const listItems = [];
      const rawItems = [];
      while (i < lines.length && /^[-*+]\s+/.test(lines[i].trim())) {
        const itemText = lines[i].trim().replace(/^[-*+]\s+/, "");
        rawItems.push(itemText);
        const itemDir = detectTextDirection(itemText);
        const taskMatch = itemText.match(/^\[([ xX])\]\s+([\s\S]*)$/);
        let liInner = taskMatch
          ? `<input type="checkbox" disabled ${taskMatch[1].toLowerCase() === "x" ? "checked" : ""}> ${formatInlineElements(taskMatch[2])}`
          : formatInlineElements(itemText);
        const liClass = taskMatch ? "md-li md-task-item" : "md-li";
        i++;

        // Consume any indented sub-bullets belonging to this item
        const subItems = [];
        while (i < lines.length && /^\s{2,}[-*+]\s+/.test(lines[i])) {
          const subText = lines[i].trim().replace(/^[-*+]\s+/, "");
          const subDir = detectTextDirection(subText);
          subItems.push(`<li class="md-li" dir="${subDir}" style="direction:${subDir}; text-align:${subDir === 'rtl' ? 'right' : 'left'};">${formatInlineElements(subText)}</li>`);
          i++;
        }
        if (subItems.length > 0) {
          liInner += `<ul class="md-ul md-sub-ul">${subItems.join("\n")}</ul>`;
        }
        listItems.push(`<li class="${liClass}" dir="${itemDir}" style="direction:${itemDir}; text-align:${itemDir === 'rtl' ? 'right' : 'left'};">${liInner}</li>`);
      }
      const ulDir = detectTextDirection(rawItems.join(" "));
      outputBlocks.push(`<ul class="md-ul" dir="${ulDir}" style="direction:${ulDir}; text-align:${ulDir === 'rtl' ? 'right' : 'left'};">${listItems.join("\n")}</ul>`);
      continue;
    }

    // Ordered List: 1. or 2. (preserves start number and indented sub-bullets)
    if (/^\d+\.\s+/.test(trimmed)) {
      const listItems = [];
      const rawItems = [];
      const startMatch = trimmed.match(/^(\d+)\.\s+/);
      const startNum = startMatch ? parseInt(startMatch[1], 10) : 1;
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        const itemText = lines[i].trim().replace(/^\d+\.\s+/, "");
        rawItems.push(itemText);
        const itemDir = detectTextDirection(itemText);
        let liInner = formatInlineElements(itemText);
        i++;

        // Consume any indented sub-bullets belonging to this numbered item
        const subItems = [];
        while (i < lines.length && /^\s{2,}[-*+]\s+/.test(lines[i])) {
          const subText = lines[i].trim().replace(/^[-*+]\s+/, "");
          const subDir = detectTextDirection(subText);
          subItems.push(`<li class="md-li" dir="${subDir}" style="direction:${subDir}; text-align:${subDir === 'rtl' ? 'right' : 'left'};">${formatInlineElements(subText)}</li>`);
          i++;
        }
        if (subItems.length > 0) {
          liInner += `<ul class="md-ul md-sub-ul">${subItems.join("\n")}</ul>`;
        }
        listItems.push(`<li class="md-oli" dir="${itemDir}" style="direction:${itemDir}; text-align:${itemDir === 'rtl' ? 'right' : 'left'};">${liInner}</li>`);
      }
      const olDir = detectTextDirection(rawItems.join(" "));
      const startAttr = startNum !== 1 ? ` start="${startNum}"` : "";
      outputBlocks.push(`<ol class="md-ol"${startAttr} dir="${olDir}" style="direction:${olDir}; text-align:${olDir === 'rtl' ? 'right' : 'left'};">${listItems.join("\n")}</ol>`);
      continue;
    }

    // Regular Paragraph block
    const paraLines = [];
    while (i < lines.length && lines[i].trim() && 
           !lines[i].trim().startsWith("#") && 
           !lines[i].trim().startsWith(">") && 
           !(lines[i].trim().includes("|") && i + 1 < lines.length && /^\s*\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)+\|?\s*$/.test(lines[i + 1])) && 
           !/^[-*+]\s+/.test(lines[i].trim()) && 
           !/^\d+\.\s+/.test(lines[i].trim()) && 
           !/^(?:-{3,}|\*{3,}|_{3,})$/.test(lines[i].trim()) &&
           !lines[i].trim().startsWith("@@CODEBLOCK")) {
      paraLines.push(lines[i].trim());
      i++;
    }
    if (paraLines.length > 0) {
      const pDir = detectTextDirection(paraLines.join(" "));
      const paraText = paraLines.map(formatInlineElements).join("<br>");
      outputBlocks.push(`<p class="md-p" dir="${pDir}" style="direction:${pDir}; text-align:${pDir === 'rtl' ? 'right' : 'left'};">${paraText}</p>`);
    }
  }

  let finalHtml = outputBlocks.join("\n\n");

  // 4. Restore Fenced Code Blocks
  finalHtml = finalHtml.replace(/@@CODEBLOCK(\d+)@@/g, (match, idx) => {
    const cb = codeBlocks[parseInt(idx)];
    if (!cb) return "";
    return `<pre class="md-code-block" dir="ltr"><code>${escapeHtml(cb.code)}</code></pre>`;
  });

  // 5. Restore Inline Code
  finalHtml = finalHtml.replace(/@@INLINECODE(\d+)@@/g, (match, idx) => {
    const code = inlineCodes[parseInt(idx)] || "";
    return `<code class="md-inline-code" dir="ltr">${escapeHtml(code)}</code>`;
  });

  return finalHtml;
}

function splitMarkdownTableRow(rowLine) {
  let clean = (rowLine || "").trim();
  if (clean.startsWith("|")) clean = clean.slice(1);
  if (clean.endsWith("|") && !clean.endsWith("\\|")) clean = clean.slice(0, -1);
  // Split by unescaped |
  return clean.split(/(?<!\\)\|/).map(c => c.replace(/\\\|/g, "|").trim());
}

function parseMarkdownTable(lines) {
  if (lines.length < 2) return "";

  const headerCols = splitMarkdownTableRow(lines[0]);
  const alignCols = splitMarkdownTableRow(lines[1]).map(sep => {
    const s = sep.trim();
    if (s.startsWith(":") && s.endsWith(":")) return "center";
    if (s.endsWith(":")) return "right";
    if (s.startsWith(":")) return "left";
    return "";
  });
  const bodyRows = lines.slice(2);
  const tableDir = detectTextDirection(lines.join(" "));

  let html = `<div class="md-table-wrapper" dir="${tableDir}" style="direction:${tableDir};"><table class="md-table" dir="${tableDir}" style="direction:${tableDir};"><thead><tr>`;
  headerCols.forEach((col, idx) => {
    const colDir = detectTextDirection(col);
    const alignVal = alignCols[idx] || (colDir === "rtl" ? "right" : "left");
    html += `<th dir="${colDir}" style="text-align:${alignVal};">${formatInlineElements(col)}</th>`;
  });
  html += '</tr></thead><tbody>';

  bodyRows.forEach(row => {
    const cells = splitMarkdownTableRow(row);
    html += '<tr>';
    headerCols.forEach((_, idx) => {
      const cell = cells[idx] !== undefined ? cells[idx] : "";
      const cellDir = detectTextDirection(cell);
      const alignVal = alignCols[idx] || (cellDir === "rtl" ? "right" : "left");
      html += `<td dir="${cellDir}" style="text-align:${alignVal};">${formatInlineElements(cell)}</td>`;
    });
    html += '</tr>';
  });

  html += '</tbody></table></div>';
  return html;
}

function resolveMarkdownAssetUrl(rawUrl) {
  const url = (rawUrl || "").trim();
  if (!url) return "";
  // Already web URL, data URI, or viewer server path
  if (/^(https?:\/\/|data:|blob:|\/user\/|\/api\/|#)/i.test(url)) {
    return url;
  }
  // Local filesystem path (file:///, Windows C:\..., or relative docs/... path)
  return `/api/local-asset?path=${encodeURIComponent(url)}`;
}

window.handleLocalMarkdownLinkClick = function(event, rawUrl) {
  if (event.ctrlKey || event.metaKey || event.button === 1) return;
  const cleanUrl = (rawUrl || "").trim();
  const pathWithoutHash = cleanUrl.split("#")[0];
  if (/\.(md|markdown|txt)$/i.test(pathWithoutHash)) {
    event.preventDefault();
    let localPath = pathWithoutHash;
    if (localPath.toLowerCase().startsWith("file:///")) {
      localPath = decodeURIComponent(localPath.slice(8));
      if (localPath.startsWith("/") && localPath[2] === ":") localPath = localPath.slice(1);
    }
    loadMarkdownByPath(localPath);
    if (typeof closeBookmarksModal === "function") closeBookmarksModal();
  }
};

function formatInlineElements(str) {
  if (!str) return "";

  const tokens = [];
  const hold = (html) => {
    const id = `@@MDTOK${tokens.length}@@`;
    tokens.push(html);
    return id;
  };

  // 1. Extract Images FIRST: ![alt](url)
  let work = str.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, (match, alt, rawUrl) => {
    const cleanUrl = rawUrl.trim().replace(/^<|>$/g, "").split(/\s+"/)[0];
    const resolved = resolveMarkdownAssetUrl(cleanUrl);
    const safeAlt = escapeHtml(alt || "");
    const safeSrc = escapeHtml(resolved);
    const captionHtml = safeAlt ? `<div class="md-img-caption">${safeAlt}</div>` : "";
    return hold(`<div class="md-image-wrap"><img src="${safeSrc}" alt="${safeAlt}" class="md-img" loading="lazy" onclick="window.open('${safeSrc}','_blank')">${captionHtml}</div>`);
  });

  // 2. Extract Links: [label](url) -> clean inline Shamela href links (supports seq, vol, part, page)
  work = work.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (match, label, rawUrl) => {
    const url = rawUrl.trim().replace(/^<|>$/g, "");
    const cleanLabelHtml = escapeHtml(label).replace(/\*([^*]+)\*/g, '<em>$1</em>');

    if (url.includes("58765") || url.startsWith("#")) {
      const bkidMatch = url.match(/book=(\d+)/i);
      const pageMatch = url.match(/(?:^|[#&?])page=(\d+)/i);
      const seqMatch = url.match(/(?:^|[#&?])seq=(\d+)/i);
      const partMatch = url.match(/(?:^|[#&?])(?:vol|part)=([^&#]+)/i);
      if (bkidMatch) {
        const bkid = parseInt(bkidMatch[1], 10);
        const partVal = partMatch ? decodeURIComponent(partMatch[1]) : null;
        if (pageMatch) {
          const p = parseInt(pageMatch[1], 10);
          const partArg = partVal !== null ? `'${escapeHtml(partVal)}'` : "null";
          return hold(`<a href="#book=${bkid}${partVal ? `&part=${encodeURIComponent(partVal)}` : ""}&page=${p}" class="md-link md-shamela-link" title="Open Book ${bkid}, Page ${p}" onclick="handleChipClick(event, ${bkid}, ${p}, ${partArg}, true)">${cleanLabelHtml}</a>`);
        } else if (seqMatch) {
          const s = parseInt(seqMatch[1], 10);
          const partArg = partVal !== null ? `'${escapeHtml(partVal)}'` : "null";
          return hold(`<a href="#book=${bkid}&seq=${s}" class="md-link md-shamela-link" title="Open Book ${bkid}, Seq ${s}" onclick="handleChipClick(event, ${bkid}, ${s}, ${partArg}, false)">${cleanLabelHtml}</a>`);
        }
      }
      const m3 = url.match(/(?:#|&|\?)?(?:book=)?(\d+)[:/&v=]+(?:vol|part)?[:=]?(\d+)[:/&p=]+(?:page=)?(\d+)/i);
      if (m3) {
        return hold(`<a href="#book=${m3[1]}&part=${m3[2]}&page=${m3[3]}" class="md-link md-shamela-link" onclick="handleChipClick(event, ${m3[1]}, ${m3[3]}, ${m3[2]}, true)">${cleanLabelHtml}</a>`);
      }
      const m2 = url.match(/(?:#|&|\?)?(?:book=)?(\d+)[:/&p=]+(?:page=)?(\d+)/i);
      if (m2) {
        return hold(`<a href="#book=${m2[1]}&page=${m2[2]}" class="md-link md-shamela-link" onclick="handleChipClick(event, ${m2[1]}, ${m2[2]}, null, true)">${cleanLabelHtml}</a>`);
      }
    }

    if (/^https?:\/\//i.test(url)) {
      return hold(`<a href="${escapeHtml(url)}" class="md-link" target="_blank" rel="noopener noreferrer">${cleanLabelHtml}</a>`);
    }
    if (url.startsWith("#")) {
      return hold(`<a href="${escapeHtml(url)}" class="md-link">${cleanLabelHtml}</a>`);
    }
    const assetHref = resolveMarkdownAssetUrl(url);
    return hold(`<a href="${escapeHtml(assetHref)}" class="md-link" target="_blank" rel="noopener noreferrer" onclick="handleLocalMarkdownLinkClick(event, '${escapeHtml(url).replace(/'/g, "\\'")}')">📎 ${cleanLabelHtml}</a>`);
  });

  // 2.5. Extract Inline Math: $A$, $B$, $1$, $x_i^2$ (protected from bold/italic * and _)
  work = work.replace(/(?<![\\$\d])\$([^\s$](?:[^$\n]{0,120}?[^\s$])?)\$(?!\d)/g, (match, expr) => {
    let mathHtml = escapeHtml(expr)
      .replace(/\^\{([^}]+)\}/g, "<sup>$1</sup>")
      .replace(/\^([A-Za-z0-9]+)/g, "<sup>$1</sup>")
      .replace(/_\{([^}]+)\}/g, "<sub>$1</sub>")
      .replace(/_([A-Za-z0-9]+)/g, "<sub>$1</sub>");
    return hold(`<span class="md-math-inline" dir="ltr">${mathHtml}</span>`);
  });

  // 3. Escape remaining raw HTML safely (keeping @@...@@ placeholders intact)
  work = escapeHtml(work);

  // 4. Bold & Italic & Strikethrough (supports nested *italic* inside **bold**, single-line non-backtracking)
  work = work
    .replace(/\*\*\*([^*\n]+?)\*\*\*/g, '<strong><em>$1</em></strong>')
    .replace(/\*\*((?:\*(?!\*)|[^*\n])+?)\*\*/g, '<strong>$1</strong>')
    .replace(/__((?:_(?!_)|[^_\n])+?)__/g, '<strong>$1</strong>')
    .replace(/\*([^*\n]+?)\*/g, '<em>$1</em>')
    .replace(/(^|[\s(>«"'])_([^_\n]+?)_(?=[\s).,;:!?<»"']|$)/g, '$1<em>$2</em>')
    .replace(/~~([^~\n]+?)~~/g, '<del>$1</del>');

  // 5. Auto-linkify bare web URLs
  work = work.replace(/(^|[\s(])(https?:\/\/[^\s<)]+)/gi, '$1<a href="$2" class="md-link" target="_blank" rel="noopener noreferrer">$2</a>');

  // 6. Standalone Shamela Verification Tokens: [1458:9:145] and [1003:81]
  work = work.replace(/(^|[^">])\[(\d{1,6}):([^:\]\s]{1,16}):(\d{1,5})\]/g, (match, prefix, bkid, vol, page) => {
    const safeVol = escapeHtml(vol);
    return `${prefix}<a href="#book=${bkid}&part=${encodeURIComponent(vol)}&page=${page}" class="md-verify-chip" title="Jump to Book ${bkid} Vol ${safeVol} Page ${page}" onclick="handleChipClick(event, ${bkid}, ${page}, '${safeVol}', true)">[${bkid}:${safeVol}:${page}]</a>`;
  });
  work = work.replace(/(^|[^">])\[(\d{1,6}):(\d{1,5})\]/g, (match, prefix, bkid, page) => {
    return `${prefix}<a href="#book=${bkid}&page=${page}" class="md-verify-chip" title="Jump to Book ${bkid} Page ${page}" onclick="handleChipClick(event, ${bkid}, ${page}, null, true)">[${bkid}:${page}]</a>`;
  });

  // 7. Restore Image & Link Tokens
  work = work.replace(/@@MDTOK(\d+)@@/g, (m, idx) => tokens[parseInt(idx)] || "");

  return work;
}

/**
 * Interactive Handler for Verification Chips & Shamela Links
 */
window.handleChipClick = function(event, bkid, val, part = null, isPageNum = true) {
  if (event.ctrlKey || event.metaKey || event.button === 1) {
    return;
  }
  event.preventDefault();
  selectBook(bkid, val, isPageNum, part);
};

/**
 * Renders Markdown Headings in the Table of Contents sidebar.
 */
function renderMarkdownToc(headings) {
  dom.tocTree.innerHTML = "";
  if (!headings || headings.length === 0) {
    const noH = state.lang === "ar" ? I18N.ar.noHeadings : I18N.en.noHeadings;
    dom.tocTree.innerHTML = `<li class="toc-empty">${noH}</li>`;
    return;
  }

  const frag = document.createDocumentFragment();
  headings.forEach((h) => {
    const li = document.createElement("li");
    li.className = "toc-item md-toc-item";
    const indent = Math.max(0, (h.level - 1) * 12);
    li.style.paddingInlineStart = `${indent + 12}px`;
    li.dataset.targetId = h.id;
    const hDir = h.dir || detectTextDirection(h.text);

    li.innerHTML = `
      <span class="toc-item-text" dir="${hDir}" style="direction:${hDir}; text-align:${hDir === 'rtl' ? 'right' : 'left'};">${escapeHtml(h.text)}</span>
      <span class="toc-item-page">H${h.level}</span>
    `;

    li.addEventListener("click", () => {
      if (h.pageIndex !== undefined && h.pageIndex !== state.markdownPageIndex) {
        renderMarkdownPage(h.pageIndex);
      }
      const el = document.getElementById(h.id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
        document.querySelectorAll(".toc-item").forEach(item => item.classList.remove("active"));
        li.classList.add("active");
      }
    });

    frag.appendChild(li);
  });
  dom.tocTree.appendChild(frag);
}

// ==========================================
// Book Catalog & Page Reading Handlers
// ==========================================

async function loadCategories() {
  try {
    const res = await fetch(`/api/categories?db7=${state.includeCat43 ? "1" : "0"}`);
    const data = await res.json();
    state.cachedCategories = data.categories || [];
    renderCategoriesDropdown();
  } catch (err) {
    console.error("Failed to load categories:", err);
  }
}

function renderCategoriesDropdown() {
  const currentVal = dom.selectCategory.value;
  dom.selectCategory.innerHTML = `<option value="">${I18N[state.lang].allSections}</option>`;
  state.cachedCategories.forEach((cat) => {
    const opt = document.createElement("option");
    opt.value = cat.category_id;
    const catName = state.lang === "en" ? (cat.category_name_en || cat.category_name) : cat.category_name;
    opt.textContent = `${catName} (${cat.book_count.toLocaleString()})`;
    dom.selectCategory.appendChild(opt);
  });
  dom.selectCategory.value = currentVal;
}

async function loadBooks() {
  dom.booksLoading.style.display = "block";
  dom.bookList.innerHTML = "";

  const params = new URLSearchParams({
    cat: state.activeCatId,
    q: state.bookFilterQuery,
    golden: state.includeGolden ? "1" : "0",
    db7: state.includeCat43 ? "1" : "0",
    page: state.catalogPage,
    limit: 50
  });

  try {
    const res = await fetch(`/api/books?${params}`);
    const data = await res.json();
    dom.booksLoading.style.display = "none";
    if (!res.ok || data.error) {
      const msg = data.error || `HTTP ${res.status}`;
      dom.bookList.innerHTML = `<li class="toc-empty" style="color:#dc2626;">${escapeHtml(msg)}</li>`;
      dom.catalogPageInfo.textContent = `1 / 1`;
      dom.btnPrevBooks.disabled = true;
      dom.btnNextBooks.disabled = true;
      showToast(`Catalog Error: ${msg}`, "error");
      return;
    }

    state.cachedBooks = data.books || [];
    state.catalogTotalPages = data.pages_count || 1;
    dom.catalogPageInfo.textContent = `${data.page || 1} / ${state.catalogTotalPages}`;
    dom.btnPrevBooks.disabled = (data.page || 1) <= 1;
    dom.btnNextBooks.disabled = (data.page || 1) >= state.catalogTotalPages;

    renderBooksList();
  } catch (err) {
    dom.booksLoading.style.display = "none";
    dom.bookList.innerHTML = `<li class="toc-empty">Error loading books</li>`;
    console.error("Failed to load books:", err);
  }
}

function renderBooksList() {
  dom.bookList.innerHTML = "";
  if (!state.cachedBooks || state.cachedBooks.length === 0) {
    dom.bookList.innerHTML = `<li class="toc-empty">${I18N[state.lang].noBooksFound}</li>`;
    return;
  }

  state.cachedBooks.forEach((b) => {
    const li = document.createElement("li");
    li.className = "book-item";
    if (b.book_id === state.activeBookId && !state.isMarkdownMode) li.classList.add("active");

    const goldenBadge = b.is_golden ? `<span class="golden-tag">OCR</span>` : "";

    if (state.lang === "en") {
      const displayTitle = b.book_name_en || b.book_name;
      const displayAuthor = b.authors_en || b.authors_display || "";
      li.innerHTML = `
        <div class="book-item-title">${escapeHtml(displayTitle)}</div>
        <div class="book-item-sub-ar">${escapeHtml(b.book_name)}</div>
        <div class="book-item-meta">
          <span>${escapeHtml(displayAuthor)}</span>
          ${goldenBadge}
        </div>
      `;
    } else {
      const displayAuthor = b.authors_display || b.authors || "";
      li.innerHTML = `
        <div class="book-item-title">${escapeHtml(b.book_name)}</div>
        <div class="book-item-meta">
          <span>${escapeHtml(displayAuthor)}</span>
          ${goldenBadge}
        </div>
      `;
    }

    li.addEventListener("click", () => selectBook(b.book_id));
    dom.bookList.appendChild(li);
  });
}

async function selectBook(bookId, targetVal = 1, isPageNum = false, targetPart = null) {
  // Reset Markdown Mode & cancel any active chunked Markdown render
  state.markdownRenderToken = (state.markdownRenderToken || 0) + 1;
  state.isMarkdownMode = false;
  state.markdownFilename = "";
  state.markdownRawText = "";
  state.markdownPages = [];
  state.markdownPageHeadingOffsets = [];
  state.markdownPageIndex = 0;
  state.markdownBannerHtml = "";
  state.markdownSourceMeta = null;
  state.activeMarkdownNoteMeta = null;
  dom.activeBookBadge.style.display = "none";

  // Re-enable Whole Book exports for Shamela books
  ["btn-export-book-pdf", "btn-export-book-md", "btn-export-book-print"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.classList.remove("btn-disabled-mode");
  });

  state.activeBookId = bookId;
  document.querySelectorAll(".book-item").forEach((el) => el.classList.remove("active"));

  try {
    const res = await fetch(`/api/book/${bookId}/meta`);
    const data = await res.json();
    if (!res.ok || data.error || !data.metadata) {
      const msg = (data && data.error) || `HTTP ${res.status}`;
      dom.emptyState.style.display = "none";
      dom.pageContent.style.display = "block";
      dom.activeBookTitle.textContent = `Book #${bookId}`;
      dom.activeBookAuthor.textContent = "";
      dom.pageBodyText.dir = "ltr";
      const tipHtml = window.ShamelaCloudBackup
        ? `<br><small style="color:#7f1d1d;">Tip: Open Settings (⚙️) and click <strong>Test HF Connection</strong> to verify Hugging Face token permissions.</small>`
        : "";
      dom.pageBodyText.innerHTML = `<div style="padding:20px;border:1px solid #fca5a5;background:#fef2f2;color:#991b1b;border-radius:10px;line-height:1.6;"><strong>Failed to load book #${escapeHtml(String(bookId))}</strong><br>${escapeHtml(msg)}${tipHtml}</div>`;
      if (dom.pageFootnotesContainer) dom.pageFootnotesContainer.style.display = "none";
      showToast(`Book Load Error: ${msg}`, "error");
      return;
    }
    state.activeBookMeta = data.metadata || {};
    state.totalPages = data.total_pages || 1;
    state.tocList = data.toc || [];

    // Update Header
    if (state.lang === "en") {
      dom.activeBookTitle.textContent = data.metadata.book_name_en || data.metadata.book_name;
      dom.activeBookAuthor.textContent = data.metadata.author_en || data.metadata.author;
    } else {
      dom.activeBookTitle.textContent = data.metadata.book_name || `Book ${bookId}`;
      dom.activeBookAuthor.textContent = data.metadata.author || "";
    }
    
    const folderStr = data.folder || "";
    const isCat43 = folderStr.startsWith("43__") || (data.metadata.source === "database_7_abu_ubayd");
    const isGolden = !isCat43 && (folderStr.startsWith("42__") || (bookId >= 200000 && bookId < 430000) || (data.metadata.source === "golden_shamela"));
    dom.ocrBanner.style.display = isGolden ? "block" : "none";
    if (isGolden && !state.includeGolden) {
      state.includeGolden = true;
      dom.chkGolden.checked = true;
    }
    if (isCat43 && !state.includeCat43) {
      state.includeCat43 = true;
      if (dom.chkCat43) dom.chkCat43.checked = true;
      loadCategories();
    }

    // Render TOC
    renderTocTree(state.tocList);

    // Load requested page (loadPageBySeq handles updating browser URL history)
    if (isPageNum && targetVal > 1) {
      await loadPageByPageNum(targetVal, targetPart);
    } else {
      await loadPageBySeq(targetVal || 1);
    }
  } catch (err) {
    console.error("Failed to select book:", err);
    dom.emptyState.style.display = "none";
    dom.pageContent.style.display = "block";
    dom.pageBodyText.dir = "ltr";
    dom.pageBodyText.innerHTML = `<div style="padding:20px;border:1px solid #fca5a5;background:#fef2f2;color:#991b1b;border-radius:10px;"><strong>Network error loading book #${escapeHtml(String(bookId))}</strong><br>${escapeHtml(err.message || String(err))}</div>`;
    showToast("Failed to load book metadata", "error");
  }
}

async function loadPageBySeq(seq) {
  if (!state.activeBookId) return;
  seq = Math.max(1, Math.min(seq, state.totalPages));
  state.currentSeq = seq;

  try {
    const res = await fetch(`/api/book/${state.activeBookId}/page?seq=${seq}`);
    const data = await res.json();
    if (!res.ok || data.error || !data.page) {
      const msg = (data && data.error) || `HTTP ${res.status}`;
      console.warn("Page error:", msg);
      dom.emptyState.style.display = "none";
      dom.pageContent.style.display = "block";
      dom.pageBodyText.dir = "ltr";
      dom.pageBodyText.innerHTML = `<div style="padding:20px;border:1px solid #fca5a5;background:#fef2f2;color:#991b1b;border-radius:10px;"><strong>Failed to load page ${seq}</strong><br>${escapeHtml(msg)}</div>`;
      if (dom.pageFootnotesContainer) dom.pageFootnotesContainer.style.display = "none";
      showToast(`Page Error: ${msg}`, "error");
      return;
    }

    const page = data.page;
    state.currentPageRawText = page.body || "";
    state.currentPageNum = page.page_num || seq;
    state.currentPagePart = page.part || 1;

    // Synchronize URL Hash & Browser History so Back/Forward and session restore work properly
    try {
      const partParam = (page.part && String(page.part).trim() !== "" && String(page.part).trim() !== "الكتاب") ? `&part=${encodeURIComponent(page.part)}` : "";
      const pageParam = page.page_num ? `&page=${encodeURIComponent(page.page_num)}` : `&seq=${seq}`;
      const newHash = `#book=${state.activeBookId}${partParam}${pageParam}`;
      updateHistoryHash(newHash, true);
    } catch (_) {}

    dom.emptyState.style.display = "none";
    dom.pageContent.style.display = "block";

    const dict = I18N[state.lang];
    dom.pagePartIndicator.textContent = `${dict.partPrefix} ${page.part || "1"}`;
    dom.pageNumIndicator.textContent = `${dict.pagePrefix} ${page.page_num || seq}`;
    dom.inputJumpPage.value = seq;
    dom.totalPagesLabel.textContent = data.total_pages;

    renderCurrentPageText();

    // Footnotes
    if (page.footnotes && page.footnotes.trim()) {
      dom.pageFootnotesContainer.style.display = "block";
      dom.pageFootnotesText.textContent = page.footnotes;
    } else {
      dom.pageFootnotesContainer.style.display = "none";
    }

    // Scroll reader to top
    document.getElementById("page-viewport").scrollTop = 0;

    // Highlight active TOC item
    highlightActiveToc(page.page_num || seq);

    // Check if this page already has a cached translation on disk
    checkCachedTranslation();
  } catch (err) {
    console.error("Failed to load page:", err);
  }
}

function prevPage() {
  if (state.isMarkdownMode) {
    if (state.markdownPages && state.markdownPages.length > 1) {
      if (state.markdownPageIndex > 0) {
        renderMarkdownPage(state.markdownPageIndex - 1);
      }
      return;
    }
    const vp = document.getElementById("page-viewport");
    vp.scrollTop = Math.max(0, vp.scrollTop - 400);
    return;
  }
  if (state.currentSeq > 1) {
    loadPageBySeq(state.currentSeq - 1);
  }
}

function nextPage() {
  if (state.isMarkdownMode) {
    if (state.markdownPages && state.markdownPages.length > 1) {
      if (state.markdownPageIndex < state.markdownPages.length - 1) {
        renderMarkdownPage(state.markdownPageIndex + 1);
      }
      return;
    }
    const vp = document.getElementById("page-viewport");
    vp.scrollTop = vp.scrollTop + 400;
    return;
  }
  if (state.currentSeq < state.totalPages) {
    loadPageBySeq(state.currentSeq + 1);
  }
}

/**
 * Clean & Format Page Reading Text for Books
 */
function renderCurrentPageText() {
  state.isPageQuickTranslated = false;
  state.currentPageOriginalHtml = "";
  if (typeof updateQuickTranslateButtonState === "function") {
    updateQuickTranslateButtonState(false);
  }
  if (dom.pageBodyText) {
    dom.pageBodyText.dir = "rtl";
  }

  let text = state.currentPageRawText || "";
  
  if (!state.harakatEnabled) {
    text = text.replace(/[\u064B-\u065F\u0670\u0671]/g, "");
  }

  // 1. Transform raw title spans into section headings
  let processed = text.replace(
    /<span\s+data-type=['"]title['"][^>]*>([\s\S]*?)<\/span>/gi,
    '\n\n<h3 class="page-section-heading">$1</h3>\n\n'
  );

  // 2. Strip stray raw HTML tags
  processed = processed.replace(/<(?!\/?(h3|b|strong|i|em|mark)\b)[^>]+>/gi, "");

  // 3. Format into structured paragraphs
  const blocks = processed.split(/\n{2,}/);
  const formattedBlocks = blocks.map(block => {
    block = block.trim();
    if (!block) return "";
    if (block.startsWith("<h3") && block.endsWith("</h3>")) {
      return block;
    }
    const linesWithBreaks = block.replace(/\n/g, "<br>");
    return `<p class="page-paragraph">${linesWithBreaks}</p>`;
  });

  dom.pageBodyText.innerHTML = formattedBlocks.filter(Boolean).join("\n");
}

// Table of Contents for Books
function renderTocTree(tocItems) {
  dom.tocTree.innerHTML = "";
  if (!tocItems || tocItems.length === 0) {
    dom.tocTree.innerHTML = `<li class="toc-empty">${I18N[state.lang].tocEmpty}</li>`;
    return;
  }

  const prefix = I18N[state.lang].pageBadgePrefix;

  tocItems.forEach((item) => {
    const li = document.createElement("li");
    li.className = "toc-item";
    const targetPage = item.page_num || item.page_id;
    li.dataset.page = targetPage;

    const titleDisplay = state.lang === "en" ? (item.title_text_en || item.title_text) : item.title_text;

    li.innerHTML = `
      <span class="toc-item-text">${escapeHtml(titleDisplay)}</span>
      <span class="toc-item-page">${prefix}${targetPage || ""}</span>
    `;

    li.addEventListener("click", () => {
      if (item.page_num) {
        loadPageByPageNum(item.page_num);
      } else if (item.page_id) {
        loadPageByPageNum(item.page_id);
      }
    });

    dom.tocTree.appendChild(li);
  });
}

function filterTocTree(query) {
  const q = query.toLowerCase();
  document.querySelectorAll(".toc-item").forEach((el) => {
    const text = el.querySelector(".toc-item-text").textContent.toLowerCase();
    el.style.display = text.includes(q) ? "flex" : "none";
  });
}

function highlightActiveToc(pageNum) {
  document.querySelectorAll(".toc-item").forEach((el) => {
    if (el.dataset.page == pageNum) {
      el.classList.add("active");
    } else {
      el.classList.remove("active");
    }
  });
}

async function loadPageByPageNum(pageNum, part = null) {
  if (!state.activeBookId) return;
  try {
    const partQuery = (part !== null && part !== undefined) ? `&part=${part}` : "";
    const res = await fetch(`/api/book/${state.activeBookId}/page?page=${pageNum}${partQuery}`);
    const data = await res.json();
    if (!res.ok || data.error) {
      showToast(`Page Error: ${(data && data.error) || ("HTTP " + res.status)}`, "error");
      return;
    }
    if (data.page && data.current_seq) {
      await loadPageBySeq(data.current_seq);
    }
  } catch (err) {
    console.error("Failed to load page by page_num:", err);
  }
}

// In-Document Search (Books and Markdown)
async function runInBookSearch() {
  const q = dom.bookSearchInput.value.trim();
  if (!q) return;

  // If in Markdown mode, perform live in-document search
  if (state.isMarkdownMode) {
    runMarkdownSearch(q);
    return;
  }

  if (!state.activeBookId) return;

  dom.bookSearchResults.innerHTML = `<div class="toc-empty">${I18N[state.lang].searchingBook}</div>`;

  try {
    const res = await fetch(`/api/book/${state.activeBookId}/search?q=${encodeURIComponent(q)}`);
    const data = await res.json();

    if (!data.matches || data.matches.length === 0) {
      dom.bookSearchResults.innerHTML = `<div class="toc-empty">${I18N[state.lang].noMatches}</div>`;
      return;
    }

    dom.bookSearchResults.innerHTML = "";
    data.matches.forEach((m) => {
      const div = document.createElement("div");
      div.className = "search-result-item";
      const pLabel = state.lang === "ar" ? "ص" : "p.";
      div.innerHTML = `<strong>${pLabel} ${m.page_num || m.sequence_num}:</strong> ${escapeHtml(m.preview)}...`;
      div.addEventListener("click", () => {
        loadPageBySeq(m.sequence_num);
      });
      dom.bookSearchResults.appendChild(div);
    });
  } catch (err) {
    dom.bookSearchResults.innerHTML = `<div class="toc-empty">Error searching</div>`;
  }
}

function runMarkdownSearch(q) {
  const qLower = q.toLowerCase();
  const lines = state.markdownRawText.split("\n");
  const matches = [];

  lines.forEach((line, idx) => {
    if (line.toLowerCase().includes(qLower)) {
      matches.push({
        lineNum: idx + 1,
        text: line.trim()
      });
    }
  });

  if (matches.length === 0) {
    dom.bookSearchResults.innerHTML = `<div class="toc-empty">${I18N[state.lang].noMatches}</div>`;
    return;
  }

  dom.bookSearchResults.innerHTML = "";
  const lPrefix = state.lang === "ar" ? "سطر" : "Line";
  matches.slice(0, 50).forEach((m) => {
    const div = document.createElement("div");
    div.className = "search-result-item";
    div.innerHTML = `<strong>${lPrefix} ${m.lineNum}:</strong> ${escapeHtml(m.text.slice(0, 160))}...`;
    div.addEventListener("click", () => {
      // Find text in page
      if (window.find) {
        window.find(m.text.slice(0, 40));
      }
    });
    dom.bookSearchResults.appendChild(div);
  });
}

// AI Reference Verification
async function runVerifyReference() {
  const ref = dom.verifyInput.value.trim();
  if (!ref) return;

  dom.btnVerify.textContent = "...";

  try {
    const res = await fetch(`/api/verify?ref=${encodeURIComponent(ref)}`);
    const data = await res.json();
    dom.btnVerify.textContent = I18N[state.lang].verifyBtn;

    if (data.found && data.book_id) {
      if (data.book_id >= 430001) {
        if (dom.chkCat43) dom.chkCat43.checked = true;
        state.includeCat43 = true;
      } else if (data.book_id > 199999 || data.book_id === 5) {
        dom.chkGolden.checked = true;
        state.includeGolden = true;
      }
      await selectBook(data.book_id, data.page_num || 1, true, data.part || null);
    } else {
      alert(state.lang === "ar" ? "لم يتم العثور على الكتاب أو الإحالة المحددة." : "Reference or book could not be found.");
    }
  } catch (err) {
    dom.btnVerify.textContent = I18N[state.lang].verifyBtn;
    console.error("Verification failed:", err);
  }
}

// Settings Modal
async function openSettingsModal() {
  dom.modalSettings.style.display = "flex";
  loadUserFolderInfoInSettings();
  loadApiKeysTable();
  loadBackupStats();
  try {
    const res = await fetch("/api/settings");
    const data = await res.json();
    const isCloud = Boolean(data.cloud_mode || window.ShamelaCloudBackup);

    if (dom.inputDbPath) {
      dom.inputDbPath.value = data.db_root || data.db_path || "";
      dom.inputDbPath.readOnly = isCloud;
    }
    if (dom.btnSaveDbPath) dom.btnSaveDbPath.style.display = isCloud ? "none" : "inline-block";
    if (dom.settingsSuggestedPathsGroup) dom.settingsSuggestedPathsGroup.style.display = isCloud ? "none" : "block";
    if (dom.settingsNetworkGroup) dom.settingsNetworkGroup.style.display = isCloud ? "none" : "block";
    if (dom.settingsNetworkDivider) dom.settingsNetworkDivider.style.display = isCloud ? "none" : "block";
    if (dom.inputMdFilePath) dom.inputMdFilePath.style.display = isCloud ? "none" : "";
    if (dom.btnLoadMdPath) dom.btnLoadMdPath.style.display = isCloud ? "none" : "";
    if (dom.btnHfCheck) dom.btnHfCheck.style.display = isCloud ? "inline-flex" : "none";
    
    const count = (data.total_books_indexed || 0).toLocaleString();
    dom.settingsStatusText.textContent = isCloud
      ? `☁️ Cloud Connected: ${count} Books indexed (${data.db_path || "Hugging Face"})`
      : I18N[state.lang].connectedStatus.replace("{count}", count);

    // Populate suggested buttons
    if (dom.suggestedPathsList) {
      dom.suggestedPathsList.innerHTML = "";
      if (!isCloud && data.suggested_paths && data.suggested_paths.length > 0) {
        data.suggested_paths.forEach((p) => {
          const btn = document.createElement("button");
          btn.className = "btn-suggested-path";
          btn.textContent = p;
          btn.addEventListener("click", () => {
            dom.inputDbPath.value = p;
          });
          dom.suggestedPathsList.appendChild(btn);
        });
      }
    }

    if (!isCloud && dom.selectNetworkAccess) {
      dom.selectNetworkAccess.value = data.network_access || "local";
    }
    if (!isCloud && dom.settingsLanUrls) {
      const ips = data.lan_ips || [];
      const port = data.port || 58765;
      if (data.network_access === "lan" && ips.length > 0) {
        dom.settingsLanUrls.innerHTML = ips.map(ip => `📶 Wi-Fi URL: <a href="http://${ip}:${port}" target="_blank" style="color:var(--accent);text-decoration:underline;">http://${ip}:${port}</a>`).join("<br>");
      } else if (ips.length > 0) {
        dom.settingsLanUrls.textContent = `Detected Wi-Fi IP: ${ips[0]} (Switch to Same Wi-Fi / LAN & restart server.py to enable)`;
      } else {
        dom.settingsLanUrls.textContent = "";
      }
    }
  } catch (err) {
    console.error("Failed to load settings:", err);
  }
}

function closeSettingsModal() {
  dom.modalSettings.style.display = "none";
}

async function saveNetworkAccess() {
  if (!dom.selectNetworkAccess) return;
  const mode = dom.selectNetworkAccess.value || "local";
  try {
    const res = await fetch("/api/settings/network", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ network_access: mode })
    });
    const data = await res.json();
    if (data.success) {
      if (dom.settingsNetworkHint) {
        dom.settingsNetworkHint.textContent = "✓ Saved! Please restart server.py (Ctrl+C then python server.py) for the network change to take effect.";
        dom.settingsNetworkHint.style.color = "#28a745";
      }
      if (dom.settingsLanUrls) {
        const ips = data.lan_ips || [];
        const port = data.port || 58765;
        if (mode === "lan" && ips.length > 0) {
          dom.settingsLanUrls.innerHTML = ips.map(ip => `📶 Wi-Fi URL (after restart): <code>http://${ip}:${port}</code>`).join("<br>");
        } else {
          dom.settingsLanUrls.textContent = mode === "local" ? "🔒 Local Only (127.0.0.1) will be active after restart." : "";
        }
      }
      showToast(state.lang === "ar" ? "تم حفظ إعدادات الشبكة! أعد تشغيل server.py لتطبيقها." : "Network setting saved! Restart server.py to apply.", "success");
    } else {
      showToast("Error: " + (data.error || "Failed to save network setting"), "error");
    }
  } catch (err) {
    showToast("Network error saving setting", "error");
  }
}

async function saveDatabasePath() {
  const newPath = dom.inputDbPath.value.trim();
  if (!newPath) return;

  dom.btnSaveDbPath.textContent = "...";
  try {
    const res = await fetch("/api/settings/path", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ db_root: newPath })
    });
    const data = await res.json();
    dom.btnSaveDbPath.textContent = I18N[state.lang].settingsSaveBtn;

    if (data.success) {
      dom.settingsFeedbackHint.textContent = `✓ Connected! ${data.total_books_indexed.toLocaleString()} books indexed.`;
      dom.settingsFeedbackHint.style.color = "#28a745";
      const count = (data.total_books_indexed || 0).toLocaleString();
      dom.settingsStatusText.textContent = I18N[state.lang].connectedStatus.replace("{count}", count);
      // Reload catalog
      loadCategories();
      loadBooks();
      setTimeout(closeSettingsModal, 800);
    } else {
      dom.settingsFeedbackHint.textContent = `✕ Error: ${data.error || "Failed to connect"}`;
      dom.settingsFeedbackHint.style.color = "#dc3545";
    }
  } catch (err) {
    dom.btnSaveDbPath.textContent = I18N[state.lang].settingsSaveBtn;
    dom.settingsFeedbackHint.textContent = "✕ Error connecting to server";
    dom.settingsFeedbackHint.style.color = "#dc3545";
  }
}

// URL Parameter & Deep-Linking Handling (supports Browser Back/Forward + Session Restore)
async function openBookmarkNoteFromUrl(groupName, noteId, noteTitle, targetMdPage = 0) {
  try {
    if (!state.bookmarkData || !state.bookmarkData.groups_data) {
      const res = await fetch("/api/user/bookmarks");
      state.bookmarkData = await res.json();
    }
    const groupsData = (state.bookmarkData && state.bookmarkData.groups_data) ? state.bookmarkData.groups_data : {};
    const grp = groupsData[groupName];
    if (!grp || !Array.isArray(grp.notes)) return;
    let found = null;
    if (noteId) {
      found = grp.notes.find(n => String(n.id) === String(noteId));
    }
    if (!found && noteTitle) {
      found = grp.notes.find(n => n.title === noteTitle);
    }
    if (found) {
      openGroupNoteInReader(found, groupName, targetMdPage);
    }
  } catch (err) {
    console.warn("Could not restore bookmark note from URL:", err);
  }
}

async function handleUrlParams() {
  const hash = window.location.hash.substring(1);
  const search = window.location.search.substring(1);
  if (!hash && !search) return;

  const params = new URLSearchParams(hash || search);
  const targetMdPage = Math.max(0, (parseInt(params.get("mdpage") || "1", 10) || 1) - 1);

  state.historyNavDepth++;
  try {
    // 0A. Bookmark Research Note: #note=GroupName&id=note_xxx
    const noteGroup = params.get("note");
    if (noteGroup !== null) {
      const noteId = params.get("id") || "";
      const noteTitle = params.get("title") || "";
      if (state.isMarkdownMode && state.markdownSourceMeta && state.markdownSourceMeta.kind === "note" &&
          state.markdownSourceMeta.groupName === noteGroup &&
          ((noteId && state.markdownSourceMeta.noteId === noteId) || (!noteId && state.markdownSourceMeta.title === noteTitle))) {
        if (state.markdownPages && state.markdownPages.length > 1 && state.markdownPageIndex !== targetMdPage) {
          renderMarkdownPage(targetMdPage);
        }
        return;
      }
      await openBookmarkNoteFromUrl(noteGroup, noteId, noteTitle, targetMdPage);
      return;
    }

    // 0B. Markdown parameter: #md=path/to/file.md or ?md=path/to/file.md
    const mdParam = params.get("md") || params.get("markdown");
    if (mdParam) {
      if (state.isMarkdownMode && state.markdownSourceMeta && state.markdownSourceMeta.kind === "path" &&
          state.markdownSourceMeta.path === mdParam) {
        if (state.markdownPages && state.markdownPages.length > 1 && state.markdownPageIndex !== targetMdPage) {
          renderMarkdownPage(targetMdPage);
        }
        return;
      }
      await loadMarkdownByPath(mdParam, targetMdPage);
      return;
    }

    // 0C. Local Drag-and-Drop / Browse Markdown cached in localStorage: #mdlocal=filename.md
    const mdLocal = params.get("mdlocal");
    if (mdLocal) {
      if (state.isMarkdownMode && state.markdownSourceMeta && state.markdownSourceMeta.kind === "local" &&
          state.markdownSourceMeta.filename === mdLocal) {
        if (state.markdownPages && state.markdownPages.length > 1 && state.markdownPageIndex !== targetMdPage) {
          renderMarkdownPage(targetMdPage);
        }
        return;
      }
      try {
        const cachedContent = localStorage.getItem("shamela_md_cache_" + mdLocal);
        if (cachedContent !== null) {
          state.markdownSourceMeta = { kind: "local", filename: mdLocal };
          displayMarkdownContent(mdLocal, cachedContent, null, targetMdPage);
        }
      } catch (_) {}
      return;
    }

    // 1. Compact token hash support: #1003:2:81 (id:part:page) or #1003:81 (id:page) or #1003
    const compactMatchWithPart = (hash || "").match(/^(\d+)[:/p\-]+(\d+)[:/p\-]+(\d+)$/i);
    if (compactMatchWithPart) {
      const bkid = parseInt(compactMatchWithPart[1]);
      const part = parseInt(compactMatchWithPart[2]);
      const page = parseInt(compactMatchWithPart[3]);
      if (!state.isMarkdownMode && state.activeBookId === bkid) {
        await loadPageByPageNum(page, part);
      } else {
        await selectBook(bkid, page, true, part);
      }
      return;
    }

    const compactMatch = (hash || "").match(/^(\d+)(?:[:/p\-]+(\d+))?$/i);
    if (compactMatch) {
      const bkid = parseInt(compactMatch[1]);
      const page = compactMatch[2] ? parseInt(compactMatch[2]) : 1;
      if (!state.isMarkdownMode && state.activeBookId === bkid) {
        if (compactMatch[2]) await loadPageByPageNum(page, null);
        else await loadPageBySeq(1);
      } else {
        await selectBook(bkid, page, Boolean(compactMatch[2]));
      }
      return;
    }

    // 2. Query / Key-Value Hash: #book=1003&page=81 or #book=1458&part=9&page=145
    const bkid = params.get("book") || params.get("bkid");
    const page = params.get("page") || params.get("p");
    const seq = params.get("seq") || params.get("s");
    const part = params.get("part") || params.get("vol") || params.get("v");

    if (bkid && !isNaN(parseInt(bkid))) {
      const bkidNum = parseInt(bkid);
      const partNum = part && !isNaN(parseInt(part)) ? parseInt(part) : null;
      const sameBook = !state.isMarkdownMode && state.activeBookId === bkidNum;
      if (seq && !isNaN(parseInt(seq))) {
        if (sameBook) await loadPageBySeq(parseInt(seq));
        else await selectBook(bkidNum, parseInt(seq), false, partNum);
      } else if (page && !isNaN(parseInt(page))) {
        if (sameBook) await loadPageByPageNum(parseInt(page), partNum);
        else await selectBook(bkidNum, parseInt(page), true, partNum);
      } else {
        if (sameBook) await loadPageBySeq(1);
        else await selectBook(bkidNum, 1, false, partNum);
      }
    }
  } finally {
    state.historyNavDepth--;
  }
}

function escapeHtml(str) {
  if (!str) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

/* ========================================================
   Toast Notification System
   ======================================================== */
function showToast(message, type = "info") {
  let container = document.getElementById("toast-container");
  if (!container) {
    container = document.createElement("div");
    container.id = "toast-container";
    container.className = "toast-container";
    document.body.appendChild(container);
  }

  const toast = document.createElement("div");
  toast.className = `toast-item toast-${type}`;
  let icon = "ℹ️";
  if (type === "success") icon = "✓";
  if (type === "warning") icon = "⚠️";
  if (type === "error") icon = "✕";

  toast.innerHTML = `<span>${icon}</span> <span>${escapeHtml(message)}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    if (toast.parentNode) toast.parentNode.removeChild(toast);
  }, 3000);
}

/* ========================================================
   Bookmarks System (Storage in user/bookmarks.json)
   ======================================================== */
/* ========================================================
   Bookmarks & Research Groups Workspace (Level 1 & Level 2)
   ======================================================== */
function cleanSnippetText(text) {
  if (!text) return "";
  return String(text).replace(/<[^>]*>/g, " ").replace(/[\r\n\t]+/g, " ").replace(/\s+/g, " ").trim();
}

async function loadBookmarks() {
  try {
    const res = await fetch("/api/user/bookmarks");
    if (!res.ok) return;
    const data = await res.json();
    state.bookmarkData = data;
    state.savedBookmarks = (data.bookmarks || []).map(b => {
      if (b.snippet) b.snippet = cleanSnippetText(b.snippet);
      return b;
    });
    state.bookmarkGroups = data.groups || ["Default / عام", "Aqidah / العقيدة", "Fiqh / الفقه", "Hadith / الحديث"];

    const count = state.savedBookmarks.length;
    if (dom.bookmarkCountBadge) {
      dom.bookmarkCountBadge.textContent = count;
      dom.bookmarkCountBadge.style.display = count > 0 ? "inline-block" : "none";
    }
    if (dom.modalGroupsCountBadge) {
      const gCount = state.bookmarkGroups.length;
      dom.modalGroupsCountBadge.textContent = state.lang === "ar" ? `${gCount} مجموعات` : `${gCount} groups`;
    }
  } catch (err) {
    console.error("Failed to load bookmarks:", err);
  }
}

function openAddBookmarkPopover() {
  // Always populate Bookmark Groups dropdown
  dom.bmSelectGroup.innerHTML = "";
  const groups = (state.bookmarkGroups && state.bookmarkGroups.length)
    ? state.bookmarkGroups
    : ["Default / عام", "Aqidah / العقيدة", "Fiqh / الفقه", "Hadith / الحديث"];
  groups.forEach((g) => {
    const opt = document.createElement("option");
    opt.value = g;
    opt.textContent = g;
    dom.bmSelectGroup.appendChild(opt);
  });

  if (state.isMarkdownMode) {
    const title = state.markdownFilename || (state.lang === "ar" ? "مستند ماركداون" : "Markdown Document");
    dom.bmInputTitle.value = title;
    dom.bmPreviewMeta.textContent = state.lang === "ar"
      ? `ملاحظة بحثية / ماركداون · ${title}`
      : `Research Note / Markdown · ${title}`;
    dom.bmPreviewText.textContent = (state.markdownRawText || "").substring(0, 160).trim() + "...";
  } else {
    if (!state.activeBookId || !state.activeBookMeta) {
      showToast(state.lang === "ar" ? "اختر كتاباً أولاً لحفظ علامة مرجعية" : "Please select a book first", "warning");
      return;
    }
    const bookTitle = (state.lang === "en" && state.activeBookMeta.book_name_en) 
      ? state.activeBookMeta.book_name_en 
      : (state.activeBookMeta.book_name || state.activeBookMeta.name || "كتاب");
    const pageNum = state.currentPageNum || state.currentSeq;
    const partNum = state.currentPagePart || 1;

    const defaultTitle = state.lang === "ar" 
      ? `${bookTitle} - ص ${pageNum}` 
      : `${bookTitle} - p. ${pageNum}`;
    dom.bmInputTitle.value = defaultTitle;

    const cleanSnippet = cleanSnippetText(state.currentPageRawText || "");
    dom.bmPreviewMeta.textContent = state.lang === "ar"
      ? `${bookTitle} · ج ${partNum} · ص ${pageNum}`
      : `${bookTitle} · Vol. ${partNum} · Page ${pageNum}`;
    dom.bmPreviewText.textContent = cleanSnippet ? (cleanSnippet.substring(0, 150) + "...") : "(الصفحة فارغة / Empty)";
  }

  dom.bmInputNewGroup.value = "";
  dom.bmInputNote.value = "";
  dom.popoverAddBookmark.style.display = "flex";
  dom.bmInputTitle.focus();
  dom.bmInputTitle.select();
}

function closeAddBookmarkPopover() {
  dom.popoverAddBookmark.style.display = "none";
}

function addGroupInline() {
  const newGroupName = dom.bmInputNewGroup.value.trim();
  if (!newGroupName) return;
  if (!state.bookmarkGroups.includes(newGroupName)) {
    state.bookmarkGroups.push(newGroupName);
  }
  const opt = document.createElement("option");
  opt.value = newGroupName;
  opt.textContent = newGroupName;
  dom.bmSelectGroup.appendChild(opt);
  dom.bmSelectGroup.value = newGroupName;
  dom.bmInputNewGroup.value = "";
}

async function saveBookmarkConfirm() {
  const title = dom.bmInputTitle.value.trim() || (state.lang === "ar" ? "علامة مرجعية" : "Bookmark");
  const group = dom.bmSelectGroup.value || "Default / عام";
  const note = dom.bmInputNote.value.trim();

  // When viewing a Markdown document or Research Note in Home:
  // Add it into the selected Bookmark Group's Research Notes (blocking duplicates in the same group!)
  if (state.isMarkdownMode) {
    const rawContent = state.markdownRawText || "";
    const meta = state.activeMarkdownNoteMeta || {};
    const ftype = meta.type || "markdown";
    const sourceNoteId = meta.noteId || "";

    // Client-side duplicate check for the target group
    const groupsData = (state.bookmarkData && state.bookmarkData.groups_data) ? state.bookmarkData.groups_data : {};
    const existingNotes = (groupsData[group] && groupsData[group].notes) ? groupsData[group].notes : [];
    const isDup = existingNotes.some(n =>
      (sourceNoteId && (n.id === sourceNoteId || n.source_note_id === sourceNoteId)) ||
      ((n.title || "").trim() === title && (n.content || "").trim() === rawContent.trim())
    );
    if (isDup) {
      showToast(state.lang === "ar"
        ? `هذه الملاحظة موجودة بالفعل في مجموعة "${group}"!`
        : `Already exists in Research Notes of "${group}"!`, "warning");
      return;
    }

    const finalContent = note ? `> **Note:** ${note}\n\n${rawContent}` : rawContent;
    try {
      const res = await fetch("/api/user/groups/notes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          group: group,
          title: title,
          type: ftype,
          content: finalContent,
          source_note_id: sourceNoteId,
          check_duplicate: true
        })
      });
      const data = await res.json();
      if (res.status === 409 || data.already_exists) {
        showToast(state.lang === "ar"
          ? `هذه الملاحظة موجودة بالفعل في مجموعة "${group}"!`
          : `Already exists in Research Notes of "${group}"!`, "warning");
        return;
      }
      if (data.success) {
        closeAddBookmarkPopover();
        await loadBookmarks();
        showToast(state.lang === "ar"
          ? `تمت إضافة الملاحظة البحثية إلى "${group}" بنجاح!`
          : `Added as Research Note to "${group}"!`, "success");
      } else {
        showToast("Error saving research note: " + (data.error || "unknown"), "error");
      }
    } catch (err) {
      showToast("Network error saving research note", "error");
    }
    return;
  }

  if (!state.activeBookId) return;
  const cleanSnippet = cleanSnippetText((state.currentPageRawText || "").substring(0, 200));
  const payload = {
    bkid: state.activeBookId,
    book_name: state.activeBookMeta ? (state.activeBookMeta.book_name || state.activeBookMeta.name) : "",
    book_name_en: state.activeBookMeta ? (state.activeBookMeta.book_name_en || "") : "",
    seq: state.currentSeq,
    page_num: state.currentPageNum || state.currentSeq,
    part: state.currentPagePart || 1,
    title: title,
    group: group,
    note: note,
    snippet: cleanSnippet
  };

  try {
    const res = await fetch("/api/user/bookmarks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    const data = await res.json();
    if (data.success) {
      closeAddBookmarkPopover();
      await loadBookmarks();
      const dict = I18N[state.lang];
      showToast(dict.bookmarkSavedSuccess || "Bookmark saved!", "success");
    } else {
      showToast("Error saving bookmark: " + (data.error || "unknown"), "error");
    }
  } catch (err) {
    showToast("Network error saving bookmark", "error");
  }
}

/* Level 1: Open Bookmarks Modal (Always Starts at Groups View) */
async function openBookmarksModal() {
  await loadBookmarks();
  state.currentGroupLevel = "groups";
  state.activeGroupId = null;
  state.groupsSearchQuery = "";
  if (dom.bmGroupsSearchInput) dom.bmGroupsSearchInput.value = "";

  if (dom.bmViewGroupsList) dom.bmViewGroupsList.style.display = "flex";
  if (dom.bmViewGroupDetail) dom.bmViewGroupDetail.style.display = "none";

  renderGroupsView();
  dom.modalBookmarks.style.display = "flex";
}

function closeBookmarksModal() {
  dom.modalBookmarks.style.display = "none";
  state.editingBookmarkId = null;
  state.editingNoteId = null;
}

/* Render Level 1: Groups Grid */
function renderGroupsView() {
  if (!dom.bmGroupsGrid) return;
  dom.bmGroupsGrid.innerHTML = "";

  const query = (state.groupsSearchQuery || "").toLowerCase().trim();
  const groups = state.bookmarkGroups || [];
  const groupsData = (state.bookmarkData && state.bookmarkData.groups_data) ? state.bookmarkData.groups_data : {};

  const filtered = groups.filter(g => !query || g.toLowerCase().includes(query));

  if (dom.modalGroupsCountBadge) {
    dom.modalGroupsCountBadge.textContent = state.lang === "ar" ? `${groups.length} مجموعات` : `${groups.length} groups`;
  }

  if (filtered.length === 0) {
    dom.bmGroupsGrid.innerHTML = `
      <div class="bm-empty-state" style="grid-column: 1 / -1; padding: 40px 20px;">
        <div class="bm-empty-icon">📁</div>
        <p>${state.lang === 'ar' ? 'لا توجد مجموعات تطابق البحث.' : 'No groups match your search.'}</p>
      </div>
    `;
    return;
  }

  let draggedGroup = null;

  filtered.forEach((grpName, idx) => {
    const card = document.createElement("div");
    card.className = "group-folder-card";
    card.setAttribute("data-group", grpName);
    if (!query) {
      card.draggable = true;
    }

    const grpInfo = groupsData[grpName] || { notes: [], photos: [], created_at: "" };
    const pageCount = state.savedBookmarks.filter(b => b.group === grpName).length;
    const notesCount = (grpInfo.notes || []).length;
    const photosCount = (grpInfo.photos || []).length;
    const isDefault = (grpName === "Default / عام");
    const dateFormatted = grpInfo.created_at ? grpInfo.created_at.split(" ")[0] : "";
    const globalIdx = groups.indexOf(grpName);

    card.innerHTML = `
      <div class="group-card-toolbar" onclick="event.stopPropagation();">
        <span class="group-drag-grip" title="Drag to reorder / اسحب لترتيب المجلد">⋮⋮</span>
        <div class="group-card-actions">
          ${!query && globalIdx > 0 ? `<button class="btn-group-action move-up-group-btn" title="Move Up / تحريك للأعلى" data-group="${escapeHtml(grpName)}">⬆️</button>` : ''}
          ${!query && globalIdx < groups.length - 1 ? `<button class="btn-group-action move-down-group-btn" title="Move Down / تحريك للأسفل" data-group="${escapeHtml(grpName)}">⬇️</button>` : ''}
          <button class="btn-group-action export-group-btn" title="Export as ZIP / تصدير الأرشيف ZIP" data-group="${escapeHtml(grpName)}">📦</button>
          <button class="btn-group-action edit-group-btn" title="Rename / تعديل الاسم" data-group="${escapeHtml(grpName)}">✏️</button>
          ${!isDefault ? `<button class="btn-group-action delete-action delete-group-btn" title="Delete / حذف" data-group="${escapeHtml(grpName)}">🗑️</button>` : ''}
        </div>
      </div>

      <div class="group-card-header">
        <div class="group-card-title-wrap">
          <span class="group-card-folder-icon">📁</span>
          <h4 class="group-card-title" dir="auto">${escapeHtml(grpName)}</h4>
        </div>
      </div>

      <div class="group-card-badges">
        <span class="group-card-badge badge-pages">🔖 ${pageCount} ${state.lang === 'ar' ? 'صفحة' : 'Pages'}</span>
        <span class="group-card-badge badge-notes">📝 ${notesCount} ${state.lang === 'ar' ? 'ملاحظة' : 'Notes'}</span>
        <span class="group-card-badge badge-photos">🖼️ ${photosCount} ${state.lang === 'ar' ? 'صورة' : 'Photos'}</span>
      </div>

      <div class="group-card-footer">
        <span>${dateFormatted ? `${state.lang === 'ar' ? 'أُنشئ:' : 'Created:'} ${dateFormatted}` : ''}</span>
        <span style="font-weight: 600; color: #2e7d32;">${state.lang === 'ar' ? 'فتح المجلد ←' : 'Open Folder →'}</span>
      </div>
    `;

    // Drag & Drop reordering (UI order only; export timelines remain chronological)
    if (!query) {
      card.addEventListener("dragstart", (e) => {
        state.isDraggingInternal = true;
        draggedGroup = grpName;
        card.classList.add("dragging");
        if (dom.dragDropOverlay) dom.dragDropOverlay.style.display = "none";
        if (e.dataTransfer) {
          e.dataTransfer.effectAllowed = "move";
          e.dataTransfer.setData("text/plain", grpName);
        }
      });
      card.addEventListener("dragend", () => {
        state.isDraggingInternal = false;
        card.classList.remove("dragging");
        dom.bmGroupsGrid.querySelectorAll(".group-folder-card").forEach(el => el.classList.remove("drag-over"));
        draggedGroup = null;
      });
      card.addEventListener("dragover", (e) => {
        if (!state.isDraggingInternal && !draggedGroup) return;
        e.preventDefault();
        e.stopPropagation();
        if (draggedGroup && draggedGroup !== grpName) {
          card.classList.add("drag-over");
        }
      });
      card.addEventListener("dragleave", () => {
        card.classList.remove("drag-over");
      });
      card.addEventListener("drop", async (e) => {
        if (!state.isDraggingInternal && !draggedGroup) return;
        e.preventDefault();
        e.stopPropagation();
        state.isDraggingInternal = false;
        card.classList.remove("drag-over");
        const src = draggedGroup || (e.dataTransfer ? e.dataTransfer.getData("text/plain") : "");
        if (!src || src === grpName) return;
        const fromIdx = state.bookmarkGroups.indexOf(src);
        const toIdx = state.bookmarkGroups.indexOf(grpName);
        if (fromIdx === -1 || toIdx === -1) return;
        const updated = [...state.bookmarkGroups];
        const [moved] = updated.splice(fromIdx, 1);
        updated.splice(toIdx, 0, moved);
        await persistGroupOrder(updated);
      });
    }

    // Move Up / Move Down buttons
    const upBtn = card.querySelector(".move-up-group-btn");
    if (upBtn) {
      upBtn.addEventListener("click", async (e) => {
        e.stopPropagation();
        await moveGroupOrder(grpName, -1);
      });
    }
    const downBtn = card.querySelector(".move-down-group-btn");
    if (downBtn) {
      downBtn.addEventListener("click", async (e) => {
        e.stopPropagation();
        await moveGroupOrder(grpName, 1);
      });
    }

    // Click card opens Level 2 (Group Detail)
    card.addEventListener("click", () => {
      openGroupDetail(grpName);
    });

    // Export ZIP button
    const exportBtn = card.querySelector(".export-group-btn");
    if (exportBtn) {
      exportBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        openZipExportModal(grpName);
      });
    }

    // Rename button
    const renameBtn = card.querySelector(".edit-group-btn");
    if (renameBtn) {
      renameBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        renameGroupPrompt(grpName);
      });
    }

    // Delete button
    const deleteBtn = card.querySelector(".delete-group-btn");
    if (deleteBtn) {
      deleteBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        deleteGroupPrompt(grpName);
      });
    }

    dom.bmGroupsGrid.appendChild(card);
  });
}

async function moveGroupOrder(grpName, delta) {
  const groups = [...(state.bookmarkGroups || [])];
  const idx = groups.indexOf(grpName);
  const newIdx = idx + delta;
  if (idx === -1 || newIdx < 0 || newIdx >= groups.length) return;
  const [item] = groups.splice(idx, 1);
  groups.splice(newIdx, 0, item);
  await persistGroupOrder(groups);
}

async function persistGroupOrder(newGroupsOrder) {
  state.bookmarkGroups = newGroupsOrder;
  if (state.bookmarkData) state.bookmarkData.groups = newGroupsOrder;
  renderGroupsView();
  try {
    const res = await fetch("/api/user/groups/reorder", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ groups: newGroupsOrder })
    });
    const data = await res.json();
    if (!data.success) {
      showToast("Failed to save group order", "error");
    }
  } catch (err) {
    showToast("Network error saving group order", "error");
  }
}

/* Level 2: Group Dossier Detail View */
function openGroupDetail(groupName) {
  state.currentGroupLevel = "detail";
  state.activeGroupId = groupName;
  state.activeGroupTab = "bookmarks";
  state.editingNoteId = null;
  state.bmSearchQuery = "";
  if (dom.bmPagesSearchInput) dom.bmPagesSearchInput.value = "";

  if (dom.bmViewGroupsList) dom.bmViewGroupsList.style.display = "none";
  if (dom.bmViewGroupDetail) dom.bmViewGroupDetail.style.display = "flex";

  if (dom.bmActiveGroupName) dom.bmActiveGroupName.textContent = groupName;

  switchGroupSubtab("bookmarks");
  renderGroupDetail();
}

function switchGroupSubtab(tab) {
  state.activeGroupTab = tab;
  // Update subtab buttons
  const subtabs = dom.bmDetailSubtabs.querySelectorAll(".bm-subtab");
  subtabs.forEach(btn => {
    btn.classList.toggle("active", btn.getAttribute("data-tab") === tab);
  });

  // Switch Panes
  if (dom.bmPanePages) dom.bmPanePages.style.display = (tab === "bookmarks") ? "flex" : "none";
  if (dom.bmPaneNotes) dom.bmPaneNotes.style.display = (tab === "notes") ? "flex" : "none";
  if (dom.bmPanePhotos) dom.bmPanePhotos.style.display = (tab === "photos") ? "flex" : "none";

  renderGroupDetail();
}

function renderGroupDetail() {
  if (!state.activeGroupId) return;
  const grpName = state.activeGroupId;
  const groupsData = (state.bookmarkData && state.bookmarkData.groups_data) ? state.bookmarkData.groups_data : {};
  const grpInfo = groupsData[grpName] || { notes: [], photos: [], created_at: "" };

  const pageCount = state.savedBookmarks.filter(b => b.group === grpName).length;
  const notesCount = (grpInfo.notes || []).length;
  const photosCount = (grpInfo.photos || []).length;

  if (dom.badgeTabPages) dom.badgeTabPages.textContent = pageCount;
  if (dom.badgeTabNotes) dom.badgeTabNotes.textContent = notesCount;
  if (dom.badgeTabPhotos) dom.badgeTabPhotos.textContent = photosCount;

  if (state.activeGroupTab === "bookmarks") {
    renderGroupBookmarksPane();
  } else if (state.activeGroupTab === "notes") {
    renderGroupNotesPane();
  } else if (state.activeGroupTab === "photos") {
    renderGroupPhotosPane();
  }
}

/* 1. Bookmarked Pages Pane inside Group */
function renderGroupBookmarksPane() {
  if (!dom.bmCardsList) return;
  dom.bmCardsList.innerHTML = "";

  const grpName = state.activeGroupId;
  let filtered = state.savedBookmarks.filter(b => b.group === grpName);

  const query = (state.bmSearchQuery || "").toLowerCase().trim();
  if (query) {
    filtered = filtered.filter(b => 
      (b.title && b.title.toLowerCase().includes(query)) ||
      (b.book_name && b.book_name.toLowerCase().includes(query)) ||
      (b.book_name_en && b.book_name_en.toLowerCase().includes(query)) ||
      (b.note && b.note.toLowerCase().includes(query)) ||
      (b.snippet && b.snippet.toLowerCase().includes(query))
    );
  }

  if (filtered.length === 0) {
    dom.bmCardsList.innerHTML = `
      <div class="bm-empty-state">
        <div class="bm-empty-icon">🔖</div>
        <p>${state.lang === 'ar' ? 'لا توجد صفحات محفوظة في هذه المجموعة بعد. يمكنك حفظ أي صفحة عبر زر العلامة البرتقالي في شريط الأدوات.' : 'No bookmarked pages in this group yet.'}</p>
      </div>
    `;
    return;
  }

  filtered.forEach((bm) => {
    const card = document.createElement("div");
    card.className = "bm-card";
    card.setAttribute("data-id", bm.id);

    const isEditing = state.editingBookmarkId === bm.id;
    const bookTitleDisplay = (state.lang === "en" && bm.book_name_en) ? bm.book_name_en : (bm.book_name || `Book #${bm.bkid}`);
    const dateFormatted = bm.created_at ? bm.created_at.split("T")[0] : "";
    const cleanSnippet = cleanSnippetText(bm.snippet);

    card.innerHTML = `
      <div class="bm-card-header">
        <div class="bm-card-title-wrap">
          ${isEditing ? `
            <div class="bm-inline-edit-box">
              <input type="text" class="bm-inline-input" id="bm-inline-input-${bm.id}" value="${escapeHtml(bm.title)}">
              <button class="bm-btn-save-inline" data-id="${bm.id}" title="Save / حفظ">✓</button>
              <button class="bm-btn-cancel-inline" data-id="${bm.id}" title="Cancel / إلغاء">✕</button>
            </div>
          ` : `
            <h4 class="bm-card-title">${escapeHtml(bm.title)}</h4>
            <span class="bm-group-pill">${escapeHtml(bm.group || "Default")}</span>
          `}
        </div>
        <span class="bm-card-date">${dateFormatted}</span>
      </div>

      <div class="bm-card-meta">
        <span class="bm-meta-book">📖 ${escapeHtml(bookTitleDisplay)}</span>
        <span class="bm-meta-loc">${state.lang === 'ar' ? `جـ ${bm.part || 1} · ص ${bm.page_num || bm.seq}` : `Vol. ${bm.part || 1} · p. ${bm.page_num || bm.seq}`}</span>
      </div>

      ${cleanSnippet ? `<div class="bm-card-snippet">"${escapeHtml(cleanSnippet)}"</div>` : ""}

      ${bm.note ? `
        <div class="bm-card-note">
          <span class="bm-note-icon">📝</span>
          <span class="bm-note-text">${escapeHtml(bm.note)}</span>
        </div>
      ` : ""}

      <div class="bm-card-actions">
        <button class="bm-btn-action bm-btn-jump" data-bkid="${bm.bkid}" data-seq="${bm.seq}" data-page="${bm.page_num}" data-part="${bm.part || 1}">
          🚀 ${state.lang === 'ar' ? 'انتقال للصفحة' : 'Go to Page'}
        </button>
        ${!isEditing ? `
          <button class="bm-btn-action bm-btn-rename" data-id="${bm.id}">
            ✏️ ${state.lang === 'ar' ? 'تعديل الاسم' : 'Rename'}
          </button>
        ` : ''}
        <button class="bm-btn-action bm-btn-delete" data-id="${bm.id}">
          🗑️ ${state.lang === 'ar' ? 'حذف' : 'Delete'}
        </button>
      </div>
    `;

    // Jump button
    const jumpBtn = card.querySelector(".bm-btn-jump");
    jumpBtn.addEventListener("click", () => {
      const bkid = parseInt(jumpBtn.getAttribute("data-bkid"));
      const seq = parseInt(jumpBtn.getAttribute("data-seq"));
      const page = parseInt(jumpBtn.getAttribute("data-page"));
      const part = parseInt(jumpBtn.getAttribute("data-part"));
      closeBookmarksModal();
      if (bkid > 0) {
        selectBook(bkid, page || seq, true, part);
      }
    });

    // Rename button
    const renameBtn = card.querySelector(".bm-btn-rename");
    if (renameBtn) {
      renameBtn.addEventListener("click", () => {
        state.editingBookmarkId = bm.id;
        renderGroupBookmarksPane();
        const input = document.getElementById(`bm-inline-input-${bm.id}`);
        if (input) {
          input.focus();
          input.select();
        }
      });
    }

    // Inline Save
    const saveInlineBtn = card.querySelector(".bm-btn-save-inline");
    if (saveInlineBtn) {
      saveInlineBtn.addEventListener("click", async () => {
        const input = document.getElementById(`bm-inline-input-${bm.id}`);
        const newTitle = input ? input.value.trim() : "";
        if (newTitle) {
          await renameBookmark(bm.id, newTitle);
        } else {
          state.editingBookmarkId = null;
          renderGroupBookmarksPane();
        }
      });
    }

    // Inline Cancel
    const cancelInlineBtn = card.querySelector(".bm-btn-cancel-inline");
    if (cancelInlineBtn) {
      cancelInlineBtn.addEventListener("click", () => {
        state.editingBookmarkId = null;
        renderGroupBookmarksPane();
      });
    }

    // Delete
    const deleteBtn = card.querySelector(".bm-btn-delete");
    deleteBtn.addEventListener("click", async () => {
      const dict = I18N[state.lang];
      if (confirm(dict.confirmDeleteBookmark || "Are you sure you want to delete this bookmark?")) {
        await deleteBookmark(bm.id);
      }
    });

    dom.bmCardsList.appendChild(card);
  });
}

async function renameBookmark(id, newTitle) {
  try {
    const res = await fetch("/api/user/bookmarks", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: id, title: newTitle })
    });
    const data = await res.json();
    if (data.success) {
      state.editingBookmarkId = null;
      await loadBookmarks();
      renderGroupBookmarksPane();
      showToast(state.lang === "ar" ? "تم تعديل اسم العلامة بنجاح" : "Renamed successfully", "success");
    } else {
      showToast("Error renaming: " + (data.error || "unknown"), "error");
    }
  } catch (err) {
    showToast("Network error", "error");
  }
}

async function deleteBookmark(id) {
  try {
    const res = await fetch(`/api/user/bookmarks?id=${encodeURIComponent(id)}`, {
      method: "DELETE"
    });
    const data = await res.json();
    if (data.success) {
      await loadBookmarks();
      renderGroupDetail();
      showToast(state.lang === "ar" ? "تم حذف العلامة" : "Deleted successfully", "info");
    } else {
      showToast("Error deleting: " + (data.error || "unknown"), "error");
    }
  } catch (err) {
    showToast("Network error", "error");
  }
}

/* 2. Personal Notes Pane inside Group */
function renderGroupNotesPane() {
  if (!dom.bmNotesGrid) return;
  dom.bmNotesGrid.innerHTML = "";

  const grpName = state.activeGroupId;
  const groupsData = (state.bookmarkData && state.bookmarkData.groups_data) ? state.bookmarkData.groups_data : {};
  const grpInfo = groupsData[grpName] || { notes: [], photos: [] };
  const notes = grpInfo.notes || [];

  if (notes.length === 0) {
    dom.bmNotesGrid.innerHTML = `
      <div class="bm-empty-state" style="grid-column: 1 / -1; padding: 40px 20px;">
        <div class="bm-empty-icon">📝</div>
        <p>${state.lang === 'ar' ? 'لا توجد ملاحظات بحثية في هذه المجموعة بعد. اضغط على (+ ملاحظة جديدة) لإضافة مسودة ماركداون أو نص عادي.' : 'No notes in this group yet. Click (+ New Note) to write a research note.'}</p>
      </div>
    `;
    return;
  }

  notes.forEach(n => {
    const card = document.createElement("div");
    card.className = "group-note-card";
    const isMd = (n.type === "markdown");
    const snippet = (n.content || "").replace(/#+|\*+|`+/g, "").trim().substring(0, 140);
    const dateFormatted = n.updated_at || n.created_at || "";

    card.innerHTML = `
      <div class="group-note-card-top">
        <h4 class="group-note-title">${escapeHtml(n.title)}</h4>
        <span class="note-format-pill ${isMd ? 'md' : 'txt'}">${isMd ? 'Markdown' : 'Text'}</span>
      </div>
      <div class="group-note-snippet">${escapeHtml(snippet || "(ملاحظة فارغة)")}</div>
      <div class="group-note-footer">
        <span>${dateFormatted ? `${dateFormatted.split(" ")[0]}` : ''}</span>
        <div class="group-card-actions" onclick="event.stopPropagation();">
          <button class="btn-group-action read-note-btn" title="Open in Main Reader / عرض الملاحظة في القارئ الرئيسي">📖</button>
          <button class="btn-group-action edit-note-btn" title="Edit / تحرير">✏️</button>
          <button class="btn-group-action delete-action delete-note-btn" title="Delete / حذف">🗑️</button>
        </div>
      </div>
    `;

    // Clicking card opens the note cleanly in the Main Home Reader
    card.addEventListener("click", () => {
      openGroupNoteInReader(n, grpName);
    });

    const readBtn = card.querySelector(".read-note-btn");
    if (readBtn) {
      readBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        openGroupNoteInReader(n, grpName);
      });
    }

    const editBtn = card.querySelector(".edit-note-btn");
    if (editBtn) {
      editBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        openGroupNoteEditor(n);
      });
    }

    const deleteBtn = card.querySelector(".delete-note-btn");
    if (deleteBtn) {
      deleteBtn.addEventListener("click", async (e) => {
        e.stopPropagation();
        if (confirm(state.lang === "ar" ? "هل أنت متأكد من حذف هذه الملاحظة؟" : "Are you sure you want to delete this note?")) {
          await deleteGroupNote(n.id);
        }
      });
    }

    dom.bmNotesGrid.appendChild(card);
  });
}

function createGroupNote(type = "markdown") {
  state.editingNoteId = null;
  if (dom.groupNoteTitleInput) dom.groupNoteTitleInput.value = "";
  if (dom.groupNoteFormatSelect) dom.groupNoteFormatSelect.value = type;
  if (dom.groupNoteTypeBadge) dom.groupNoteTypeBadge.textContent = type === "markdown" ? "MD" : "TXT";
  if (dom.groupNoteTimestamp) dom.groupNoteTimestamp.textContent = "";
  if (dom.groupNoteTextarea) dom.groupNoteTextarea.value = "";
  if (dom.groupNotePreviewPane) dom.groupNotePreviewPane.innerHTML = "";

  const subtabs = document.getElementById("group-note-subtabs");
  if (subtabs) subtabs.style.display = (type === "markdown") ? "flex" : "none";
  if (dom.btnGroupNoteTabEdit) dom.btnGroupNoteTabEdit.classList.add("active");
  if (dom.btnGroupNoteTabPreview) dom.btnGroupNoteTabPreview.classList.remove("active");
  if (dom.groupNoteTextarea) dom.groupNoteTextarea.style.display = "block";
  if (dom.groupNotePreviewPane) dom.groupNotePreviewPane.style.display = "none";

  if (dom.bmNotesListView) dom.bmNotesListView.style.display = "none";
  if (dom.bmNoteEditorView) dom.bmNoteEditorView.style.display = "block";
  if (dom.groupNoteTitleInput) dom.groupNoteTitleInput.focus();
}

function openGroupNoteEditor(note) {
  state.editingNoteId = note.id;
  if (dom.groupNoteTitleInput) dom.groupNoteTitleInput.value = note.title || "";
  const ftype = note.type || "markdown";
  if (dom.groupNoteFormatSelect) dom.groupNoteFormatSelect.value = ftype;
  if (dom.groupNoteTypeBadge) dom.groupNoteTypeBadge.textContent = ftype === "markdown" ? "MD" : "TXT";
  if (dom.groupNoteTimestamp) {
    dom.groupNoteTimestamp.textContent = note.updated_at ? `آخر تحديث: ${note.updated_at}` : (note.created_at || "");
  }
  if (dom.groupNoteTextarea) dom.groupNoteTextarea.value = note.content || "";
  if (dom.groupNotePreviewPane) dom.groupNotePreviewPane.innerHTML = parseMarkdownToHtml(note.content || "");

  const subtabs = document.getElementById("group-note-subtabs");
  if (subtabs) subtabs.style.display = (ftype === "markdown") ? "flex" : "none";
  if (dom.btnGroupNoteTabEdit) dom.btnGroupNoteTabEdit.classList.add("active");
  if (dom.btnGroupNoteTabPreview) dom.btnGroupNoteTabPreview.classList.remove("active");
  if (dom.groupNoteTextarea) dom.groupNoteTextarea.style.display = "block";
  if (dom.groupNotePreviewPane) dom.groupNotePreviewPane.style.display = "none";

  if (dom.bmNotesListView) dom.bmNotesListView.style.display = "none";
  if (dom.bmNoteEditorView) dom.bmNoteEditorView.style.display = "block";
}

function closeGroupNoteEditor() {
  state.editingNoteId = null;
  if (dom.bmNoteEditorView) dom.bmNoteEditorView.style.display = "none";
  if (dom.bmNotesListView) dom.bmNotesListView.style.display = "block";
  renderGroupNotesPane();
}

async function saveGroupNote() {
  if (!state.activeGroupId) return;
  const title = (dom.groupNoteTitleInput ? dom.groupNoteTitleInput.value.trim() : "") || (state.lang === "ar" ? "ملاحظة بحثية" : "Research Note");
  const ftype = dom.groupNoteFormatSelect ? dom.groupNoteFormatSelect.value : "markdown";
  const content = dom.groupNoteTextarea ? dom.groupNoteTextarea.value : "";

  const payload = {
    group: state.activeGroupId,
    id: state.editingNoteId || "",
    title: title,
    type: ftype,
    content: content
  };

  try {
    const res = await fetch("/api/user/groups/notes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    const data = await res.json();
    if (data.success) {
      await loadBookmarks();
      closeGroupNoteEditor();
      showToast(state.lang === "ar" ? "تم حفظ الملاحظة بنجاح" : "Note saved successfully!", "success");
    } else {
      showToast("Error saving note: " + (data.error || "unknown"), "error");
    }
  } catch (err) {
    showToast("Network error saving note", "error");
  }
}

async function deleteGroupNote(noteId) {
  if (!state.activeGroupId || !noteId) return;
  try {
    const res = await fetch(`/api/user/groups/notes?group=${encodeURIComponent(state.activeGroupId)}&id=${encodeURIComponent(noteId)}`, {
      method: "DELETE"
    });
    const data = await res.json();
    if (data.success) {
      await loadBookmarks();
      renderGroupDetail();
      showToast(state.lang === "ar" ? "تم حذف الملاحظة" : "Note deleted.", "info");
    } else {
      showToast("Error deleting note: " + (data.error || "unknown"), "error");
    }
  } catch (err) {
    showToast("Network error", "error");
  }
}

/* 3. Photos & Manuscripts Pane inside Group */
function renderGroupPhotosPane() {
  if (!dom.bmPhotosGrid) return;
  dom.bmPhotosGrid.innerHTML = "";

  const grpName = state.activeGroupId;
  const groupsData = (state.bookmarkData && state.bookmarkData.groups_data) ? state.bookmarkData.groups_data : {};
  const grpInfo = groupsData[grpName] || { notes: [], photos: [] };
  const photos = grpInfo.photos || [];

  if (photos.length === 0) {
    dom.bmPhotosGrid.innerHTML = `
      <div class="bm-empty-state" style="grid-column: 1 / -1; padding: 30px 20px;">
        <div class="bm-empty-icon">🖼️</div>
        <p>${state.lang === 'ar' ? 'لا توجد صور أو مخطوطات في هذه المجموعة. اسحب وأفلت الصور أعلاه لحفظها في هذه المجموعة.' : 'No photos in this group yet. Upload manuscript scans above.'}</p>
      </div>
    `;
    return;
  }

  photos.forEach(p => {
    const card = document.createElement("div");
    card.className = "photo-card";

    const isPdf = (p.filename && p.filename.toLowerCase().endsWith(".pdf")) || p.is_pdf || p.file_type === "pdf";

    const thumbHtml = isPdf ? `
      <div class="pdf-thumb-wrap" title="${escapeHtml(p.title)} - Click to view PDF">
        <span class="pdf-icon-symbol">📄</span>
        <span class="pdf-format-badge">PDF DOCUMENT</span>
      </div>
    ` : `
      <div class="photo-thumb-wrap">
        <img src="${p.url}" alt="${escapeHtml(p.title)}" loading="lazy">
      </div>
    `;

    card.innerHTML = `
      ${thumbHtml}
      <div class="photo-card-info">
        <div class="photo-card-title" title="${escapeHtml(p.title)}">${escapeHtml(p.title)}</div>
        <div class="photo-card-meta">
          <span>${p.created_at ? p.created_at.split(" ")[0] : ""}</span>
          <span>${p.size ? `${Math.round(p.size / 1024)} KB` : ""}</span>
        </div>
        <div class="photo-card-actions">
          <button class="btn-secondary btn-sm copy-embed-btn" style="flex: 1;" title="${isPdf ? 'Open / View PDF' : 'Copy Markdown Embed'}">
            ${isPdf ? '📄 Open PDF' : '📋 Copy Embed'}
          </button>
          <button class="btn-icon-subtle delete-photo-btn" title="Delete Asset">🗑️</button>
        </div>
      </div>
    `;

    if (isPdf) {
      const pdfWrap = card.querySelector(".pdf-thumb-wrap");
      if (pdfWrap) {
        pdfWrap.addEventListener("click", () => {
          window.open(p.url, "_blank");
        });
      }
      const copyBtn = card.querySelector(".copy-embed-btn");
      if (copyBtn) {
        copyBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          window.open(p.url, "_blank");
        });
      }
    } else {
      // Click image opens Lightbox
      const img = card.querySelector("img");
      if (img) {
        img.addEventListener("click", () => {
          openPhotoLightbox(p);
        });
      }
      // Copy embed markdown button
      const copyBtn = card.querySelector(".copy-embed-btn");
      if (copyBtn) {
        copyBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          const embedCode = `![${p.title}](${p.url})`;
          navigator.clipboard.writeText(embedCode).then(() => {
            showToast(state.lang === "ar" ? "تم نسخ كود إدراج الماركداون!" : "Copied Markdown Embed tag!", "success");
          });
        });
      }
    }

    // Delete asset button
    const deleteBtn = card.querySelector(".delete-photo-btn");
    deleteBtn.addEventListener("click", async (e) => {
      e.stopPropagation();
      const confirmMsg = isPdf
        ? (state.lang === "ar" ? "هل أنت متأكد من حذف ملف الـ PDF هذا؟" : "Are you sure you want to delete this PDF file?")
        : (state.lang === "ar" ? "هل أنت متأكد من حذف هذه الصورة؟" : "Are you sure you want to delete this photo?");
      if (confirm(confirmMsg)) {
        await deleteGroupPhoto(p.id);
      }
    });

    dom.bmPhotosGrid.appendChild(card);
  });
}

function uploadGroupPhotoFile(file) {
  if (!file || !state.activeGroupId) return;
  const defaultTitle = file.name.replace(/\.[^/.]+$/, "");
  const isPdf = file.name.toLowerCase().endsWith(".pdf");
  const promptLabel = isPdf
    ? (state.lang === "ar" ? "أدخل عنواناً أو وصفاً لوثيقة الـ PDF:" : "Enter a title for this PDF document/manuscript:")
    : (state.lang === "ar" ? "أدخل عنواناً أو وصفاً لهذه المخطوطة/الصورة:" : "Enter a title for this image/manuscript:");
  const title = prompt(promptLabel, defaultTitle);
  if (title === null) return; // User cancelled

  const reader = new FileReader();
  reader.onload = async (e) => {
    const base64Data = e.target.result;
    const payload = {
      group: state.activeGroupId,
      title: title.trim() || defaultTitle,
      filename: file.name,
      file_data_base64: base64Data
    };

    try {
      const res = await fetch("/api/user/groups/photos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (data.success) {
        await loadBookmarks();
        renderGroupDetail();
        showToast(state.lang === "ar" ? (isPdf ? "تم حفظ ملف الـ PDF بنجاح!" : "تم رفع الصورة بنجاح!") : "File uploaded successfully!", "success");
      } else {
        showToast("Error uploading: " + (data.error || "unknown"), "error");
      }
    } catch (err) {
      showToast("Network error uploading photo", "error");
    }
  };
  reader.readAsDataURL(file);
}

async function deleteGroupPhoto(photoId) {
  if (!state.activeGroupId || !photoId) return;
  try {
    const res = await fetch(`/api/user/groups/photos?group=${encodeURIComponent(state.activeGroupId)}&id=${encodeURIComponent(photoId)}`, {
      method: "DELETE"
    });
    const data = await res.json();
    if (data.success) {
      await loadBookmarks();
      renderGroupDetail();
      showToast(state.lang === "ar" ? "تم حذف الصورة." : "Photo deleted.", "info");
    } else {
      showToast("Error deleting photo: " + (data.error || "unknown"), "error");
    }
  } catch (err) {
    showToast("Network error", "error");
  }
}

/* Lightbox Modal */
function openPhotoLightbox(photo) {
  state.activeLightboxPhoto = photo;
  if (dom.lightboxImg) dom.lightboxImg.src = photo.url;
  if (dom.lightboxTitle) dom.lightboxTitle.textContent = photo.title || "Manuscript Photo";
  if (dom.lightboxMeta) dom.lightboxMeta.textContent = `${photo.created_at || ""} · ${photo.filename || ""}`;
  if (dom.modalPhotoLightbox) dom.modalPhotoLightbox.style.display = "flex";
}

function closePhotoLightbox() {
  state.activeLightboxPhoto = null;
  if (dom.modalPhotoLightbox) dom.modalPhotoLightbox.style.display = "none";
}

function copyLightboxEmbedCode() {
  if (!state.activeLightboxPhoto) return;
  const embedCode = `![${state.activeLightboxPhoto.title}](${state.activeLightboxPhoto.url})`;
  navigator.clipboard.writeText(embedCode).then(() => {
    showToast(state.lang === "ar" ? "تم نسخ كود إدراج الماركداون!" : "Copied Markdown Embed tag!", "success");
  });
}

/* ========================================================
   Bookmark Group ZIP Export Management
   ======================================================== */
let zipExportTargetGroup = "";

function openZipExportModal(groupName) {
  zipExportTargetGroup = groupName || state.activeGroupId || "Default / عام";
  if (dom.exportZipGroupName) {
    dom.exportZipGroupName.textContent = zipExportTargetGroup;
  }
  if (dom.chkZipPages) dom.chkZipPages.checked = true;
  if (dom.chkZipNotes) dom.chkZipNotes.checked = true;
  if (dom.chkZipPhotos) dom.chkZipPhotos.checked = true;
  if (dom.modalExportZip) {
    dom.modalExportZip.style.display = "flex";
  }
}

function closeZipExportModal() {
  if (dom.modalExportZip) {
    dom.modalExportZip.style.display = "none";
  }
}

function executeZipExport() {
  const grp = zipExportTargetGroup || state.activeGroupId || "Default / عام";
  const incPages = dom.chkZipPages ? dom.chkZipPages.checked : true;
  const incNotes = dom.chkZipNotes ? dom.chkZipNotes.checked : true;
  const incPhotos = dom.chkZipPhotos ? dom.chkZipPhotos.checked : true;

  if (!incPages && !incNotes && !incPhotos) {
    showToast(state.lang === "ar" ? "يرجى اختيار عنصر واحد على الأقل للتصدير!" : "Please select at least one item type to export!", "warning");
    return;
  }

  if (window.ShamelaCloudBackup && typeof window.ShamelaCloudBackup.exportGroupZip === "function") {
    closeZipExportModal();
    showToast(state.lang === "ar" ? "جاري تحضير وتحميل أرشيف الـ ZIP..." : "Preparing and downloading ZIP archive...", "info");
    window.ShamelaCloudBackup.exportGroupZip(grp, incPages, incNotes, incPhotos)
      .then((c) => {
        showToast(state.lang === "ar"
          ? `تم تحميل الأرشيف (${c.pages} صفحات، ${c.notes} ملاحظات، ${c.photos} صور)`
          : `Downloaded ZIP (${c.pages} pages, ${c.notes} notes, ${c.photos} photos)`, "success");
      })
      .catch((err) => {
        showToast("ZIP Export error: " + (err.message || err), "error");
      });
    return;
  }

  const url = `/api/user/groups/export-zip?group=${encodeURIComponent(grp)}&pages=${incPages ? 1 : 0}&notes=${incNotes ? 1 : 0}&photos=${incPhotos ? 1 : 0}`;

  const a = document.createElement("a");
  a.href = url;
  a.download = `${grp}_Archive.zip`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);

  closeZipExportModal();
  showToast(state.lang === "ar" ? "جاري تحضير وتحميل أرشيف الـ ZIP..." : "Preparing and downloading ZIP archive...", "success");
}

/* Group CRUD Prompts */
async function promptCreateNewGroup() {
  const groupName = prompt(state.lang === "ar" ? "أدخل اسم المجموعة أو المجلد الجديد (مثل: الوقفية):" : "Enter new group name (e.g. Al-Waqifa):");
  if (!groupName || !groupName.trim()) return;
  const trimmed = groupName.trim();

  try {
    const res = await fetch("/api/user/groups", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: trimmed })
    });
    const data = await res.json();
    if (data.success) {
      await loadBookmarks();
      renderGroupsView();
      showToast(state.lang === "ar" ? `تم إنشاء مجموعة: ${trimmed}` : `Created group: ${trimmed}`, "success");
    } else {
      showToast("Error creating group: " + (data.error || "unknown"), "error");
    }
  } catch (err) {
    showToast("Network error", "error");
  }
}

async function renameGroupPrompt(oldName) {
  const newName = prompt(state.lang === "ar" ? `تعديل اسم المجموعة "${oldName}":` : `Rename group "${oldName}":`, oldName);
  if (!newName || !newName.trim() || newName.trim() === oldName) return;
  const trimmed = newName.trim();

  try {
    const res = await fetch("/api/user/groups/rename", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ old_name: oldName, new_name: trimmed })
    });
    const data = await res.json();
    if (data.success) {
      await loadBookmarks();
      if (state.currentGroupLevel === "detail" && state.activeGroupId === oldName) {
        state.activeGroupId = trimmed;
        if (dom.bmActiveGroupName) dom.bmActiveGroupName.textContent = trimmed;
      }
      renderGroupsView();
      showToast(state.lang === "ar" ? "تم تعديل اسم المجموعة بنجاح" : "Group renamed successfully", "success");
    } else {
      showToast("Error renaming group: " + (data.error || "unknown"), "error");
    }
  } catch (err) {
    showToast("Network error", "error");
  }
}

async function deleteGroupPrompt(groupName) {
  if (groupName === "Default / عام") {
    alert(state.lang === "ar" ? "لا يمكن حذف المجموعة الافتراضية." : "Cannot delete default group.");
    return;
  }
  const msg = state.lang === "ar"
    ? `هل أنت متأكد من حذف مجموعة "${groupName}"؟\nسيتم نقل أي صفحات محفوظة فيها إلى المجموعة الافتراضية بأمان.`
    : `Are you sure you want to delete group "${groupName}"?\nAny saved bookmarks will be moved to Default.`;
  if (!confirm(msg)) return;

  try {
    const res = await fetch(`/api/user/groups?group=${encodeURIComponent(groupName)}`, {
      method: "DELETE"
    });
    const data = await res.json();
    if (data.success) {
      await loadBookmarks();
      if (state.currentGroupLevel === "detail" && state.activeGroupId === groupName) {
        state.currentGroupLevel = "groups";
        state.activeGroupId = null;
        if (dom.bmViewGroupsList) dom.bmViewGroupsList.style.display = "flex";
        if (dom.bmViewGroupDetail) dom.bmViewGroupDetail.style.display = "none";
      }
      renderGroupsView();
      showToast(state.lang === "ar" ? "تم حذف المجموعة بأمان" : "Group deleted.", "info");
    } else {
      showToast("Error deleting group: " + (data.error || "unknown"), "error");
    }
  } catch (err) {
    showToast("Network error", "error");
  }
}

/* ========================================================
   Whole Book Exports (Markdown & Print/PDF in User Folder)
   ======================================================== */
function exportWholeBookMarkdown() {
  if (state.isMarkdownMode) {
    showToast(state.lang === "ar" ? "تصدير الكتاب كاملاً خاص بكتب الشاملة فقط؛ استخدم تصدير الصفحة أعلاه." : "Whole Book export is only for Shamela books; use Page Export (Markdown .md) instead.", "warning");
    return;
  }
  if (!state.activeBookId) {
    showToast(state.lang === "ar" ? "اختر كتاباً أولاً لتصديره" : "Please select a book first", "warning");
    return;
  }
  const dict = I18N[state.lang];
  showToast(dict.exportingBookNotice || "Compiling whole book... please wait", "info");
  window.location.href = `/api/export/book/markdown?bkid=${state.activeBookId}`;
}

function exportWholeBookPdf() {
  if (state.isMarkdownMode) {
    showToast(state.lang === "ar" ? "تصدير الكتاب كاملاً كـ PDF غير متاح لملفات الماركداون والملاحظات." : "Whole Book PDF export is disabled when viewing Markdown / Research Notes.", "warning");
    return;
  }
  if (!state.activeBookId) {
    showToast(state.lang === "ar" ? "اختر كتاباً أولاً لتصديره" : "Please select a book first", "warning");
    return;
  }
  if (window.ShamelaCloudBackup) {
    showToast(state.lang === "ar" ? "في وضع السحابة: استخدم طباعة المتصفح → حفظ كـ PDF" : "Cloud Mode: opening print view — use Print → Save as PDF", "info");
    window.open(`/api/export/book/print?bkid=${state.activeBookId}`, "_blank");
    return;
  }
  showToast(state.lang === "ar" ? "جاري تحويل وتجهيز ملف الـ PDF... يُرجى الانتظار" : "Generating PDF document... please wait", "info");
  window.location.href = `/api/export/book/pdf?bkid=${state.activeBookId}`;
}

function exportWholeBookPrint() {
  if (state.isMarkdownMode) {
    showToast(state.lang === "ar" ? "طباعة الكتاب كاملاً خاص بكتب الشاملة فقط؛ استخدم طباعة الصفحة." : "Whole Book print is only for Shamela books; use Page Print instead.", "warning");
    return;
  }
  if (!state.activeBookId) {
    showToast(state.lang === "ar" ? "اختر كتاباً أولاً لتصديره" : "Please select a book first", "warning");
    return;
  }
  const dict = I18N[state.lang];
  showToast(dict.exportingBookNotice || "Compiling whole book for print... please wait", "info");
  window.open(`/api/export/book/print?bkid=${state.activeBookId}`, "_blank");
}

/* ========================================================
   User Data Folder & API Keys Management
   ======================================================== */
async function loadUserFolderInfoInSettings() {
  try {
    const res = await fetch("/api/user/info");
    if (!res.ok) return;
    const data = await res.json();
    if (dom.inputUserFolderPath) dom.inputUserFolderPath.value = data.user_folder || data.user_dir || "";
    if (dom.statUserBookmarks) dom.statUserBookmarks.textContent = data.total_bookmarks || 0;
    if (dom.statUserExportsMd) dom.statUserExportsMd.textContent = data.total_exports_md !== undefined ? data.total_exports_md : (data.exports_markdown_count || 0);
    if (dom.statUserExportsPdf) dom.statUserExportsPdf.textContent = data.total_exports_pdf !== undefined ? data.total_exports_pdf : (data.exports_pdf_count || 0);
    if (dom.userFolderStatusPill) {
      dom.userFolderStatusPill.textContent = data.exists ? (state.lang === "ar" ? "نشط ومتاح" : "Active & Verified") : "Created";
    }
  } catch (err) {
    console.error("Failed to load user folder info:", err);
  }
}

async function loadBackupStats() {
  if (!dom.backupStatsText) return;
  try {
    const res = await fetch("/api/user/backup/stats");
    if (!res.ok) return;
    const d = await res.json();
    dom.backupStatsText.textContent = `${d.groups || 0} Groups · ${d.bookmarks || 0} Bookmarks · ${d.notes || 0} Notes · ${d.photos || 0} Photos · ${d.standalone_notes || 0} Studio Files · ${d.translations || 0} Cached Translations`;
  } catch (_) {}
}

async function exportAllBackupZip() {
  const incKeys = Boolean(dom.chkBackupIncludeKeys && dom.chkBackupIncludeKeys.checked);
  if (dom.backupStatusMsg) {
    dom.backupStatusMsg.style.color = "#475569";
    dom.backupStatusMsg.textContent = "Packaging full user backup (.zip)...";
  }
  try {
    if (window.ShamelaCloudBackup && typeof window.ShamelaCloudBackup.exportAllUserDataZip === "function") {
      const counts = await window.ShamelaCloudBackup.exportAllUserDataZip(incKeys);
      if (dom.backupStatusMsg) {
        dom.backupStatusMsg.style.color = "#0f766e";
        dom.backupStatusMsg.textContent = `Exported ZIP: ${counts.groups} groups, ${counts.bookmarks} bookmarks, ${counts.notes} notes, ${counts.photos || 0} photos, ${counts.standalone_notes || 0} studio files, ${counts.translations} translations.`;
      }
      return;
    }
    const a = document.createElement("a");
    a.href = `/api/user/backup/export?include_keys=${incKeys ? 1 : 0}`;
    a.download = `shamela_user_backup_${new Date().toISOString().slice(0, 10)}.zip`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    if (dom.backupStatusMsg) {
      dom.backupStatusMsg.style.color = "#0f766e";
      dom.backupStatusMsg.textContent = "Backup ZIP download started!";
    }
    showToast("Downloading full user backup ZIP...", "success");
  } catch (err) {
    if (dom.backupStatusMsg) {
      dom.backupStatusMsg.style.color = "#dc2626";
      dom.backupStatusMsg.textContent = "Export error: " + (err.message || err);
    }
  }
}

async function importAllBackupZip(file) {
  const mode = (dom.selectBackupImportMode && dom.selectBackupImportMode.value) || "merge";
  if (mode === "replace") {
    const ok = confirm(state.lang === "ar"
      ? "سيتم استبدال جميع العلامات والملاحظات والمفاتيح والترجمات الحالية بمحتويات الأرشيف. هل تريد المتابعة؟"
      : "Replace mode will overwrite all current bookmarks, notes, settings, and cached translations with the backup ZIP. Continue?");
    if (!ok) {
      if (dom.inputBackupImportZip) dom.inputBackupImportZip.value = "";
      return;
    }
  }
  if (dom.backupStatusMsg) {
    dom.backupStatusMsg.style.color = "#475569";
    dom.backupStatusMsg.textContent = `Importing backup (${mode})...`;
  }
  try {
    let stats;
    if (window.ShamelaCloudBackup && typeof window.ShamelaCloudBackup.importAllUserDataZip === "function") {
      stats = await window.ShamelaCloudBackup.importAllUserDataZip(file, mode);
    } else {
      const b64 = await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = () => reject(reader.error || new Error("File read error"));
        reader.readAsDataURL(file);
      });
      const res = await fetch("/api/user/backup/import", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ zip_base64: b64, mode })
      });
      const data = await res.json();
      if (!res.ok || !data.success) throw new Error(data.error || "Import failed");
      stats = data.stats || {};
    }
    if (dom.backupStatusMsg) {
      dom.backupStatusMsg.style.color = "#0f766e";
      dom.backupStatusMsg.textContent = `Imported (${mode}): ${stats.groups || 0} groups, ${stats.bookmarks || 0} bookmarks, ${stats.notes || 0} notes, ${stats.photos || 0} photos, ${stats.standalone_notes || 0} studio files, ${stats.translations || 0} translations. Reloading...`;
    }
    await loadBackupStats();
    setTimeout(() => window.location.reload(), 900);
  } catch (err) {
    if (dom.backupStatusMsg) {
      dom.backupStatusMsg.style.color = "#dc2626";
      dom.backupStatusMsg.textContent = "Import error: " + (err.message || err);
    }
  } finally {
    if (dom.inputBackupImportZip) dom.inputBackupImportZip.value = "";
  }
}

async function clearAllTranslationsCache() {
  if (!confirm(state.lang === "ar" ? "هل تريد مسح جميع الترجمات المحفوظة في الكاش؟" : "Clear all cached translations?")) return;
  try {
    const res = await fetch("/api/user/backup/translations", { method: "DELETE" });
    const d = await res.json();
    if (!res.ok || d.error) throw new Error(d.error || "Clear failed");
    await loadBackupStats();
    if (dom.backupStatusMsg) {
      dom.backupStatusMsg.style.color = "#0f766e";
      dom.backupStatusMsg.textContent = "Translation cache cleared.";
    }
    checkCachedTranslation();
  } catch (err) {
    if (dom.backupStatusMsg) {
      dom.backupStatusMsg.style.color = "#dc2626";
      dom.backupStatusMsg.textContent = "Error: " + (err.message || err);
    }
  }
}

async function testHfConnection() {
  if (!dom.backupStatusMsg) return;
  dom.backupStatusMsg.style.color = "#475569";
  dom.backupStatusMsg.textContent = "Testing Hugging Face connection for Official, Golden & Category 43...";
  try {
    const r = await fetch("/api/hf-check");
    const d = await r.json();
    const lines = [`Target: ${d.source_type || "?"}:${d.target || "?"} (has_hf_token=${d.has_hf_token})`];
    if (d.token_info) {
      const ti = d.token_info;
      lines.push(`Token format hf_*: ${ti.starts_with_hf_ ? "YES" : "NO (len=" + ti.token_len + ")"} · Account: ${ti.account || ti.whoami_error || "unknown"}${ti.role ? " (" + ti.role + ")" : ""}`);
    }
    if (d.checks) {
      for (const [label, res] of Object.entries(d.checks)) {
        lines.push(`• ${label}: ${res.ok ? "OK (HTTP " + res.http_status + ")" : "FAIL (" + (res.error || ("HTTP " + res.http_status)) + ")"}`);
      }
    }
    if (d.error) lines.push(`Note: ${d.error}`);
    dom.backupStatusMsg.style.color = d.ok ? "#0f766e" : "#dc2626";
    dom.backupStatusMsg.textContent = lines.join("\n");
  } catch (err) {
    dom.backupStatusMsg.style.color = "#dc2626";
    dom.backupStatusMsg.textContent = "HF check failed: " + (err.message || err);
  }
}

async function initUserFolder() {
  try {
    const res = await fetch("/api/user/folder/init", { method: "POST" });
    const data = await res.json();
    if (data.success) {
      await loadUserFolderInfoInSettings();
      showToast(state.lang === "ar" ? "تم التحقق من مجلد المستخدم وتهيئته بنجاح!" : "User folder initialized & verified!", "success");
    }
  } catch (err) {
    showToast("Error initializing user folder", "error");
  }
}

async function loadApiKeysTable() {
  try {
    const res = await fetch("/api/user/settings");
    if (!res.ok) return;
    const data = await res.json();
    const keys = data.api_keys_safe || data.api_keys || (data.settings && data.settings.api_keys) || [];
    
    if (dom.apiKeysCountPill) {
      dom.apiKeysCountPill.textContent = `${keys.length} key${keys.length === 1 ? '' : 's'} saved`;
    }

    if (!dom.apiKeysTbody) return;
    dom.apiKeysTbody.innerHTML = "";

    if (keys.length === 0) {
      dom.apiKeysTbody.innerHTML = `<tr><td colspan="4" class="empty-cell">${state.lang === 'ar' ? 'لا توجد مفاتيح محفوظة حالياً / No API keys saved yet' : 'No API keys saved yet'}</td></tr>`;
      return;
    }

    keys.forEach((k) => {
      const tr = document.createElement("tr");
      let providerLabel = k.provider || "Gemini";
      if (k.provider === "gemini") providerLabel = "🌟 Google Gemini";
      else if (k.provider === "groq") providerLabel = "⚡ Groq Cloud";
      
      const displayKey = k.key_masked || (k.key ? (k.key.slice(0, 5) + "••••" + k.key.slice(-4)) : "••••••••");
      tr.innerHTML = `
        <td><span class="user-status-pill online">${escapeHtml(providerLabel)}</span></td>
        <td><strong>${escapeHtml(k.name || "Default Key")}</strong></td>
        <td><code style="font-family:monospace;font-size:0.85rem;">${escapeHtml(displayKey)}</code></td>
        <td>
          <button class="bm-btn-action bm-btn-delete btn-delete-key" data-id="${k.id}" title="Delete Key / حذف">
            🗑️
          </button>
        </td>
      `;
      tr.querySelector(".btn-delete-key").addEventListener("click", () => deleteApiKey(k.id));
      dom.apiKeysTbody.appendChild(tr);
    });
  } catch (err) {
    console.error("Failed to load API keys table:", err);
  }
}

async function saveApiKey() {
  let name = dom.inputApiName ? dom.inputApiName.value.trim() : "";
  const provider = dom.selectApiProvider ? dom.selectApiProvider.value : "gemini";
  const key = dom.inputApiKey ? dom.inputApiKey.value.trim() : "";

  if (!key) {
    showToast(state.lang === "ar" ? "يرجى لصق مفتاح الـ API أولاً" : "Please paste your API key", "warning");
    if (dom.inputApiKey) dom.inputApiKey.focus();
    return;
  }

  // Auto-default name if empty so user is never blocked!
  if (!name) {
    if (provider === "gemini") name = "Google Gemini Flash Key";
    else if (provider === "groq") name = "Groq Cloud Qwen Key";
    else if (provider === "openai") name = "OpenAI Key";
    else if (provider === "anthropic") name = "Anthropic Key";
    else name = `${provider.toUpperCase()} Key`;
  }

  const saveBtn = dom.btnSaveApiKey;
  if (saveBtn) saveBtn.disabled = true;

  try {
    const res = await fetch("/api/user/api-keys", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, provider, key })
    });
    const data = await res.json();
    if (data.success) {
      if (dom.inputApiName) dom.inputApiName.value = "";
      if (dom.inputApiKey) dom.inputApiKey.value = "";
      await loadApiKeysTable();
      await loadUserFolderInfoInSettings();
      await loadUserApiKeys();
      updateTranslateApiKeyStatus();
      showToast(state.lang === "ar" ? `تم حفظ مفتاح ${name} بنجاح!` : `Saved ${name} successfully!`, "success");
    } else {
      showToast("Error saving key: " + (data.error || "unknown"), "error");
    }
  } catch (err) {
    showToast("Network error saving API key", "error");
  } finally {
    if (saveBtn) saveBtn.disabled = false;
  }
}

async function deleteApiKey(keyId) {
  if (!confirm(state.lang === "ar" ? "هل أنت متأكد من حذف هذا المفتاح؟" : "Are you sure you want to delete this API key?")) return;
  try {
    const res = await fetch(`/api/user/api-keys?id=${encodeURIComponent(keyId)}`, { method: "DELETE" });
    const data = await res.json();
    if (data.success) {
      await loadApiKeysTable();
      await loadUserFolderInfoInSettings();
      showToast(state.lang === "ar" ? "تم حذف المفتاح" : "API key deleted", "info");
    }
  } catch (err) {
    showToast("Network error", "error");
  }
}

/* ========================================================
   Personal Research Notes & Assets Studio
   ======================================================== */
async function loadUserNotes() {
  try {
    const res = await fetch("/api/user/notes");
    if (!res.ok) return;
    const data = await res.json();
    state.notesList = data.notes || [];
    state.uploadsList = data.uploads || [];

    const total = state.notesList.length + state.uploadsList.length;
    if (dom.notesCountBadge) {
      dom.notesCountBadge.textContent = total;
      dom.notesCountBadge.style.display = total > 0 ? "inline-block" : "none";
    }
    if (dom.notesTotalBadge) {
      dom.notesTotalBadge.textContent = state.lang === "ar" ? `${total} ملفات` : `${total} files`;
    }

    renderNotesExplorer();
  } catch (err) {
    console.error("Failed to load user notes:", err);
  }
}

function openResearchNotesModal() {
  loadUserNotes();
  dom.modalResearchNotes.style.display = "flex";
  // If notes exist and none is active, load the first one
  if (!state.activeNoteFile && state.notesList.length > 0) {
    selectNoteFile(state.notesList[0]);
  }
}

function closeResearchNotesModal() {
  // Auto-save if dirty
  if (state.noteIsDirty && state.activeNoteFile && state.activeNoteFile.type !== "image") {
    saveActiveNote();
  }
  dom.modalResearchNotes.style.display = "none";
}

function renderNotesExplorer() {
  let combined = [];

  // Filter based on active filter
  if (state.notesActiveFilter === "all") {
    combined = [...state.notesList, ...state.uploadsList];
  } else if (state.notesActiveFilter === "markdown") {
    combined = state.notesList.filter((n) => n.type === "markdown");
  } else if (state.notesActiveFilter === "text") {
    combined = state.notesList.filter((n) => n.type === "text");
  } else if (state.notesActiveFilter === "image") {
    combined = [...state.uploadsList];
  }

  // Filter based on search query
  const query = (state.notesSearchQuery || "").toLowerCase().trim();
  if (query) {
    combined = combined.filter((f) => f.name.toLowerCase().includes(query));
  }

  dom.notesFilesList.innerHTML = "";
  if (combined.length === 0) {
    dom.notesFilesList.innerHTML = `
      <div style="padding: 20px; text-align: center; color: var(--text-muted); font-size: 0.82rem;">
        ${state.lang === 'ar' ? 'لا توجد ملفات مطابقة في هذا التصنيف' : 'No matching files found'}
      </div>
    `;
    return;
  }

  combined.forEach((file) => {
    const card = document.createElement("div");
    card.className = "note-card" + (state.activeNoteFile && state.activeNoteFile.name === file.name ? " active" : "");

    let icon = "📄";
    let pillClass = "type-md";
    let pillText = "MD";
    if (file.type === "text") {
      icon = "📝";
      pillClass = "type-txt";
      pillText = "TXT";
    } else if (file.type === "image") {
      icon = "🖼️";
      pillClass = "type-img";
      pillText = "IMG";
    }

    const sizeFormatted = file.size > 1024 * 1024 
      ? (file.size / (1024 * 1024)).toFixed(1) + " MB" 
      : (file.size / 1024).toFixed(0) + " KB";

    card.innerHTML = `
      <div class="note-card-header">
        <div class="note-card-title-group">
          <span class="note-card-icon">${icon}</span>
          <span class="note-card-name" title="${escapeHtml(file.name)}">${escapeHtml(file.name)}</span>
        </div>
        <span class="note-type-pill ${pillClass}">${pillText}</span>
      </div>
      <div class="note-card-meta">
        <span>${file.mtime || ""} · ${sizeFormatted}</span>
        <div class="note-card-actions">
          <button class="btn-note-action btn-note-rename" title="Rename / تعديل الاسم">✏️</button>
          <button class="btn-note-action btn-note-download" title="Download / تنزيل">⬇️</button>
          <button class="btn-note-action btn-note-delete" title="Delete / حذف">🗑️</button>
        </div>
      </div>
    `;

    // Click card to open
    card.addEventListener("click", (e) => {
      if (e.target.closest(".btn-note-action")) return;
      selectNoteFile(file);
    });

    // Rename
    card.querySelector(".btn-note-rename").addEventListener("click", (e) => {
      e.stopPropagation();
      renameNote(file.name);
    });

    // Download
    card.querySelector(".btn-note-download").addEventListener("click", (e) => {
      e.stopPropagation();
      downloadNoteAsset(file);
    });

    // Delete
    card.querySelector(".btn-note-delete").addEventListener("click", (e) => {
      e.stopPropagation();
      deleteNote(file.name);
    });

    dom.notesFilesList.appendChild(card);
  });
}

async function selectNoteFile(file) {
  state.activeNoteFile = file;
  renderNotesExplorer();

  if (file.type === "image") {
    dom.notesEditorEmpty.style.display = "none";
    dom.notesEditorContainer.style.display = "flex";
    dom.notesImageViewer.style.display = "flex";
    dom.noteEditorPaneRaw.style.display = "none";
    dom.notePreviewPane.style.display = "none";
    dom.notesMarkdownToolbar.style.display = "none";
    dom.noteViewModeGroup.style.display = "none";
    dom.selectNoteFormat.disabled = true;

    dom.activeNoteTitleInput.value = file.name;
    dom.activeNoteTypeIcon.textContent = "🖼️";
    dom.activeImagePreview.src = file.url || `/user/uploads/${encodeURIComponent(file.name)}`;
    resetImageZoom();
    dom.noteSaveStatus.textContent = "Image View";
    dom.btnSaveNote.style.display = "none";
    return;
  }

  dom.btnSaveNote.style.display = "inline-block";
  dom.selectNoteFormat.disabled = false;
  dom.selectNoteFormat.value = file.type;
  dom.activeNoteTypeIcon.textContent = file.type === "markdown" ? "📄" : "📝";
  dom.activeNoteTitleInput.value = file.name;

  try {
    const res = await fetch(`/api/user/notes/file?name=${encodeURIComponent(file.name)}`);
    if (!res.ok) return;
    const data = await res.json();

    state.activeNoteFile.content = data.content || "";
    dom.noteRawTextarea.value = data.content || "";
    state.noteIsDirty = false;
    dom.noteSaveStatus.textContent = "✓ Saved";
    dom.noteSaveStatus.classList.remove("unsaved");

    updateNoteWordCount();

    dom.notesEditorEmpty.style.display = "none";
    dom.notesEditorContainer.style.display = "flex";
    dom.notesImageViewer.style.display = "none";

    if (file.type === "markdown") {
      dom.notesMarkdownToolbar.style.display = "flex";
      dom.noteViewModeGroup.style.display = "flex";
      setNoteViewMode(state.notesViewMode || "edit");
    } else {
      dom.notesMarkdownToolbar.style.display = "none";
      dom.noteViewModeGroup.style.display = "none";
      dom.noteEditorPaneRaw.style.display = "flex";
      dom.notePreviewPane.style.display = "none";
    }
  } catch (err) {
    console.error("Failed to fetch note content:", err);
  }
}

async function createNewNote(type = "markdown") {
  const timestamp = Date.now().toString().slice(-4);
  const ext = type === "markdown" ? ".md" : ".txt";
  const defaultName = state.lang === "ar" ? `ملاحظة_بحثية_${timestamp}${ext}` : `research_note_${timestamp}${ext}`;

  const defaultContent = type === "markdown" 
    ? `# 📝 ${state.lang === 'ar' ? 'ملاحظة بحثية جديدة' : 'New Research Note'}\n**${state.lang === 'ar' ? 'التاريخ' : 'Date'}**: ${new Date().toISOString().split('T')[0]}\n\n## ${state.lang === 'ar' ? 'الفوائد والمسائل المحققة' : 'Findings & Notes'}\n- \n`
    : `${state.lang === 'ar' ? 'ملاحظة بحثية' : 'Research Note'} - ${new Date().toISOString().split('T')[0]}\n\n`;

  try {
    const res = await fetch("/api/user/notes/file", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: defaultName,
        content: defaultContent,
        type: type
      })
    });
    const data = await res.json();
    if (data.success) {
      await loadUserNotes();
      selectNoteFile({
        name: data.name,
        type: data.type,
        size: data.size,
        mtime: data.mtime
      });
      showToast(state.lang === "ar" ? "تم إنشاء الملف الجديد بنجاح!" : "New file created!", "success");
    }
  } catch (err) {
    showToast("Error creating file", "error");
  }
}

async function switchNoteFormat(newType) {
  if (!state.activeNoteFile || state.activeNoteFile.type === "image") return;
  const oldType = state.activeNoteFile.type;
  if (oldType === newType) return;

  let name = state.activeNoteFile.name;
  if (newType === "markdown" && name.endsWith(".txt")) {
    name = name.replace(/\.txt$/i, ".md");
  } else if (newType === "text" && (name.endsWith(".md") || name.endsWith(".markdown"))) {
    name = name.replace(/\.(md|markdown)$/i, ".txt");
  }

  state.activeNoteFile.name = name;
  state.activeNoteFile.type = newType;
  dom.activeNoteTitleInput.value = name;
  dom.activeNoteTypeIcon.textContent = newType === "markdown" ? "📄" : "📝";

  if (newType === "markdown") {
    dom.notesMarkdownToolbar.style.display = "flex";
    dom.noteViewModeGroup.style.display = "flex";
    setNoteViewMode("split");
    showToast(state.lang === "ar" ? "تم التحويل إلى وضع ماركداون (.md)" : "Switched to Markdown mode (.md)", "info");
  } else {
    dom.notesMarkdownToolbar.style.display = "none";
    dom.noteViewModeGroup.style.display = "none";
    dom.noteEditorPaneRaw.style.display = "flex";
    dom.notePreviewPane.style.display = "none";
    showToast(state.lang === "ar" ? "تم التحويل إلى وضع النص العادي (.txt)" : "Switched to Plain Text mode (.txt)", "info");
  }

  saveActiveNote();
}

function setNoteViewMode(mode) {
  state.notesViewMode = mode;
  dom.btnModeEdit.classList.toggle("active", mode === "edit");
  dom.btnModeSplit.classList.toggle("active", mode === "split");
  dom.btnModePreview.classList.toggle("active", mode === "preview");

  if (mode === "edit") {
    dom.noteEditorPaneRaw.style.display = "flex";
    dom.notePreviewPane.style.display = "none";
  } else if (mode === "split") {
    dom.noteEditorPaneRaw.style.display = "flex";
    dom.notePreviewPane.style.display = "block";
    renderNotePreview();
  } else if (mode === "preview") {
    dom.noteEditorPaneRaw.style.display = "none";
    dom.notePreviewPane.style.display = "block";
    renderNotePreview();
  }
}

function renderNotePreview() {
  const raw = dom.noteRawTextarea.value;
  dom.notePreviewRender.innerHTML = renderMarkdown(raw);
}

function onNoteTextareaInput() {
  state.noteIsDirty = true;
  dom.noteSaveStatus.textContent = "● Unsaved changes";
  dom.noteSaveStatus.classList.add("unsaved");
  updateNoteWordCount();

  if (state.notesViewMode === "split" || state.notesViewMode === "preview") {
    renderNotePreview();
  }
}

function updateNoteWordCount() {
  const text = dom.noteRawTextarea.value.trim();
  const words = text ? text.split(/\s+/).length : 0;
  const chars = dom.noteRawTextarea.value.length;
  dom.noteWordCharCount.textContent = state.lang === "ar" 
    ? `${words.toLocaleString()} كلمة · ${chars.toLocaleString()} حرف` 
    : `${words.toLocaleString()} words · ${chars.toLocaleString()} characters`;
}

async function onNoteTitleChanged() {
  if (!state.activeNoteFile) return;
  const newName = dom.activeNoteTitleInput.value.trim();
  if (!newName || newName === state.activeNoteFile.name) return;

  try {
    const res = await fetch("/api/user/notes/rename", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        old_name: state.activeNoteFile.name,
        new_name: newName
      })
    });
    const data = await res.json();
    if (data.success) {
      state.activeNoteFile.name = data.new_name;
      await loadUserNotes();
      showToast(state.lang === "ar" ? "تم تعديل اسم الملف" : "File renamed", "success");
    } else {
      showToast("Error renaming: " + (data.error || ""), "error");
    }
  } catch (err) {
    showToast("Network error renaming note", "error");
  }
}

async function saveActiveNote() {
  if (!state.activeNoteFile || state.activeNoteFile.type === "image") return;

  const content = dom.noteRawTextarea.value;
  const name = dom.activeNoteTitleInput.value.trim() || state.activeNoteFile.name;
  const type = state.activeNoteFile.type || "markdown";

  try {
    const res = await fetch("/api/user/notes/file", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, content, type })
    });
    const data = await res.json();
    if (data.success) {
      state.noteIsDirty = false;
      dom.noteSaveStatus.textContent = "✓ Saved";
      dom.noteSaveStatus.classList.remove("unsaved");
      state.activeNoteFile.name = data.name;
      state.activeNoteFile.size = data.size;
      state.activeNoteFile.mtime = data.mtime;
      await loadUserNotes();
      showToast(I18N[state.lang].noteSavedSuccess || "Saved successfully!", "success");
    }
  } catch (err) {
    showToast("Error saving note", "error");
  }
}

function downloadActiveNote() {
  if (!state.activeNoteFile) return;
  if (state.activeNoteFile.type === "image") {
    downloadNoteAsset(state.activeNoteFile);
    return;
  }
  const filename = dom.activeNoteTitleInput.value.trim() || state.activeNoteFile.name;
  const content = dom.noteRawTextarea.value;
  downloadTextFile(filename, content);
}

function downloadNoteAsset(file) {
  if (file.type === "image") {
    const a = document.createElement("a");
    a.href = file.url || `/user/uploads/${encodeURIComponent(file.name)}`;
    a.download = file.name;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  } else {
    fetch(`/api/user/notes/file?name=${encodeURIComponent(file.name)}`)
      .then((r) => r.json())
      .then((data) => {
        downloadTextFile(file.name, data.content || "");
      });
  }
}

async function renameNote(oldName) {
  const newName = prompt(I18N[state.lang].promptRenameNote || "Enter new filename:", oldName);
  if (!newName || newName.trim() === oldName) return;

  try {
    const res = await fetch("/api/user/notes/rename", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ old_name: oldName, new_name: newName.trim() })
    });
    const data = await res.json();
    if (data.success) {
      if (state.activeNoteFile && state.activeNoteFile.name === oldName) {
        state.activeNoteFile.name = data.new_name;
        dom.activeNoteTitleInput.value = data.new_name;
      }
      await loadUserNotes();
      showToast(state.lang === "ar" ? "تم تغيير الاسم بنجاح" : "Renamed successfully", "success");
    } else {
      showToast("Error renaming: " + (data.error || ""), "error");
    }
  } catch (err) {
    showToast("Error renaming", "error");
  }
}

async function deleteNote(filename) {
  const dict = I18N[state.lang];
  if (!confirm(dict.confirmDeleteNote || "Are you sure you want to delete this file?")) return;

  try {
    const res = await fetch(`/api/user/notes/file?name=${encodeURIComponent(filename)}`, { method: "DELETE" });
    const data = await res.json();
    if (data.success) {
      if (state.activeNoteFile && state.activeNoteFile.name === filename) {
        state.activeNoteFile = null;
        dom.notesEditorContainer.style.display = "none";
        dom.notesEditorEmpty.style.display = "flex";
      }
      await loadUserNotes();
      showToast(dict.noteDeletedSuccess || "File deleted", "info");
    }
  } catch (err) {
    showToast("Error deleting", "error");
  }
}

async function handleAssetUpload(files) {
  for (let i = 0; i < files.length; i++) {
    const file = files[i];
    await new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = async (e) => {
        const base64Data = e.target.result;
        try {
          const res = await fetch("/api/user/notes/upload", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              filename: file.name,
              file_data_base64: base64Data
            })
          });
          const data = await res.json();
          if (data.success) {
            showToast(I18N[state.lang].assetUploadedSuccess || "Uploaded successfully!", "success");
          }
        } catch (err) {
          console.error("Upload failed for:", file.name, err);
        }
        resolve();
      };
      reader.readAsDataURL(file);
    });
  }
  await loadUserNotes();
}

function applyMarkdownToolbarAction(action) {
  const textarea = dom.noteRawTextarea;
  const start = textarea.selectionStart;
  const end = textarea.selectionEnd;
  const selected = textarea.value.substring(start, end);
  let replacement = "";

  switch (action) {
    case "bold":
      replacement = `**${selected || "نص عريض"}**`;
      break;
    case "italic":
      replacement = `*${selected || "نص مائل"}*`;
      break;
    case "h1":
      replacement = `\n# ${selected || "عنوان رئيسي"}\n`;
      break;
    case "h2":
      replacement = `\n## ${selected || "عنوان فرعي"}\n`;
      break;
    case "h3":
      replacement = `\n### ${selected || "عنوان ثالث"}\n`;
      break;
    case "quote":
      replacement = `\n> ${selected || "اقتباس علمي أو نص أثري"}\n`;
      break;
    case "bullet":
      replacement = `\n- ${selected || "عنصر نقطي"}\n`;
      break;
    case "numlist":
      replacement = `\n1. ${selected || "عنصر مرقم"}\n`;
      break;
    case "table":
      replacement = `\n| الفائدة / المسألة | القول الراجح | الدليل |\n|---|---|---|\n| مسألة 1 | راجح | نص الأثر |\n`;
      break;
    case "code":
      replacement = `\`${selected || "code"}\``;
      break;
  }

  textarea.setRangeText(replacement, start, end, "end");
  textarea.focus();
  onNoteTextareaInput();
}

function insertCurrentShamelaRef() {
  if (!state.activeBookId) {
    showToast(state.lang === "ar" ? "افتح صفحة في الشاملة أولاً لإدراج إحالتها" : "Open a book page first", "warning");
    return;
  }
  const bkid = state.activeBookId;
  const page = state.currentPageNum || state.currentSeq;
  const bookName = (state.lang === "en" && state.activeBookMeta && state.activeBookMeta.book_name_en) 
    ? state.activeBookMeta.book_name_en 
    : (state.activeBookMeta ? (state.activeBookMeta.book_name || state.activeBookMeta.name) : "كتاب");

  const tag = `[${bookName} ص ${page}](http://localhost:58765/#book=${bkid}&page=${page}) [${bkid}:${page}]`;
  const textarea = dom.noteRawTextarea;
  const start = textarea.selectionStart;
  const end = textarea.selectionEnd;

  textarea.setRangeText(tag, start, end, "end");
  textarea.focus();
  onNoteTextareaInput();
  showToast(I18N[state.lang].shamelaRefInserted || "Shamela reference inserted!", "success");
}

function insertImagePickerPrompt() {
  if (!state.uploadsList || state.uploadsList.length === 0) {
    if (confirm(state.lang === "ar" ? "لا توجد صور مرفوعة حالياً. هل ترغب في رفع صورة الآن؟" : "No uploaded images yet. Upload an image now?")) {
      dom.inputUploadAsset.click();
    }
    return;
  }

  const listStr = state.uploadsList.map((img, idx) => `${idx + 1}. ${img.name}`).join("\n");
  const choice = prompt(
    (state.lang === "ar" ? "اختر رقم الصورة لإدراجها في الملاحظة:\n" : "Enter image number to insert:\n") + listStr,
    "1"
  );
  if (!choice) return;
  const idx = parseInt(choice) - 1;
  if (!isNaN(idx) && state.uploadsList[idx]) {
    const selected = state.uploadsList[idx];
    const imgTag = `\n![${selected.name}](${selected.url})\n`;
    const textarea = dom.noteRawTextarea;
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    textarea.setRangeText(imgTag, start, end, "end");
    textarea.focus();
    onNoteTextareaInput();
    showToast(state.lang === "ar" ? "تم إدراج الصورة بنجاح!" : "Image inserted!", "success");
  }
}

function adjustImageZoom(delta) {
  state.imageZoomLevel = Math.max(25, Math.min(400, (state.imageZoomLevel || 100) + delta));
  dom.activeImagePreview.style.transform = `scale(${state.imageZoomLevel / 100})`;
  if (dom.btnImgZoomReset) dom.btnImgZoomReset.textContent = `${state.imageZoomLevel}% Reset`;
}

function resetImageZoom() {
  state.imageZoomLevel = 100;
  dom.activeImagePreview.style.transform = "scale(1)";
  if (dom.btnImgZoomReset) dom.btnImgZoomReset.textContent = "100% Reset";
}

function copyActiveImageMarkdownTag() {
  if (!state.activeNoteFile) return;
  const tag = `![${state.activeNoteFile.name}](${state.activeNoteFile.url})`;
  navigator.clipboard.writeText(tag).then(() => {
    showToast(I18N[state.lang].copyImgTagSuccess || "Copied image Markdown tag!", "success");
  });
}

function setupNotesDragAndDrop() {
  const dropHint = dom.notesDropHint;
  if (!dropHint) return;

  dropHint.addEventListener("dragover", (e) => {
    e.preventDefault();
    dropHint.style.backgroundColor = "rgba(106, 27, 154, 0.15)";
  });

  dropHint.addEventListener("dragleave", (e) => {
    e.preventDefault();
    dropHint.style.backgroundColor = "";
  });

  dropHint.addEventListener("drop", (e) => {
    e.preventDefault();
    dropHint.style.backgroundColor = "";
    if (e.dataTransfer && e.dataTransfer.files) {
      handleAssetUpload(e.dataTransfer.files);
    }
  });
}

// ========================================================
// Instant Scholarly Translation & Verbatim Verification
// ========================================================
state.cachedTranslationData = null;
state.userApiKeys = [];
state.defaultTranslationSettings = { provider: "groq", model: "qwen/qwen3.8-27b", lang: "en" };
state.isPageQuickTranslated = false;
state.currentPageOriginalHtml = "";

async function checkCachedTranslation() {
  if (!state.activeBookId || !state.currentPageNum) {
    if (dom.translateCachedIndicator) dom.translateCachedIndicator.style.display = "none";
    if (dom.btnOpenTranslate) dom.btnOpenTranslate.classList.remove("has-cached");
    return;
  }
  try {
    const lang = (state.defaultTranslationSettings && state.defaultTranslationSettings.lang) || "en";
    const seq = state.currentSeq || state.currentPageNum;
    const res = await fetch(`/api/translate/status?bkid=${state.activeBookId}&page=${state.currentPageNum}&seq=${seq}&lang=${lang}&target_lang=${lang}`);
    const data = await res.json();
    if (data.has_cache) {
      if (dom.translateCachedIndicator) dom.translateCachedIndicator.style.display = "inline-block";
      if (dom.btnOpenTranslate) {
        dom.btnOpenTranslate.classList.add("has-cached");
        dom.btnOpenTranslate.title = `ترجمة الصفحة (متوفرة في الكاش - ${data.provider} / ${data.model})`;
      }
      if (dom.btnQuickTranslate && !state.isPageQuickTranslated) {
        dom.btnQuickTranslate.title = `ترجمة سريعة فورية (محفوظة بالكاش: ${data.provider} / ${data.model})`;
      }
    } else {
      if (dom.translateCachedIndicator) dom.translateCachedIndicator.style.display = "none";
      if (dom.btnOpenTranslate) {
        dom.btnOpenTranslate.classList.remove("has-cached");
        dom.btnOpenTranslate.title = "Page Translation & Verification / ترجمة الصفحة وتوثيق النص";
      }
      if (dom.btnQuickTranslate && !state.isPageQuickTranslated) {
        dom.btnQuickTranslate.title = "ترجمة سريعة فورية داخل الصفحة / Quick In-Place Page Translation";
      }
    }
  } catch (e) {
    // Silent fail
  }
}

async function loadUserApiKeys() {
  try {
    const res = await fetch("/api/user/settings");
    const data = await res.json();
    state.userApiKeys = data.api_keys_safe || [];
    if (data.default_translation) {
      state.defaultTranslationSettings = Object.assign(
        { provider: "groq", model: "qwen/qwen3.8-27b", lang: "en" },
        data.default_translation
      );
    }
    applyDefaultTranslationSettingsToUi();
  } catch (e) {
    state.userApiKeys = [];
  }
}

function applyDefaultTranslationSettingsToUi() {
  const def = state.defaultTranslationSettings || { provider: "groq", model: "qwen/qwen3.8-27b", lang: "en" };
  if (dom.selectDefaultTransProvider) {
    dom.selectDefaultTransProvider.value = def.provider || "groq";
  }
  onDefaultTransProviderChange();
  if (dom.selectDefaultTransModel) {
    dom.selectDefaultTransModel.value = def.model || "qwen/qwen3.8-27b";
  }
  if (dom.selectDefaultTransLang) {
    dom.selectDefaultTransLang.value = def.lang || "en";
  }
  if (dom.selectTranslateLang) {
    dom.selectTranslateLang.value = def.lang || "en";
  }
}

function onDefaultTransProviderChange() {
  if (!dom.selectDefaultTransProvider || !dom.selectDefaultTransModel) return;
  const provider = dom.selectDefaultTransProvider.value;
  dom.selectDefaultTransModel.innerHTML = "";

  if (provider === "gemini") {
    dom.selectDefaultTransModel.innerHTML = `
      <option value="gemini-3.1-flash-lite" selected>gemini-3.1-flash-lite (500 RPD / موصى به ومفعل)</option>
      <option value="gemini-3.5-flash-lite">gemini-3.5-flash-lite (Next-Gen Flash Lite - 500 RPD)</option>
      <option value="gemini-3.8-flash">gemini-3.8-flash (High Capacity Flash - 20 RPD)</option>
      <option value="gemini-flash-latest">gemini-flash-latest (Latest Flash Alias)</option>
    `;
  } else if (provider === "groq") {
    dom.selectDefaultTransModel.innerHTML = `
      <option value="qwen/qwen3.8-27b" selected>qwen/qwen3.8-27b (1,000 RPD / Classical Arabic Champion)</option>
      <option value="openai/gpt-oss-120b">openai/gpt-oss-120b (1,000 RPD / 120B Deep Academic)</option>
      <option value="allam-2-7b">allam-2-7b (Saudi Allam Arabic Model)</option>
      <option value="openai/gpt-oss-20b">openai/gpt-oss-20b (Instant 20B)</option>
    `;
  } else if (provider === "google_unofficial") {
    dom.selectDefaultTransModel.innerHTML = `
      <option value="auto" selected>Google Translate (Free Web API - Auto)</option>
    `;
  } else if (provider === "ollama") {
    dom.selectDefaultTransModel.innerHTML = `
      <option value="qwen2.5:32b" selected>qwen2.5:32b</option>
      <option value="qwen2.5:7b">qwen2.5:7b</option>
      <option value="llama3.2">llama3.2</option>
    `;
  }
}

async function saveDefaultTranslationSettings() {
  if (!dom.selectDefaultTransProvider || !dom.selectDefaultTransModel || !dom.selectDefaultTransLang) return;
  const newSettings = {
    provider: dom.selectDefaultTransProvider.value,
    model: dom.selectDefaultTransModel.value,
    lang: dom.selectDefaultTransLang.value
  };

  try {
    const res = await fetch("/api/user/settings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ default_translation: newSettings })
    });
    const data = await res.json();
    if (data.success) {
      state.defaultTranslationSettings = newSettings;
      if (dom.defaultTransSaveStatus) {
        dom.defaultTransSaveStatus.textContent = "✓ تم حفظ الإعدادات الافتراضية بنجاح";
        dom.defaultTransSaveStatus.style.color = "#28a745";
        setTimeout(() => { if (dom.defaultTransSaveStatus) dom.defaultTransSaveStatus.textContent = ""; }, 3000);
      }
      showToast(state.lang === "ar" ? "تم حفظ إعدادات الترجمة السريعة!" : "Quick Translate defaults saved!", "success");
      checkCachedTranslation();
    } else {
      showToast("Error saving defaults: " + (data.error || ""), "error");
    }
  } catch (err) {
    showToast("Network error saving defaults", "error");
  }
}

function updateTranslateApiKeyStatus() {
  if (!dom.selectTranslateProvider || !dom.transApiKeyStatus || !dom.transApiKeyText) return;
  const provider = dom.selectTranslateProvider.value;

  if (provider === "google_unofficial") {
    dom.transApiKeyStatus.innerHTML = `
      <span class="status-dot online"></span>
      <span id="trans-api-key-text">🌐 Unofficial Google Translate (Free - No API key required / مجاني بدون مفتاح)</span>
    `;
    return;
  }

  if (provider === "ollama") {
    dom.transApiKeyStatus.innerHTML = `
      <span class="status-dot online"></span>
      <span id="trans-api-key-text">💻 Local Offline Ollama (http://localhost:11434 - No cloud API key)</span>
    `;
    return;
  }

  // Look for saved key for this provider
  const match = (state.userApiKeys || []).find(k => k.provider === provider || (k.name && k.name.toLowerCase().includes(provider)));
  if (match) {
    dom.transApiKeyStatus.innerHTML = `
      <span class="status-dot online"></span>
      <span id="trans-api-key-text">🟢 Key Active: <strong>${escapeHtml(match.name)}</strong> (${match.key_masked})</span>
    `;
  } else {
    dom.transApiKeyStatus.innerHTML = `
      <span class="status-dot warning"></span>
      <span id="trans-api-key-text">⚠️ No ${provider.toUpperCase()} key saved. Add key in <a href="#" id="link-open-settings-from-trans" style="color:var(--accent);text-decoration:underline;">Settings (⚙️)</a></span>
    `;
    const link = document.getElementById("link-open-settings-from-trans");
    if (link) {
      link.addEventListener("click", (e) => {
        e.preventDefault();
        openSettingsModal();
      });
    }
  }
}

function onTranslateProviderChange() {
  if (!dom.selectTranslateProvider || !dom.selectTranslateModel) return;
  const provider = dom.selectTranslateProvider.value;

  dom.selectTranslateModel.innerHTML = "";
  if (provider === "gemini") {
    if (dom.colTranslateModel) dom.colTranslateModel.style.display = "flex";
    dom.selectTranslateModel.innerHTML = `
      <option value="gemini-3.1-flash-lite" selected>gemini-3.1-flash-lite (Google AI Studio - 500 RPD / موصى به ومفعل)</option>
      <option value="gemini-3.5-flash-lite">gemini-3.5-flash-lite (Next-Gen Ultra Fast Flash - 500 RPD)</option>
      <option value="gemini-3.8-flash">gemini-3.8-flash (High Capacity Flash - 20 RPD)</option>
      <option value="gemini-flash-latest">gemini-flash-latest (Latest Flash Alias)</option>
    `;
  } else if (provider === "groq") {
    if (dom.colTranslateModel) dom.colTranslateModel.style.display = "flex";
    dom.selectTranslateModel.innerHTML = `
      <option value="qwen/qwen3.8-27b" selected>qwen/qwen3.8-27b (Qwen 3.8 27B / Classical Arabic Champion - 1,000 RPD)</option>
      <option value="openai/gpt-oss-120b">openai/gpt-oss-120b (Deep Academic 120B / الدقة التحقيقية العالية - 1,000 RPD)</option>
      <option value="allam-2-7b">allam-2-7b (Saudi Allam Arabic Model / علام السعودي للغة العربية)</option>
      <option value="openai/gpt-oss-20b">openai/gpt-oss-20b (Instant 20B)</option>
    `;
  } else if (provider === "google_unofficial") {
    if (dom.colTranslateModel) dom.colTranslateModel.style.display = "none";
  } else if (provider === "ollama") {
    if (dom.colTranslateModel) dom.colTranslateModel.style.display = "flex";
    dom.selectTranslateModel.innerHTML = `
      <option value="qwen2.5:32b" selected>qwen2.5:32b</option>
      <option value="qwen2.5:7b">qwen2.5:7b</option>
      <option value="llama3.2">llama3.2</option>
    `;
  }
  updateTranslateApiKeyStatus();
}

async function openTranslateModal() {
  if (!dom.modalTranslate) return;
  dom.modalTranslate.style.display = "flex";

  await loadUserApiKeys();
  updateTranslateApiKeyStatus();

  // Populate Arabic Source Pane
  const rawText = state.currentPageRawText || (dom.pageBodyText ? dom.pageBodyText.innerText : "");
  if (dom.translateArabicSource) {
    dom.translateArabicSource.contentEditable = "true";
    if (rawText && rawText.trim()) {
      dom.translateArabicSource.innerText = rawText;
    } else {
      dom.translateArabicSource.innerText = state.lang === "ar"
        ? "اكتب أو الصق نصاً عربياً هنا للترجمة والتحقيق، أو اختر صفحة كتاب من المكتبة..."
        : "Type or paste Arabic text here to translate, or select a book page from the library...";
    }
  }
  const arWords = rawText.trim() ? rawText.trim().split(/\s+/).length : 0;
  if (dom.translateArWordsCount) {
    dom.translateArWordsCount.textContent = `${arWords} ${state.lang === "ar" ? "كلمة" : "words"}`;
  }

  // Set meta title
  const bookTitle = state.activeBookMeta ? (state.activeBookMeta.book_name || state.activeBookMeta.title_ar || "") : "";
  if (dom.translatePageMeta) {
    dom.translatePageMeta.textContent = state.activeBookId
      ? `${bookTitle} · p. ${state.currentPageNum || state.currentSeq}`
      : (state.lang === "ar" ? "ترجمة مخصصة / نصوص حرة" : "Custom Text Translation");
  }

  // Reset or check cache
  state.cachedTranslationData = null;
  if (dom.translateCacheStatusBadge) dom.translateCacheStatusBadge.style.display = "none";
  if (dom.transCacheTimestamp) dom.transCacheTimestamp.textContent = "";
  if (dom.btnRefreshTranslate) dom.btnRefreshTranslate.style.display = "none";
  if (dom.btnCopyTranslation) dom.btnCopyTranslation.style.display = "none";
  if (dom.btnExportTranslationMd) dom.btnExportTranslationMd.style.display = "none";

  if (!state.activeBookId) {
    showTranslatePlaceholder();
    return;
  }

  const curLang = dom.selectTranslateLang ? dom.selectTranslateLang.value : ((state.defaultTranslationSettings && state.defaultTranslationSettings.lang) || "en");

  // Check if translation exists in disk cache
  try {
    const res = await fetch(`/api/translate/page`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        bkid: state.activeBookId,
        page_num: state.currentPageNum,
        seq: state.currentSeq,
        target_lang: curLang,
        force: false
      })
    });
    const data = await res.json();
    if (data.success && data.translation) {
      renderTranslationResult(data.translation, data.cached);
    } else {
      showTranslatePlaceholder();
    }
  } catch (e) {
    showTranslatePlaceholder();
  }

  dom.modalTranslate.style.display = "flex";
}

function closeTranslateModal() {
  if (dom.modalTranslate) dom.modalTranslate.style.display = "none";
}

function showTranslatePlaceholder() {
  if (!dom.translateEnglishResult) return;
  dom.translateEnglishResult.innerHTML = `
    <div class="translate-placeholder" id="translate-placeholder">
      <div class="trans-ph-icon">🌐</div>
      <p id="t-trans-ph-text">${state.lang === "ar" ? "اضغط على زر <strong>ترجمة الصفحة</strong> لبدء الترجمة التحقيقية الفورية، أو اختر المحرك المناسب أعلاه." : "Click <strong>Translate Page</strong> to generate instant scholarly translation."}</p>
      <p class="trans-ph-subtext">${state.lang === "ar" ? "تُحفظ الترجمة تلقائياً في مجلد الكاش المحلي <code>user/cache/translations/</code> لتصفح فوري مستقبلاً دون أي استهلاك إضافي." : "Translations are saved locally in <code>user/cache/translations/</code> for instant load on revisit."}</p>
    </div>
  `;
  if (dom.translateEnWordsCount) dom.translateEnWordsCount.textContent = "0 words";
}

/**
 * Format raw markdown text into styled, publication-grade HTML
 * Strips code fences, parses headers, bold, italics, quotes, Quran citations, and tokens.
 */
function formatMarkdownToHtml(rawText, targetLang = "en") {
  if (!rawText) return "";
  let clean = rawText.trim();

  // Strip code block fences if returned by model
  clean = clean.replace(/^```(?:markdown)?\s*\n?/i, "").replace(/\n?```\s*$/i, "").trim();

  // Convert Shamela structural tags (e.g. <span data-type='title' id=toc-855>...</span>) cleanly before escaping
  clean = clean
    .replace(/<span[^>]*data-type\s*=\s*['"]title['"][^>]*>([\s\S]*?)<\/span>/gi, "\n\n## $1\n\n")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/?(?:p|div)[^>]*>/gi, "\n\n")
    .replace(/<span[^>]*>([\s\S]*?)<\/span>/gi, "$1")
    .replace(/<font[^>]*>([\s\S]*?)<\/font>/gi, "$1");

  // Escape HTML characters
  let html = clean
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

  // Basmalah and honorific patterns from Islamic LLMs
  html = html.replace(/(?:\*\+|\+\*|\*\*\+)\s*(.*?)\s*(?:\+\*|\+\*\*|\*\+)/g, '<div class="trans-basmalah">✦ $1 ✦</div>');

  // Headings
  html = html.replace(/^###\s+(.+)$/gm, '<h4 class="trans-h4">$1</h4>');
  html = html.replace(/^##\s+(.+)$/gm, '<h3 class="trans-h3">$1</h3>');
  html = html.replace(/^#\s+(.+)$/gm, '<h2 class="trans-h2">$1</h2>');

  // Horizontal rules
  html = html.replace(/^(?:---|\*\*\*|___)\s*$/gm, '<hr class="trans-hr">');

  // Blockquotes
  html = html.replace(/^&gt;\s*(.+)$/gm, '<blockquote class="trans-quote">$1</blockquote>');

  // Bold
  html = html.replace(/\*\*(.+?)\*\*/g, '<strong class="trans-bold">$1</strong>');
  html = html.replace(/__(.+?)__/g, '<strong class="trans-bold">$1</strong>');

  // Italic
  html = html.replace(/\*([^\*\n]+?)\*/g, '<em class="trans-italic">$1</em>');
  html = html.replace(/_([^_\n]+?)_/g, '<em class="trans-italic">$1</em>');

  // Quran verse tags
  html = html.replace(/\[(?:Quran|Surah|القرآن|سورة)\s*([^\]]+)\]/gi, (match, ref) => {
    return `<span class="quran-ref-tag" title="Quranic Verse">📖 ${escapeHtml(match)}</span>`;
  });

  // Shamela citation tokens [bkid:page]
  html = html.replace(/\[(\d+):(\d+)\]/g, (match, b, p) => {
    return `<a href="#book=${b}&page=${p}" class="shamela-citation-token" title="Open Shamela Book ${b}, Page ${p}">[${b}:${p}]</a>`;
  });

  // Paragraphs
  const blocks = html.split(/\n{2,}/);
  const formattedBlocks = blocks.map(block => {
    block = block.trim();
    if (!block) return "";
    if (/^<(h[2-4]|hr|blockquote|div)\b/i.test(block)) {
      return block;
    }
    const lines = block.replace(/\n/g, "<br>");
    return `<p class="trans-p">${lines}</p>`;
  });

  const bodyContent = formattedBlocks.filter(Boolean).join("\n");

  let dirClass = "trans-ltr";
  if (targetLang === "ur") {
    dirClass = "trans-rtl trans-lang-ur";
  } else if (targetLang === "hi") {
    dirClass = "trans-ltr trans-lang-hi";
  } else if (targetLang === "hinglish") {
    dirClass = "trans-ltr trans-lang-hinglish";
  }

  return `<div class="formatted-trans-content ${dirClass}">${bodyContent}</div>`;
}

function updateQuickTranslateButtonState(isTranslated) {
  if (!dom.btnQuickTranslate || !dom.btnQuickTransLabel) return;
  if (isTranslated) {
    dom.btnQuickTranslate.classList.add("active-translating");
    dom.btnQuickTransLabel.textContent = state.lang === "ar" ? "الأصل (عربي)" : "Original (Arabic)";
    dom.btnQuickTranslate.title = state.lang === "ar" ? "العودة إلى النص العربي الأصلي" : "Click to view original Arabic";
  } else {
    dom.btnQuickTranslate.classList.remove("active-translating");
    dom.btnQuickTransLabel.textContent = state.lang === "ar" ? "ترجمة" : "Translate";
    dom.btnQuickTranslate.title = state.lang === "ar" ? "ترجمة سريعة فورية داخل الصفحة" : "Quick In-Place Page Translation";
  }
}

async function toggleQuickTranslation() {
  if (!state.activeBookId || !state.currentPageNum) {
    showToast(state.lang === "ar" ? "يرجى فتح صفحة كتاب أولاً" : "Please open a book page first", "warning");
    return;
  }

  // If already in translated view -> Revert to original Arabic
  if (state.isPageQuickTranslated) {
    if (state.currentPageOriginalHtml && dom.pageBodyText) {
      dom.pageBodyText.innerHTML = state.currentPageOriginalHtml;
      dom.pageBodyText.dir = "rtl";
    } else {
      renderCurrentPageText();
    }
    state.isPageQuickTranslated = false;
    updateQuickTranslateButtonState(false);
    showToast(state.lang === "ar" ? "تمت العودة إلى النص العربي الأصلي" : "Reverted to original Arabic text", "info");
    return;
  }

  // Not translated yet -> Perform Quick In-Place Translation
  const def = state.defaultTranslationSettings || { provider: "groq", model: "qwen/qwen3.8-27b", lang: "en" };
  const provider = def.provider || "groq";
  const model = def.model || "qwen/qwen3.8-27b";
  const targetLang = def.lang || "en";

  // Check if provider requires an API key and whether it is present
  if (provider === "groq" || provider === "gemini") {
    const hasKey = (state.userApiKeys || []).some(k => k.provider === provider || (k.name && k.name.toLowerCase().includes(provider)));
    if (!hasKey) {
      showToast(state.lang === "ar"
        ? `يرجى إدخال وحفظ مفتاح ${provider.toUpperCase()} في الإعدادات أولاً!`
        : `Please save your ${provider.toUpperCase()} API key in Settings first!`, "warning");
      openSettingsModal();
      return;
    }
  }

  // Save current Arabic HTML before replacing
  if (dom.pageBodyText) {
    state.currentPageOriginalHtml = dom.pageBodyText.innerHTML;
  }

  // Put button into loading state
  if (dom.btnQuickTranslate) dom.btnQuickTranslate.classList.add("loading-spin");
  if (dom.btnQuickTransLabel) dom.btnQuickTransLabel.textContent = state.lang === "ar" ? "جاري الترجمة..." : "Translating...";

  try {
    const rawSource = state.currentPageRawText || (dom.pageBodyText ? dom.pageBodyText.innerText.trim() : "");
    const rawText = rawSource
      .replace(/<span[^>]*data-type\s*=\s*['"]title['"][^>]*>([\s\S]*?)<\/span>/gi, "\n\n## $1\n\n")
      .replace(/<br\s*\/?>/gi, "\n")
      .replace(/<[^>]+>/g, " ")
      .replace(/[ \t]{2,}/g, " ")
      .trim();
    const bookTitle = state.activeBookMeta ? (state.activeBookMeta.book_name || "") : "";

    const res = await fetch("/api/translate/page", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        bkid: state.activeBookId,
        page_num: state.currentPageNum,
        seq: state.currentSeq,
        provider: provider,
        model: model,
        target_lang: targetLang,
        force: false,
        text: rawText,
        book_title: bookTitle
      })
    });

    const data = await res.json();
    if (!res.ok || data.error) {
      throw new Error(data.error || "Translation request failed");
    }

    const transRecord = data.translation;
    const formattedHtml = formatMarkdownToHtml(transRecord.translated_english, targetLang);
    const langNames = { en: "English", ur: "اردو فصیح", hinglish: "Hinglish", hi: "हिंदी" };
    const langLabel = langNames[targetLang] || targetLang;
    const cacheLabel = data.cached ? "💾 كاش محلي (Disk Cache)" : "✨ تم الحفظ في الكاش";

    const bannerHtml = `
      <div class="quick-trans-banner">
        <div class="banner-info">
          <span>🌐 <strong>ترجمة مباشرة (${langLabel})</strong> · ${escapeHtml(transRecord.provider)} (${escapeHtml(transRecord.model || "")})</span>
          <span class="badge-count" style="font-size:0.75rem;">${cacheLabel}</span>
        </div>
        <button class="btn-xs-revert" id="btn-quick-trans-revert" title="العودة للنص الأصلي">
          ↩ عرض الأصل (عربي)
        </button>
      </div>
    `;

    if (dom.pageBodyText) {
      dom.pageBodyText.innerHTML = bannerHtml + formattedHtml;
      dom.pageBodyText.dir = (targetLang === "ur") ? "rtl" : "ltr";
      const revertBtn = document.getElementById("btn-quick-trans-revert");
      if (revertBtn) {
        revertBtn.addEventListener("click", () => toggleQuickTranslation());
      }
    }

    state.isPageQuickTranslated = true;
    updateQuickTranslateButtonState(true);
    checkCachedTranslation();
    showToast(data.cached ? "تم تحميل الترجمة من الكاش فورياً!" : "تمت الترجمة المباشرة وحفظها في الكاش بنجاح!", "success");

  } catch (err) {
    if (state.currentPageOriginalHtml && dom.pageBodyText) {
      dom.pageBodyText.innerHTML = state.currentPageOriginalHtml;
    }
    state.isPageQuickTranslated = false;
    updateQuickTranslateButtonState(false);
    showToast("Translation Error: " + err.message, "error");
  } finally {
    if (dom.btnQuickTranslate) dom.btnQuickTranslate.classList.remove("loading-spin");
  }
}

function renderTranslationResult(record, isCached) {
  state.cachedTranslationData = record;
  const enText = record.translated_english || "";
  const targetLang = record.target_lang || (dom.selectTranslateLang ? dom.selectTranslateLang.value : "en");

  // Format English / Urdu text using publication-grade markdown parser
  const formattedHtml = formatMarkdownToHtml(enText, targetLang);

  if (dom.translateEnglishResult) {
    dom.translateEnglishResult.innerHTML = formattedHtml;
  }

  const enWords = enText.trim() ? enText.trim().split(/\s+/).length : 0;
  if (dom.translateEnWordsCount) {
    dom.translateEnWordsCount.textContent = `${enWords} words`;
  }

  if (dom.translateCacheStatusBadge) {
    dom.translateCacheStatusBadge.style.display = "inline-flex";
    dom.translateCacheStatusBadge.textContent = isCached ? "💾 مخزن محلياً (Disk Cache)" : "✨ مترجم حديثاً (Saved to Cache)";
  }

  if (dom.transCacheTimestamp && record.translated_at) {
    dom.transCacheTimestamp.textContent = `${record.translated_at} (${record.provider} / ${record.model || ""})`;
  }

  if (dom.btnRefreshTranslate) dom.btnRefreshTranslate.style.display = "inline-flex";
  if (dom.btnCopyTranslation) dom.btnCopyTranslation.style.display = "inline-flex";
  if (dom.btnExportTranslationMd) dom.btnExportTranslationMd.style.display = "inline-flex";

  if (dom.translateCachedIndicator) dom.translateCachedIndicator.style.display = "inline-block";
  if (dom.btnOpenTranslate) dom.btnOpenTranslate.classList.add("has-cached");
}

async function executeTranslate(forceBypassCache = false) {
  const provider = dom.selectTranslateProvider ? dom.selectTranslateProvider.value : "groq";
  const model = dom.selectTranslateModel ? dom.selectTranslateModel.value : "";
  const targetLang = dom.selectTranslateLang ? dom.selectTranslateLang.value : "en";
  let rawText = dom.translateArabicSource ? dom.translateArabicSource.innerText.trim() : (state.currentPageRawText || "");
  const bookTitle = state.activeBookMeta ? (state.activeBookMeta.book_name || "") : "Custom Translation";

  if (!rawText || rawText.startsWith("اكتب أو الصق") || rawText.startsWith("Type or paste")) {
    showToast(state.lang === "ar" ? "يرجى كتابة أو لصق نص عربي أولاً، أو اختيار صفحة من الكتاب." : "Please paste Arabic text or select a book page first.", "warning");
    return;
  }

  // Show loading state
  if (dom.translateEnglishResult) {
    dom.translateEnglishResult.innerHTML = `
      <div class="translate-loading-state">
        <div class="translate-spinner"></div>
        <p><strong>${state.lang === "ar" ? "جاري الترجمة والتحقيق العلمي..." : "Translating with scholarly fidelity..."}</strong></p>
        <span style="font-size:0.8rem;color:var(--text-muted);">${provider} · ${model || "default"} · ${targetLang}</span>
      </div>
    `;
  }

  if (dom.btnExecuteTranslate) dom.btnExecuteTranslate.disabled = true;

  try {
    const res = await fetch("/api/translate/page", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        bkid: state.activeBookId || "custom",
        page_num: state.currentPageNum || 1,
        seq: state.currentSeq || 1,
        provider: provider,
        model: model,
        target_lang: targetLang,
        force: forceBypassCache,
        text: rawText,
        book_title: bookTitle
      })
    });
    const data = await res.json();
    if (!res.ok || data.error) {
      throw new Error(data.error || "Translation request failed");
    }

    renderTranslationResult(data.translation, data.cached);
    showToast(state.lang === "ar" ? "تمت الترجمة وحفظها في الكاش بنجاح!" : "Translation completed and cached!", "success");
  } catch (err) {
    if (dom.translateEnglishResult) {
      dom.translateEnglishResult.innerHTML = `
        <div class="translate-placeholder" style="color:#dc3545;">
          <div class="trans-ph-icon">⚠️</div>
          <p><strong>Translation Error:</strong> ${escapeHtml(err.message)}</p>
          <button class="btn-primary btn-sm" onclick="openSettingsModal()" style="margin-top:10px;">Configure API Key in Settings (⚙️)</button>
        </div>
      `;
    }
    showToast(err.message, "error");
  } finally {
    if (dom.btnExecuteTranslate) dom.btnExecuteTranslate.disabled = false;
  }
}

function copyTranslationToClipboard() {
  if (!state.cachedTranslationData || !state.cachedTranslationData.translated_english) {
    showToast("No translation to copy", "warning");
    return;
  }
  const text = state.cachedTranslationData.translated_english;
  const citation = `\n\n[Source: ${state.cachedTranslationData.book_title || "Shamela Extended"} - Book ID: ${state.cachedTranslationData.bkid}, Page: ${state.cachedTranslationData.page_num}]`;
  navigator.clipboard.writeText(text + citation).then(() => {
    showToast(state.lang === "ar" ? "تم نسخ الترجمة مع التوثيق إلى الحافظة!" : "Copied translation with citation!", "success");
  });
}

function exportTranslationAsMarkdown() {
  if (!state.cachedTranslationData) return;
  const d = state.cachedTranslationData;
  const md = `---
title: "${d.book_title || 'Shamela Extended'}"
book_id: ${d.bkid}
page_number: ${d.page_num}
provider: "${d.provider}"
model: "${d.model || ''}"
target_lang: "${d.target_lang || 'en'}"
translated_at: "${d.translated_at}"
---

# ${d.book_title || 'Book'} — Page ${d.page_num}
*Translated via ${d.provider} (${d.model || ''}) on ${d.translated_at}*

## Original Classical Arabic (النص الأصلي)
${d.original_arabic}

---

## Verbatim Scholarly Translation (${d.target_lang || 'en'})
${d.translated_english}
`;

  const blob = new Blob([md], { type: "text/markdown;charset=utf-8" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `translation_book_${d.bkid}_page_${d.page_num}_${d.target_lang || 'en'}.md`;
  a.click();
  URL.revokeObjectURL(a.href);
  showToast(state.lang === "ar" ? "تم تصدير ملف الترجمة بنجاح!" : "Translation exported as Markdown!", "success");
}
