const CATEGORY_META = {
  "Offensive Operations": {
    className: "offensive",
    color: "#9a3c32",
    description: "Attack, siege, fire, capture, destruction, and offensive force.",
  },
  "Defensive Operations": {
    className: "defensive",
    color: "#3f627b",
    description: "Defense, readiness, protection, safety, and defensive positioning.",
  },
  "Military Manoeuvres": {
    className: "manoeuvres",
    color: "#aa7d2c",
    description: "Movement, terrain, formations, signals, camps, and ground categories.",
  },
  "Strategic Planning and Intelligence": {
    className: "strategic",
    color: "#496c4e",
    description: "Planning, calculation, command, intelligence, and the use of spies.",
  },
};

const CATEGORY_ORDER = Object.keys(CATEGORY_META);
const RENDERING_PROFILES = ["direct", "expanded", "explanatory"];
const METHOD_ORDER = [
  "Literal Translation",
  "Free Translation",
  "Explicitation",
  "Paraphrase",
  "Adaptation",
  "Omission",
];
const METHOD_META = {
  "Literal Translation": { color: "#506b7c", short: "Literal" },
  "Free Translation": { color: "#6f7351", short: "Free" },
  Explicitation: { color: "#9a3c32", short: "Explicitation" },
  Paraphrase: { color: "#496c4e", short: "Paraphrase" },
  Adaptation: { color: "#aa7d2c", short: "Adaptation" },
  Omission: { color: "#7b7b74", short: "Omission" },
};
const PURPOSE_ORDER = [
  "Terminological precision",
  "Operational guidance",
  "Strategic explanation",
  "Reader-oriented clarification",
];
const PURPOSE_META = {
  "Terminological precision": { color: "#506b7c", short: "Precision" },
  "Operational guidance": { color: "#8e2f2a", short: "Operation" },
  "Strategic explanation": { color: "#496c4e", short: "Strategy" },
  "Reader-oriented clarification": { color: "#aa7d2c", short: "Clarification" },
};
const ENGLISH_TERM_COLOR = "#738078";
const PAGE_COLUMNS = [
  { key: "id", label: "ID" },
  { key: "term_zh", label: "Chinese term" },
  { key: "term_en", label: "English term" },
  { key: "category", label: "Category" },
  { key: "translation_method", label: "Translation method" },
  { key: "translation_purpose", label: "Translation purpose" },
  { key: "word_type", label: "Term type" },
  { key: "rendering_profile", label: "Rendering profile" },
  { key: "source_text", label: "Chinese source" },
  { key: "target_text", label: "Giles translation" },
  { key: "human_checked", label: "Checked" },
  { key: "source_url", label: "Source" },
];
const TABLE_HEADER_KEYS = {
  id: "tableId",
  term_zh: "tableChineseTerm",
  term_en: "tableEnglishTerm",
  category: "tableCategory",
  translation_method: "tableTranslationMethod",
  translation_purpose: "tableTranslationPurpose",
  word_type: "tableTermType",
  rendering_profile: "tableRenderingProfile",
  source_text: "tableChineseSource",
  target_text: "tableGilesTranslation",
  human_checked: "tableChecked",
  source_url: "tableSource",
};

const MESSAGES = {
  en: {
    skip: "Skip to content",
    brandTitle: "The Art of War",
    brandSubtitle: "Bilingual Corpus",
    brandHome: "The Art of War corpus home",
    primaryNav: "Primary navigation",
    language: "Language",
    navOverview: "Overview",
    navExplore: "Explore corpus",
    navCodebook: "Codebook",
    navReport: "Learning Report",
    navAi: "AI Use Declaration",
    researchEyebrow: "Skopos theory · bilingual corpus",
    codebookHeroKicker: "Codebook · project classification",
    codebookHeroTitle: "How the corpus is coded",
    codebookHeroLede:
      "The four categories describe the dominant military function of a source passage. They are analytical categories for this Skopos study, not part-of-speech labels and not categories quoted directly from Skopos theory.",
    reportHeroKicker: "Learning report",
    reportHeroTitle:
      "Lionel Giles’s English Translation of The Art of War: A Skopos-Theoretical Analysis",
    reportHeroLede:
      "A corpus-based study of how Giles’s translation methods mediate four military categories and the purposes those renderings serve.",
    aiHeroKicker: "Responsible use",
    aiHeroTitle: "AI Use Declaration",
    aiHeroLede:
      "This statement records the generative AI tools used in the project, the work they assisted, the limits of that assistance, and the corrections made through human review.",
    factEntries: "corpus entries",
    factHumanChecked: "human checked",
    factCategories: "functional categories",
    factAlignedEntries: "aligned entries",
    factQuestions: "research questions",
    factPrimaryTool: "primary generative AI tool",
    factModel: "model identified for this work",
    humanReviewTitle: "Human review",
    factHumanReview: "required for corpus claims",
    homeTitle: "The Art of War Bilingual Corpus",
    searchTitle: "Explore | The Art of War Bilingual Corpus",
    codebookTitle: "Codebook | The Art of War Bilingual Corpus",
    reportTitle: "Learning Report | The Art of War Bilingual Corpus",
    aiTitle: "AI Use Declaration | The Art of War Bilingual Corpus",
    heroTitle:
      "Lionel Giles’s English Translation<br>of <em>The Art of War</em>",
    heroLede:
      "A Skopos-Theoretical Analysis of how four military categories flow through translation methods toward identifiable translation purposes in a 547-entry bilingual corpus.",
    heroExplore: "Explore the corpus",
    heroAbout: "About the data",
    loadingCorpus: "Loading the local corpus…",
    corpusSummary: "Corpus summary",
    panelKicker: "Corpus at a glance",
    entries: "entries",
    categories: "categories",
    humanChecked: "human checked",
    panelNote:
      "Chinese source sentences and English translations are linked to their specific Chinese Text Project passages.",
    categoriesEyebrow: "Research categories",
    categoriesTitle: "Four ways to read the corpus",
    categoriesDescription:
      "Every entry follows its assigned research category. The classification is conceptual, not part of speech.",
    toolsEyebrow: "Exploration tools",
    toolsTitle: "Search, compare, and follow a term",
    toolsDescription:
      "The explorer uses four complementary views. Filters and a selected term are held in the page URL, so an exact view can be shared.",
    homeNetworkTitle: "Interactive translation network",
    homeNetworkDescription:
      "Trace a Chinese keyword to its English renderings and onward to other Chinese terms that reuse the same translation.",
    homeSankeyTitle: "Three-layer Sankey diagram",
    homeSankeyDescription:
      "Follow exact corpus records from military category through translation method to translation purpose, with every band linked to the table.",
    homeTreemapTitle: "Purpose treemap",
    homeTreemapDescription:
      "Compare the translation purposes visible within each military category, then filter the rest of the site by clicking a tile.",
    homeKwicTitle: "Bilingual KWIC",
    homeKwicDescription:
      "Inspect a term in Chinese and English context, with direct links to the corresponding ctext passage.",
    featuredEyebrow: "From the corpus",
    featuredTitle: "Frequently represented Chinese terms",
    featuredDescription:
      "Select a term to open the explorer with search and filters preserved.",
    loadingTerms: "Loading terms…",
    sourcesEyebrow: "Sources and method",
    sourcesTitle: "Sourced from the Chinese Text Project",
    sourceText:
      'The Chinese source passages and Lionel Giles’s English translations come from <cite>The Art of War</cite> at the <a href="https://ctext.org/art-of-war" target="_blank" rel="noreferrer">Chinese Text Project</a>. Each entry links to the specific ctext passage used.',
    corpusCount:
      'The final corpus contains <span id="home-completeness-note">{count} non-empty records</span> across four research categories. Search covers Chinese terms, English terms, source passages, and translations.',
    privacyText:
      "The website reads the corpus from a local JSON file. It does not send corpus text or visitor searches to an external service.",
    encodingText:
      "Chinese text is preserved in UTF-8. Human-check status is kept separate from the category classification.",
    footerSource:
      "Chinese source text and Lionel Giles translation: Chinese Text Project.",
    footerStatic: "Static site · No server-side processing",
    footerUrlState: "Filters and selections are stored in this page’s URL.",
    githubRepo: "GitHub repository",
    noscript: "This explorer requires JavaScript to load and filter the local corpus.",
    loadErrorTitle: "Unable to load the corpus.",
    loadErrorHelp:
      "Open the site through a local HTTP preview rather than directly from the filesystem.",
    loadedEntries: "Loaded {count} corpus entries.",
    explorerEyebrow: "Corpus explorer",
    explorerTitle:
      "Search every Chinese term, English translation, and source passage.",
    explorerIntro:
      "All views use the same filtered records. Click a term in any visualization to search it; the filters, selected term, graph density, and selected KWIC term remain in the URL.",
    derivedCodeNote:
      "Translation methods and purposes are documented analytical codes derived from the existing Chinese–English term pairs. They are not original workbook fields or claims about Giles’s private intention.",
    searchFilters: "Search and filters",
    searchLabel: "Search the corpus",
    searchPlaceholder: "Search 攻, victory, terrain…",
    category: "Category",
    allCategories: "All categories",
    translationMethod: "Translation method",
    allMethods: "All translation methods",
    translationPurpose: "Translation purpose",
    allPurposes: "All translation purposes",
    methodLiteral: "Literal Translation",
    methodFree: "Free Translation",
    methodExplicitation: "Explicitation",
    methodOmission: "Omission",
    methodParaphrase: "Paraphrase",
    methodAdaptation: "Adaptation",
    purposePrecision: "Terminological precision",
    purposeOperation: "Operational guidance",
    purposeStrategy: "Strategic explanation",
    purposeClarification: "Reader-oriented clarification",
    renderingProfile: "Rendering profile",
    allProfiles: "All rendering profiles",
    directRendering: "Direct: 1 word",
    expandedRendering: "Expanded: 2-4 words",
    explanatoryRendering: "Explanatory: 5+ words",
    allRecords: "All records",
    checked: "Checked",
    notChecked: "Not checked",
    reset: "Reset",
    currentView: "Current view",
    loadingCorpusShort: "Loading corpus…",
    noResultsTitle: "No entries match this view.",
    noResultsDescription: "Try a broader keyword or reset one of the filters.",
    clearSearchFilters: "Clear search and filters",
    relational: "Relational",
    networkTitle: "Interactive translation network",
    networkCaption:
      "How do Giles’s lexical choices vary across military contexts, and how do shared Chinese-to-English links contribute to the translation’s purposes?",
    topChineseTerms: "Top Chinese terms",
    linkedChineseTerms: "Linked Chinese terms",
    includeSharedTerms: "Include terms linked by shared translations",
    minimumLink: "Minimum repeated link",
    oneEntry: "1 entry",
    twoEntries: "2 entries",
    threeEntries: "3+ entries",
    zoomControls: "Network zoom controls",
    networkAria:
      "Interactive network of Chinese terms and English translations",
    networkHelp:
      "Scroll to zoom · drag the background to pan · drag a node to pin · double-click a node to unpin. Every node and link comes from exact term pairs in the corpus.",
    relationalFlow: "Relational flow",
    sankeyTitle: "Category → method → purpose",
    sankeyCaption:
      "How does Giles employ different translation strategies across the four military categories?",
    sankeyAria:
      "Three-layer Sankey diagram from military categories through translation methods to translation purposes",
    methodsHeading: "Methods",
    purposesHeading: "Purposes",
    methodCatalog: "Method codebook",
    methodOmissionNote:
      "Omission is retained as a code but has no term-level records: every corpus entry contains an explicit English counterpart.",
    hierarchical: "Hierarchical",
    treemapTitle: "Military categories by translation purpose",
    treemapCaption:
      "What translation purposes are reflected in Giles’s translation across the four categories?",
    treemapAria:
      "Hierarchical treemap of four military categories subdivided by derived translation purpose",
    distributional: "Distributional",
    heatmapTitle: "Skopos strategy heatmap",
    heatmapCaption:
      "How does Giles’s degree of lexical expansion vary across the four Skopos-oriented source categories?",
    heatmapAria:
      "Heatmap of research categories by English rendering profile",
    scatterTitle: "Translation variability scatter",
    scatterCaption:
      "Which Chinese terms receive the most varied and most lexically expanded English renderings in the current view?",
    scatterAria:
      "Scatter plot of Chinese terms by distinct English renderings and average English term length",
    minimumRenditions: "Minimum distinct translations",
    tableRenderingProfile: "Rendering profile",
    distinctTranslations: "Distinct English translations",
    translationVariants: "{count} distinct English translations",
    averageEnglishWords: "Average English words",
    lexical: "Lexical",
    kwicTitle: "Bilingual KWIC",
    kwicCaption:
      "How is a selected Chinese term used in its Chinese sentence and the corresponding Giles translation?",
    termContext: "Term in context",
    tabularView: "Tabular view",
    tableTitle: "Filtered corpus entries",
    tableCaption:
      "Which records match the current search and filters, and how do their source fields compare?",
    rows: "Rows",
    otherTerms: "Other terms",
    tableId: "ID",
    tableChineseTerm: "Chinese term",
    tableEnglishTerm: "English term",
    tableCategory: "Category",
    tableTranslationMethod: "Translation method",
    tableTranslationPurpose: "Translation purpose",
    tableTermType: "Term type",
    tableChineseSource: "Chinese source",
    tableGilesTranslation: "Giles translation",
    tableChecked: "Checked",
    tableSource: "Source",
    exportCsv: "Export filtered CSV",
    previous: "Previous",
    next: "Next",
    dataNote: "Data note",
    entriesLabel: "Entries",
    chineseTerms: "Chinese terms",
    englishTerms: "English terms",
    checkedLabel: "Checked",
    methodLabel: "Method",
    purposeLabel: "Purpose",
    pageOf: "Page {page} of {pages} · {count} rows",
    links: "{links} links · {terms} Chinese terms",
    networkBadge: "{translations} translations · {related} linked terms",
    networkBadgeEnglish:
      "{chinese} Chinese terms · {translations} other translations",
    centerTerm: "Center term",
    relatedChineseTerm: "Related Chinese term",
    translationSharedBy: "Shared by {count} Chinese terms",
    noChartData: "No records match the current search and filters.",
    noVariationData:
      "No Chinese terms meet the selected minimum of distinct translations.",
    noCategoryData: "No category flows match this view.",
    noTreemapData: "No category shares match this view.",
    noTerms: "No terms",
    noContexts: "No contexts match this view.",
    noBilingualContexts: "No bilingual contexts were found.",
    chineseSource: "Chinese source",
    gilesTranslation: "Lionel Giles translation",
    openCtext: "Open ctext passage",
    ctext: "ctext",
    noTableResults: "No entries match the current view.",
    categoryPhrase: "{category}",
    finalCorpusNote:
      "The final corpus contains {count} non-empty records across {categories} research categories.",
    englishTranslation: "English translation",
    connectedTerms: "{count} connected translation terms",
    entriesCount: "{count} entries",
    fileName: "art-of-war-filtered-corpus.csv",
  },
  "zh-Hant": {
    skip: "跳至主要內容",
    brandTitle: "孫子兵法",
    brandSubtitle: "雙語語料庫",
    brandHome: "孫子兵法語料庫首頁",
    primaryNav: "主要導覽",
    language: "語言",
    navOverview: "概覽",
    navExplore: "探索語料庫",
    navCodebook: "分類準則",
    navReport: "學習報告",
    navAi: "AI 使用聲明",
    researchEyebrow: "目的論 · 雙語語料庫",
    codebookHeroKicker: "分類準則 · 專案編碼",
    codebookHeroTitle: "語料如何編碼",
    codebookHeroLede:
      "四個分類描述原文段落的主要軍事功能，是本目的論研究的分析分類；它們既非詞性標籤，也不是直接引自目的論的既有類目。",
    reportHeroKicker: "學習報告",
    reportHeroTitle:
      "Lionel Giles《孫子兵法》英譯：目的論視角分析",
    reportHeroLede:
      "以語料為基礎，考察 Giles 的翻譯方法如何中介四個軍事分類，以及各類譯法所服務的翻譯目的。",
    aiHeroKicker: "負責任使用",
    aiHeroTitle: "AI 使用聲明",
    aiHeroLede:
      "本聲明記錄專案使用的生成式 AI 工具、協助範圍、相關限制，以及經人工審閱後作出的修正。",
    factEntries: "語料條目",
    factHumanChecked: "已人工核對",
    factCategories: "功能分類",
    factAlignedEntries: "對齊條目",
    factQuestions: "研究問題",
    factPrimaryTool: "主要生成式 AI 工具",
    factModel: "本案工作標示之模型",
    humanReviewTitle: "人工審閱",
    factHumanReview: "所有語料論述均須人工審閱",
    homeTitle: "孫子兵法雙語語料庫",
    searchTitle: "探索｜孫子兵法雙語語料庫",
    codebookTitle: "分類準則｜孫子兵法雙語語料庫",
    reportTitle: "學習報告｜孫子兵法雙語語料庫",
    aiTitle: "AI 使用聲明｜孫子兵法雙語語料庫",
    heroTitle:
      "Lionel Giles《孫子兵法》英譯<br><em>目的論視角分析</em>",
    heroLede:
      "以 547 條雙語語料為基礎，考察四類軍事語境如何經由翻譯方法流向可辨識的翻譯目的。",
    heroExplore: "探索語料庫",
    heroAbout: "關於資料",
    loadingCorpus: "正在載入本地語料…",
    corpusSummary: "語料摘要",
    panelKicker: "語料概覽",
    entries: "條目",
    categories: "分類",
    humanChecked: "已人工核對",
    panelNote: "中文原文與英文譯文均連結至中國哲學書電子化計劃的具體段落。",
    categoriesEyebrow: "研究分類",
    categoriesTitle: "四種閱讀語料的方式",
    categoriesDescription:
      "每條語料均依既定研究分類整理，重點在概念脈絡，而非詞性。",
    toolsEyebrow: "探索工具",
    toolsTitle: "搜尋、比較並追蹤詞語",
    toolsDescription:
      "探索頁提供四種互補檢視。篩選條件、選定詞語與圖形參數均保存在網址中，可分享完整檢視。",
    homeNetworkTitle: "互動翻譯關係網絡",
    homeNetworkDescription:
      "由中文關鍵詞追蹤其 Giles 英譯，再連接共用同一英譯的其他中文詞語。",
    homeSankeyTitle: "三層 Sankey 圖",
    homeSankeyDescription:
      "追蹤每條語料從軍事分類、翻譯方法到翻譯目的的流向；所有帶狀連結均可回到表格。",
    homeTreemapTitle: "翻譯目的樹狀圖",
    homeTreemapDescription:
      "比較四類軍事語境中的翻譯目的，並可點擊方塊同步篩選整個網站。",
    homeKwicTitle: "雙語關鍵詞語境",
    homeKwicDescription:
      "同時檢視詞語在中文原句與 Giles 英譯中的語境，並直接前往對應的 ctext 段落。",
    featuredEyebrow: "語料選讀",
    featuredTitle: "出現頻率較高的中文詞語",
    featuredDescription: "選取詞語即可在保留搜尋與篩選條件的情況下開啟探索頁。",
    loadingTerms: "正在載入詞語…",
    sourcesEyebrow: "來源與方法",
    sourcesTitle: "資料源自中國哲學書電子化計劃",
    sourceText:
      '中文原文與 Lionel Giles 英譯來自 <a href="https://ctext.org/art-of-war" target="_blank" rel="noreferrer">中國哲學書電子化計劃</a>的 <cite>The Art of War</cite>。每條語料均連結至實際使用的 ctext 段落。',
    corpusCount:
      '最終語料包含 <span id="home-completeness-note">{count} 條非空記錄</span>，分屬四個研究分類。搜尋範圍涵蓋中文詞語、英文詞語、原文段落與譯文。',
    privacyText:
      "網站僅從本地 JSON 檔讀取語料，不會將語料內容或訪客搜尋傳送至外部服務。",
    encodingText:
      "中文以 UTF-8 完整保留；人工核對狀態與研究分類分開呈現。",
    footerSource:
      "中文原文與 Lionel Giles 英譯來源：中國哲學書電子化計劃。",
    footerStatic: "靜態網站 · 無伺服器端處理",
    footerUrlState: "篩選條件與選取狀態均保存在本頁網址中。",
    githubRepo: "GitHub 儲存庫",
    noscript: "此探索工具需要 JavaScript 才能載入與篩選本地語料。",
    loadErrorTitle: "無法載入語料。",
    loadErrorHelp: "請透過本地 HTTP 預覽開啟網站，不要直接從檔案系統開啟。",
    loadedEntries: "已載入 {count} 條語料。",
    explorerEyebrow: "語料庫探索器",
    explorerTitle: "搜尋每個中文詞語、英文譯文與原文段落。",
    explorerIntro:
      "所有檢視均使用同一批篩選結果。點擊任一圖形中的詞語即可搜尋；篩選條件、選定詞語、圖形密度與 KWIC 詞語均保存在網址中。",
    derivedCodeNote:
      "翻譯方法與目的均依現有中英詞項配對推導，並在 Codebook 中明示規則；它們不是原始欄位，也不宣稱揭示 Giles 的私人意圖。",
    searchFilters: "搜尋與篩選",
    searchLabel: "搜尋語料",
    searchPlaceholder: "搜尋「攻」、victory、terrain…",
    category: "研究分類",
    allCategories: "全部分類",
    translationMethod: "翻譯方法",
    allMethods: "全部翻譯方法",
    translationPurpose: "翻譯目的",
    allPurposes: "全部翻譯目的",
    methodLiteral: "直譯",
    methodFree: "意譯",
    methodExplicitation: "顯化",
    methodOmission: "省略",
    methodParaphrase: "釋義",
    methodAdaptation: "改寫",
    purposePrecision: "術語精確",
    purposeOperation: "行動指引",
    purposeStrategy: "戰略說明",
    purposeClarification: "讀者導向澄清",
    renderingProfile: "英譯呈現類型",
    allProfiles: "全部英譯呈現類型",
    directRendering: "直接：1 個詞",
    expandedRendering: "擴展：2-4 個詞",
    explanatoryRendering: "解釋：5 個詞以上",
    allRecords: "全部記錄",
    checked: "已核對",
    notChecked: "未核對",
    reset: "重設",
    currentView: "目前檢視",
    loadingCorpusShort: "正在載入語料…",
    noResultsTitle: "目前檢視沒有符合的條目。",
    noResultsDescription: "請嘗試更廣泛的關鍵詞，或重設部分篩選條件。",
    clearSearchFilters: "清除搜尋與篩選",
    relational: "關聯結構",
    networkTitle: "互動翻譯關係網絡",
    networkCaption:
      "Giles 的詞彙選擇如何隨軍事語境變化，共享的中英詞項連結又如何服務於翻譯目的？",
    topChineseTerms: "顯示中文詞語數",
    linkedChineseTerms: "相連中文詞語數",
    includeSharedTerms: "顯示經共享英譯相連的其他中文詞語",
    minimumLink: "最低重複連結",
    oneEntry: "1 條",
    twoEntries: "2 條",
    threeEntries: "3 條以上",
    zoomControls: "網絡縮放控制",
    networkAria: "中文詞語與英文譯文的互動關係網絡",
    networkHelp:
      "滾輪縮放 · 拖曳背景平移 · 拖曳節點可固定 · 雙擊節點可解除固定。所有節點與連線均來自語料中的實際詞項配對。",
    relationalFlow: "關聯流向",
    sankeyTitle: "分類 → 方法 → 目的",
    sankeyCaption:
      "Giles 如何在四類軍事語境中運用不同的翻譯策略？",
    sankeyAria: "從軍事分類經翻譯方法流向翻譯目的的三層 Sankey 圖",
    methodsHeading: "翻譯方法",
    purposesHeading: "翻譯目的",
    methodCatalog: "方法編碼表",
    methodOmissionNote:
      "「省略」保留為方法代碼，但沒有詞項層記錄：現有每條語料都有明確的英文對應。",
    hierarchical: "層級結構",
    treemapTitle: "軍事分類中的翻譯目的",
    treemapCaption:
      "Giles 的英譯在四個軍事分類中反映出哪些翻譯目的？",
    treemapAria: "四類軍事語境依翻譯目的細分的階層樹狀圖",
    distributional: "分布分析",
    heatmapTitle: "目的論翻譯策略熱圖",
    heatmapCaption:
      "Giles 的詞彙擴展程度如何在四個目的論研究分類之間變化？",
    heatmapAria: "研究分類與英譯呈現類型的熱圖",
    scatterTitle: "譯法變異散點圖",
    scatterCaption:
      "目前檢視中，哪些中文詞語獲得最多樣、且英文詞語長度較大的譯法？",
    scatterAria:
      "依不同英譯數量與平均英文詞語長度呈現中文詞語的散點圖",
    minimumRenditions: "最少不同英譯數",
    tableRenderingProfile: "英譯呈現類型",
    distinctTranslations: "不同英譯數",
    translationVariants: "{count} 種不同英譯",
    averageEnglishWords: "平均英文詞數",
    lexical: "詞彙檢視",
    kwicTitle: "雙語關鍵詞語境",
    kwicCaption:
      "選定的中文詞語如何出現在中文原句與對應的 Giles 英譯中？",
    termContext: "語境中的詞語",
    tabularView: "表格檢視",
    tableTitle: "篩選後的語料條目",
    tableCaption:
      "哪些記錄符合目前搜尋與篩選條件？它們的原文與譯文欄位如何對應？",
    rows: "每頁列數",
    otherTerms: "其他詞語",
    tableId: "ID",
    tableChineseTerm: "中文詞語",
    tableEnglishTerm: "英文詞語",
    tableCategory: "研究分類",
    tableTranslationMethod: "翻譯方法",
    tableTranslationPurpose: "翻譯目的",
    tableTermType: "詞項類型",
    tableChineseSource: "中文原文",
    tableGilesTranslation: "Giles 英譯",
    tableChecked: "已核對",
    tableSource: "來源",
    exportCsv: "匯出目前篩選 CSV",
    previous: "上一頁",
    next: "下一頁",
    dataNote: "資料說明",
    entriesLabel: "條目",
    chineseTerms: "中文詞語",
    englishTerms: "英文詞語",
    checkedLabel: "已核對",
    methodLabel: "方法",
    purposeLabel: "目的",
    pageOf: "第 {page} 頁，共 {pages} 頁 · {count} 列",
    links: "{links} 條連結 · {terms} 個中文詞語",
    networkBadge: "{translations} 個英譯 · {related} 個相連詞語",
    networkBadgeEnglish:
      "{chinese} 個中文詞語 · {translations} 個其他英譯",
    centerTerm: "中心詞語",
    relatedChineseTerm: "相關中文詞語",
    translationSharedBy: "與 {count} 個中文詞語共用",
    noChartData: "目前搜尋與篩選沒有符合資料。",
    noVariationData: "目前沒有中文詞語達到所選的最低不同英譯數。",
    noCategoryData: "目前檢視沒有分類流向資料。",
    noTreemapData: "目前檢視沒有分類比例資料。",
    noTerms: "沒有詞語",
    noContexts: "目前檢視沒有可用語境。",
    noBilingualContexts: "找不到雙語語境。",
    chineseSource: "中文原文",
    gilesTranslation: "Lionel Giles 英譯",
    openCtext: "開啟 ctext 段落",
    ctext: "ctext",
    noTableResults: "目前檢視沒有符合的條目。",
    categoryPhrase: "{category}",
    finalCorpusNote:
      "最終語料包含 {count} 條非空記錄，分屬 {categories} 個研究分類。",
    englishTranslation: "英文譯文",
    connectedTerms: "連結至 {count} 個譯文詞語",
    entriesCount: "{count} 條",
    fileName: "sunzi-bilingual-filtered-corpus.csv",
  },
};

