export type LegalDocKey = 'about' | 'privacy' | 'cookies' | 'legal' | 'contact';

export interface LessonChecklistItem {
  id: string;
  label: string;
}

export interface LessonData {
  id: string;
  number: string;
  shortTitle: string;
  title: string;
  directAnswer: string;
  steps: string[];
  mistakes: string[];
  youtubeQuery: string;
  youtubeQueryLabel: string;
  checklist: LessonChecklistItem[];
}

export interface RelatedProject {
  id: string;
  name: string;
  url: string;
  description: string;
  category: string;
}

export interface AffiliateCategory {
  id: string;
  title: string;
  description: string;
  searchQuery: string;
  ctaLabel: string;
}

export interface EditorialArticle {
  heading: string;
  summary: string;
  subSections: {
    heading: string;
    body: string;
  }[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface LegalDocContent {
  title: string;
  sections: {
    heading: string;
    body: string;
  }[];
}

export interface TranslationDictionary {
  meta: {
    title: string;
    description: string;
    courseName: string;
    howToName: string;
  };
  nav: {
    lessons: string;
    calculator: string;
    ecosystem: string;
    guide: string;
    exportAction: string;
    languageLabel: string;
  };
  hero: {
    title: string;
    subtitle: string;
    progressLabel: string;
    lessonsUnit: string;
    startCta: string;
    shareWhatsappCta: string;
    copyLinkCta: string;
    copiedFeedback: string;
  };
  svg: {
    title: string;
    subtitle: string;
    stage1Title: string;
    stage1Items: string[];
    stage2Title: string;
    stage2Items: string[];
    stage3Title: string;
    stage3Items: string[];
    activeIndicator: string;
  };
  workspace: {
    lessonListTitle: string;
    completedLabel: string;
    pendingLabel: string;
    directAnswerLabel: string;
    stepsLabel: string;
    mistakesLabel: string;
    checklistTitle: string;
    checklistProgress: string;
    youtubeSectionTitle: string;
    youtubeSearchBtn: string;
    youtubeEmbedLabel: string;
    youtubePlaceholder: string;
    youtubeApplyBtn: string;
    youtubeClearBtn: string;
    youtubeInvalidMsg: string;
    youtubeHint: string;
    notesTitle: string;
    notesPlaceholder: string;
    prevLesson: string;
    nextLesson: string;
  };
  calculator: {
    title: string;
    subtitle: string;
    monthlyCostLabel: string;
    monthlyVisitsLabel: string;
    adsenseRpmLabel: string;
    affiliateCtrLabel: string;
    affiliateAvgCommissionLabel: string;
    estimatedAdsenseLabel: string;
    estimatedAffiliateLabel: string;
    totalEstimatedRevenueLabel: string;
    estimatedNetBalanceLabel: string;
    breakEvenVisitsLabel: string;
    visitsUnit: string;
    currencySymbol: string;
    disclaimer: string;
  };
  dataActions: {
    title: string;
    exportJson: string;
    importJson: string;
    exportCsv: string;
    importCsv: string;
    printPlan: string;
    resetAll: string;
    importSuccess: string;
    importError: string;
    resetConfirm: string;
    resetDone: string;
  };
  ecosystem: {
    title: string;
    subtitle: string;
    openModeLabel: string;
    newTabLabel: string;
    sameTabLabel: string;
    visitLabel: string;
    projects: RelatedProject[];
  };
  affiliate: {
    title: string;
    disclosure: string;
    categories: AffiliateCategory[];
  };
  ads: {
    label: string;
    reservedText: string;
  };
  editorial: {
    title: string;
    intro: string;
    articles: EditorialArticle[];
    faqTitle: string;
    faqs: FaqItem[];
    disclaimerTitle: string;
    disclaimerBody: string;
  };
  legal: {
    footerCopyright: string;
    links: Record<LegalDocKey, string>;
    closeBtn: string;
    docs: Record<LegalDocKey, LegalDocContent>;
  };
  consent: {
    message: string;
    acceptAll: string;
    essentialOnly: string;
    privacyLinkLabel: string;
  };
  print: {
    headerTitle: string;
    generatedLabel: string;
    checklistSummaryTitle: string;
    calculatorSummaryTitle: string;
    notesSummaryTitle: string;
  };
  lessons: LessonData[];
}
