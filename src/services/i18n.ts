export type Language = 'zh-HK' | 'zh-CN' | 'en-GB';

export interface LanguageOption {
  code: Language;
  name: string;
  flag: string;
  shortLabel: string;
}

export const LANGUAGE_OPTIONS: LanguageOption[] = [
  { code: 'zh-HK', name: '繁體中文 (香港)', flag: '🇭🇰', shortLabel: '繁中' },
  { code: 'zh-CN', name: '简体中文 (中国)', flag: '🇨🇳', shortLabel: '简中' },
  { code: 'en-GB', name: 'English (UK)', flag: '🇬🇧', shortLabel: 'UK' },
];

export const TRANSLATIONS: Record<Language, Record<string, string>> = {
  'zh-HK': {
    // Brand & Header
    appTitle: '100Fun 閱讀王',
    appSubtitle: '自適應多項選擇題與深度閱讀',
    streakLabel: '天連勝',
    comboLabel: '連勝Combo',
    switchAgeProfileTooltip: '點擊切換年齡設定',
    
    // Navigation Tabs
    tabQuiz: '練習測驗',
    tabMistakeVault: '錯題本',
    tabUpload: '課程與AI上傳',
    tabLeaderboard: '全球排行榜',
    tabBadges: '徽章與獎勵',

    // Age Selector Modal
    ageModalTitle: '選擇學員年齡組別',
    ageModalSubtitle: '介面佈局、字型大小、選項與題目難度將自動調整！',
    confirmSelection: '確認選擇',
    toddlerTitle: '學前與幼兒',
    toddlerRange: '2 – 5 歲',
    toddlerDesc: '超大觸控按鈕、自動語音朗讀、活潑色彩與簡單的 2-3 項選擇題。',
    primaryTitle: '小學階段',
    primaryRange: '6 – 12 歲',
    primaryDesc: '趣味漫畫遊戲主題、動態頭像徽章、幽默故事與標準 4 項選擇題。',
    secondaryTitle: '中學階段',
    secondaryRange: '13 – 18 歲',
    secondaryDesc: '專注模式、課本大綱與歷屆試題備考、計時壓力與深度解析。',
    adultTitle: '大學與終身學習',
    adultRange: '19 – 99 歲',
    adultDesc: '高密度高階儀表板、統計數據分析與速讀挑戰模式。',

    // Hero / Quiz Dashboard
    welcomeBack: '歡迎回來，{name}！',
    heroSubtitle: '當前模式已為 {ageGroup}（{age} 歲）量身定制。仔細閱讀題目與解析以提升等級！',
    startAdaptiveQuiz: '自適應本地AI測驗',
    startAdaptiveDesc: '根據您的作答習慣，在裝置本地動態調整難度。',
    startSpeedDrill: '速讀極限挑戰',
    startSpeedDesc: '在限時壓力下測試您的閱讀速度與準確度。',
    syllabusPastPapers: '課程大綱 / 歷屆試題',
    syllabusPastPapersDesc: '上傳自訂課本材料或選擇預設的大綱考題集。',
    startBtn: '開始測驗',
    browseBtn: '瀏覽大綱',

    // Quiz Card
    questionProgress: '第 {current} 題，共 {total} 題',
    topicLabel: '主題',
    readAloud: '朗讀題目',
    tabSwitchWarning: '檢測到切換分頁（共 {count} 次）。請保持專注以獲得最高連勝積分！',
    readingPassageTitle: '閱讀短文 / 文章摘錄',
    guideTitle: '提示',
    explanationTitleCorrect: '做得好！以下是您的答案正確的原因：',
    explanationTitleIncorrect: '解析與閱讀分析：',
    yourChoice: '您的選擇',
    keyRuleTitle: '重點記憶法則',
    nextQuestionBtn: '下一題',
    completeSessionBtn: '完成本輯測驗',

    // Session Complete Modal
    sessionCompletedTitle: '測驗完成！',
    categoryLabel: '類別',
    totalPoints: '總得分',
    antiCheatVerified: '防作弊驗證通過',
    playAnotherSession: '再玩一輯',
    viewLeaderboard: '查看排行榜',

    // Mistake Vault
    mistakeVaultBannerTitle: '錯題本',
    mistakeVaultSubtitle: '犯錯是深刻學習的開始！重新練習答錯的題目，連續答對 3 次即可永久消除錯題。',
    redoAllBtn: '全部重做 ({count})',
    emptyVaultTitle: '您的錯題本是空的！',
    emptyVaultDesc: '太棒了！您已消除了所有歷史錯題。繼續練習以保持連勝！',
    missedTimes: '答錯 {count} 次',
    streakToErase: '已連對 {count}/3 次以消除',
    practiceQuestionBtn: '練習此題',

    // Syllabus & Upload
    uploadBannerTitle: '上傳學習材料',
    uploadBannerSubtitle: '上傳或貼上任何課本章節、歷屆試題或大綱文字，AI將即時生成深度閱讀選擇題與詳細解析！',
    sampleSyllabusesTitle: '或試用預載的大綱範本',
    practiceSampleBtn: '練習範本 ({count} 題)',
    uploadCustomTitle: '上傳自訂課程大綱或歷屆試題',
    materialTitleLabel: '教材 / 考試名稱',
    subjectLabel: '科目類別',
    textContentLabel: '課本內容、文章摘錄或試題內文',
    generateAiMcqsBtn: '生成 AI 閱讀選擇題',
    parsingAiLoader: 'AI 正在分析文本...',
    previouslyUploadedTitle: '您先前上傳的大綱 ({count})',

    // Leaderboard
    leaderboardBannerTitle: '閱讀學者全球排行榜',
    leaderboardSubtitle: '所有積分、連勝紀錄與答題速度均通過防作弊誠信驗證。',
    filterAllAges: '所有年齡',
    timeframeDaily: '每日',
    timeframeWeekly: '每週',
    timeframeMonthly: '每月',
    timeframeAllTime: '總榜',
    noLeaderboardEntries: '該類別暫無排行榜紀錄。快來成為第一個完成測驗的學習者吧！',
    youBadge: '你',

    // Badges
    badgesBannerTitle: '徽章與獎盃',
    badgesSubtitle: '通過連續登入、連續答對與清空錯題本解鎖豐富徽章！',
    shareTrophyCardBtn: '分享我的榮譽卡',
    unlockedStats: '已解鎖',
    unbrokenStreakStats: '連續登入',
    maxComboStats: '最高連勝',
    readingTimeStats: '閱讀總時長',

    // Daily Reminder & Social Share
    protectStreakTitle: '守護您的 {count} 天連續學習紀錄！',
    protectStreakDesc: '設定每日個性化學習提醒，保持強勁的閱讀學習動力。',
    setReminderBtn: '設定提醒',
    savedReminderBtn: '已儲存！',
    shareTitle: '分享您的學術成就',
    shareSubtitle: '將您的紀錄卡分享至社群媒體或發送給朋友！',
    topLearnerBadge: '前 5% 頂尖學習者',
    copyShareMsgBtn: '複製分享訊息',
    copiedMsgBtn: '已複製分享訊息！'
  },

  'zh-CN': {
    // Brand & Header
    appTitle: '100Fun 阅读王',
    appSubtitle: '自适应多项选择题与深度阅读',
    streakLabel: '天连胜',
    comboLabel: '连胜Combo',
    switchAgeProfileTooltip: '点击切换年龄设置',
    
    // Navigation Tabs
    tabQuiz: '练习测验',
    tabMistakeVault: '错题本',
    tabUpload: '课程与AI上传',
    tabLeaderboard: '全球排行榜',
    tabBadges: '徽章与奖励',

    // Age Selector Modal
    ageModalTitle: '选择学员年龄组别',
    ageModalSubtitle: '界面布局、字号大小、选项与题目难度将自动调整！',
    confirmSelection: '确认选择',
    toddlerTitle: '学前与幼儿',
    toddlerRange: '2 – 5 岁',
    toddlerDesc: '超大触控按钮、自动语音朗读、活泼色彩与简单的 2-3 项选择题。',
    primaryTitle: '小学阶段',
    primaryRange: '6 – 12 岁',
    primaryDesc: '趣味漫画游戏主题、动态头像徽章、幽默故事与标准 4 项选择题。',
    secondaryTitle: '中学阶段',
    secondaryRange: '13 – 18 岁',
    secondaryDesc: '专注模式、课本大纲与历届试题备考、计时压力与深度解析。',
    adultTitle: '大学与终身学习',
    adultRange: '19 – 99 岁',
    adultDesc: '高密度高阶仪表板、统计数据分析与速读挑战模式。',

    // Hero / Quiz Dashboard
    welcomeBack: '欢迎回来，{name}！',
    heroSubtitle: '当前模式已为 {ageGroup}（{age} 岁）量身定制。仔细阅读题目与解析以提升等级！',
    startAdaptiveQuiz: '自适应本地AI测验',
    startAdaptiveDesc: '根据您的作答习惯，在设备本地动态调整难度。',
    startSpeedDrill: '速读极限挑战',
    startSpeedDesc: '在限时压力下测试您的阅读速度与准确度。',
    syllabusPastPapers: '课程大纲 / 历届试题',
    syllabusPastPapersDesc: '上传自定课本材料或选择预设的大纲考题集。',
    startBtn: '开始测验',
    browseBtn: '浏览大纲',

    // Quiz Card
    questionProgress: '第 {current} 题，共 {total} 题',
    topicLabel: '主题',
    readAloud: '朗读题目',
    tabSwitchWarning: '检测到切换标签页（共 {count} 次）。请保持专注以获得最高连胜积分！',
    readingPassageTitle: '阅读短文 / 文章摘录',
    guideTitle: '提示',
    explanationTitleCorrect: '做得好！以下是您的答案正确的原因：',
    explanationTitleIncorrect: '解析与阅读分析：',
    yourChoice: '您的选择',
    keyRuleTitle: '重点记忆法则',
    nextQuestionBtn: '下一题',
    completeSessionBtn: '完成本辑测验',

    // Session Complete Modal
    sessionCompletedTitle: '测验完成！',
    categoryLabel: '类别',
    totalPoints: '总得分',
    antiCheatVerified: '防作弊验证通过',
    playAnotherSession: '再玩一辑',
    viewLeaderboard: '查看排行榜',

    // Mistake Vault
    mistakeVaultBannerTitle: '错题本',
    mistakeVaultSubtitle: '犯错是深刻学习的开始！重新练习答错的题目，连续答对 3 次即可永久消除错题。',
    redoAllBtn: '全部重做 ({count})',
    emptyVaultTitle: '您的错题本是空的！',
    emptyVaultDesc: '太棒了！您已消除了所有历史错题。继续练习以保持连胜！',
    missedTimes: '答错 {count} 次',
    streakToErase: '已连对 {count}/3 次以消除',
    practiceQuestionBtn: '练习此题',

    // Syllabus & Upload
    uploadBannerTitle: '上传学习材料',
    uploadBannerSubtitle: '上传或粘贴任何课本章节、历届试题或大纲文本，AI将即时生成深度阅读选择题与详细解析！',
    sampleSyllabusesTitle: '或试用预载的大纲范本',
    practiceSampleBtn: '练习范本 ({count} 题)',
    uploadCustomTitle: '上传自定课程大纲或历届试题',
    materialTitleLabel: '教材 / 考试名称',
    subjectLabel: '科目类别',
    textContentLabel: '课本内容、文章摘录或试题内文',
    generateAiMcqsBtn: '生成 AI 阅读选择题',
    parsingAiLoader: 'AI 正在分析文本...',
    previouslyUploadedTitle: '您先前上传的大纲 ({count})',

    // Leaderboard
    leaderboardBannerTitle: '阅读学者全球排行榜',
    leaderboardSubtitle: '所有积分、连胜纪录与答题速度均通过防作弊诚信验证。',
    filterAllAges: '所有年龄',
    timeframeDaily: '每日',
    timeframeWeekly: '每周',
    timeframeMonthly: '每月',
    timeframeAllTime: '总榜',
    noLeaderboardEntries: '该类别暂无排行榜纪录。快来成为第一个完成测验的学习者吧！',
    youBadge: '你',

    // Badges
    badgesBannerTitle: '徽章与奖杯',
    badgesSubtitle: '通过连续登录、连续答对与清空错题本解锁丰富徽章！',
    shareTrophyCardBtn: '分享我的荣誉卡',
    unlockedStats: '已解锁',
    unbrokenStreakStats: '连续登录',
    maxComboStats: '最高连胜',
    readingTimeStats: '阅读总时长',

    // Daily Reminder & Social Share
    protectStreakTitle: '守护您的 {count} 天连续学习纪录！',
    protectStreakDesc: '设置每日个性化学习提醒，保持强劲的阅读学习动力。',
    setReminderBtn: '设置提醒',
    savedReminderBtn: '已保存！',
    shareTitle: '分享您的学术成就',
    shareSubtitle: '将您的纪录卡分享至社交媒体或发送给朋友！',
    topLearnerBadge: '前 5% 顶尖学习者',
    copyShareMsgBtn: '复制分享消息',
    copiedMsgBtn: '已复制分享消息！'
  },

  'en-GB': {
    // Brand & Header
    appTitle: '100Fun Reading',
    appSubtitle: 'Adaptive MCQ & Deep Learning',
    streakLabel: 'd Streak',
    comboLabel: 'Combo',
    switchAgeProfileTooltip: 'Click to switch age profile',
    
    // Navigation Tabs
    tabQuiz: 'Practice Quiz',
    tabMistakeVault: 'Mistake Vault',
    tabUpload: 'Syllabus & AI Upload',
    tabLeaderboard: 'Global Leaderboard',
    tabBadges: 'Badges & Rewards',

    // Age Selector Modal
    ageModalTitle: 'Select Participant Age Group',
    ageModalSubtitle: 'The interface layout, typography, options, and question complexity adapt automatically!',
    confirmSelection: 'Confirm Selection',
    toddlerTitle: 'Preschool & Toddlers',
    toddlerRange: 'Ages 2 – 5',
    toddlerDesc: 'Extra-large touch controls, audio auto-read aloud, playful colors, and simple 2-3 option questions.',
    primaryTitle: 'Primary / Elementary',
    primaryRange: 'Ages 6 – 12',
    primaryDesc: 'Fun comic arcade theme, animated avatar badges, humorous stories, and standard 4-choice questions.',
    secondaryTitle: 'Secondary / High School',
    secondaryRange: 'Ages 13 – 18',
    secondaryDesc: 'Clean focus mode, textbook syllabus past-paper prep, timer pressure, and deep explanation breakdowns.',
    adultTitle: 'University & Lifelong Adults',
    adultRange: 'Ages 19 – 99',
    adultDesc: 'High-density executive dashboard, statistical analytics breakdown, speed challenge mode.',

    // Hero / Quiz Dashboard
    welcomeBack: 'Welcome Back, {name}!',
    heroSubtitle: 'Active mode tuned for {ageGroup} ({age} yrs old). Read questions and explanations thoroughly to level up!',
    startAdaptiveQuiz: 'Adaptive Local AI Quiz',
    startAdaptiveDesc: 'Dynamically adjusts difficulty on-device based on your response patterns.',
    startSpeedDrill: 'Speed Challenge',
    startSpeedDesc: 'Test your reading speed and accuracy under timer pressure.',
    syllabusPastPapers: 'Syllabus / Past Papers',
    syllabusPastPapersDesc: 'Upload custom textbooks or select pre-parsed syllabus exam sets.',
    startBtn: 'Start Adaptive',
    browseBtn: 'Browse Syllabuses',

    // Quiz Card
    questionProgress: 'Question {current} of {total}',
    topicLabel: 'Topic',
    readAloud: 'Read question aloud',
    tabSwitchWarning: 'Tab switch recorded ({count} unfocus event). Maintain focus for full streak points!',
    readingPassageTitle: 'Reading Passage / Excerpt',
    guideTitle: 'Guide',
    explanationTitleCorrect: 'Great Job! Here is why your answer is correct:',
    explanationTitleIncorrect: 'Explanation & Reading Analysis:',
    yourChoice: 'Your choice',
    keyRuleTitle: 'Key Rule to Remember',
    nextQuestionBtn: 'Next Question',
    completeSessionBtn: 'Complete Session',

    // Session Complete Modal
    sessionCompletedTitle: 'Session Completed!',
    categoryLabel: 'Category',
    totalPoints: 'Total Points',
    antiCheatVerified: 'Anti-Cheat Verified',
    playAnotherSession: 'Play Another Session',
    viewLeaderboard: 'Leaderboard',

    // Mistake Vault
    mistakeVaultBannerTitle: 'Mistake Vault',
    mistakeVaultSubtitle: 'Making mistakes is how real learning happens! Practice your missed questions again to achieve 3 consecutive correct answers and permanently erase them.',
    redoAllBtn: 'Redo All ({count})',
    emptyVaultTitle: 'Your Mistake Vault is Empty!',
    emptyVaultDesc: 'Fantastic job! You have erased all previous mistakes. Keep practicing quizzes to maintain your streak!',
    missedTimes: 'Missed {count} times',
    streakToErase: '{count}/3 Correct Streak to Erase',
    practiceQuestionBtn: 'Practice Question',

    // Syllabus & Upload
    uploadBannerTitle: 'Upload Study Material',
    uploadBannerSubtitle: 'Upload or paste any textbook chapter, exam past paper, or syllabus text. AI will instantly generate deep reading MCQs with explanations!',
    sampleSyllabusesTitle: 'Or Try A Pre-Loaded Sample Syllabus',
    practiceSampleBtn: 'Practice Sample ({count} Questions)',
    uploadCustomTitle: 'Upload Custom Syllabus or Past Paper Text',
    materialTitleLabel: 'Material / Exam Title',
    subjectLabel: 'Subject Category',
    textContentLabel: 'Textbook Content, Excerpt, or Past Paper Text',
    generateAiMcqsBtn: 'Generate AI Reading MCQs',
    parsingAiLoader: 'Parsing Text with AI...',
    previouslyUploadedTitle: 'Your Previously Parsed Syllabuses ({count})',

    // Leaderboard
    leaderboardBannerTitle: 'Reading Scholars Leaderboard',
    leaderboardSubtitle: 'Scores, unbroken streaks, and speed records verified by anti-cheat integrity checks.',
    filterAllAges: 'All Ages',
    timeframeDaily: 'Daily',
    timeframeWeekly: 'Weekly',
    timeframeMonthly: 'Monthly',
    timeframeAllTime: 'All Time',
    noLeaderboardEntries: 'No leaderboard entries found for this category yet. Be the first to complete a quiz session!',
    youBadge: 'YOU',

    // Badges
    badgesBannerTitle: 'Badges & Trophies',
    badgesSubtitle: 'Earn badges for unbroken login streaks, consecutive correct answers, and mastering mistake vaults!',
    shareTrophyCardBtn: 'Share My Trophy Card',
    unlockedStats: 'Unlocked',
    unbrokenStreakStats: 'Unbroken Streak',
    maxComboStats: 'Max Combo',
    readingTimeStats: 'Reading Time',

    // Daily Reminder & Social Share
    protectStreakTitle: 'Protect Your {count}-Day Unbroken Streak!',
    protectStreakDesc: 'Set personalized daily study reminders to keep your reading momentum going strong.',
    setReminderBtn: 'Set Reminder',
    savedReminderBtn: 'Saved!',
    shareTitle: 'Share Your Achievement',
    shareSubtitle: 'Post your streak card on social media or send to friends!',
    topLearnerBadge: 'Top 5% Learner',
    copyShareMsgBtn: 'Copy Share Message',
    copiedMsgBtn: 'Copied Share Text!'
  }
};

export function t(key: string, lang: Language, params?: Record<string, string | number>): string {
  const dictionary = TRANSLATIONS[lang] || TRANSLATIONS['en-GB'];
  let text = dictionary[key] || TRANSLATIONS['en-GB'][key] || key;

  if (params) {
    Object.keys(params).forEach((p) => {
      text = text.replace(new RegExp(`\\{${p}\\}`, 'g'), String(params[p]));
    });
  }

  return text;
}