const CATEGORY_LABELS = {
  en: Object.fromEntries(CATEGORY_ORDER.map((category) => [category, category])),
  "zh-Hant": {
    "Offensive Operations": "攻勢作戰",
    "Defensive Operations": "防禦作戰",
    "Military Manoeuvres": "軍事機動",
    "Strategic Planning and Intelligence": "戰略籌劃與情報",
  },
};

const CATEGORY_DESCRIPTIONS = {
  en: Object.fromEntries(
    CATEGORY_ORDER.map((category) => [category, CATEGORY_META[category].description])
  ),
  "zh-Hant": {
    "Offensive Operations": "攻擊、圍城、火攻、俘獲、毀壞與進攻略勢。",
    "Defensive Operations": "防禦、戒備、保全、安全與防禦部署。",
    "Military Manoeuvres": "行軍、地形、陣形、號令、宿營與戰場機動。",
    "Strategic Planning and Intelligence": "謀劃、計算、統帥、情報與用間。",
  },
};

const METHOD_LABEL_KEYS = {
  "Literal Translation": "methodLiteral",
  "Free Translation": "methodFree",
  Explicitation: "methodExplicitation",
  Omission: "methodOmission",
  Paraphrase: "methodParaphrase",
  Adaptation: "methodAdaptation",
};

const PURPOSE_LABEL_KEYS = {
  "Terminological precision": "purposePrecision",
  "Operational guidance": "purposeOperation",
  "Strategic explanation": "purposeStrategy",
  "Reader-oriented clarification": "purposeClarification",
};

let corpus = null;
let filtered = [];
let state = null;
let currentLanguage = "en";
let searchDebounce = null;
let networkModel = null;
let networkTransform = { x: 0, y: 0, k: 1 };
const pinnedNetworkNodes = new Map();

document.addEventListener("DOMContentLoaded", init);

async function init() {
  currentLanguage = resolveLanguage();
  bindLanguageSwitch();
  applyLanguage();
  try {
    corpus = await loadCorpus();
    if (corpus?.error) {
      showLoadError(corpus.error);
      return;
    }
    const page = document.body.dataset.page;
    if (page === "home") {
      initHome();
    } else if (page === "search") {
      initSearch();
    } else {
      initDocumentPage();
    }
  } catch (error) {
    console.error(error);
    showLoadError(t("loadErrorHelp"));
  }
}

function resolveLanguage() {
  const queryLanguage = new URLSearchParams(window.location.search).get("lang");
  if (queryLanguage === "zh-Hant" || queryLanguage === "en") {
    return queryLanguage;
  }
  try {
    const stored = window.localStorage.getItem("art-of-war-language");
    if (stored === "zh-Hant" || stored === "en") return stored;
  } catch {
    // Local storage can be unavailable in privacy-restricted contexts.
  }
  return "en";
}

function bindLanguageSwitch() {
  document.querySelectorAll("[data-lang]").forEach((button) => {
    button.addEventListener("click", () => {
      setLanguage(button.dataset.lang);
    });
  });
}

function setLanguage(language) {
  if (
    !["en", "zh-Hant"].includes(language) ||
    language === currentLanguage
  ) {
    return;
  }
  currentLanguage = language;
  try {
    window.localStorage.setItem("art-of-war-language", language);
  } catch {
    // Language still works for the current visit when storage is unavailable.
  }
  applyLanguage();
  if (!corpus) {
    updateHomeLanguageUrl();
    return;
  }
  if (document.body.dataset.page === "home") {
    updateHomeLanguageUrl();
    initHome();
  } else if (document.body.dataset.page === "search") {
    state.lang = language;
    populateCategoryFilter();
    populateMethodFilter();
    populatePurposeFilter();
    setSearchControls();
    renderAll();
  } else {
    updateHomeLanguageUrl();
    initDocumentPage();
  }
}

function applyLanguage() {
  document.documentElement.lang =
    currentLanguage === "zh-Hant" ? "zh-Hant" : "en";
  document.title = document.body.dataset.titleKey
    ? t(document.body.dataset.titleKey)
    : document.body.dataset.page === "home"
      ? t("homeTitle")
      : t("searchTitle");

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    element.textContent = t(key);
  });
  document.querySelectorAll("[data-i18n-html]").forEach((element) => {
    const key = element.dataset.i18nHtml;
    element.innerHTML = t(key);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    element.setAttribute("placeholder", t(element.dataset.i18nPlaceholder));
  });
  document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
    element.setAttribute("aria-label", t(element.dataset.i18nAriaLabel));
  });
  document.querySelectorAll("[data-lang]").forEach((button) => {
    button.setAttribute(
      "aria-pressed",
      String(button.dataset.lang === currentLanguage)
    );
  });
  document.querySelectorAll("[data-lang-content]").forEach((element) => {
    element.hidden = element.dataset.langContent !== currentLanguage;
  });
}

function updateHomeLanguageUrl() {
  const params = new URLSearchParams(window.location.search);
  if (currentLanguage === "zh-Hant") {
    params.set("lang", "zh-Hant");
  } else {
    params.delete("lang");
  }
  const query = params.toString();
  window.history.replaceState(
    null,
    "",
    `${window.location.pathname}${query ? `?${query}` : ""}${window.location.hash}`
  );
}

function t(key, values = {}) {
  const template =
    MESSAGES[currentLanguage]?.[key] ?? MESSAGES.en[key] ?? key;
  return template.replace(/\{(\w+)\}/g, (_, name) =>
    String(values[name] ?? `{${name}}`)
  );
}

