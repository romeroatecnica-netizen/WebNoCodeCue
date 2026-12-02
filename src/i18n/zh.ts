import type {TranslationDictionary} from './types';

export const zh: TranslationDictionary = {
  meta: {
    title: 'WebNoCodeCue — 无代码建站、利基与变现实战课程',
    description:
      '学习如何零代码低成本建站、2026年Google基础SEO优化、快速通过Google AdSense审核、亚马逊联盟营销以及绑定自定义域名与Search Console。',
    courseName: 'WebNoCodeCue — 无代码网站建设、利基与变现实战课程',
    howToName: '如何零代码分步搭建、排名并变现一个网站',
  },
  nav: {
    lessons: '课程',
    calculator: '可行性',
    ecosystem: '生态工具',
    guide: 'SEO指南',
    exportAction: '打印计划',
    languageLabel: '语言',
  },
  hero: {
    title: '2026年如何零代码建站、提升Google排名并实现变现',
    subtitle:
      '循序渐进的实战课程、浏览器本地保存的上线检查清单与无代码资源中心，涵盖基础SEO、避免AdSense低价值拒绝、亚马逊联盟与Search Console配置。',
    progressLabel: '计划进度',
    lessonsUnit: '节课',
    startCta: '开始第1课',
    shareWhatsappCta: '分享到 WhatsApp',
    copyLinkCta: '复制精确链接',
    copiedFeedback: '链接已复制',
  },
  svg: {
    title: 'WebNoCodeCue 架构图：从零上线到工具生态',
    subtitle: '100% 纯前端学习路线，在投入固定成本前先验证网站可行性。',
    stage1Title: '1. 无代码技术基础',
    stage1Items: ['静态 / 无代码网页', '自定义域名 (DNS)', 'Google Search Console'],
    stage2Title: '2. 流量与变现体系',
    stage2Items: ['2026 实用 SEO', 'AdSense 合规无低质', '亚马逊联盟营销'],
    stage3Title: '3. 本地掌控与生态',
    stage3Items: ['localStorage 清单', 'bastelar.com 生态', 'WhatsApp 分享 (#w=...)'],
    activeIndicator: '当前课程',
  },
  workspace: {
    lessonListTitle: '6 节实战课程路线',
    completedLabel: '已完成',
    pendingLabel: '进行中',
    directAnswerLabel: '核心解答',
    stepsLabel: '实操步骤 (第 1 至 5 步)',
    mistakesLabel: '常见避坑指南',
    checklistTitle: '执行检查清单 (本地保存)',
    checklistProgress: '项任务已完成',
    youtubeSectionTitle: '精选搜索与配套视频',
    youtubeSearchBtn: '在 YouTube 搜索教程',
    youtubeEmbedLabel: '可选：粘贴有效的 YouTube 视频 ID 或链接',
    youtubePlaceholder: '例如 dQw4w9WgXcQ 或 https://youtu.be/...',
    youtubeApplyBtn: '加载播放器',
    youtubeClearBtn: '移除视频',
    youtubeInvalidMsg: '请输入有效的 11 位 YouTube 视频 ID 或有效链接。',
    youtubeHint: '出于隐私与稳定性考虑，仅在您手动输入有效 ID 时加载官方播放器。',
    notesTitle: '本课个人笔记',
    notesPlaceholder: '在此记录您的利基方向、备选域名、目标关键词或待办事项...',
    prevLesson: '上一课',
    nextLesson: '下一课',
  },
  calculator: {
    title: '网站可行性与变现参考估算器',
    subtitle: '实时教学模型，对比月度域名/工具成本与预估自然流量。',
    monthlyCostLabel: '月度固定成本（域名/工具）',
    monthlyVisitsLabel: '预估月访问量',
    adsenseRpmLabel: 'AdSense 参考 RPM（€/千次访问）',
    affiliateCtrLabel: '联盟转化率（占访问量 %）',
    affiliateAvgCommissionLabel: '单笔平均佣金 (€)',
    estimatedAdsenseLabel: 'AdSense 参考估算',
    estimatedAffiliateLabel: '联盟参考估算',
    totalEstimatedRevenueLabel: '参考总收入估算',
    estimatedNetBalanceLabel: '月度净结余估算',
    breakEvenVisitsLabel: '覆盖成本所需参考流量',
    visitsUnit: '访问/月',
    currencySymbol: '€',
    disclaimer:
      '仅供教学与参考演示：实际数据取决于利基领域、国家/地区、搜索意图、季节性与平台政策合规情况，不构成任何收入承诺。',
  },
  dataActions: {
    title: '计划导入导出与清晰打印',
    exportJson: '导出 JSON',
    importJson: '导入 JSON',
    exportCsv: '导出 CSV',
    importCsv: '导入 CSV',
    printPlan: '打印计划 (@media print)',
    resetAll: '重置本地进度',
    importSuccess: '数据恢复成功。',
    importError: '所选文件不是有效的 WebNoCodeCue 备份格式。',
    resetConfirm: '确定清空本地检查清单与笔记？请再次点击确认。',
    resetDone: '本地进度已重置。',
  },
  ecosystem: {
    title: 'bastelar.com 关联工具生态',
    subtitle: '免费浏览器端配套工具，助您管理表格、个人财务与项目变现。',
    openModeLabel: '链接打开方式：',
    newTabLabel: '新标签页',
    sameTabLabel: '当前标签页',
    visitLabel: '打开工具',
    projects: [
      {
        id: 'sheetcue',
        name: 'SheetCue',
        url: 'https://sheetcue.bastelar.com/',
        description: '浏览器端电子表格、模板与实用数据处理工具。',
        category: '效率工具',
      },
      {
        id: 'earnaicue',
        name: 'EarnAICue',
        url: 'https://earnaicue.bastelar.com/',
        description: 'AI 变现路径实战课程、分步教程与可行性评估。',
        category: 'AI 变现',
      },
      {
        id: 'capitalpath',
        name: 'CapitalPath',
        url: 'https://capitalpath.bastelar.com/',
        description: '长期资本规划、储蓄目标与财务增长测算。',
        category: '财务规划',
      },
      {
        id: 'cashflowcue',
        name: 'CashFlowCue',
        url: 'https://cashflowcue.bastelar.com/',
        description: '月度现金流、收入支出与流动性跟踪管理。',
        category: '现金流',
      },
      {
        id: 'tradecue',
        name: 'TradeCue',
        url: 'https://tradecue.bastelar.com/',
        description: '系统化的交易分析、记录与复盘追踪。',
        category: '交易记录',
      },
      {
        id: 'calculaproporcion',
        name: 'CalculaProporcion',
        url: 'https://calculaproporcion.bastelar.com/',
        description: '快速计算比例、缩放、分配与等效换算。',
        category: '实用计算',
      },
    ],
  },
  affiliate: {
    title: '建站创作者工作区实体好物与书籍推荐',
    disclosure:
      '透明声明：以下链接为亚马逊关联搜索链接（tag=bastelar-21），已标注赞助属性。若您通过链接完成符合条件的购买，本项目可能会获得少量佣金，且不会增加您的购买成本。',
    categories: [
      {
        id: 'books',
        title: '数字营销、SEO 与在线创业书籍',
        description: '涵盖文案撰写、网站架构、自然搜索优化与轻量级数字项目实战。',
        searchQuery: 'digital marketing seo copywriting online business books',
        ctaLabel: '在亚马逊查看书籍',
      },
      {
        id: 'planning',
        title: '项目规划笔记本、创意白板与桌面收纳',
        description: '方便手绘网站地图、内容日历与利基结构，减少屏幕疲劳。',
        searchQuery: 'project planning notebook whiteboard desk organizer',
        ctaLabel: '在亚马逊查看收纳',
      },
      {
        id: 'audio-video',
        title: '教程与视频录制麦克风和高清摄像头',
        description: '即插即用的 USB 麦克风与清晰摄像头，适合录制教学演示。',
        searchQuery: 'usb condenser microphone full hd webcam tutorials',
        ctaLabel: '在亚马逊查看影音设备',
      },
      {
        id: 'desk',
        title: '日常办公笔记本支架与桌面配件',
        description: '人体工学电脑支架、大号桌垫与理线工具，提升专注效率。',
        searchQuery: 'ergonomic laptop stand desk mat cable organizer',
        ctaLabel: '在亚马逊查看桌面配件',
      },
    ],
  },
  ads: {
    label: '预留广告位（零布局偏移）',
    reservedText: '已为 Google AdSense 预留固定最小高度，确保 CLS = 0。',
  },
  editorial: {
    title: '2026 SEO 专题指南：常见问题排查与最佳实践',
    intro:
      '无需编程打造可持续的数字项目，需要扎实的技术结构、真正解决用户痛点的内容以及长期耐心。以下总结了建站、排名与变现审核中的关键问题。',
    articles: [
      {
        heading: '如何零代码免费或低成本从零创建网站？',
        summary:
          '2026 年最稳妥的方式是将基础设施成本与学习过程分离：使用轻量无代码工具或静态模板部署在 Cloudflare Pages 等免费 CDN，待验证后再购买年费域名。',
        subSections: [
          {
            heading: '避免固定月租与臃肿模板',
            body: '在获得前 100 位访客前不要购买昂贵主机。优先保证移动端秒开与清晰排版。',
          },
        ],
      },
      {
        heading: '2026 年新网站如何在 Google 获得排名（基础 SEO）？',
        summary:
          'Google 优先展示直接回应搜索意图、内部链接清晰且移动端无布局跳动的实用页面。',
        subSections: [
          {
            heading: 'Core Web Vitals、零 CLS 与语义标签',
            body: '每页仅保留一个 H1，使用 H2/H3 分层，预留图片和广告高度以保持 CLS = 0，并添加 JSON-LD 结构化数据。',
          },
        ],
      },
      {
        heading: '如何快速通过 Google AdSense 并避免“低价值内容”拒绝？',
        summary:
          '“低价值内容”通常由于页面空洞、缺乏原创实用性或缺少隐私政策与联系页面所致。',
        subSections: [
          {
            heading: '提交审核前的核心检查',
            body: '确保包含关于我们、隐私政策（含 AdSense/DoubleClick 条款）、Cookie 政策、法律声明、联系方式及 GDPR 横幅。',
          },
        ],
      },
      {
        heading: '如何分步通过亚马逊联盟营销获得收益？',
        summary:
          '核心在于结合真实使用场景帮读者挑选设备或书籍，而不是生硬堆砌商品链接。',
        subSections: [
          {
            heading: '透明披露与 rel="sponsored nofollow noopener"',
            body: '在醒目位置声明联盟关系，并在所有商业外链添加 rel="sponsored nofollow noopener"。',
          },
        ],
      },
      {
        heading: '如何绑定自定义域名并配置 Google Search Console？',
        summary:
          '长期品牌与 SEO 需要将自定义域名通过干净的 DNS 解析绑定，并在 Search Console 完成验证。',
        subSections: [
          {
            heading: 'DNS 记录、唯一 Canonical 与 Sitemap',
            body: '配置 CNAME/A 记录与 HTTPS，锁定唯一 canonical（避免索引 *.pages.dev），并提交 sitemap.xml。',
          },
        ],
      },
    ],
    faqTitle: '无代码建站与变现常见问题解答',
    faqs: [
      {
        question: '零代码建站实际需要多少预算？',
        answer: '在测试阶段可以完全免费；正式上线搭配免费静态托管时，通常仅需每年约 10–15 欧元的域名费用。',
      },
      {
        question: '新网站多久能被 Google 收录和排名？',
        answer: '提交 sitemap 后通常几天到两周内开始收录，稳定排名需要数月持续更新优质内容。',
      },
      {
        question: '可以在同一个网站同时使用 AdSense 和亚马逊联盟吗？',
        answer: '可以，只要页面排版整洁、主体内容实用且明确披露联盟关系。',
      },
      {
        question: '为什么要防止 *.pages.dev 预览地址被索引？',
        answer: '避免搜索引擎同时收录预览域名与主域名而造成重复内容权重分散。',
      },
      {
        question: '我的检查清单和笔记保存在哪里？',
        answer: '全部保存在浏览器本地 localStorage 中，支持 JSON/CSV 备份与链接/WhatsApp 分享。',
      },
      {
        question: '本课程是否保证通过 AdSense 或获得收益？',
        answer: '不保证。本平台为纯教育参考工具，审核结果和实际收益取决于外部平台及您的网站质量。',
      },
    ],
    disclaimerTitle: '透明声明',
    disclaimerBody:
      '本网站为 100% 纯前端无代码建站、SEO、AdSense、联盟营销与域名配置实战课程、清单及资源中心。仅供学习与信息参考，不保证广告审核通过、搜索排名或具体收益。请勿输入密码、API 密钥或敏感信息。所有进度、清单、笔记与分享链接均在本地浏览器运行，无后端服务器或 AI API 调用。',
  },
  legal: {
    footerCopyright: 'WebNoCodeCue · bastelar.com 教育生态 · 100% 纯前端浏览器运行',
    links: {
      about: '关于项目',
      privacy: '隐私与 AdSense',
      cookies: 'Cookie 政策',
      legal: '法律声明',
      contact: '联系方式',
    },
    closeBtn: '关闭',
    docs: {
      about: {
        title: '关于 WebNoCodeCue',
        sections: [
          {
            heading: '教育定位',
            body: 'WebNoCodeCue 是 bastelar.com 开放工具生态的一部分，帮助创作者无代码上线网站并掌握技术 SEO。',
          },
          {
            heading: '隐私优先',
            body: '本应用 100% 在浏览器本地运行，没有任何后台数据库收集您的笔记或进度。',
          },
        ],
      },
      privacy: {
        title: '隐私政策与 Google AdSense 条款',
        sections: [
          {
            heading: '本地存储',
            body: '课程进度、笔记和测算数据仅保存在浏览器的 localStorage 中。',
          },
          {
            heading: '第三方广告 (Google AdSense / DoubleClick)',
            body: '在您同意后，本网站使用 Google AdSense (ca-pub-4319665628083464)。包括 Google 在内的第三方供应商会使用 Cookie（例如 DoubleClick Cookie）根据过往访问展示广告。您可在 adssettings.google.com 管理个性化广告。',
          },
        ],
      },
      cookies: {
        title: 'Cookie 与本地存储政策',
        sections: [
          {
            heading: '必要技术存储',
            body: 'localStorage 仅用于保存您的语言选择、检查清单进度、笔记与同意状态。',
          },
          {
            heading: '广告 Cookie',
            body: '如果您同意可选 Cookie，Google AdSense 将依据 GDPR 规范使用广告 Cookie。',
          },
        ],
      },
      legal: {
        title: '法律声明与联盟披露',
        sections: [
          {
            heading: '免责范围',
            body: 'WebNoCodeCue (https://webnocodecue.bastelar.com) 为免费教育指南，不提供财务或法律建议。',
          },
          {
            heading: '亚马逊联盟声明',
            body: '亚马逊推荐链接包含 tag=bastelar-21 及 rel="sponsored nofollow noopener"。',
          },
        ],
      },
      contact: {
        title: '联系与支持',
        sections: [
          {
            heading: '编辑联系',
            body: '如有建议或问题反馈，请联系：contacto@bastelar.com。',
          },
          {
            heading: '安全提示',
            body: '切勿在任何表单或笔记中输入密码或 API 密钥。',
          },
        ],
      },
    },
  },
  consent: {
    message: '我们使用必要本地存储保存您的学习进度，并在获得您同意后使用 Google AdSense Cookie 支持本免费课程。',
    acceptAll: '全部接受',
    essentialOnly: '仅必要项',
    privacyLinkLabel: '查看隐私政策',
  },
  print: {
    headerTitle: '上线与变现计划 — WebNoCodeCue',
    generatedLabel: '生成自 webnocodecue.bastelar.com',
    checklistSummaryTitle: '课程与检查清单汇总',
    calculatorSummaryTitle: '可行性参考估算',
    notesSummaryTitle: '各课保存的笔记',
  },
  lessons: [
    {
      id: 'lesson-1',
      number: '01',
      shortTitle: '零代码建站',
      title: '如何零代码免费或低成本从零创建网站？',
      directAnswer:
        '将轻量无代码工具或静态模板与 Cloudflare Pages 等免费 CDN 托管结合，仅在验证后再支付自定义域名费用（约 10–15 欧元/年）。',
      steps: [
        '明确单一网站目标：实用小工具、分步指南或利基资源站。',
        '选择无需高额月租的轻量架构：静态网页或高效无代码工具。',
        '第一天即建立核心页面：首页、核心教程与法律合规页面。',
        '先在免费子域名上线测试移动端加载速度与排版。',
        '内容完善后再注册简短易记的专属域名。',
      ],
      mistakes: [
        '在获得前 100 名访客前盲目购买昂贵主机。',
        '堆砌过多动画和沉重脚本拖慢移动端速度。',
        '发布大量“建设中”空白页面。',
      ],
      youtubeQuery: 'how to create free website no code cloudflare pages 2026',
      youtubeQueryLabel: '无代码免费建站教程',
      checklist: [
        {id: 'l1-c1', label: '用一句话明确网站定位与目标受众'},
        {id: 'l1-c2', label: '选择无高额月费的静态或无代码方案'},
        {id: 'l1-c3', label: '搭建包含 4–5 个清晰导航的首页'},
        {id: 'l1-c4', label: '验证移动端加载速度与阅读体验'},
      ],
    },
    {
      id: 'lesson-2',
      number: '02',
      shortTitle: '2026 基础 SEO',
      title: '2026 年新网站如何在 Google 获得排名（基础 SEO）？',
      directAnswer:
        '聚焦具体长尾搜索意图，开头直接给出明确答案，配合清晰的 H1/H2/H3 结构、内部互链、CLS = 0 与 JSON-LD 结构化数据。',
      steps: [
        '挖掘具体的分步问题关键词，避开竞争过高的泛词。',
        '撰写 50–60 字符的精准标题与高点击率元描述。',
        '前两段直接回答核心问题，随后用 H2/H3 展开细节。',
        '建立相关文章内链并嵌入 Schema.org JSON-LD。',
        '持续发布并根据 Search Console 曝光数据优化页面。',
      ],
      mistakes: [
        '批量发布缺乏真实案例的空洞文本。',
        '同一页面出现多个 H1 或标题层级混乱。',
        '期望 48 小时内见效并过早放弃更新。',
      ],
      youtubeQuery: 'google seo basics 2026 new website tutorial',
      youtubeQueryLabel: '2026 基础 SEO 教程',
      checklist: [
        {id: 'l2-c1', label: '选定 5 个意图明确的核心搜索词'},
        {id: 'l2-c2', label: '优化 Title、Meta Description 与唯一 H1'},
        {id: 'l2-c3', label: '使用 H2、H3 与 FAQ 结构化内容'},
        {id: 'l2-c4', label: '确保页面 CLS = 0 且无死链'},
      ],
    },
    {
      id: 'lesson-3',
      number: '03',
      shortTitle: '通过 AdSense',
      title: '如何快速通过 Google AdSense 并避免“低价值内容”拒绝？',
      directAnswer:
        '提交前发布充足原创实用内容，完善法律页面（含 AdSense 隐私条款、Cookie、声明与联系），保证导航流畅并为广告位预留固定高度。',
      steps: [
        '为每个栏目填充原创教程、对比表或交互式小工具。',
        '在页脚明确展示关于、隐私政策、Cookie、法律声明与联系页面。',
        '配置合规的 GDPR 同意横幅。',
        '为广告容器设置固定 min-height 以防止布局偏移 (CLS)。',
        '待 Search Console 收录主要页面后再提交 AdSense 审核。',
      ],
      mistakes: [
        '仅发布 2 篇短文或占位内容就提交审核。',
        '使用 *.pages.dev 临时域名申请。',
        '首屏放置过多广告影响正常阅读。',
      ],
      youtubeQuery: 'how to pass google adsense approval avoid low value content',
      youtubeQueryLabel: 'Google AdSense 过审指南',
      checklist: [
        {id: 'l3-c1', label: '所有页面具备充足原创实用内容'},
        {id: 'l3-c2', label: '完善法律页面、AdSense 条款与 GDPR 横幅'},
        {id: 'l3-c3', label: '为广告容器预留固定最小高度'},
        {id: 'l3-c4', label: '检查全站导航流畅且无无效链接'},
      ],
    },
    {
      id: 'lesson-4',
      number: '04',
      shortTitle: '亚马逊联盟',
      title: '如何分步通过亚马逊联盟营销获得收益？',
      directAnswer:
        '结合网站解决的问题推荐相关书籍或装备，提供客观选购标准，使用 rel="sponsored nofollow noopener" 并展示清晰的联盟声明。',
      steps: [
        '选择与受众需求匹配的 3–4 个产品品类。',
        '向读者解释选购时的关键参数与避坑点。',
        '网站具备初期流量后注册亚马逊联盟账号。',
        '在商业外链规范添加联盟 tag 与 rel="sponsored nofollow noopener"。',
        '在页面显著位置展示透明的联盟披露。',
      ],
      mistakes: [
        '毫无上下文地堆砌购买链接。',
        '隐藏联盟披露或手动写死过期价格。',
        '在完全没有流量时注册导致无法完成初期考核订单。',
      ],
      youtubeQuery: 'amazon affiliate marketing step by step beginners',
      youtubeQueryLabel: '亚马逊联盟实战教程',
      checklist: [
        {id: 'l4-c1', label: '确定 3–4 个适合读者的推荐品类'},
        {id: 'l4-c2', label: '添加清晰可见的联盟关系披露'},
        {id: 'l4-c3', label: '规范使用 target="_blank" 与 rel="sponsored nofollow noopener"'},
        {id: 'l4-c4', label: '保持推荐克制且不干扰正文阅读'},
      ],
    },
    {
      id: 'lesson-5',
      number: '05',
      shortTitle: '域名与 Search Console',
      title: '如何绑定自定义域名并配置 Google Search Console？',
      directAnswer:
        '配置 DNS CNAME/A 记录指向托管服务，锁定唯一 CANONICAL_ORIGIN，在 Search Console 通过 DNS TXT 验证所有权并提交 sitemap.xml。',
      steps: [
        '在域名商或 Cloudflare 配置 CNAME/A 记录并开启 HTTPS。',
        '代码中锁定唯一规范域名，禁止使用 window.location.origin。',
        '在 Search Console 添加“网域”资源并通过 TXT 记录验证。',
        '在 /public 放置 robots.txt 与 sitemap.xml 并提交站点地图。',
        '定期查看索引覆盖率与网页体验报告。',
      ],
      mistakes: [
        '动态生成 canonical 导致 *.pages.dev 预览地址被收录。',
        '遗漏 hreflang x-default 或混用斜杠路径。',
        '上线后忘记解除 robots.txt 的屏蔽。',
      ],
      youtubeQuery: 'connect custom domain cloudflare google search console setup',
      youtubeQueryLabel: 'DNS 与 Search Console 教程',
      checklist: [
        {id: 'l5-c1', label: '完成 DNS 解析与 HTTPS 证书配置'},
        {id: 'l5-c2', label: '锁定唯一 CANONICAL_ORIGIN'},
        {id: 'l5-c3', label: '通过 TXT 在 Search Console 验证域名'},
        {id: 'l5-c4', label: '提交 sitemap.xml 并检查收录状态'},
      ],
    },
    {
      id: 'lesson-6',
      number: '06',
      shortTitle: '利基与生态连接',
      title: '如何设计高留存利基站点并连接关联工具？',
      directAnswer:
        '将实用教程与免注册的浏览器小工具结合，支持本地保存与一键分享，并自然互链同生态互补工具以提升复访率。',
      steps: [
        '发掘 2 分钟内即可完成的计算、清单或规划需求。',
        '加入 localStorage 保存及链接/WhatsApp 分享功能。',
        '上下文自然互链关联工具（表格、现金流、比例计算等）。',
        '扩展多语言前先用估算器核算流量与成本比。',
        '保持零门槛体验，无需注册即可立即使用。',
      ],
      mistakes: [
        '建设孤立网页，缺乏让用户收藏和回访的工具。',
        '在体验核心功能前强制要求注册邮箱。',
        '直接机翻而未检查 RTL 排版或本地表达习惯。',
      ],
      youtubeQuery: 'build free micro tools niche website seo',
      youtubeQueryLabel: '工具型利基网站策略',
      checklist: [
        {id: 'l6-c1', label: '至少提供一项可本地保存的交互工具或清单'},
        {id: 'l6-c2', label: '提供 WhatsApp 分享与精确状态链接复制'},
        {id: 'l6-c3', label: '清晰展示并互链相关生态项目'},
        {id: 'l6-c4', label: '在可行性计算器中评估流量与成本平衡'},
      ],
    },
  ],
};