function categoryLabel(category) {
  return CATEGORY_LABELS[currentLanguage]?.[category] ?? category;
}

function categoryDescription(category) {
  return (
    CATEGORY_DESCRIPTIONS[currentLanguage]?.[category] ??
    CATEGORY_META[category]?.description ??
    ""
  );
}

function methodLabel(method) {
  return t(METHOD_LABEL_KEYS[method] || method);
}

function purposeLabel(purpose) {
  return t(PURPOSE_LABEL_KEYS[purpose] || purpose);
}

function languageCount(count) {
  return currentLanguage === "zh-Hant" ? `${count} 條` : `${count} entries`;
}

async function loadCorpus() {
  const response = await fetch("./data/corpus.json", { cache: "no-store" });
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }
  const payload = await response.json();
  if (!Array.isArray(payload.entries) || payload.entries.length === 0) {
    throw new Error("Corpus contains no entries.");
  }
  return payload;
}

function showLoadError(message) {
  const target =
    document.querySelector("[role='status']") || document.getElementById("main");
  if (target) {
    target.innerHTML = `<strong>${escapeHtml(
      t("loadErrorTitle")
    )}</strong><br>${escapeHtml(message)}`;
  }
}

function initHome() {
  const categoryCounts = countBy(corpus.entries, (entry) => entry.category);
  document.getElementById("home-entry-count").textContent = formatNumber(
    corpus.entry_count
  );
  document.getElementById("home-category-count").textContent =
    CATEGORY_ORDER.length;
  document.getElementById("home-checked-count").textContent = formatNumber(
    corpus.human_checked_count
  );

  const dataStatus = document.getElementById("home-data-status");
  dataStatus.textContent = t("loadedEntries", {
    count: formatNumber(corpus.entry_count),
  });

  document.getElementById("home-category-grid").innerHTML = CATEGORY_ORDER.map(
    (category, index) => {
      const meta = CATEGORY_META[category];
      const count = categoryCounts.get(category) || 0;
      const href = searchUrl({ category });
      return `
        <a class="category-card ${meta.className}" href="${escapeAttr(href)}">
          <span class="category-index">0${index + 1}</span>
          <div>
            <h3>${escapeHtml(categoryLabel(category))}</h3>
            <p>${escapeHtml(categoryDescription(category))}</p>
            <strong>${formatNumber(count)}</strong>
          </div>
        </a>
      `;
    }
  ).join("");

  const termCounts = new Map();
  for (const entry of corpus.entries) {
    const item = termCounts.get(entry.term_zh) || {
      term: entry.term_zh,
      count: 0,
    };
    item.count += 1;
    termCounts.set(entry.term_zh, item);
  }
  const featured = [...termCounts.values()]
    .sort((a, b) => b.count - a.count || a.term.localeCompare(b.term, "zh"))
    .slice(0, 16);
  document.getElementById("home-featured-terms").innerHTML = featured
    .map(
      (item) => `
        <a class="term-pill" href="${escapeAttr(
          searchUrl({ q: item.term, selected: item.term, kwic: item.term })
        )}">
          ${escapeHtml(item.term)}
          <small>${escapeHtml(
            t("entriesCount", { count: item.count })
          )}</small>
        </a>
      `
    )
    .join("");

  const completeness = document.getElementById("home-completeness-note");
  completeness.textContent =
    currentLanguage === "zh-Hant"
      ? `${formatNumber(corpus.entry_count)} 條非空記錄`
      : `${formatNumber(corpus.entry_count)} non-empty records`;
}

function initSearch() {
  state = readUrlState();
  populateCategoryFilter();
  populateMethodFilter();
  populatePurposeFilter();
  setSearchControls();
  bindSearchEvents();
  const compactQuery = window.matchMedia("(max-width: 780px)");
  compactQuery.addEventListener("change", () => {
    if (!state) return;
    renderNetwork();
    renderPurposeTreemap();
    renderTranslationSankey();
  });

  document.getElementById("completeness-note").textContent =
    corpusCompletenessText();
  renderAll(true);
}

function initDocumentPage() {
  document.querySelectorAll("[data-corpus-entry-count]").forEach((element) => {
    element.textContent = formatNumber(corpus.entry_count);
  });
  document.querySelectorAll("[data-corpus-checked-count]").forEach((element) => {
    element.textContent = formatNumber(corpus.human_checked_count);
  });
  document.querySelectorAll("[data-category-count]").forEach((element) => {
    const category = element.dataset.categoryCount;
    const item = corpus.categories.find((candidate) => candidate.name === category);
    element.textContent = formatNumber(item?.count || 0);
  });
}

function readUrlState() {
  const params = new URLSearchParams(window.location.search);
  const category = params.get("category") || "all";
  const checked = params.get("checked") || "all";
  const profile = params.get("profile") || "all";
  const method = params.get("method") || "all";
  const purpose = params.get("purpose") || "all";
  const topN = clampNumber(params.get("topN"), 24, 0, 48);
  const shared = params.get("shared") !== "false";
  const variation = clampNumber(params.get("variation"), 1, 1, 9);
  const pageSize = clampNumber(params.get("size"), 25, 10, 200);
  return {
    q: (params.get("q") || "").trim(),
    category: CATEGORY_ORDER.includes(category) ? category : "all",
    checked: ["all", "yes", "no"].includes(checked) ? checked : "all",
    profile: ["all", "direct", "expanded", "explanatory"].includes(profile)
      ? profile
      : "all",
    method: METHOD_ORDER.includes(method) ? method : "all",
    purpose: PURPOSE_ORDER.includes(purpose) ? purpose : "all",
    selected: (params.get("selected") || "").trim(),
    kwic: (params.get("kwic") || "").trim(),
    lang: currentLanguage,
    topN,
    shared,
    variation,
    page: clampNumber(params.get("page"), 1, 1, 100000),
    size: [25, 50, 100].includes(pageSize) ? pageSize : 25,
    sort: PAGE_COLUMNS.some((column) => column.key === params.get("sort"))
      ? params.get("sort")
      : "id",
    dir: params.get("dir") === "desc" ? "desc" : "asc",
  };
}

function populateCategoryFilter() {
  const select = document.getElementById("category-filter");
  select.innerHTML = `<option value="all">${escapeHtml(t("allCategories"))}</option>`;
  for (const category of CATEGORY_ORDER) {
    const option = document.createElement("option");
    option.value = category;
    option.textContent = categoryLabel(category);
    select.append(option);
  }
}

function populateMethodFilter() {
  const select = document.getElementById("method-filter");
  select.innerHTML = `<option value="all">${escapeHtml(t("allMethods"))}</option>`;
  for (const method of METHOD_ORDER) {
    const option = document.createElement("option");
    option.value = method;
    option.textContent = methodLabel(method);
    select.append(option);
  }
}

function populatePurposeFilter() {
  const select = document.getElementById("purpose-filter");
  select.innerHTML = `<option value="all">${escapeHtml(t("allPurposes"))}</option>`;
  for (const purpose of PURPOSE_ORDER) {
    const option = document.createElement("option");
    option.value = purpose;
    option.textContent = purposeLabel(purpose);
    select.append(option);
  }
}

function setSearchControls() {
  document.getElementById("corpus-search").value = state.q;
  document.getElementById("category-filter").value = state.category;
  document.getElementById("checked-filter").value = state.checked;
  document.getElementById("profile-filter").value = state.profile;
  document.getElementById("method-filter").value = state.method;
  document.getElementById("purpose-filter").value = state.purpose;
  document.getElementById("network-top").value = String(state.topN);
  document.getElementById("network-top-output").value = String(state.topN);
  document.getElementById("network-shared").checked = state.shared;
  document.getElementById("page-size").value = String(state.size);
}

function bindSearchEvents() {
  const search = document.getElementById("corpus-search");
  search.addEventListener("input", () => {
    clearTimeout(searchDebounce);
    state.q = search.value.trim();
    state.selected = "";
    state.page = 1;
    searchDebounce = setTimeout(() => renderAll(), 180);
  });

  document.getElementById("category-filter").addEventListener("change", (event) => {
    state.category = event.target.value;
    state.page = 1;
    renderAll();
  });

  document.getElementById("checked-filter").addEventListener("change", (event) => {
    state.checked = event.target.value;
    state.page = 1;
    renderAll();
  });

  document.getElementById("profile-filter").addEventListener("change", (event) => {
    state.profile = event.target.value;
    state.page = 1;
    renderAll();
  });

  document.getElementById("method-filter").addEventListener("change", (event) => {
    state.method = event.target.value;
    state.page = 1;
    renderAll();
  });

  document.getElementById("purpose-filter").addEventListener("change", (event) => {
    state.purpose = event.target.value;
    state.page = 1;
    renderAll();
  });

  document.getElementById("clear-filters").addEventListener("click", resetView);
  document.getElementById("empty-reset").addEventListener("click", resetView);

  const topControl = document.getElementById("network-top");
  topControl.addEventListener("input", () => {
    state.topN = Number(topControl.value);
    document.getElementById("network-top-output").value = topControl.value;
    syncUrl();
    renderNetwork();
  });

  document
    .getElementById("network-shared")
    .addEventListener("change", (event) => {
      state.shared = event.target.checked;
      syncUrl();
      renderNetwork();
    });

  document.querySelector(".zoom-controls").addEventListener("click", (event) => {
    const action = event.target.closest("button")?.dataset.zoom;
    if (!action) return;
    if (action === "reset") {
      networkTransform = { x: 0, y: 0, k: 1 };
    } else {
      const factor = action === "in" ? 1.2 : 0.83;
      networkTransform.k = clamp(
        networkTransform.k * factor,
        0.55,
        3.2
      );
    }
    applyNetworkTransform();
  });

  document.getElementById("kwic-term").addEventListener("change", (event) => {
    state.kwic = event.target.value;
    state.selected = event.target.value;
    syncUrl();
    renderKwic();
  });

  document.querySelector("#corpus-table thead").addEventListener("click", (event) => {
    const button = event.target.closest("button[data-sort]");
    if (!button) return;
    const key = button.dataset.sort;
    if (state.sort === key) {
      state.dir = state.dir === "asc" ? "desc" : "asc";
    } else {
      state.sort = key;
      state.dir = key === "id" ? "asc" : "asc";
    }
    state.page = 1;
    syncUrl();
    renderTable();
  });

  document.getElementById("page-size").addEventListener("change", (event) => {
    state.size = Number(event.target.value);
    state.page = 1;
    syncUrl();
    renderTable();
  });

  document.getElementById("prev-page").addEventListener("click", () => {
    if (state.page > 1) {
      state.page -= 1;
      syncUrl();
      renderTable();
    }
  });

  document.getElementById("next-page").addEventListener("click", () => {
    const pages = Math.max(1, Math.ceil(filtered.length / state.size));
    if (state.page < pages) {
      state.page += 1;
      syncUrl();
      renderTable();
    }
  });

  document.getElementById("export-csv").addEventListener("click", exportCsv);
}

function resetView() {
  state = {
    q: "",
    category: "all",
    checked: "all",
    profile: "all",
    method: "all",
    purpose: "all",
    selected: "",
    kwic: "",
    topN: 40,
    shared: true,
    variation: 1,
    page: 1,
    size: 25,
    sort: "id",
    dir: "asc",
    lang: currentLanguage,
  };
  setSearchControls();
  renderAll();
}

function renderAll(initial = false) {
  filtered = filterEntries();
  if (initial && state.selected) {
    state.q = state.selected;
    document.getElementById("corpus-search").value = state.q;
  }
  state.page = clamp(
    state.page,
    1,
    Math.max(1, Math.ceil(filtered.length / state.size))
  );
  renderSummary();
  renderNetwork();
  renderPurposeTreemap();
  renderTranslationSankey();
  renderKwic();
  renderTable();
  syncUrl();
}

function filterEntries() {
  const query = state.q.toLocaleLowerCase();
  return corpus.entries.filter((entry) => {
    if (state.category !== "all" && entry.category !== state.category) {
      return false;
    }
    if (state.checked === "yes" && entry.human_checked !== "Yes") {
      return false;
    }
    if (state.checked === "no" && entry.human_checked === "Yes") {
      return false;
    }
    if (state.profile !== "all" && getRenderingProfile(entry) !== state.profile) {
      return false;
    }
    if (
      state.method !== "all" &&
      getTranslationMethod(entry) !== state.method
    ) {
      return false;
    }
    if (
      state.purpose !== "all" &&
      getTranslationPurpose(entry) !== state.purpose
    ) {
      return false;
    }
    if (!query) return true;
    const searchable = [
      entry.source_text,
      entry.target_text,
      entry.term_zh,
      entry.term_en,
      entry.word_type,
      entry.category,
      methodLabel(getTranslationMethod(entry)),
      purposeLabel(getTranslationPurpose(entry)),
    ]
      .join("\n")
      .toLocaleLowerCase();
    return searchable.includes(query);
  });
}

function getRenderingProfile(entry) {
  const wordCount = getEnglishWordCount(entry.term_en);
  if (wordCount <= 1) return "direct";
  if (wordCount <= 4) return "expanded";
  return "explanatory";
}

function getTranslationMethod(entry) {
  const english = String(entry.term_en || "").trim();
  if (!english) return "Omission";
  const lower = english.toLocaleLowerCase();
  const wordCount = getEnglishWordCount(english);
  if (
    /\b(drive a wedge|stand by|take advantage|make it impossible|make certain|cannot make|win his battles|wins his battles|calls forth|take the field|bring about|hold together|all at work)\b/.test(
      lower
    )
  ) {
    return "Adaptation";
  }
  if (wordCount >= 5) return "Explicitation";
  if (wordCount <= 1) return "Literal Translation";
  if (
    /\b(makes?|made?|causes?|allows?|prevents?|means?|enables?|results? in|leads? to|serves? to|is called|is said|there is|there are|so as to|in order to|able to|cannot)\b/.test(
      lower
    )
  ) {
    return "Paraphrase";
  }
  return "Free Translation";
}

function getTranslationPurpose(entry) {
  const method = getTranslationMethod(entry);
  if (
    method === "Explicitation" ||
    method === "Adaptation" ||
    method === "Omission"
  ) {
    return "Reader-oriented clarification";
  }
  if (method === "Literal Translation") {
    return "Terminological precision";
  }
  if (entry.category === "Strategic Planning and Intelligence") {
    return "Strategic explanation";
  }
  return "Operational guidance";
}

function getEnglishWordCount(text) {
  return (String(text || "").match(/[A-Za-z]+(?:'[A-Za-z]+)?/g) || []).length;
}

function renderingProfileLabel(profile) {
  if (profile === "direct") return t("directRendering");
  if (profile === "expanded") return t("expandedRendering");
  if (profile === "explanatory") return t("explanatoryRendering");
  return t("allProfiles");
}

function renderSummary() {
  const heading = document.getElementById("result-heading");
  const checked = filtered.filter((entry) => entry.human_checked === "Yes").length;
  const uniqueTerms = new Set(filtered.map((entry) => entry.term_zh)).size;
  const uniqueTranslations = new Set(filtered.map((entry) => entry.term_en)).size;

  const parts = [];
  if (state.q) parts.push(`“${state.q}”`);
  if (state.category !== "all") parts.push(categoryLabel(state.category));
  if (state.checked !== "all") {
    parts.push(
      state.checked === "yes" ? t("humanChecked") : t("notChecked")
    );
  }
  if (state.profile !== "all") {
    parts.push(renderingProfileLabel(state.profile));
  }
  if (state.method !== "all") {
    parts.push(methodLabel(state.method));
  }
  if (state.purpose !== "all") {
    parts.push(purposeLabel(state.purpose));
  }
  const countText =
    currentLanguage === "zh-Hant"
      ? `${formatNumber(filtered.length)} 條`
      : `${formatNumber(filtered.length)} ${
          filtered.length === 1 ? "entry" : "entries"
        }`;
  heading.textContent =
    filtered.length === 0
      ? `${t("noResultsTitle")}${parts.length ? ` · ${parts.join(" · ")}` : ""}`
      : `${countText}${parts.length ? ` · ${parts.join(" · ")}` : ""}`;

  document.getElementById("summary-metrics").innerHTML = [
    [t("entriesLabel"), filtered.length],
    [t("chineseTerms"), uniqueTerms],
    [t("englishTerms"), uniqueTranslations],
    [t("checkedLabel"), checked],
  ]
    .map(
      ([label, value]) => `
        <div class="summary-metric">
          <strong>${formatNumber(value)}</strong>
          <span>${escapeHtml(label)}</span>
        </div>
      `
    )
    .join("");

  const empty = document.getElementById("global-empty");
  empty.hidden = filtered.length !== 0;
  document.querySelectorAll(".visual-grid, .table-section").forEach((element) => {
    element.classList.toggle("is-empty", filtered.length === 0);
  });
}

function renderNetwork() {
  const svg = document.getElementById("translation-network");
  const badge = document.getElementById("network-count");
  const baseRows = corpus.entries.filter((entry) => {
    if (state.category !== "all" && entry.category !== state.category) {
      return false;
    }
    if (state.checked === "yes" && entry.human_checked !== "Yes") {
      return false;
    }
    if (state.checked === "no" && entry.human_checked === "Yes") {
      return false;
    }
    if (state.profile !== "all" && getRenderingProfile(entry) !== state.profile) {
      return false;
    }
    if (
      state.method !== "all" &&
      getTranslationMethod(entry) !== state.method
    ) {
      return false;
    }
    if (
      state.purpose !== "all" &&
      getTranslationPurpose(entry) !== state.purpose
    ) {
      return false;
    }
    return true;
  });

  if (!baseRows.length) {
    renderChartEmpty(svg, t("noChartData"));
    badge.textContent = t("links", { links: 0, terms: 0 });
    networkModel = null;
    return;
  }

  const selected = state.selected.toLocaleLowerCase();
  const query = state.q.toLocaleLowerCase();
  const exactChinese = (term) =>
    term && baseRows.some((entry) => entry.term_zh.toLocaleLowerCase() === term);
  const exactEnglish = (term) =>
    term && baseRows.some((entry) => entry.term_en.toLocaleLowerCase() === term);

  let seedKind = "zh";
  let seedLabel = null;
  if (exactChinese(selected)) {
    seedLabel = state.selected;
  } else if (exactEnglish(selected)) {
    seedKind = "en";
    seedLabel = state.selected;
  } else if (exactChinese(query)) {
    seedLabel = state.q;
  } else if (exactEnglish(query)) {
    seedKind = "en";
    seedLabel = state.q;
  } else {
    const sourceRows = filtered.length ? filtered : baseRows;
    seedLabel = [...countBy(sourceRows, (entry) => entry.term_zh).entries()].sort(
      (a, b) => b[1] - a[1] || a[0].localeCompare(b[0], "zh")
    )[0]?.[0];
  }
  if (!seedLabel) return;

  const compact = isCompactViewport();
  const width = compact ? 420 : 1000;
  const height = compact ? 540 : 620;
  const center = { x: width / 2, y: height / 2 };
  const innerRadius = compact ? 122 : 155;
  const relatedRadius = compact ? 172 : 286;
  const chineseRadius = compact ? 126 : 160;
  const secondaryRadius = compact ? 182 : 300;
  const edgeMap = new Map();
  const nodesById = new Map();
  const categoryForRows = (rows) => {
    const counts = countBy(rows, (entry) => entry.category);
    return [...counts.entries()].sort((a, b) => b[1] - a[1])[0]?.[0] || CATEGORY_ORDER[0];
  };

  const addNode = (node) => {
    nodesById.set(node.id, node);
  };
  const addEdge = (zh, en, weight = 1) => {
    if (!zh || !en) return;
    const key = `${zh}\u0000${en}`;
    const edge = edgeMap.get(key) || {
      zh,
      en,
      weight: 0,
    };
    edge.weight += weight;
    edgeMap.set(key, edge);
  };

  let badgeData;
  if (seedKind === "zh") {
    const seedRows = baseRows.filter((entry) => entry.term_zh === seedLabel);
    if (!seedRows.length) return;
    const translationCounts = countBy(seedRows, (entry) => entry.term_en);
    const translations = [...translationCounts.keys()];
    const translationSet = new Set(translations.map((term) => term.toLocaleLowerCase()));
    const seedCategory = categoryForRows(seedRows);

    addNode({
      id: `zh:${seedLabel}`,
      label: seedLabel,
      language: "zh",
      category: seedCategory,
      count: translations.length,
      degree: translations.length,
      x: center.x,
      y: center.y,
      role: "seed",
      kind: "zh",
    });
    for (const english of translations) addEdge(seedLabel, english, translationCounts.get(english));

    const translationAngles = new Map();
    translations
      .sort((a, b) => translationCounts.get(b) - translationCounts.get(a) || a.localeCompare(b))
      .forEach((english, index) => {
        const angle =
          -Math.PI / 2 + (index / Math.max(1, translations.length)) * Math.PI * 2;
        translationAngles.set(english, angle);
        const sharedCount = new Set(
          baseRows
            .filter((entry) => entry.term_en === english)
            .map((entry) => entry.term_zh)
        ).size;
        addNode({
          id: `en:${english}`,
          label: english,
          language: "en",
          category: null,
          count: sharedCount,
          degree: sharedCount,
          x: center.x + Math.cos(angle) * innerRadius,
          y: center.y + Math.sin(angle) * innerRadius,
          role: "translation",
          kind: "en",
        });
      });

    let relatedCount = 0;
    if (state.shared && state.topN > 0) {
      const related = new Map();
      for (const entry of baseRows) {
        if (
          entry.term_zh === seedLabel ||
          !translationSet.has(entry.term_en.toLocaleLowerCase())
        ) continue;
        const item = related.get(entry.term_zh) || {
          term: entry.term_zh,
          translations: new Set(),
          rows: [],
        };
        item.translations.add(entry.term_en);
        item.rows.push(entry);
        related.set(entry.term_zh, item);
      }
      const selectedRelated = [...related.values()]
        .sort(
          (a, b) =>
            b.translations.size - a.translations.size ||
            b.rows.length - a.rows.length ||
            a.term.localeCompare(b.term, "zh")
        )
        .slice(0, state.topN);
      relatedCount = selectedRelated.length;
      for (const item of selectedRelated) {
        const angles = [...item.translations]
          .map((english) => translationAngles.get(english))
          .filter(Number.isFinite);
        const angle = angles.length
          ? Math.atan2(
              angles.reduce((sum, value) => sum + Math.sin(value), 0),
              angles.reduce((sum, value) => sum + Math.cos(value), 0)
            )
          : 0;
        addNode({
          id: `zh:${item.term}`,
          label: item.term,
          language: "zh",
          category: categoryForRows(item.rows),
          count: item.translations.size,
          degree: item.translations.size,
          x: center.x + Math.cos(angle) * relatedRadius,
          y: center.y + Math.sin(angle) * relatedRadius,
          role: "related",
          kind: "zh",
        });
        for (const entry of item.rows) addEdge(item.term, entry.term_en);
      }
    }
    badgeData = {
      text: t("networkBadge", {
        translations: translations.length,
        related: relatedCount,
      }),
    };
  } else {
    const seedRows = baseRows.filter(
      (entry) =>
        entry.term_en.toLocaleLowerCase() === seedLabel.toLocaleLowerCase()
    );
    if (!seedRows.length) return;
    const seedCategory = categoryForRows(seedRows);
    const chineseTerms = [...countBy(seedRows, (entry) => entry.term_zh).entries()]
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], "zh"))
      .slice(0, Math.max(1, state.topN || 1));

    addNode({
      id: `en:${seedLabel}`,
      label: seedLabel,
      language: "en",
      category: seedCategory,
      count: chineseTerms.length,
      degree: chineseTerms.length,
      x: center.x,
      y: center.y,
      role: "seed",
      kind: "en",
    });

    const chineseAngles = new Map();
    chineseTerms.forEach(([zh, count], index) => {
      const angle =
        -Math.PI / 2 + (index / Math.max(1, chineseTerms.length)) * Math.PI * 2;
      chineseAngles.set(zh, angle);
      const rows = baseRows.filter((entry) => entry.term_zh === zh);
      addNode({
        id: `zh:${zh}`,
        label: zh,
        language: "zh",
        category: categoryForRows(rows),
        count,
        degree: count,
        x: center.x + Math.cos(angle) * chineseRadius,
        y: center.y + Math.sin(angle) * chineseRadius,
        role: "related",
        kind: "zh",
      });
      addEdge(zh, seedLabel, count);
    });

    let secondaryCount = 0;
    if (state.shared && state.topN > 0) {
      const includedChinese = new Set(chineseTerms.map(([zh]) => zh));
      const secondaryMap = new Map();
      for (const entry of baseRows) {
        if (
          !includedChinese.has(entry.term_zh) ||
          entry.term_en.toLocaleLowerCase() === seedLabel.toLocaleLowerCase()
        ) continue;
        const item = secondaryMap.get(entry.term_en) || {
          term: entry.term_en,
          rows: [],
        };
        item.rows.push(entry);
        secondaryMap.set(entry.term_en, item);
      }
      const secondary = [...secondaryMap.values()]
        .sort(
          (a, b) =>
            b.rows.length - a.rows.length ||
            a.term.localeCompare(b.term)
        )
        .slice(0, state.topN);
      secondaryCount = secondary.length;
      for (const item of secondary) {
        const relatedAngles = item.rows
          .map((entry) => chineseAngles.get(entry.term_zh))
          .filter(Number.isFinite);
        const angle = relatedAngles.length
          ? Math.atan2(
              relatedAngles.reduce((sum, value) => sum + Math.sin(value), 0),
              relatedAngles.reduce((sum, value) => sum + Math.cos(value), 0)
            )
          : 0;
        addNode({
          id: `en:${item.term}`,
          label: item.term,
          language: "en",
          category: null,
          count: new Set(item.rows.map((entry) => entry.term_zh)).size,
          degree: new Set(item.rows.map((entry) => entry.term_zh)).size,
          x: center.x + Math.cos(angle) * secondaryRadius,
          y: center.y + Math.sin(angle) * secondaryRadius,
          role: "translation",
          kind: "en",
        });
        for (const entry of item.rows) addEdge(entry.term_zh, item.term);
      }
    }
    badgeData = {
      text: t("networkBadgeEnglish", {
        chinese: chineseTerms.length,
        translations: secondaryCount,
      }),
    };
  }

  const nodes = [...nodesById.values()];
  for (const node of nodes) {
    const pin = pinnedNetworkNodes.get(node.id);
    if (pin) {
      node.x = pin.x;
      node.y = pin.y;
    }
  }
  const graphLinks = [...edgeMap.values()]
    .map((edge) => ({
      source: nodesById.get(`zh:${edge.zh}`),
      target: nodesById.get(`en:${edge.en}`),
      weight: edge.weight,
    }))
    .filter((link) => link.source && link.target);
  if (!graphLinks.length) {
    renderChartEmpty(svg, t("noChartData"));
    badge.textContent = t("links", { links: 0, terms: 0 });
    networkModel = null;
    return;
  }

  networkModel = {
    width,
    height,
    nodes,
    links: graphLinks,
    nodeById: nodesById,
    dragging: null,
    pointerStart: null,
    seedLabel,
    seedKind,
  };
  networkTransform = { x: 0, y: 0, k: 1 };
  drawNetwork();
  badge.textContent = badgeData.text;
}

function seededNoise(seed) {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x) - 0.5;
}

function relaxNetwork(nodes, links, width, height) {
  const iterations = nodes.length > 180 ? 80 : 130;
  nodes.forEach((node) => {
    const pin = pinnedNetworkNodes.get(node.id);
    if (pin) {
      node.x = pin.x;
      node.y = pin.y;
    }
  });
  for (let iteration = 0; iteration < iterations; iteration += 1) {
    const cooling = 1 - iteration / iterations;
    for (let i = 0; i < nodes.length; i += 1) {
      const a = nodes[i];
      for (let j = i + 1; j < nodes.length; j += 1) {
        const b = nodes[j];
        let dx = b.x - a.x;
        let dy = b.y - a.y;
        const distance = Math.max(Math.hypot(dx, dy), 8);
        if (distance > 260) continue;
        dx /= distance;
        dy /= distance;
        const force = (720 / (distance * distance)) * cooling;
        if (!pinnedNetworkNodes.has(a.id)) {
          a.x -= dx * force * 10;
          a.y -= dy * force * 10;
        }
        if (!pinnedNetworkNodes.has(b.id)) {
          b.x += dx * force * 10;
          b.y += dy * force * 10;
        }
      }
    }
    for (const link of links) {
      const dx = link.target.x - link.source.x;
      const dy = link.target.y - link.source.y;
      const distance = Math.max(Math.hypot(dx, dy), 1);
      const desired = 205;
      const force = ((distance - desired) / distance) * 0.018 * cooling;
      if (!pinnedNetworkNodes.has(link.source.id)) {
        link.source.x += dx * force;
        link.source.y += dy * force;
      }
      if (!pinnedNetworkNodes.has(link.target.id)) {
        link.target.x -= dx * force;
        link.target.y -= dy * force;
      }
    }
    for (const node of nodes) {
      if (pinnedNetworkNodes.has(node.id)) continue;
      node.x += ((node.language === "zh" ? width * 0.34 : width * 0.69) - node.x) * 0.011;
      node.y += (height / 2 - node.y) * 0.002;
      node.x = clamp(node.x, 70, width - 70);
      node.y = clamp(node.y, 35, height - 35);
    }
  }
}

function drawNetwork() {
  const svg = document.getElementById("translation-network");
  if (!networkModel) return;
  const { width, height, nodes, links } = networkModel;
  svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
  svg.innerHTML = `
    <defs>
      <filter id="node-shadow" x="-30%" y="-30%" width="160%" height="160%">
        <feDropShadow dx="0" dy="2" stdDeviation="2" flood-opacity="0.12"></feDropShadow>
      </filter>
    </defs>
    <g class="network-viewport">
      <g class="network-links"></g>
      <g class="network-nodes"></g>
    </g>
  `;
  const linksGroup = svg.querySelector(".network-links");
  const nodesGroup = svg.querySelector(".network-nodes");
  const linkElements = new Map();
  links.forEach((link) => {
    const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
    line.setAttribute("class", "network-link");
    line.setAttribute("stroke-width", String(Math.min(3.2, 0.7 + link.weight * 0.38)));
    updateNetworkLine(line, link);
    line.dataset.source = link.source.id;
    line.dataset.target = link.target.id;
    linksGroup.append(line);
    linkElements.set(`${link.source.id}\u0000${link.target.id}`, line);
  });

  const nodeElements = new Map();
  nodes.forEach((node) => {
    const group = document.createElementNS("http://www.w3.org/2000/svg", "g");
    group.setAttribute(
      "class",
      `network-node ${node.language}${node.role ? ` ${node.role}-node` : ""}`
    );
    group.setAttribute("transform", `translate(${node.x} ${node.y})`);
    group.setAttribute("tabindex", "0");
    group.setAttribute("role", "button");
    const nodeKind =
      node.language === "zh"
        ? t("chineseTerms").replace(/s$/, "")
        : t("englishTerms").replace(/s$/, "");
    group.setAttribute(
      "aria-label",
      currentLanguage === "zh-Hant"
        ? `${nodeKind}「${node.label}」，${node.degree} 個連結`
        : `${nodeKind} term ${node.label}, ${node.degree} connections`
    );
    group.dataset.nodeId = node.id;
    if (pinnedNetworkNodes.has(node.id)) group.classList.add("pinned");
    const radius = isCompactViewport()
      ? node.role === "seed"
        ? 25
        : node.language === "en"
          ? clamp(10 + node.count * 0.8, 11, 18)
          : clamp(11 + node.count * 1.1, 12, 19)
      : node.role === "seed"
        ? 17
        : node.language === "en"
          ? clamp(6 + node.count * 0.55, 7, 13)
          : clamp(7 + node.count * 0.8, 8, 14);
    const circle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    circle.setAttribute("r", String(radius));
    circle.setAttribute(
      "fill",
      node.language === "zh"
        ? CATEGORY_META[node.category]?.color || "#56645c"
        : ENGLISH_TERM_COLOR
    );
    circle.setAttribute("filter", "url(#node-shadow)");
    const label = document.createElementNS("http://www.w3.org/2000/svg", "text");
    label.setAttribute("class", "node-label");
    const labelOnLeft = node.x > networkModel.width * 0.7;
    label.setAttribute("x", String(labelOnLeft ? -(radius + 6) : radius + 6));
    label.setAttribute("y", "3");
    label.setAttribute("text-anchor", labelOnLeft ? "end" : "start");
    const maxLabelLength = isCompactViewport() ? 18 : 26;
    label.textContent =
      node.label.length > maxLabelLength
        ? `${node.label.slice(0, maxLabelLength - 2)}…`
        : node.label;
    group.append(circle, label);
    nodesGroup.append(group);
    nodeElements.set(node.id, group);

    group.addEventListener("pointerenter", (event) => {
      let description;
      if (node.role === "seed") {
        description =
          node.language === "en"
            ? `${t("centerTerm")}<br>${escapeHtml(
                t("translationSharedBy", { count: node.count })
              )}`
            : `${t("centerTerm")}<br>${escapeHtml(
                categoryLabel(node.category)
              )}<br>${escapeHtml(t("entriesCount", { count: node.count }))}`;
      } else if (node.language === "en") {
        description = `${t("englishTranslation")}<br>${escapeHtml(
          t("translationSharedBy", { count: node.count })
        )}`;
      } else {
        description = `${t("relatedChineseTerm")}<br>${escapeHtml(
          categoryLabel(node.category)
        )}<br>${escapeHtml(
          t("translationSharedBy", { count: node.count })
        )}`;
      }
      showTooltip(
        `<strong>${escapeHtml(node.label)}</strong><br>${description}`,
        event
      );
    });
    group.addEventListener("pointermove", moveTooltip);
    group.addEventListener("pointerleave", hideTooltip);
    group.addEventListener("pointerdown", (event) =>
      beginNodeDrag(event, node, group)
    );
    group.addEventListener("click", (event) => {
      if (group.dataset.moved === "yes") return;
      event.stopPropagation();
      openTerm(node.label);
    });
    group.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openTerm(node.label);
      }
    });
    group.addEventListener("dblclick", (event) => {
      event.stopPropagation();
      pinnedNetworkNodes.delete(node.id);
      group.classList.remove("pinned");
      renderNetwork();
    });
  });
  networkModel.nodeElements = nodeElements;
  networkModel.linkElements = linkElements;
  bindNetworkPanZoom(svg);
  applyNetworkTransform();
}

function updateNetworkLine(line, link) {
  line.setAttribute("x1", String(link.source.x));
  line.setAttribute("y1", String(link.source.y));
  line.setAttribute("x2", String(link.target.x));
  line.setAttribute("y2", String(link.target.y));
}

function bindNetworkPanZoom(svg) {
  let pan = null;
  svg.addEventListener(
    "wheel",
    (event) => {
      event.preventDefault();
      const point = clientToSvg(event, svg, networkModel.width, networkModel.height);
      const worldX =
        (point.x - networkTransform.x) / networkTransform.k;
      const worldY =
        (point.y - networkTransform.y) / networkTransform.k;
      const factor = event.deltaY < 0 ? 1.12 : 0.89;
      const nextK = clamp(networkTransform.k * factor, 0.55, 3.2);
      networkTransform.k = nextK;
      networkTransform.x = point.x - worldX * nextK;
      networkTransform.y = point.y - worldY * nextK;
      applyNetworkTransform();
    },
    { passive: false }
  );
  svg.addEventListener("pointerdown", (event) => {
    if (event.target.closest(".network-node")) return;
    pan = {
      pointerId: event.pointerId,
      clientX: event.clientX,
      clientY: event.clientY,
      x: networkTransform.x,
      y: networkTransform.y,
    };
    svg.setPointerCapture(event.pointerId);
  });
  svg.addEventListener("pointermove", (event) => {
    if (!pan || pan.pointerId !== event.pointerId) return;
    networkTransform.x = pan.x + event.clientX - pan.clientX;
    networkTransform.y = pan.y + event.clientY - pan.clientY;
    applyNetworkTransform();
  });
  const endPan = (event) => {
    if (pan?.pointerId === event.pointerId) pan = null;
  };
  svg.addEventListener("pointerup", endPan);
  svg.addEventListener("pointercancel", endPan);
}

function beginNodeDrag(event, node, group) {
  event.stopPropagation();
  event.preventDefault();
  const svg = document.getElementById("translation-network");
  const start = clientToWorld(event, svg);
  networkModel.dragging = {
    node,
    group,
    pointerId: event.pointerId,
    startClientX: event.clientX,
    startClientY: event.clientY,
    moved: false,
  };
  group.dataset.moved = "no";
  group.setPointerCapture(event.pointerId);
  const move = (moveEvent) => {
    const drag = networkModel?.dragging;
    if (!drag || drag.pointerId !== moveEvent.pointerId) return;
    if (
      Math.hypot(
        moveEvent.clientX - drag.startClientX,
        moveEvent.clientY - drag.startClientY
      ) > 3
    ) {
      drag.moved = true;
      group.dataset.moved = "yes";
    }
    const world = clientToWorld(moveEvent, svg);
    drag.node.x = world.x;
    drag.node.y = world.y;
    pinnedNetworkNodes.set(drag.node.id, {
      x: drag.node.x,
      y: drag.node.y,
    });
    drag.group.classList.add("pinned");
    drag.group.setAttribute(
      "transform",
      `translate(${drag.node.x} ${drag.node.y})`
    );
    updateConnectedLines(drag.node);
  };
  const end = (endEvent) => {
    if (networkModel?.dragging?.pointerId !== endEvent.pointerId) return;
    group.removeEventListener("pointermove", move);
    group.removeEventListener("pointerup", end);
    group.removeEventListener("pointercancel", end);
    if (networkModel) networkModel.dragging = null;
  };
  group.addEventListener("pointermove", move);
  group.addEventListener("pointerup", end);
  group.addEventListener("pointercancel", end);
  void start;
}

function updateConnectedLines(node) {
  for (const link of networkModel.links) {
    if (link.source.id !== node.id && link.target.id !== node.id) continue;
    const line = networkModel.linkElements.get(
      `${link.source.id}\u0000${link.target.id}`
    );
    if (line) updateNetworkLine(line, link);
  }
}

function clientToSvg(event, svg, width, height) {
  const rect = svg.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * width,
    y: ((event.clientY - rect.top) / rect.height) * height,
  };
}

function clientToWorld(event, svg) {
  const point = clientToSvg(event, svg, networkModel.width, networkModel.height);
  return {
    x: (point.x - networkTransform.x) / networkTransform.k,
    y: (point.y - networkTransform.y) / networkTransform.k,
  };
}

function applyNetworkTransform() {
  const viewport = document.querySelector("#translation-network .network-viewport");
  if (!viewport) return;
  viewport.setAttribute(
    "transform",
    `translate(${networkTransform.x} ${networkTransform.y}) scale(${networkTransform.k})`
  );
}

function renderPurposeTreemap() {
  const svg = document.getElementById("purpose-treemap");
  if (!svg) return;
  if (!filtered.length) {
    renderChartEmpty(svg, t("noChartData"));
    return;
  }

  const compact = isCompactViewport();
  const width = compact ? 520 : 1000;
  const height = compact ? 650 : 500;
  const outerGap = compact ? 8 : 10;
  const categories = CATEGORY_ORDER.map((category) => {
    const rows = filtered.filter((entry) => entry.category === category);
    const purposeCounts = countBy(rows, getTranslationPurpose);
    return {
      key: category,
      label: categoryLabel(category),
      value: rows.length,
      color: CATEGORY_META[category].color,
      purposes: PURPOSE_ORDER.filter((purpose) => purposeCounts.get(purpose)).map(
        (purpose) => ({
          key: purpose,
          label: purposeLabel(purpose),
          value: purposeCounts.get(purpose),
          category,
          color: PURPOSE_META[purpose].color,
        })
      ),
    };
  }).filter((item) => item.value > 0);

  const categoryRects = layoutWeighted(categories, 0, 0, width, height);
  svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
  svg.innerHTML = "";

  for (const categoryRect of categoryRects) {
    const categoryGroup = document.createElementNS(
      "http://www.w3.org/2000/svg",
      "g"
    );
    categoryGroup.setAttribute("class", "purpose-treemap-category");
    const outer = document.createElementNS("http://www.w3.org/2000/svg", "rect");
    outer.setAttribute("x", String(categoryRect.x + outerGap / 2));
    outer.setAttribute("y", String(categoryRect.y + outerGap / 2));
    outer.setAttribute("width", String(Math.max(1, categoryRect.width - outerGap)));
    outer.setAttribute("height", String(Math.max(1, categoryRect.height - outerGap)));
    outer.setAttribute("fill", categoryRect.color);
    outer.setAttribute("fill-opacity", "0.1");
    outer.setAttribute("rx", "2");
    outer.setAttribute("role", "button");
    outer.setAttribute("tabindex", "0");
    outer.setAttribute(
      "aria-label",
      `${categoryRect.label}, ${t("entriesCount", { count: categoryRect.value })}`
    );
    outer.addEventListener("click", () => setCategory(categoryRect.key));
    outer.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        setCategory(categoryRect.key);
      }
    });
    categoryGroup.append(outer);

    const headerHeight = compact ? 40 : 34;
    const categoryLabelText = document.createElementNS(
      "http://www.w3.org/2000/svg",
      "text"
    );
    categoryLabelText.setAttribute("class", "treemap-category-label");
    categoryLabelText.setAttribute("x", String(categoryRect.x + 13));
    categoryLabelText.setAttribute("y", String(categoryRect.y + 22));
    categoryLabelText.textContent = `${categoryRect.label} · ${categoryRect.value}`;
    categoryGroup.append(categoryLabelText);

    const innerX = categoryRect.x + 5;
    const innerY = categoryRect.y + headerHeight;
    const innerWidth = Math.max(1, categoryRect.width - 10);
    const innerHeight = Math.max(1, categoryRect.height - headerHeight - 5);
    const purposeRects = layoutWeighted(
      categoryRect.purposes,
      innerX,
      innerY,
      innerWidth,
      innerHeight
    );

    for (const purposeRect of purposeRects) {
      const tile = document.createElementNS("http://www.w3.org/2000/svg", "g");
      tile.setAttribute("class", "treemap-purpose-tile");
      tile.setAttribute("role", "button");
      tile.setAttribute("tabindex", "0");
      tile.dataset.category = purposeRect.category;
      tile.dataset.purpose = purposeRect.key;
      tile.dataset.count = String(purposeRect.value);
      const share = purposeRect.value / categoryRect.value;
      tile.setAttribute(
        "aria-label",
        `${categoryRect.label}, ${purposeRect.label}, ${t("entriesCount", {
          count: purposeRect.value,
        })}, ${formatPercent(share)}`
      );
      const rect = document.createElementNS("http://www.w3.org/2000/svg", "rect");
      rect.setAttribute("x", String(purposeRect.x + 2));
      rect.setAttribute("y", String(purposeRect.y + 2));
      rect.setAttribute("width", String(Math.max(1, purposeRect.width - 4)));
      rect.setAttribute("height", String(Math.max(1, purposeRect.height - 4)));
      rect.setAttribute("fill", CATEGORY_META[purposeRect.category].color);
      rect.setAttribute("fill-opacity", String(0.48 + share * 0.32));
      tile.append(rect);

      const label = document.createElementNS("http://www.w3.org/2000/svg", "text");
      label.setAttribute("class", "treemap-purpose-label");
      label.setAttribute("x", String(purposeRect.x + 10));
      label.setAttribute("y", String(purposeRect.y + 23));
      label.textContent = purposeRect.label;
      tile.append(label);

      const count = document.createElementNS("http://www.w3.org/2000/svg", "text");
      count.setAttribute("class", "treemap-purpose-count");
      count.setAttribute("x", String(purposeRect.x + 10));
      count.setAttribute("y", String(purposeRect.y + 42));
      count.textContent = `${purposeRect.value} · ${formatPercent(share)}`;
      tile.append(count);

      const selectTile = () =>
        setCategoryAndPurpose(purposeRect.category, purposeRect.key);
      tile.addEventListener("click", selectTile);
      tile.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          selectTile();
        }
      });
      tile.addEventListener("pointerenter", (event) =>
        showTooltip(
          `<strong>${escapeHtml(categoryRect.label)}</strong><br>${escapeHtml(
            purposeRect.label
          )}<br>${escapeHtml(
            t("entriesCount", { count: purposeRect.value })
          )} · ${escapeHtml(formatPercent(share))}`,
          event
        )
      );
      tile.addEventListener("pointermove", moveTooltip);
      tile.addEventListener("pointerleave", hideTooltip);
      categoryGroup.append(tile);
    }
    svg.append(categoryGroup);
  }
}

function renderTranslationSankey() {
  const svg = document.getElementById("translation-sankey");
  const catalog = document.getElementById("method-catalog");
  if (!svg) return;
  if (!filtered.length) {
    renderChartEmpty(svg, t("noChartData"));
    if (catalog) catalog.innerHTML = "";
    return;
  }

  const compact = isCompactViewport();
  const width = compact ? 620 : 1080;
  const height = compact ? 760 : 650;
  const margin = {
    top: compact ? 82 : 76,
    right: compact ? 34 : 110,
    bottom: compact ? 44 : 42,
    left: compact ? 112 : 175,
  };
  const xPositions = compact
    ? [margin.left, 310, width - margin.right - 16]
    : [margin.left, width * 0.48, width - margin.right - 18];
  const barWidth = compact ? 16 : 18;
  const nodeGap = compact ? 9 : 10;
  const total = filtered.length;

  const categoryCounts = countBy(filtered, (entry) => entry.category);
  const methodCounts = countBy(filtered, getTranslationMethod);
  const purposeCounts = countBy(filtered, getTranslationPurpose);
  const categoryNodes = CATEGORY_ORDER.filter(
    (category) => categoryCounts.get(category)
  ).map((category) => ({
    id: category,
    label: categoryLabel(category),
    value: categoryCounts.get(category),
    color: CATEGORY_META[category].color,
  }));
  const methodNodes = METHOD_ORDER.filter((method) => methodCounts.get(method)).map(
    (method) => ({
      id: method,
      label: methodLabel(method),
      value: methodCounts.get(method),
      color: METHOD_META[method].color,
    })
  );
  const purposeNodes = PURPOSE_ORDER.filter(
    (purpose) => purposeCounts.get(purpose)
  ).map((purpose) => ({
    id: purpose,
    label: purposeLabel(purpose),
    value: purposeCounts.get(purpose),
    color: PURPOSE_META[purpose].color,
  }));

  const stageOne = new Map();
  const stageTwo = new Map();
  for (const entry of filtered) {
    const method = getTranslationMethod(entry);
    const purpose = getTranslationPurpose(entry);
    const first = `${entry.category}\u0000${method}`;
    const second = `${method}\u0000${purpose}`;
    stageOne.set(first, (stageOne.get(first) || 0) + 1);
    stageTwo.set(second, (stageTwo.get(second) || 0) + 1);
  }

  const maxNodes = Math.max(
    categoryNodes.length,
    methodNodes.length,
    purposeNodes.length
  );
  const availableHeight =
    height - margin.top - margin.bottom - Math.max(0, maxNodes - 1) * nodeGap;
  const nodeHeight = (value) => (value / total) * availableHeight;
  for (const nodes of [categoryNodes, methodNodes, purposeNodes]) {
    let y = margin.top;
    for (const node of nodes) {
      node.y = y;
      node.height = nodeHeight(node.value);
      node.outOffset = node.y;
      node.inOffset = node.y;
      y += node.height + nodeGap;
    }
  }

  svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
  svg.innerHTML = `
    <g class="sankey-stage-labels"></g>
    <g class="sankey-flow-links"></g>
    <g class="sankey-nodes"></g>
  `;
  const labelGroup = svg.querySelector(".sankey-stage-labels");
  const linkGroup = svg.querySelector(".sankey-flow-links");
  const nodeGroup = svg.querySelector(".sankey-nodes");
  const headings = [
    currentLanguage === "zh-Hant" ? "軍事分類" : "Military categories",
    t("methodsHeading"),
    t("purposesHeading"),
  ];
  headings.forEach((text, index) => {
    const label = document.createElementNS("http://www.w3.org/2000/svg", "text");
    label.setAttribute("class", "sankey-stage-label");
    label.setAttribute("x", String(xPositions[index] + barWidth / 2));
    label.setAttribute("y", "30");
    label.setAttribute("text-anchor", "middle");
    label.textContent = text;
    labelGroup.append(label);
  });

  const categoryById = new Map(categoryNodes.map((node) => [node.id, node]));
  const methodById = new Map(methodNodes.map((node) => [node.id, node]));
  const purposeById = new Map(purposeNodes.map((node) => [node.id, node]));

  const drawLink = ({
    source,
    target,
    sourceX,
    targetX,
    value,
    color,
    sourceStage,
  }) => {
    const linkHeight =
      (value / total) *
      (availableHeight / 1);
    const y1 = source.outOffset;
    const y2 = target.inOffset;
    source.outOffset += linkHeight;
    target.inOffset += linkHeight;
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("class", "translation-sankey-link");
    path.setAttribute("fill", color);
    path.setAttribute(
      "d",
      `M ${sourceX + barWidth} ${y1}
       C ${(sourceX + targetX) / 2} ${y1}, ${(sourceX + targetX) / 2} ${y2}, ${targetX} ${y2}
       L ${targetX} ${y2 + linkHeight}
       C ${(sourceX + targetX) / 2} ${y2 + linkHeight}, ${(sourceX + targetX) / 2} ${y1 + linkHeight}, ${sourceX + barWidth} ${y1 + linkHeight} Z`
    );
    path.dataset.stage = String(sourceStage);
    path.dataset.value = String(value);
    path.dataset.source = source.id;
    path.dataset.target = target.id;
    path.setAttribute("tabindex", "0");
    path.setAttribute("role", "button");
    path.setAttribute(
      "aria-label",
      `${source.label} to ${target.label}, ${t("entriesCount", { count: value })}`
    );
    path.addEventListener("pointerenter", (event) =>
      showTooltip(
        `<strong>${escapeHtml(source.label)} → ${escapeHtml(
          target.label
        )}</strong><br>${escapeHtml(t("entriesCount", { count: value }))}`,
        event
      )
    );
    path.addEventListener("pointermove", moveTooltip);
    path.addEventListener("pointerleave", hideTooltip);
    path.addEventListener("click", () => {
      if (sourceStage === 1) {
        setCategoryAndMethod(source.id, target.id);
      } else {
        setMethodAndPurpose(source.id, target.id);
      }
    });
    path.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        if (sourceStage === 1) {
          setCategoryAndMethod(source.id, target.id);
        } else {
          setMethodAndPurpose(source.id, target.id);
        }
      }
    });
    linkGroup.append(path);
  };

  for (const node of categoryNodes) node.outOffset = node.y;
  for (const node of methodNodes) node.inOffset = node.y;
  for (const [key, value] of [...stageOne.entries()].sort(
    (a, b) => b[1] - a[1] || a[0].localeCompare(b[0])
  )) {
    const [category, method] = key.split("\u0000");
    const source = categoryById.get(category);
    const target = methodById.get(method);
    if (!source || !target) continue;
    drawLink({
      source,
      target,
      sourceX: xPositions[0],
      targetX: xPositions[1],
      value,
      color: CATEGORY_META[category].color,
      sourceStage: 1,
    });
  }

  for (const node of methodNodes) node.outOffset = node.y;
  for (const node of purposeNodes) node.inOffset = node.y;
  for (const [key, value] of [...stageTwo.entries()].sort(
    (a, b) => b[1] - a[1] || a[0].localeCompare(b[0])
  )) {
    const [method, purpose] = key.split("\u0000");
    const source = methodById.get(method);
    const target = purposeById.get(purpose);
    if (!source || !target) continue;
    drawLink({
      source,
      target,
      sourceX: xPositions[1],
      targetX: xPositions[2],
      value,
      color: METHOD_META[method].color,
      sourceStage: 2,
    });
  }

  const drawNodes = (nodes, columnIndex, side) => {
    for (const node of nodes) {
      const group = document.createElementNS("http://www.w3.org/2000/svg", "g");
      group.setAttribute("class", "translation-sankey-node");
      group.setAttribute("role", "button");
      group.setAttribute("tabindex", "0");
      group.dataset.column = String(columnIndex);
      group.dataset.value = String(node.value);
      group.setAttribute(
        "aria-label",
        `${node.label}, ${t("entriesCount", { count: node.value })}`
      );
      const rect = document.createElementNS("http://www.w3.org/2000/svg", "rect");
      rect.setAttribute("x", String(xPositions[columnIndex]));
      rect.setAttribute("y", String(node.y));
      rect.setAttribute("width", String(barWidth));
      rect.setAttribute("height", String(Math.max(1, node.height)));
      rect.setAttribute("fill", node.color);
      group.append(rect);
      const text = document.createElementNS("http://www.w3.org/2000/svg", "text");
      text.setAttribute("class", "sankey-node-label");
      text.setAttribute(
        "x",
        String(
          side === "left"
            ? xPositions[columnIndex] - 8
            : xPositions[columnIndex] + barWidth + 8
        )
      );
      text.setAttribute("y", String(node.y + Math.max(11, node.height / 2)));
      text.setAttribute("text-anchor", side === "left" ? "end" : "start");
      text.textContent = `${node.label} · ${node.value}`;
      group.append(text);
      const select = () => {
        if (columnIndex === 0) setCategory(node.id);
        else if (columnIndex === 1) setMethod(node.id);
        else setPurpose(node.id);
      };
      group.addEventListener("click", select);
      group.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          select();
        }
      });
      group.addEventListener("pointerenter", (event) =>
        showTooltip(
          `<strong>${escapeHtml(node.label)}</strong><br>${escapeHtml(
            t("entriesCount", { count: node.value })
          )}`,
          event
        )
      );
      group.addEventListener("pointermove", moveTooltip);
      group.addEventListener("pointerleave", hideTooltip);
      nodeGroup.append(group);
    }
  };
  drawNodes(categoryNodes, 0, "left");
  drawNodes(methodNodes, 1, "right");
  drawNodes(purposeNodes, 2, "right");

  if (catalog) {
    catalog.innerHTML = `
      <p class="method-catalog-title">${escapeHtml(t("methodCatalog"))}</p>
      <div class="method-catalog-list">
        ${METHOD_ORDER.map((method) => {
          const count = methodCounts.get(method) || 0;
          return `
            <button type="button" class="method-catalog-item${
              count ? "" : " is-zero"
            }" data-method="${escapeAttr(method)}" data-count="${count}">
              <span class="method-swatch" style="background:${METHOD_META[method].color}"></span>
              <strong>${escapeHtml(methodLabel(method))}</strong>
              <span>${formatNumber(count)}</span>
            </button>
          `;
        }).join("")}
      </div>
      <p class="method-catalog-note">${escapeHtml(t("methodOmissionNote"))}</p>
    `;
    catalog.querySelectorAll("[data-method]").forEach((button) => {
      button.addEventListener("click", () => setMethod(button.dataset.method));
    });
  }
}

function renderStrategyHeatmap() {
  const svg = document.getElementById("strategy-heatmap");
  if (!svg) return;
  if (!filtered.length) {
    renderChartEmpty(svg, t("noChartData"));
    return;
  }

  const compact = isCompactViewport();
  const width = compact ? 420 : 1000;
  const height = compact ? 520 : 470;
  const margin = compact
    ? { top: 104, right: 30, bottom: 76, left: 148 }
    : { top: 100, right: 74, bottom: 58, left: 292 };
  const gridWidth = width - margin.left - margin.right;
  const rowHeight = 70;
  const columnWidth = gridWidth / RENDERING_PROFILES.length;
  const counts = new Map();
  for (const category of CATEGORY_ORDER) {
    for (const profile of RENDERING_PROFILES) {
      counts.set(`${category}\u0000${profile}`, 0);
    }
  }
  for (const entry of filtered) {
    const key = `${entry.category}\u0000${getRenderingProfile(entry)}`;
    counts.set(key, (counts.get(key) || 0) + 1);
  }

  svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
  svg.innerHTML = "";

  const columnGroups = RENDERING_PROFILES.map((profile) => {
    const group = document.createElementNS("http://www.w3.org/2000/svg", "g");
    const header = document.createElementNS("http://www.w3.org/2000/svg", "text");
    header.setAttribute("class", "heatmap-axis-label");
    header.setAttribute("x", String(margin.left + columnWidth / 2));
    header.setAttribute("y", "50");
    header.setAttribute("text-anchor", "middle");
    header.textContent = compact
      ? currentLanguage === "zh-Hant"
        ? { direct: "1 詞", expanded: "2–4", explanatory: "5+" }[profile]
        : { direct: "1 word", expanded: "2–4", explanatory: "5+" }[profile]
      : renderingProfileLabel(profile);
    group.append(header);
    svg.append(group);
    return group;
  });

  CATEGORY_ORDER.forEach((category, rowIndex) => {
    const row = filtered.filter((entry) => entry.category === category);
    const rowTotal = row.length;
    const y = margin.top + rowIndex * rowHeight;
    const rowGroup = document.createElementNS("http://www.w3.org/2000/svg", "g");
    rowGroup.setAttribute("class", "heatmap-row");
    rowGroup.dataset.category = category;

    const label = document.createElementNS("http://www.w3.org/2000/svg", "text");
    label.setAttribute("class", "heatmap-row-label");
    label.setAttribute("x", String(margin.left - 18));
    label.setAttribute("y", String(y + rowHeight / 2 - 4));
    label.setAttribute("text-anchor", "end");
    label.setAttribute("dominant-baseline", "middle");
    const categoryText = categoryLabel(category);
    const words = categoryText.split(/\s+/);
    if (words.length > (compact ? 1 : 2)) {
      const first = words.slice(0, Math.ceil(words.length / 2)).join(" ");
      const second = words.slice(Math.ceil(words.length / 2)).join(" ");
      const firstLine = document.createElementNS(
        "http://www.w3.org/2000/svg",
        "tspan"
      );
      firstLine.setAttribute("x", String(margin.left - 18));
      firstLine.setAttribute("dy", "-0.5em");
      firstLine.textContent = first;
      const secondLine = document.createElementNS(
        "http://www.w3.org/2000/svg",
        "tspan"
      );
      secondLine.setAttribute("x", String(margin.left - 18));
      secondLine.setAttribute("dy", "1.25em");
      secondLine.textContent = second;
      label.append(firstLine, secondLine);
    } else {
      label.textContent = categoryText;
    }
    rowGroup.append(label);

    const total = document.createElementNS("http://www.w3.org/2000/svg", "text");
    total.setAttribute("class", "heatmap-total");
    total.setAttribute("x", String(width - 4));
    total.setAttribute("y", String(y + rowHeight / 2));
    total.setAttribute("text-anchor", "end");
    total.setAttribute("dominant-baseline", "middle");
    total.textContent =
      currentLanguage === "zh-Hant"
        ? `${formatNumber(rowTotal)} 條`
        : formatNumber(rowTotal);
    rowGroup.append(total);

    RENDERING_PROFILES.forEach((profile, columnIndex) => {
      const key = `${category}\u0000${profile}`;
      const count = counts.get(key) || 0;
      const percentage = rowTotal ? count / rowTotal : 0;
      const x = margin.left + columnIndex * columnWidth;
      const cell = document.createElementNS("http://www.w3.org/2000/svg", "g");
      cell.setAttribute("class", "heatmap-cell");
      cell.setAttribute("tabindex", "0");
      cell.setAttribute("role", "button");
      cell.dataset.category = category;
      cell.dataset.profile = profile;
      cell.dataset.count = String(count);
      if (state.category === category && state.profile === profile) {
        cell.classList.add("is-selected");
      }
      const ariaLabel =
        currentLanguage === "zh-Hant"
          ? `${categoryLabel(category)}，${renderingProfileLabel(
              profile
            )}，${formatNumber(count)} 條，占 ${formatPercent(percentage)}`
          : `${categoryLabel(category)}, ${renderingProfileLabel(
              profile
            )}, ${formatNumber(count)} entries, ${formatPercent(percentage)}`;
      cell.setAttribute("aria-label", ariaLabel);

      const rect = document.createElementNS("http://www.w3.org/2000/svg", "rect");
      rect.setAttribute("x", String(x + 4));
      rect.setAttribute("y", String(y + 4));
      rect.setAttribute("width", String(columnWidth - 8));
      rect.setAttribute("height", String(rowHeight - 8));
      rect.setAttribute("fill", CATEGORY_META[category].color);
      rect.setAttribute("fill-opacity", String(0.07 + percentage * 0.76));
      cell.append(rect);

      const value = document.createElementNS("http://www.w3.org/2000/svg", "text");
      value.setAttribute("class", "heatmap-value");
      value.setAttribute("x", String(x + columnWidth / 2));
      value.setAttribute("y", String(y + rowHeight / 2 - 4));
      value.setAttribute("text-anchor", "middle");
      value.setAttribute("dominant-baseline", "middle");
      value.textContent = formatNumber(count);
      cell.append(value);

      const share = document.createElementNS("http://www.w3.org/2000/svg", "text");
      share.setAttribute("class", "heatmap-share");
      share.setAttribute("x", String(x + columnWidth / 2));
      share.setAttribute("y", String(y + rowHeight / 2 + 16));
      share.setAttribute("text-anchor", "middle");
      share.setAttribute("dominant-baseline", "middle");
      share.textContent = rowTotal ? formatPercent(percentage) : "—";
      cell.append(share);

      const selectCell = () => setCategoryAndProfile(category, profile);
      cell.addEventListener("click", selectCell);
      cell.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          selectCell();
        }
      });
      cell.addEventListener("pointerenter", (event) =>
        showTooltip(
          `<strong>${escapeHtml(categoryLabel(category))}</strong><br>${escapeHtml(
            renderingProfileLabel(profile)
          )}<br>${escapeHtml(
            t("entriesCount", { count })
          )} · ${escapeHtml(formatPercent(percentage))}`,
          event
        )
      );
      cell.addEventListener("pointermove", moveTooltip);
      cell.addEventListener("pointerleave", hideTooltip);
      rowGroup.append(cell);
    });
    svg.append(rowGroup);
  });

  const axisTitle = document.createElementNS("http://www.w3.org/2000/svg", "text");
  axisTitle.setAttribute("class", "heatmap-axis-title");
  axisTitle.setAttribute("x", String(margin.left));
  axisTitle.setAttribute("y", "20");
  axisTitle.textContent =
    currentLanguage === "zh-Hant"
      ? "英譯呈現類型（依英文詞數）"
      : "English rendering profile (by word count)";
  svg.append(axisTitle);

  const legend = document.createElementNS("http://www.w3.org/2000/svg", "text");
  legend.setAttribute("class", "heatmap-legend");
  legend.setAttribute("x", String(margin.left));
  legend.setAttribute("y", String(margin.top + CATEGORY_ORDER.length * rowHeight + 32));
  legend.textContent = compact
    ? currentLanguage === "zh-Hant"
      ? "深＝占比；n＝條目。"
      : "Shade = share; n = entries."
    : currentLanguage === "zh-Hant"
      ? "方格深淺表示該列分類內的占比；數字為目前篩選後的條目數。"
      : "Shade shows the share within each category row; values are counts after filtering.";
  svg.append(legend);
}

function renderVariabilityScatter() {
  const svg = document.getElementById("variability-scatter");
  const highlights = document.getElementById("scatter-highlights");
  if (!svg) return;
  if (!filtered.length) {
    renderChartEmpty(svg, t("noChartData"));
    if (highlights) highlights.innerHTML = "";
    return;
  }

  const allPoints = [...groupEntries(filtered, (entry) => entry.term_zh).entries()]
    .map(([term, rows]) => {
      const translations = [...new Set(rows.map((entry) => entry.term_en))];
      const averageWords =
        rows.reduce(
          (sum, entry) => sum + getEnglishWordCount(entry.term_en),
          0
        ) / rows.length;
      const categoryCounts = countBy(rows, (entry) => entry.category);
      const category = [...categoryCounts.entries()].sort(
        (a, b) =>
          b[1] - a[1] ||
          CATEGORY_ORDER.indexOf(a[0]) - CATEGORY_ORDER.indexOf(b[0])
      )[0]?.[0];
      return {
        term,
        entries: rows.length,
        distinct: translations.length,
        averageWords,
        category,
        translations,
      };
    })
    .sort(
      (a, b) =>
        b.distinct - a.distinct ||
        b.averageWords - a.averageWords ||
        a.term.localeCompare(b.term, "zh")
    );
  const points = allPoints.filter((point) => point.distinct >= state.variation);
  if (!points.length) {
    renderChartEmpty(svg, t("noVariationData"));
    if (highlights) highlights.innerHTML = "";
    return;
  }

  const compact = isCompactViewport();
  const width = compact ? 420 : 1000;
  const height = compact ? 520 : 480;
  const margin = compact
    ? { top: 46, right: 20, bottom: 76, left: 62 }
    : { top: 42, right: 40, bottom: 72, left: 72 };
  const plotWidth = width - margin.left - margin.right;
  const plotHeight = height - margin.top - margin.bottom;
  const maxDistinct = Math.max(2, ...points.map((point) => point.distinct));
  const maxWords = Math.max(
    2,
    Math.ceil(Math.max(...points.map((point) => point.averageWords)))
  );
  const x = (value) =>
    margin.left +
    ((value - 1) / Math.max(1, maxDistinct - 1)) * plotWidth;
  const y = (value) =>
    margin.top + plotHeight - (value / maxWords) * plotHeight;

  svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
  svg.innerHTML = `
    <g class="scatter-grid"></g>
    <g class="scatter-points"></g>
    <g class="scatter-labels"></g>
  `;
  const grid = svg.querySelector(".scatter-grid");
  const pointsGroup = svg.querySelector(".scatter-points");
  const labelsGroup = svg.querySelector(".scatter-labels");

  const yStep = maxWords <= 6 ? 1 : 2;
  const xTickValues = [];
  for (let value = 1; value <= maxDistinct; value += 1) xTickValues.push(value);
  const yTickValues = [];
  for (let value = 0; value <= maxWords; value += yStep) yTickValues.push(value);
  if (yTickValues.at(-1) !== maxWords) yTickValues.push(maxWords);

  for (const value of yTickValues) {
    const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
    line.setAttribute("class", "scatter-grid-line");
    line.setAttribute("x1", String(margin.left));
    line.setAttribute("x2", String(width - margin.right));
    line.setAttribute("y1", String(y(value)));
    line.setAttribute("y2", String(y(value)));
    grid.append(line);
    const label = document.createElementNS("http://www.w3.org/2000/svg", "text");
    label.setAttribute("class", "scatter-tick");
    label.setAttribute("x", String(margin.left - 12));
    label.setAttribute("y", String(y(value) + 4));
    label.setAttribute("text-anchor", "end");
    label.textContent = String(value);
    grid.append(label);
  }

  for (const value of xTickValues) {
    const label = document.createElementNS("http://www.w3.org/2000/svg", "text");
    label.setAttribute("class", "scatter-tick");
    label.setAttribute("x", String(x(value)));
    label.setAttribute("y", String(height - margin.bottom + 24));
    label.setAttribute("text-anchor", "middle");
    label.textContent = String(value);
    grid.append(label);
  }

  const xAxisTitle = document.createElementNS("http://www.w3.org/2000/svg", "text");
  xAxisTitle.setAttribute("class", "scatter-axis-title");
  xAxisTitle.setAttribute("x", String(margin.left + plotWidth / 2));
  xAxisTitle.setAttribute("y", String(height - 18));
  xAxisTitle.setAttribute("text-anchor", "middle");
  xAxisTitle.textContent = t("distinctTranslations");
  grid.append(xAxisTitle);

  const yAxisTitle = document.createElementNS("http://www.w3.org/2000/svg", "text");
  yAxisTitle.setAttribute("class", "scatter-axis-title");
  yAxisTitle.setAttribute("transform", `translate(18 ${margin.top + plotHeight / 2}) rotate(-90)`);
  yAxisTitle.setAttribute("text-anchor", "middle");
  yAxisTitle.textContent = t("averageEnglishWords");
  grid.append(yAxisTitle);

  const pointElements = [];
  for (const point of points.slice().reverse()) {
    const group = document.createElementNS("http://www.w3.org/2000/svg", "g");
    group.setAttribute("class", "scatter-point");
    group.setAttribute("tabindex", "0");
    group.setAttribute("role", "button");
    group.dataset.term = point.term;
    group.dataset.x = String(point.distinct);
    group.dataset.y = point.averageWords.toFixed(3);
    group.setAttribute(
      "aria-label",
      currentLanguage === "zh-Hant"
        ? `${point.term}，${point.distinct} 個不同英譯，平均 ${point.averageWords.toFixed(
            2
          )} 個英文詞，${categoryLabel(point.category)}`
        : `${point.term}, ${point.distinct} distinct English renderings, ${point.averageWords.toFixed(
            2
          )} average English words, ${categoryLabel(point.category)}`
    );
    const hit = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    hit.setAttribute("cx", String(x(point.distinct)));
    hit.setAttribute("cy", String(y(point.averageWords)));
    hit.setAttribute("r", String(compact ? 20 : 12));
    hit.setAttribute("fill", "transparent");
    hit.setAttribute("class", "scatter-hit");
    const circle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    circle.setAttribute("cx", String(x(point.distinct)));
    circle.setAttribute("cy", String(y(point.averageWords)));
    circle.setAttribute(
      "r",
      String(
        compact
          ? point.distinct >= 5
            ? 9
            : point.distinct >= 2
              ? 7
              : 5
          : point.distinct >= 5
            ? 6.5
            : point.distinct >= 2
              ? 5
              : 3.8
      )
    );
    circle.setAttribute("fill", CATEGORY_META[point.category]?.color || "#56645c");
    circle.setAttribute("fill-opacity", point.distinct === 1 ? "0.58" : "0.82");
    group.append(hit, circle);
    group.addEventListener("pointerenter", (event) =>
      showTooltip(
        `<strong>${escapeHtml(point.term)}</strong><br>${escapeHtml(
          categoryLabel(point.category)
        )}<br>${escapeHtml(
          t("translationVariants", { count: point.distinct })
        )}<br>${escapeHtml(
          currentLanguage === "zh-Hant"
            ? `平均 ${point.averageWords.toFixed(2)} 個英文詞`
            : `${point.averageWords.toFixed(2)} average English words`
        )}<br>${escapeHtml(
          point.translations.slice(0, 6).join(" · ")
        )}${point.translations.length > 6 ? " …" : ""}`,
        event
      )
    );
    group.addEventListener("pointermove", moveTooltip);
    group.addEventListener("pointerleave", hideTooltip);
    group.addEventListener("click", () => openTerm(point.term));
    group.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openTerm(point.term);
      }
    });
    pointsGroup.append(group);
    pointElements.push(group);
  }

  const labelledPositions = new Set();
  const important = compact
    ? []
    : points
        .filter(
          (point) =>
            point.distinct >= Math.max(4, state.variation + 2) ||
            point.averageWords >= Math.max(6, maxWords - 2)
        )
        .slice(0, 12);
  for (const point of important) {
    const key = `${point.distinct}\u0000${Math.round(point.averageWords)}`;
    if (labelledPositions.has(key)) continue;
    labelledPositions.add(key);
    const label = document.createElementNS("http://www.w3.org/2000/svg", "text");
    label.setAttribute("class", "scatter-point-label");
    label.setAttribute("x", String(x(point.distinct) + 9));
    label.setAttribute("y", String(y(point.averageWords) - 8));
    label.textContent = point.term;
    labelsGroup.append(label);
  }

  const legend = document.createElementNS("http://www.w3.org/2000/svg", "g");
  legend.setAttribute("class", "scatter-legend");
  const legendText = document.createElementNS("http://www.w3.org/2000/svg", "text");
  legendText.setAttribute("x", String(margin.left));
  legendText.setAttribute("y", "22");
  legendText.textContent = compact
    ? currentLanguage === "zh-Hant"
      ? `${formatNumber(points.length)} 詞 · 顏色＝主要分類`
      : `${formatNumber(points.length)} terms · colour = category`
    : currentLanguage === "zh-Hant"
      ? `${formatNumber(points.length)} 個中文詞語；顏色代表主要分類`
      : `${formatNumber(points.length)} Chinese terms; colour marks dominant category`;
  legend.append(legendText);
  svg.append(legend);

  if (highlights) {
    highlights.innerHTML = `
      <p class="scatter-highlights-label">
        ${
          currentLanguage === "zh-Hant"
            ? "變異最高的詞語（點擊即可追蹤）"
            : "Highest-variability terms (click to trace)"
        }
      </p>
      <div class="scatter-highlight-list">
        ${points
          .slice(0, 10)
          .map(
            (point) => `
              <button type="button" class="scatter-highlight" data-scatter-term="${escapeAttr(
                point.term
              )}">
                <strong>${escapeHtml(point.term)}</strong>
                <span>${escapeHtml(
                  currentLanguage === "zh-Hant"
                    ? `${point.distinct} 種英譯 · 平均 ${point.averageWords.toFixed(
                        1
                      )} 詞`
                    : `${point.distinct} renderings · ${point.averageWords.toFixed(
                        1
                      )} words`
                )}</span>
              </button>
            `
          )
          .join("")}
      </div>
    `;
    highlights.querySelectorAll("[data-scatter-term]").forEach((button) => {
      button.addEventListener("click", () =>
        openTerm(button.dataset.scatterTerm)
      );
    });
  }
}

function renderSankey() {
  const svg = document.getElementById("category-sankey");
  if (!filtered.length) {
    renderChartEmpty(svg, "No category flows match this view.");
    return;
  }
  const rowsByCategory = groupEntries(filtered, (entry) => entry.category);
  const categoryNodes = CATEGORY_ORDER.filter(
    (category) => rowsByCategory.get(category)?.length
  ).map((category) => ({
    id: category,
    label: categoryLabel(category),
    value: rowsByCategory.get(category).length,
    color: CATEGORY_META[category].color,
  }));

  const rightMap = new Map();
  const flows = [];
  for (const category of categoryNodes.map((node) => node.id)) {
    const categoryRows = rowsByCategory.get(category);
    const termCounts = [...countBy(categoryRows, (entry) => entry.term_zh).entries()]
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], "zh"));
    const top = termCounts.slice(0, 4);
    const allocated = top.reduce((sum, item) => sum + item[1], 0);
    if (categoryRows.length - allocated > 0) {
      top.push([t("otherTerms"), categoryRows.length - allocated]);
    }
    for (const [term, count] of top) {
      const id =
        term === t("otherTerms") ? `${category}::Other terms` : term;
      if (!rightMap.has(id)) {
        rightMap.set(id, {
          id,
          label: term,
          category,
          value: 0,
          color: CATEGORY_META[category].color,
        });
      }
      rightMap.get(id).value += count;
      flows.push({
        category,
        target: id,
        value: count,
        color: CATEGORY_META[category].color,
      });
    }
  }

  const rightNodes = [...rightMap.values()].sort(
    (a, b) =>
      CATEGORY_ORDER.indexOf(a.category) - CATEGORY_ORDER.indexOf(b.category) ||
      b.value - a.value ||
      a.label.localeCompare(b.label, "zh")
  );
  const width = 1000;
  const height = Math.max(380, rightNodes.length * 32 + 60);
  const leftX = 120;
  const rightX = 710;
  const barWidth = 20;
  const top = 34;
  const usableHeight = height - top * 2;
  const total = categoryNodes.reduce((sum, node) => sum + node.value, 0);

  let running = top;
  for (const node of categoryNodes) {
    node.height = (node.value / total) * usableHeight;
    node.y = running;
    node.outY = node.y;
    running += node.height;
  }
  running = top;
  for (const node of rightNodes) {
    node.height = (node.value / total) * usableHeight;
    node.y = running;
    node.outY = node.y;
    running += node.height;
  }

  const leftById = new Map(categoryNodes.map((node) => [node.id, node]));
  const rightById = new Map(rightNodes.map((node) => [node.id, node]));
  svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
  svg.innerHTML = `
    <g class="sankey-flow-links"></g>
    <g class="sankey-nodes"></g>
  `;
  const linksGroup = svg.querySelector(".sankey-flow-links");
  const nodesGroup = svg.querySelector(".sankey-nodes");

  for (const flow of flows) {
    const source = leftById.get(flow.category);
    const target = rightById.get(flow.target);
    const h = (flow.value / total) * usableHeight;
    const y1 = source.outY;
    const y2 = target.outY;
    source.outY += h;
    target.outY += h;
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("class", "sankey-link");
    path.setAttribute("fill", flow.color);
    path.setAttribute(
      "d",
      `M ${leftX + barWidth} ${y1}
       C ${leftX + 300} ${y1}, ${rightX - 300} ${y2}, ${rightX} ${y2}
       L ${rightX} ${y2 + h}
       C ${rightX - 300} ${y2 + h}, ${leftX + 300} ${y1 + h}, ${leftX + barWidth} ${y1 + h} Z`
    );
    path.dataset.category = flow.category;
    path.dataset.term = flow.target.endsWith("::Other terms")
      ? ""
      : flow.target;
    path.addEventListener("pointerenter", (event) =>
      showTooltip(
        `<strong>${escapeHtml(categoryLabel(flow.category))}</strong><br>${escapeHtml(
          target.label
        )}: ${escapeHtml(t("entriesCount", { count: flow.value }))}`,
        event
      )
    );
    path.addEventListener("pointermove", moveTooltip);
    path.addEventListener("pointerleave", hideTooltip);
    path.addEventListener("click", () => {
      if (flow.target.endsWith("::Other terms")) {
        setCategory(flow.category);
      } else {
        openTerm(flow.target);
      }
    });
    linksGroup.append(path);
  }

  for (const node of categoryNodes) {
    const group = createChartNode({
      x: leftX,
      y: node.y,
      width: barWidth,
      height: node.height,
      color: node.color,
      label: node.label,
      value: node.value,
      side: "left",
    });
    group.addEventListener("click", () => setCategory(node.id));
    nodesGroup.append(group);
  }
  for (const node of rightNodes) {
    const group = createChartNode({
      x: rightX,
      y: node.y,
      width: barWidth,
      height: node.height,
      color: node.color,
      label: node.label,
      value: node.value,
      side: "right",
    });
    if (!node.id.endsWith("::Other terms")) {
      group.addEventListener("click", () => openTerm(node.label));
    }
    nodesGroup.append(group);
  }
}

function createChartNode({ x, y, width, height, color, label, value, side }) {
  const group = document.createElementNS("http://www.w3.org/2000/svg", "g");
  group.setAttribute("class", "chart-node");
  group.setAttribute("tabindex", "0");
  group.setAttribute("role", "button");
  group.setAttribute(
    "aria-label",
    `${label}, ${t("entriesCount", { count: value })}`
  );
  const rect = document.createElementNS("http://www.w3.org/2000/svg", "rect");
  rect.setAttribute("x", String(x));
  rect.setAttribute("y", String(y));
  rect.setAttribute("width", String(width));
  rect.setAttribute("height", String(Math.max(height, 1)));
  rect.setAttribute("fill", color);
  const text = document.createElementNS("http://www.w3.org/2000/svg", "text");
  text.setAttribute("class", "chart-text");
  text.setAttribute("x", String(side === "left" ? x - 8 : x + width + 8));
  text.setAttribute("y", String(y + height / 2));
  text.setAttribute("text-anchor", side === "left" ? "end" : "start");
  text.setAttribute("dominant-baseline", "middle");
  text.textContent = label.length > 30 ? `${label.slice(0, 28)}…` : label;
  group.append(rect, text);
  group.addEventListener("pointerenter", (event) =>
    showTooltip(
      `<strong>${escapeHtml(label)}</strong><br>${escapeHtml(
        t("entriesCount", { count: value })
      )}`,
      event
    )
  );
  group.addEventListener("pointermove", moveTooltip);
  group.addEventListener("pointerleave", hideTooltip);
  group.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openTerm(label);
    }
  });
  return group;
}

function renderTreemap() {
  const svg = document.getElementById("category-treemap");
  if (!filtered.length) {
    renderChartEmpty(svg, "No category shares match this view.");
    return;
  }
  const width = 1000;
  const height = 430;
  const categories = CATEGORY_ORDER.map((category) => {
    const rows = filtered.filter((entry) => entry.category === category);
    return {
      key: category,
      label: categoryLabel(category),
      value: rows.length,
      color: CATEGORY_META[category].color,
      terms: [...countBy(rows, (entry) => entry.term_zh).entries()]
        .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], "zh"))
        .slice(0, 7)
        .map(([label, value]) => ({ label, value, category })),
      remainder: 0,
    };
  }).filter((item) => item.value > 0);
  for (const category of categories) {
    const allocated = category.terms.reduce((sum, item) => sum + item.value, 0);
    category.remainder = category.value - allocated;
  }
  const categoryRects = layoutWeighted(
    categories,
    24,
    24,
    width - 48,
    height - 48
  );
  svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
  svg.innerHTML = "";

  for (const item of categoryRects) {
    const group = document.createElementNS("http://www.w3.org/2000/svg", "g");
    const outer = document.createElementNS("http://www.w3.org/2000/svg", "rect");
    outer.setAttribute("class", "treemap-category");
    outer.setAttribute("x", String(item.x));
    outer.setAttribute("y", String(item.y));
    outer.setAttribute("width", String(item.width));
    outer.setAttribute("height", String(item.height));
    outer.setAttribute("fill", item.color);
    group.append(outer);

    const title = document.createElementNS("http://www.w3.org/2000/svg", "text");
    title.setAttribute("class", "chart-text");
    title.setAttribute("x", String(item.x + 8));
    title.setAttribute("y", String(item.y + 17));
    title.textContent =
      item.width > 230 ? `${item.label} · ${item.value}` : `${item.value}`;
    group.append(title);

    const termItems = [...item.terms];
    if (item.remainder > 0) {
      termItems.push({
        key: `${item.key}::Other terms`,
        label: t("otherTerms"),
        value: item.remainder,
        color: item.color,
        category: item.key,
        isOther: true,
      });
    }
    const tiles = layoutWeighted(
      termItems,
      item.x + 5,
      item.y + 26,
      Math.max(1, item.width - 10),
      Math.max(1, item.height - 31)
    );
    for (const tile of tiles) {
      const rect = document.createElementNS("http://www.w3.org/2000/svg", "rect");
      rect.setAttribute("class", "treemap-term");
      rect.setAttribute("x", String(tile.x + 1));
      rect.setAttribute("y", String(tile.y + 1));
      rect.setAttribute("width", String(Math.max(1, tile.width - 2)));
      rect.setAttribute("height", String(Math.max(1, tile.height - 2)));
      rect.setAttribute("fill", tile.color);
      rect.setAttribute("fill-opacity", tile.isOther ? "0.42" : "0.67");
      rect.setAttribute("tabindex", "0");
      rect.setAttribute("role", "button");
      rect.setAttribute("aria-label", `${tile.label}, ${tile.value} entries`);
      rect.addEventListener("pointerenter", (event) =>
        showTooltip(
          `<strong>${escapeHtml(tile.label)}</strong><br>${escapeHtml(
            categoryLabel(tile.category)
          )}<br>${escapeHtml(t("entriesCount", { count: tile.value }))}`,
          event
        )
      );
      rect.addEventListener("pointermove", moveTooltip);
      rect.addEventListener("pointerleave", hideTooltip);
      rect.addEventListener("click", (event) => {
        event.stopPropagation();
        if (tile.isOther) setCategory(tile.category);
        else openTerm(tile.label);
      });
      rect.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          event.stopPropagation();
          if (tile.isOther) setCategory(tile.category);
          else openTerm(tile.label);
        }
      });
      group.append(rect);
      if (tile.width > 75 && tile.height > 34) {
        const text = document.createElementNS("http://www.w3.org/2000/svg", "text");
        text.setAttribute("class", "chart-text");
        text.setAttribute("x", String(tile.x + 6));
        text.setAttribute("y", String(tile.y + 15));
        const max = Math.max(4, Math.floor(tile.width / 12));
        text.textContent = `${tile.label.slice(0, max)}${
          tile.label.length > max ? "…" : ""
        }`;
        group.append(text);
      }
    }
    outer.addEventListener("click", () => setCategory(item.key));
    svg.append(group);
  }
}

function layoutWeighted(items, x, y, width, height) {
  if (!items.length) return [];
  if (items.length === 1) {
    return [{ ...items[0], x, y, width, height }];
  }
  const total = items.reduce((sum, item) => sum + item.value, 0);
  const target = total / 2;
  let running = 0;
  let split = 1;
  for (let index = 0; index < items.length - 1; index += 1) {
    running += items[index].value;
    split = index + 1;
    if (running >= target) break;
  }
  const first = items.slice(0, split);
  const second = items.slice(split);
  const firstTotal = first.reduce((sum, item) => sum + item.value, 0);
  const ratio = firstTotal / total;
  if (width >= height) {
    return [
      ...layoutWeighted(first, x, y, width * ratio, height),
      ...layoutWeighted(second, x + width * ratio, y, width * (1 - ratio), height),
    ];
  }
  return [
    ...layoutWeighted(first, x, y, width, height * ratio),
    ...layoutWeighted(second, x, y + height * ratio, width, height * (1 - ratio)),
  ];
}

function renderKwic() {
  const select = document.getElementById("kwic-term");
  const output = document.getElementById("kwic-output");
  if (!filtered.length) {
    select.innerHTML = `<option value="">${escapeHtml(t("noTerms"))}</option>`;
    select.disabled = true;
    output.innerHTML = `<div class="chart-empty">${escapeHtml(
      t("noContexts")
    )}</div>`;
    return;
  }
  select.disabled = false;
  const counts = [...countBy(filtered, (entry) => entry.term_zh).entries()].sort(
    (a, b) => b[1] - a[1] || a[0].localeCompare(b[0], "zh")
  );
  const available = new Set(counts.map(([term]) => term));
  let term = state.kwic;
  if (!available.has(term)) term = state.selected;
  if (!available.has(term)) term = counts[0][0];
  state.kwic = term;
  select.innerHTML = counts
    .slice(0, 80)
    .map(
      ([value, count]) =>
        `<option value="${escapeAttr(value)}"${
          value === term ? " selected" : ""
        }>${escapeHtml(value)} (${count})</option>`
    )
    .join("");

  const rows = filtered.filter((entry) => entry.term_zh === term).slice(0, 8);
  if (!rows.length) {
    output.innerHTML = `<div class="chart-empty">${escapeHtml(
      t("noBilingualContexts")
    )}</div>`;
    return;
  }
  output.innerHTML = rows
    .map(
      (entry) => `
        <article class="kwic-row">
          <div>
            <p class="kwic-language">${escapeHtml(t("chineseSource"))}</p>
            <p class="kwic-context">${highlightContext(
              entry.source_text,
              entry.term_zh,
              32
            )}</p>
          </div>
          <div>
            <p class="kwic-language">${escapeHtml(t("gilesTranslation"))}</p>
            <p class="kwic-context">${highlightContext(
              entry.target_text,
              entry.term_en,
              54
            )}</p>
            <div class="kwic-meta">
              <span>#${entry.id} · ${escapeHtml(
                categoryLabel(entry.category)
              )}</span>
              <a href="${escapeAttr(entry.source_url)}" target="_blank" rel="noreferrer">${escapeHtml(
                t("openCtext")
              )}</a>
            </div>
          </div>
        </article>
      `
    )
    .join("");
}

function highlightContext(text, term, radius) {
  const index = text.toLocaleLowerCase().indexOf(term.toLocaleLowerCase());
  if (index < 0) return escapeHtml(text);
  const start = Math.max(0, index - radius);
  const end = Math.min(text.length, index + term.length + radius);
  const prefix = start > 0 ? "…" : "";
  const suffix = end < text.length ? "…" : "";
  return `${prefix}${escapeHtml(text.slice(start, index))}<mark>${escapeHtml(
    text.slice(index, index + term.length)
  )}</mark>${escapeHtml(text.slice(index + term.length, end))}${suffix}`;
}

function renderTable() {
  const table = document.getElementById("corpus-table");
  const thead = table.querySelector("thead");
  const tbody = table.querySelector("tbody");
  const columns = PAGE_COLUMNS.map((column) => ({
    ...column,
    label: t(TABLE_HEADER_KEYS[column.key]),
  }));
  thead.innerHTML = `<tr>${columns.map(
    (column) => `
      <th scope="col">
        <button type="button" data-sort="${column.key}" ${
          state.sort === column.key
            ? `data-sort-active="${state.dir}"`
            : ""
        }>${escapeHtml(column.label)}</button>
      </th>
    `
  ).join("")}</tr>`;

  const sorted = [...filtered].sort((a, b) => {
    let compare;
    if (state.sort === "id") {
      compare = Number(a.id) - Number(b.id);
    } else {
      const left =
        state.sort === "rendering_profile"
          ? getRenderingProfile(a)
          : state.sort === "translation_method"
            ? getTranslationMethod(a)
            : state.sort === "translation_purpose"
              ? getTranslationPurpose(a)
          : a[state.sort] || "";
      const right =
        state.sort === "rendering_profile"
          ? getRenderingProfile(b)
          : state.sort === "translation_method"
            ? getTranslationMethod(b)
            : state.sort === "translation_purpose"
              ? getTranslationPurpose(b)
          : b[state.sort] || "";
      compare = String(left).localeCompare(
        String(right),
        state.sort.includes("_zh") ? "zh" : "en",
        { numeric: true }
      );
    }
    return state.dir === "asc" ? compare : -compare;
  });
  const pages = Math.max(1, Math.ceil(sorted.length / state.size));
  state.page = clamp(state.page, 1, pages);
  const start = (state.page - 1) * state.size;
  const visible = sorted.slice(start, start + state.size);

  if (!visible.length) {
    tbody.innerHTML = `<tr><td colspan="${
      columns.length
    }"><div class="table-empty">${escapeHtml(
      t("noTableResults")
    )}</div></td></tr>`;
  } else {
    tbody.innerHTML = visible
      .map(
        (entry) => `
          <tr>
            <td>${entry.id}</td>
            <td><button class="text-button term-link" type="button" data-term="${escapeAttr(
              entry.term_zh
            )}">${escapeHtml(entry.term_zh)}</button></td>
            <td><button class="text-button term-link" type="button" data-term="${escapeAttr(
              entry.term_en
            )}">${escapeHtml(entry.term_en)}</button></td>
            <td><span class="category-chip ${
              CATEGORY_META[entry.category]?.className || ""
            }">${escapeHtml(categoryLabel(entry.category))}</span></td>
            <td>${escapeHtml(
              methodLabel(getTranslationMethod(entry))
            )}</td>
            <td>${escapeHtml(
              purposeLabel(getTranslationPurpose(entry))
            )}</td>
            <td>${escapeHtml(entry.word_type)}</td>
            <td>${escapeHtml(
              renderingProfileLabel(getRenderingProfile(entry))
            )}</td>
            <td>${escapeHtml(entry.source_text)}</td>
            <td>${escapeHtml(entry.target_text)}</td>
            <td>${entry.human_checked === "Yes" ? escapeHtml(t("checked")) : "—"}</td>
            <td><a href="${escapeAttr(
              entry.source_url
            )}" target="_blank" rel="noreferrer">${escapeHtml(
              t("ctext")
            )}</a></td>
          </tr>
        `
      )
      .join("");
  }
  tbody.querySelectorAll("[data-term]").forEach((button) => {
    button.addEventListener("click", () => openTerm(button.dataset.term));
  });
  document.getElementById("page-status").textContent = t("pageOf", {
    page: state.page,
    pages,
    count: formatNumber(filtered.length),
  });
  document.getElementById("prev-page").disabled = state.page <= 1;
  document.getElementById("next-page").disabled = state.page >= pages;
}

function exportCsv() {
  const columns = [
    ["id", "id"],
    ["source_text", "Chinese(source_text)"],
    ["target_text", "English(target_text)"],
    ["term_zh", "Chinese_Term"],
    ["term_en", "English_Term"],
    ["word_type", "word_type"],
    ["category", "category"],
    ["translation_method", "translation_method"],
    ["translation_purpose", "translation_purpose"],
    ["rendering_profile", "rendering_profile"],
    ["source_url", "来源页URL"],
    ["human_checked", "human_checked"],
  ];
  const lines = [
    columns.map(([, label]) => csvCell(label)).join(","),
    ...filtered.map((entry) =>
      columns
        .map(([key]) =>
          csvCell(
            key === "rendering_profile"
              ? getRenderingProfile(entry)
              : key === "translation_method"
                ? getTranslationMethod(entry)
                : key === "translation_purpose"
                  ? getTranslationPurpose(entry)
              : entry[key]
          )
        )
        .join(",")
    ),
  ];
  const blob = new Blob(["\ufeff", lines.join("\r\n")], {
    type: "text/csv;charset=utf-8",
  });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = t("fileName");
  document.body.append(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(link.href);
}

function csvCell(value) {
  const text = String(value ?? "");
  return `"${text.replaceAll('"', '""')}"`;
}

function setCategory(category) {
  state.category = category;
  state.page = 1;
  document.getElementById("category-filter").value = category;
  renderAll();
}

function setMethod(method) {
  state.method = method;
  state.page = 1;
  document.getElementById("method-filter").value = method;
  renderAll();
}

function setPurpose(purpose) {
  state.purpose = purpose;
  state.page = 1;
  document.getElementById("purpose-filter").value = purpose;
  renderAll();
}

function setCategoryAndMethod(category, method) {
  state.category = category;
  state.method = method;
  state.page = 1;
  document.getElementById("category-filter").value = category;
  document.getElementById("method-filter").value = method;
  renderAll();
}

function setCategoryAndPurpose(category, purpose) {
  state.category = category;
  state.purpose = purpose;
  state.page = 1;
  document.getElementById("category-filter").value = category;
  document.getElementById("purpose-filter").value = purpose;
  renderAll();
}

function setMethodAndPurpose(method, purpose) {
  state.method = method;
  state.purpose = purpose;
  state.page = 1;
  document.getElementById("method-filter").value = method;
  document.getElementById("purpose-filter").value = purpose;
  renderAll();
}

function setCategoryAndProfile(category, profile) {
  state.category = category;
  state.profile = profile;
  state.page = 1;
  document.getElementById("category-filter").value = category;
  document.getElementById("profile-filter").value = profile;
  renderAll();
}

function openTerm(term) {
  state.q = term;
  state.selected = term;
  state.kwic = term;
  state.page = 1;
  document.getElementById("corpus-search").value = term;
  renderAll();
}

function syncUrl() {
  const params = new URLSearchParams();
  if (state.q) params.set("q", state.q);
  if (state.category !== "all") params.set("category", state.category);
  if (state.checked !== "all") params.set("checked", state.checked);
  if (state.profile !== "all") params.set("profile", state.profile);
  if (state.method !== "all") params.set("method", state.method);
  if (state.purpose !== "all") params.set("purpose", state.purpose);
  if (state.selected) params.set("selected", state.selected);
  if (state.kwic) params.set("kwic", state.kwic);
  if (state.topN !== 24) params.set("topN", String(state.topN));
  if (!state.shared) params.set("shared", "false");
  if (state.variation !== 1) params.set("variation", String(state.variation));
  if (state.page !== 1) params.set("page", String(state.page));
  if (state.size !== 25) params.set("size", String(state.size));
  if (state.sort !== "id") params.set("sort", state.sort);
  if (state.dir !== "asc") params.set("dir", state.dir);
  if (currentLanguage === "zh-Hant") params.set("lang", "zh-Hant");
  const next = `${window.location.pathname}${params.size ? `?${params}` : ""}`;
  window.history.replaceState(null, "", next);
}

function searchUrl(values) {
  const params = new URLSearchParams();
  if (values.q) params.set("q", values.q);
  if (values.category && values.category !== "all") {
    params.set("category", values.category);
  }
  if (values.checked && values.checked !== "all") {
    params.set("checked", values.checked);
  }
  if (values.profile && values.profile !== "all") {
    params.set("profile", values.profile);
  }
  if (values.method && values.method !== "all") {
    params.set("method", values.method);
  }
  if (values.purpose && values.purpose !== "all") {
    params.set("purpose", values.purpose);
  }
  if (values.selected) params.set("selected", values.selected);
  if (values.kwic) params.set("kwic", values.kwic);
  if (currentLanguage === "zh-Hant") params.set("lang", "zh-Hant");
  return `./search.html${params.size ? `?${params}` : ""}`;
}

function corpusCompletenessText() {
  return t("finalCorpusNote", {
    count: formatNumber(corpus.entry_count),
    categories: formatNumber(corpus.categories.length),
  });
}

function renderChartEmpty(svg, message) {
  svg.innerHTML = `<text x="50%" y="50%" text-anchor="middle" fill="#667169" font-family="Aptos, sans-serif" font-size="14">${escapeHtml(
    message
  )}</text>`;
}

function groupEntries(entries, keyFn) {
  const map = new Map();
  for (const entry of entries) {
    const key = keyFn(entry);
    if (!map.has(key)) map.set(key, []);
    map.get(key).push(entry);
  }
  return map;
}

function countBy(entries, keyFn) {
  const counts = new Map();
  for (const entry of entries) {
    const key = keyFn(entry);
    counts.set(key, (counts.get(key) || 0) + 1);
  }
  return counts;
}

let tooltipElement = null;
function showTooltip(html, event) {
  hideTooltip();
  tooltipElement = document.createElement("div");
  tooltipElement.className = "tooltip";
  tooltipElement.innerHTML = html;
  document.body.append(tooltipElement);
  moveTooltip(event);
}

function moveTooltip(event) {
  if (!tooltipElement) return;
  const pad = 14;
  const width = tooltipElement.offsetWidth;
  const height = tooltipElement.offsetHeight;
  let left = event.clientX + pad;
  let top = event.clientY + pad;
  if (left + width > window.innerWidth - 8) left = event.clientX - width - pad;
  if (top + height > window.innerHeight - 8) top = event.clientY - height - pad;
  tooltipElement.style.left = `${Math.max(8, left)}px`;
  tooltipElement.style.top = `${Math.max(8, top)}px`;
}

function hideTooltip() {
  tooltipElement?.remove();
  tooltipElement = null;
}

function formatNumber(value) {
  return new Intl.NumberFormat("en").format(Number(value) || 0);
}

function formatPercent(value) {
  return new Intl.NumberFormat("en", {
    style: "percent",
    maximumFractionDigits: 1,
  }).format(Number.isFinite(value) ? value : 0);
}

function isCompactViewport() {
  return window.matchMedia("(max-width: 780px)").matches;
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function clampNumber(value, fallback, min, max) {
  if (value === null || value === undefined || value === "") {
    return fallback;
  }
  const number = Number(value);
  return Number.isFinite(number)
    ? clamp(Math.round(number), min, max)
    : fallback;
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function escapeAttr(value) {
  return escapeHtml(value).replaceAll("`", "&#096;");
}
