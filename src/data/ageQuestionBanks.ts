import { Question, AgeGroup } from '../types';
import { Language } from '../services/i18n';

export const MULTILINGUAL_QUESTION_BANKS: Record<Language, Record<AgeGroup, Question[]>> = {
  'en-GB': {
    toddler: [
      {
        id: 'tod_1_en',
        questionText: 'Which animal says "Woof Woof" and loves to fetch a ball?',
        instructionText: 'Look at the animals and listen to the sound!',
        options: ['🐶 Doggy', '🐱 Kitty Cat', '🦆 Duckie'],
        correctAnswerIndex: 0,
        explanation: 'Dogs say Woof Woof! They love wagging their tails and playing fetch!',
        optionExplanations: [
          'Yay! Dogs say Woof Woof! 🐶',
          'Kitty cats say Meow Meow! 🐱',
          'Ducks say Quack Quack! 🦆'
        ],
        keyTakeaway: 'Dogs make a Woof sound and love to play fetch!',
        category: 'Animals',
        difficulty: 'easy',
        ageGroup: 'toddler',
        source: 'seed',
        topicTag: 'Sounds'
      },
      {
        id: 'tod_2_en',
        questionText: 'What color is a ripe banana? 🍌',
        instructionText: 'Pick the bright color of a yummy banana!',
        options: ['🟡 Bright Yellow', '🔵 Deep Blue'],
        correctAnswerIndex: 0,
        explanation: 'Yum! Ripe bananas are bright yellow and super tasty!',
        optionExplanations: [
          'Correct! Bananas are bright yellow! 🍌',
          'Blue is the color of the sky, not bananas!'
        ],
        keyTakeaway: 'Bananas turn bright yellow when they are ready to eat!',
        category: 'Colors & Fruits',
        difficulty: 'easy',
        ageGroup: 'toddler',
        source: 'seed',
        topicTag: 'Colors'
      },
      {
        id: 'tod_3_en',
        questionText: 'How many apples are here? 🍎 🍎 🍎',
        instructionText: 'Count them together: One... Two...',
        options: ['2 Apples', '3 Apples', '5 Apples'],
        correctAnswerIndex: 1,
        explanation: 'Let us count: 1, 2, 3 red juicy apples!',
        optionExplanations: [
          'Almost! Count one more apple!',
          'Bingo! 1, 2, 3 apples! 🍎🍎🍎',
          '5 is too many for this small group!'
        ],
        keyTakeaway: 'We count items one by one: 1, 2, 3!',
        category: 'Numbers',
        difficulty: 'easy',
        ageGroup: 'toddler',
        source: 'seed',
        topicTag: 'Counting'
      },
      {
        id: 'tod_4_en',
        questionText: 'Which one is round like a ball? ⚽',
        instructionText: 'Touch the round shape!',
        options: ['🔴 Circle', '🟦 Square'],
        correctAnswerIndex: 0,
        explanation: 'Circles are round and roll smoothly like a basketball or soccer ball!',
        optionExplanations: [
          'Hooray! Circles are perfectly round! 🔴',
          'Squares have 4 pointy corners and straight sides!'
        ],
        keyTakeaway: 'Circles are round with no sharp corners.',
        category: 'Shapes',
        difficulty: 'easy',
        ageGroup: 'toddler',
        source: 'seed',
        topicTag: 'Shapes'
      }
    ],
    primary: [
      {
        id: 'pri_1_en',
        questionText: 'Captain Read-A-Lot found a treasure map! Read the clue carefully:\n"Cross the blue river, walk past 3 tall pine trees, and dig under the red rock."',
        passageText: 'Clue: Cross the blue river, walk past 3 tall pine trees, and dig under the red rock.',
        instructionText: 'Read the clue above to find out where the treasure is buried.',
        options: [
          'Under the blue river water',
          'Under the red rock past 3 pine trees',
          'On top of the highest pine tree',
          'Inside a wooden barrel near the river'
        ],
        correctAnswerIndex: 1,
        explanation: 'The clue says: "dig under the red rock". Reading carefully helps us follow directions step by step!',
        optionExplanations: [
          'Incorrect. You cross the river, but you do not dig under the water.',
          'Correct! The text says "dig under the red rock".',
          'Incorrect. The clue says walk past the pine trees, not climb them.',
          'Incorrect. Wooden barrels are not mentioned in Captain Read-A-Lot’s clue!'
        ],
        keyTakeaway: 'Always read the exact action word ("dig") and location ("under the red rock").',
        category: 'Reading Comprehension',
        difficulty: 'easy',
        ageGroup: 'primary',
        source: 'seed',
        topicTag: 'Adventures'
      },
      {
        id: 'pri_2_en',
        questionText: 'Professor Whiskers the cat made a science prediction:\n"If I leave a glass of ice water out in the sun, the ice cubes will absorb heat energy and melt into liquid water."',
        passageText: 'Prediction: If I leave a glass of ice water out in the sun, the ice cubes will absorb heat energy and melt into liquid water.',
        instructionText: 'What change of state happens to the ice cubes when heated?',
        options: [
          'Gas to Solid',
          'Solid to Liquid (Melting)',
          'Liquid to Solid (Freezing)',
          'Plasma to Fire'
        ],
        correctAnswerIndex: 1,
        explanation: 'Solid ice absorbs thermal energy from the sun and changes phase into liquid water through melting.',
        optionExplanations: [
          'Incorrect. Gas to solid is deposition (like frost forming).',
          'Correct! Solid ice melts into liquid water when heated.',
          'Incorrect. Liquid to solid happens when water freezes in a freezer.',
          'Incorrect. Ice cubes do not turn into plasma or fire in sunlight!'
        ],
        keyTakeaway: 'Heating a solid ice cube turns it into a liquid through melting.',
        category: 'Science & Fun',
        difficulty: 'easy',
        ageGroup: 'primary',
        source: 'seed',
        topicTag: 'States of Matter'
      },
      {
        id: 'pri_3_en',
        questionText: 'In a magical garden, 4 dragons each eat 6 fire-berries every morning. How many fire-berries do the dragons eat altogether in one morning?',
        instructionText: 'Read the numbers: 4 dragons, 6 berries each.',
        options: [
          '10 fire-berries',
          '24 fire-berries (4 x 6 = 24)',
          '16 fire-berries',
          '46 fire-berries'
        ],
        correctAnswerIndex: 1,
        explanation: '4 dragons multiplied by 6 berries each gives 4 x 6 = 24 berries total!',
        optionExplanations: [
          'Incorrect. 4 + 6 = 10 is addition, but each dragon eats 6 berries!',
          'Correct! 4 groups of 6 equals 24 fire-berries.',
          'Incorrect. 4 x 4 = 16, but there are 6 berries per dragon.',
          'Incorrect. 46 combines the digits 4 and 6 instead of multiplying them.'
        ],
        keyTakeaway: 'Equal groups problems require multiplication: Groups x Amount per Group.',
        category: 'Math & Word Problems',
        difficulty: 'medium',
        ageGroup: 'primary',
        source: 'seed',
        topicTag: 'Multiplication'
      },
      {
        id: 'pri_4_en',
        questionText: 'Which sentence uses correct punctuation and capitalization?',
        instructionText: 'Spot the sentence with a capital letter at the start and proper ending punctuation.',
        options: [
          'where is my favorite book',
          'My dog, Rufus, loves chasing tennis balls in the park.',
          'my Dog rufus loves Tennis balls.',
          'My dog rufus loves chasing tennis balls'
        ],
        correctAnswerIndex: 1,
        explanation: 'Sentence B starts with a capital letter, uses proper commas around the name "Rufus", and ends with a period.',
        optionExplanations: [
          'Incorrect. Missing capital "W" at start and missing question mark "?" at end.',
          'Correct! Capital letter, proper commas, and ending period.',
          'Incorrect. "my" needs capitalization, and "Dog" or "Tennis" do not need random caps.',
          'Incorrect. Missing capital on proper noun "Rufus" and missing ending period.'
        ],
        keyTakeaway: 'Sentences start with a capital letter, capitalize proper names, and end with a period or question mark.',
        category: 'Grammar & English',
        difficulty: 'easy',
        ageGroup: 'primary',
        source: 'seed',
        topicTag: 'Punctuation'
      }
    ],
    secondary: [
      {
        id: 'sec_1_en',
        questionText: 'Read the excerpt from a High School Biology textbook:\n"Photosynthesis occurs in two main stages: the Light-Dependent Reactions taking place in the thylakoid membranes, and the Light-Independent Reactions (Calvin Cycle) occurring in the stroma. The Calvin Cycle utilizes ATP and NADPH produced in the light reactions to convert carbon dioxide into G3P (glucose precursor)."',
        passageText: 'Light-Dependent Reactions occur in thylakoid membranes. Calvin Cycle occurs in the stroma using ATP and NADPH to fix carbon dioxide.',
        instructionText: 'Analyze the location and inputs of the Calvin Cycle carefully.',
        options: [
          'The Calvin Cycle occurs in the thylakoids and generates ATP from light.',
          'The Calvin Cycle occurs in the stroma and uses ATP/NADPH to fix CO2.',
          'The Calvin Cycle happens in the mitochondria during cellular respiration.',
          'The Calvin Cycle splits water molecules to release oxygen gas into the atmosphere.'
        ],
        correctAnswerIndex: 1,
        explanation: 'The passage explicitly states that the Calvin Cycle takes place in the stroma and relies on ATP and NADPH to synthesize sugar from CO2.',
        optionExplanations: [
          'Incorrect. Thylakoids are the site of light-dependent reactions, not the Calvin Cycle.',
          'Correct! Stroma is the site, and ATP/NADPH from light reactions power CO2 fixation.',
          'Incorrect. Mitochondria run the Krebs Cycle and oxidative phosphorylation, not photosynthesis.',
          'Incorrect. Splitting water (photolysis) occurs in Light-Dependent Reactions in thylakoids.'
        ],
        keyTakeaway: 'Calvin Cycle = Stroma location + CO2 fixation powered by ATP and NADPH.',
        category: 'Biology',
        difficulty: 'medium',
        ageGroup: 'secondary',
        source: 'seed',
        topicTag: 'Photosynthesis'
      },
      {
        id: 'sec_2_en',
        questionText: 'A car accelerates uniformly from rest (0 m/s) to 30 m/s in 6 seconds along a straight highway. What is the magnitude of the car’s average acceleration?',
        instructionText: 'Use the acceleration formula $a = \\frac{\\Delta v}{\\Delta t}$.',
        options: [
          '180 m/s²',
          '5 m/s² ($a = \\frac{30 - 0}{6} = 5$)',
          '36 m/s²',
          '0.2 m/s²'
        ],
        correctAnswerIndex: 1,
        explanation: 'Average acceleration $a = \\frac{v_f - v_i}{t} = \\frac{30 - 0}{6} = 5 \\text{ m/s}^2$.',
        optionExplanations: [
          'Incorrect. 30 x 6 = 180 is multiplication instead of division.',
          'Correct! Change in velocity (30 m/s) divided by time (6 s) equals 5 m/s².',
          'Incorrect. 30 + 6 = 36 is addition.',
          'Incorrect. 6 / 30 = 0.2 inverts time and velocity.'
        ],
        keyTakeaway: 'Acceleration is rate of change of velocity: $a = \\Delta v / \\Delta t$.',
        category: 'Physics',
        difficulty: 'medium',
        ageGroup: 'secondary',
        source: 'seed',
        topicTag: 'Kinematics'
      },
      {
        id: 'sec_3_en',
        questionText: 'Identify the literary device used in George Orwell’s famous phrase:\n"All animals are equal, but some animals are more equal than others."',
        instructionText: 'Consider the apparent self-contradiction that reveals a deeper truth about political hypocrisy.',
        options: [
          'Hyperbole',
          'Paradox / Irony',
          'Onomatopoeia',
          'Alliteration'
        ],
        correctAnswerIndex: 1,
        explanation: 'The statement is a paradox — a logically self-contradictory statement ("more equal") that exposes political hypocrisy and inequality.',
        optionExplanations: [
          'Incorrect. Hyperbole is exaggerated claims (e.g. "I am so hungry I could eat a horse").',
          'Correct! "More equal" is a paradox and dramatic irony highlighting corruption.',
          'Incorrect. Onomatopoeia is sound imitation (e.g., "buzz", "hiss").',
          'Incorrect. Alliteration is repetition of initial consonant sounds.'
        ],
        keyTakeaway: 'A paradox uses a contradictory statement to reveal a deeper truth.',
        category: 'Literature & English',
        difficulty: 'hard',
        ageGroup: 'secondary',
        source: 'seed',
        topicTag: 'Literary Devices'
      },
      {
        id: 'sec_4_en',
        questionText: 'Solve for x in the quadratic equation $x^2 - 7x + 12 = 0$.',
        instructionText: 'Factor the quadratic into $(x - a)(x - b) = 0$ by finding two numbers that multiply to +12 and add to -7.',
        options: [
          'x = -3 and x = -4',
          'x = 3 and x = 4',
          'x = 1 and x = 12',
          'x = -7 and x = 12'
        ],
        correctAnswerIndex: 1,
        explanation: '$x^2 - 7x + 12 = (x - 3)(x - 4) = 0$. Therefore $x - 3 = 0 \\implies x = 3$, and $x - 4 = 0 \\implies x = 4$.',
        optionExplanations: [
          'Incorrect. $(-3) + (-4) = -7$, but $(-3)(-4) = 12$. However, when set to 0, $x - 3 = 0 \\implies x = +3$.',
          'Correct! Factoring yields $(x - 3)(x - 4) = 0$, giving solutions x = 3 and x = 4.',
          'Incorrect. 1 + 12 = 13, not 7.',
          'Incorrect. These are the coefficients, not the roots.'
        ],
        keyTakeaway: 'When factoring $x^2 + bx + c = 0$, set each factor to zero to solve for the roots.',
        category: 'Mathematics',
        difficulty: 'medium',
        ageGroup: 'secondary',
        source: 'seed',
        topicTag: 'Algebra'
      }
    ],
    adult: [
      {
        id: 'adu_1_en',
        questionText: 'Examine the prompt engineering guideline for Large Language Models (LLMs):\n"To prevent hallucination when retrieving factual data from dense documents, Retrieval-Augmented Generation (RAG) grounds the LLM response in explicit context passages fetched from a vector database."',
        passageText: 'RAG grounds LLM generation by providing retrieved document chunks as factual context to minimize hallucinations.',
        instructionText: 'What is the primary operational advantage of RAG in enterprise AI systems?',
        options: [
          'It permanently rewrites the underlying weights of the foundational model.',
          'It grounds responses in verified external domain facts, reducing hallucinations without retraining.',
          'It converts all text directly into MP3 audio streams for voice assistants.',
          'It eliminates the need for any API keys or GPU infrastructure.'
        ],
        correctAnswerIndex: 1,
        explanation: 'RAG dynamically injects relevant context into the LLM prompt, ensuring factual grounding and drastically cutting hallucinations without expensive model fine-tuning.',
        optionExplanations: [
          'Incorrect. Fine-tuning or pre-training changes weights, not RAG.',
          'Correct! RAG grounds generation on retrieved document chunks without modifying model weights.',
          'Incorrect. Text-To-Speech (TTS) handles audio, not RAG.',
          'Incorrect. RAG still requires inference APIs and vector retrieval infrastructure.'
        ],
        keyTakeaway: 'RAG bridges LLMs with domain knowledge bases to ensure factual accuracy.',
        category: 'Technology & AI',
        difficulty: 'medium',
        ageGroup: 'adult',
        source: 'seed',
        topicTag: 'Artificial Intelligence'
      },
      {
        id: 'adu_2_en',
        questionText: 'In Project Management (PMI / Agile Frameworks), what distinguishes the Critical Path in a CPM network diagram?',
        instructionText: 'Recall the definition of slack/float on the Critical Path.',
        options: [
          'The path with the highest monetary budget allocated',
          'The longest sequence of dependent tasks that determines the shortest possible project duration (Total Float = 0)',
          'The path containing only tasks assigned to junior contractors',
          'The emergency risk mitigation workflow triggered during a system crash'
        ],
        correctAnswerIndex: 1,
        explanation: 'The Critical Path is the longest path of dependent activities. Any delay on a critical path task directly delays the completion date of the entire project.',
        optionExplanations: [
          'Incorrect. Budget allocation does not define critical path sequence.',
          'Correct! It represents the sequence of dependent activities with zero float/slack.',
          'Incorrect. Resource seniority is unrelated to schedule dependency logic.',
          'Incorrect. That describes a contingency or incident response plan.'
        ],
        keyTakeaway: 'Critical Path = Longest sequence of dependent tasks = Zero total float.',
        category: 'Project Management',
        difficulty: 'hard',
        ageGroup: 'adult',
        source: 'seed',
        topicTag: 'Operations'
      },
      {
        id: 'adu_3_en',
        questionText: 'In Financial Accounting (IFRS / US GAAP), how does an increase in Accounts Receivable affect the Cash Flow Statement under the Indirect Method?',
        instructionText: 'Analyze the relationship between accrual revenue and actual cash collected.',
        options: [
          'It is added to Net Income under Operating Cash Flows because sales increased.',
          'It is subtracted from Net Income under Operating Cash Flows because revenue was recognized without collecting cash.',
          'It is classified as an Investing Cash Flow outflow for capital expenditure.',
          'It has zero impact on any section of the cash flow statement.'
        ],
        correctAnswerIndex: 1,
        explanation: 'An increase in Accounts Receivable means revenue was recorded on the Income Statement, but cash has not yet been received. Thus, it must be subtracted from Net Income to reconcile to cash balance.',
        optionExplanations: [
          'Incorrect. Adding it would double-count uncollected revenue as cash.',
          'Correct! Uncollected revenue increases Net Income without cash inflow, so it is deducted under Operating Activities.',
          'Incorrect. Accounts Receivable is an operational working capital item, not investing.',
          'Incorrect. Working capital changes directly reconcile Net Income to Cash From Operations.'
        ],
        keyTakeaway: 'Working Capital Increase in Assets (like A/R) = Cash Outflow (Subtracted from Net Income).',
        category: 'Finance & Accounting',
        difficulty: 'hard',
        ageGroup: 'adult',
        source: 'seed',
        topicTag: 'Financial Reporting'
      },
      {
        id: 'adu_4_en',
        questionText: 'Why is the Cognitive Load Theory (CLT) essential when designing adult learning and training programs?',
        instructionText: 'Focus on working memory capacity limitations.',
        options: [
          'Because adult learners have unlimited working memory capacity',
          'To optimize instructional design by minimizing extraneous load and managing intrinsic load for working memory',
          'To force learners to memorize 500 pages of raw text without visual aids',
          'Because CLT requires all exams to be completed in under 10 seconds'
        ],
        correctAnswerIndex: 1,
        explanation: 'Working memory can only hold a limited number of information elements simultaneously. CLT structures information so working memory isn’t overwhelmed by useless distraction (extraneous load).',
        optionExplanations: [
          'Incorrect. Human working memory is strictly limited (typically 4-7 chunks).',
          'Correct! Managing cognitive load optimizes retention and deep understanding.',
          'Incorrect. Overloading text increases extraneous load, hindering learning.',
          'Incorrect. CLT is about information processing, not artificial time limits.'
        ],
        keyTakeaway: 'Minimize extraneous cognitive load to maximize long-term memory schema formation.',
        category: 'Pedagogy & Learning Science',
        difficulty: 'medium',
        ageGroup: 'adult',
        source: 'seed',
        topicTag: 'Cognitive Psychology'
      }
    ]
  },

  'zh-HK': {
    toddler: [
      {
        id: 'tod_1_hk',
        questionText: '哪種小動物會發出「汪汪」叫聲，而且最喜歡玩接球遊戲？',
        instructionText: '看一看動物圖片並聽聽牠們的叫聲！',
        options: ['🐶 汪汪小狗', '🐱 喵喵小貓', '🦆 呱呱小鴨'],
        correctAnswerIndex: 0,
        explanation: '小狗會叫「汪汪」！牠們最喜歡搖尾巴和玩接球了！',
        optionExplanations: [
          '答對了！小狗叫聲是汪汪！🐶',
          '小貓的叫聲是喵喵哦！🐱',
          '小鴨的叫聲是呱呱哦！🦆'
        ],
        keyTakeaway: '小狗叫聲是汪汪，最愛玩接球遊戲。',
        category: '動物世界',
        difficulty: 'easy',
        ageGroup: 'toddler',
        source: 'seed',
        topicTag: '自然聲響'
      },
      {
        id: 'tod_2_hk',
        questionText: '成熟的香蕉是什麼顏色的？ 🍌',
        instructionText: '選出香蕉甜甜熟透時的亮麗顏色！',
        options: ['🟡 鮮艷黃色', '🔵 深深藍色'],
        correctAnswerIndex: 0,
        explanation: '真香！成熟的香蕉是亮黃色的，非常美味！',
        optionExplanations: [
          '答對了！成熟香蕉是鮮艷黃色！🍌',
          '藍色是大海和天空的顏色，不是香蕉哦！'
        ],
        keyTakeaway: '香蕉熟透時會變成亮黃色。',
        category: '色彩與水果',
        difficulty: 'easy',
        ageGroup: 'toddler',
        source: 'seed',
        topicTag: '顏色認知'
      },
      {
        id: 'tod_3_hk',
        questionText: '這裡一共有多少個紅蘋果？ 🍎 🍎 🍎',
        instructionText: '我們一起來數一數：一... 二...',
        options: ['2 個蘋果', '3 個蘋果', '5 個蘋果'],
        correctAnswerIndex: 1,
        explanation: '我們一起數：1、2、3 個紅彤彤的甜蘋果！',
        optionExplanations: [
          '差一點點！再多數一個蘋果吧！',
          '太棒了！1、2、3 個蘋果！🍎🍎🍎',
          '5 個太多囉！這裡沒有那麼多蘋果。'
        ],
        keyTakeaway: '我們順序數數：一、二、三！',
        category: '趣味數字',
        difficulty: 'easy',
        ageGroup: 'toddler',
        source: 'seed',
        topicTag: '基礎數數'
      },
      {
        id: 'tod_4_hk',
        questionText: '哪一個形狀像足球一樣圓滾滾的？ ⚽',
        instructionText: '點擊那個圓圓的形狀！',
        options: ['🔴 圓形', '🟦 正方形'],
        correctAnswerIndex: 0,
        explanation: '圓形是圓滾滾的，可以像籃球或足球一樣順暢滾動！',
        optionExplanations: [
          '太棒了！圓形是完美圓滾滾的！🔴',
          '正方形有4個尖尖的角和直直的邊哦！'
        ],
        keyTakeaway: '圓形是圓潤的，沒有尖銳的角。',
        category: '圖形形狀',
        difficulty: 'easy',
        ageGroup: 'toddler',
        source: 'seed',
        topicTag: '圖形認知'
      }
    ],
    primary: [
      {
        id: 'pri_1_hk',
        questionText: '愛閱讀船長找到了一張藏寶圖！請仔細閱讀提示：\n「穿過藍色的小河，走過3棵高大的松樹，在紅色的石頭下面挖掘。」',
        passageText: '提示：穿過藍色的小河，走過3棵高大的松樹，在紅色的石頭下面挖掘。',
        instructionText: '請仔細閱讀上面的線索，找出寶藏埋藏的位置。',
        options: [
          '藍色小河的水底',
          '過3棵松樹後的紅色石頭下面',
          '最高那一棵松樹的樹頂',
          '河邊的一個舊木桶裡面'
        ],
        correctAnswerIndex: 1,
        explanation: '線索明確寫著：「在紅色的石頭下面挖掘」。仔細閱讀能幫助我們按步驟跟隨指示！',
        optionExplanations: [
          '不正確。文中說是穿過小河，而不是在水底挖。',
          '答對了！文章明確寫著「在紅色的石頭下面挖掘」。',
          '不正確。提示說走過松樹，而不是爬上樹頂。',
          '不正確。愛閱讀船長的的線索中完全沒有提到木桶！'
        ],
        keyTakeaway: '閱讀時務必找出具體動作詞（「挖掘」）與位置（「紅色石頭下面」）。',
        category: '閱讀理解',
        difficulty: 'easy',
        ageGroup: 'primary',
        source: 'seed',
        topicTag: '冒險故事'
      },
      {
        id: 'pri_2_hk',
        questionText: '鬍鬚博士貓咪做了一個科學預測：\n「如果我把一杯冰水放在陽光下，冰塊會吸收熱能並融化成液體水。」',
        passageText: '預測：如果把冰水放在陽光下，冰塊會吸收熱能並融化成液體水。',
        instructionText: '冰塊受熱時發生了什麼形態變化？',
        options: [
          '氣態變固態',
          '固態變液態（融化）',
          '液態變固態（凝固）',
          '電漿態變烈火'
        ],
        correctAnswerIndex: 1,
        explanation: '固態的冰塊吸收陽光中的熱能，經由融化過程變成液態的水。',
        optionExplanations: [
          '不正確。氣態變固態是凝華（例如形成霜）。',
          '答對了！固態冰塊受熱時會融化成液態水。',
          '不正確。液態變固態是水在雪櫃結冰的過程。',
          '不正確。冰塊在陽光下是不會變成電漿或火的！'
        ],
        keyTakeaway: '加熱固態冰塊會使其經由融化變成液態。',
        category: '科學趣味',
        difficulty: 'easy',
        ageGroup: 'primary',
        source: 'seed',
        topicTag: '物質形態'
      },
      {
        id: 'pri_3_hk',
        questionText: '神奇花園裡有 4 隻小龍，每隻小龍每天早上吃 6 顆火焰果。請算算小龍們一個早上總共吃多少顆火焰果？',
        instructionText: '閱讀數字：4 隻小龍，每隻吃 6 顆。',
        options: [
          '10 顆火焰果',
          '24 顆火焰果 (4 x 6 = 24)',
          '16 顆火焰果',
          '46 顆火焰果'
        ],
        correctAnswerIndex: 1,
        explanation: '4 隻小龍乘以每隻吃 6 顆果子，4 x 6 = 24 顆總數！',
        optionExplanations: [
          '不正確。4 + 6 = 10 是加法，但每隻小龍都吃了 6 顆果子！',
          '答對了！4 組 6 等於 24 顆火焰果。',
          '不正確。4 x 4 = 16，但每隻小龍吃的是 6 顆。',
          '不正確。46 只是把數字 4 和 6 拼在一起，而不是乘法。'
        ],
        keyTakeaway: '等組問題需要使用乘法計算：組數 x 每組數量。',
        category: '數學應用題',
        difficulty: 'medium',
        ageGroup: 'primary',
        source: 'seed',
        topicTag: '乘法運算'
      },
      {
        id: 'pri_4_hk',
        questionText: '下列哪一句英文句子的標點符號與大小寫使用正確？',
        instructionText: '找出句首有大寫字母且句末有正確標點符號的句子。',
        options: [
          'where is my favorite book',
          'My dog, Rufus, loves chasing tennis balls in the park.',
          'my Dog rufus loves Tennis balls.',
          'My dog rufus loves chasing tennis balls'
        ],
        correctAnswerIndex: 1,
        explanation: '句子 B 開頭是大寫字母 M，專有名詞「Rufus」前後使用了正確的逗號，句末有句號。',
        optionExplanations: [
          '不正確。句首缺少大寫 W，句末缺少問號 ?。',
          '答對了！開頭大寫，專有名詞與逗號使用正確，句末有句號。',
          '不正確。my 需要大寫，Dog 和 Tennis 不需要隨意大寫。',
          '不正確。人名/狗名 Rufus 缺少大寫，句末缺少句號。'
        ],
        keyTakeaway: '句子開頭要大寫，專有名詞要大寫，句末要有句號或問號。',
        category: '文法與英文',
        difficulty: 'easy',
        ageGroup: 'primary',
        source: 'seed',
        topicTag: '標點符號'
      }
    ],
    secondary: [
      {
        id: 'sec_1_hk',
        questionText: '閱讀高中生物學課本摘要：\n「光合作用分為兩個主要階段：在類囊體膜發生的光反應（Light-Dependent Reactions），以及在基質發生的暗反應/卡爾文循環（Calvin Cycle）。卡爾文循環利用光反應產生的 ATP 和 NADPH 將二氧化碳轉化為 G3P（葡萄糖前驅物）。」',
        passageText: '光反應在類囊體膜發生。卡爾文循環在基質中發生，利用 ATP 和 NADPH 固定二氧化碳。',
        instructionText: '請仔細分析卡爾文循環發生的位置與所需原料。',
        options: [
          '卡爾文循環在類囊體中發生，並利用光照產生 ATP。',
          '卡爾文循環在基質中發生，利用 ATP 和 NADPH 固定 CO2。',
          '卡爾文循環在細胞呼吸期間於線粒體中進行。',
          '卡爾文循環分解水分子以向大氣釋放氧氣。'
        ],
        correctAnswerIndex: 1,
        explanation: '段落明確指出卡爾文循環在葉綠體基質（stroma）中進行，依賴光反應提供的 ATP 和 NADPH 來合成糖類。',
        optionExplanations: [
          '不正確。類囊體是光反應進行的地點，而非卡爾文循環。',
          '答對了！基質是反應地點，光反應產生的 ATP/NADPH 為二氧化碳固定提供能量。',
          '不正確。線粒體進行的是三羧酸循環和氧化磷酸化，而非光合作用。',
          '不正確。水的光解發生於類囊體膜的光反應階段。'
        ],
        keyTakeaway: '卡爾文循環 = 基質位置 + 利用 ATP/NADPH 固定 CO2。',
        category: '生物學',
        difficulty: 'medium',
        ageGroup: 'secondary',
        source: 'seed',
        topicTag: '光合作用'
      },
      {
        id: 'sec_2_hk',
        questionText: '一輛汽車在平直公路上由靜止（0 m/s）開始以勻加速度行駛，6 秒內速度達到 30 m/s。請問汽車的平均加速度大小是多少？',
        instructionText: '使用加速度公式 $a = \\frac{\\Delta v}{\\Delta t}$。',
        options: [
          '180 m/s²',
          '5 m/s² ($a = \\frac{30 - 0}{6} = 5$)',
          '36 m/s²',
          '0.2 m/s²'
        ],
        correctAnswerIndex: 1,
        explanation: '平均加速度 $a = \\frac{v_f - v_i}{t} = \\frac{30 - 0}{6} = 5 \\text{ m/s}^2$。',
        optionExplanations: [
          '不正確。30 x 6 = 180 錯誤地使用了乘法而非除法。',
          '答對了！速度變化量 (30 m/s) 除以時間 (6 s) 等於 5 m/s²。',
          '不正確。30 + 6 = 36 是加法。',
          '不正確。6 / 30 = 0.2 倒置了時間與速度。'
        ],
        keyTakeaway: '加速度是速度的變化率：$a = \\Delta v / \\Delta t$。',
        category: '物理學',
        difficulty: 'medium',
        ageGroup: 'secondary',
        source: 'seed',
        topicTag: '運動學'
      },
      {
        id: 'sec_3_hk',
        questionText: '請識別喬治·奧威爾名著《動物農莊》中名句所使用的修辭手法：\n「所有動物生而平等，但有些動物比其他動物更平等。」',
        instructionText: '思考這種看似自我矛盾、實則揭露政治虛偽深刻真相的手法。',
        options: [
          '誇張 (Hyperbole)',
          '悖論 / 諷刺 (Paradox / Irony)',
          '擬聲 (Onomatopoeia)',
          '頭韻 (Alliteration)'
        ],
        correctAnswerIndex: 1,
        explanation: '這句話是一個悖論（Paradox）——邏輯上自相矛盾的表述（「更平等」），深刻揭露了政治特權與虛偽。',
        optionExplanations: [
          '不正確。誇張是言過其實的描述（如「餓到能吃下一匹馬」）。',
          '答對了！「更平等」是邏輯悖論與戲劇諷刺，突出了腐敗本質。',
          '不正確。擬聲是模仿聲音。',
          '不正確。頭韻是重複句首輔音。'
        ],
        keyTakeaway: '悖論利用自相矛盾的句式來揭示更深層次的真理。',
        category: '文學與英文',
        difficulty: 'hard',
        ageGroup: 'secondary',
        source: 'seed',
        topicTag: '修辭手法'
      },
      {
        id: 'sec_4_hk',
        questionText: '解二次方程 $x^2 - 7x + 12 = 0$ 中 x 的值。',
        instructionText: '將二次式因式分解為 $(x - a)(x - b) = 0$，尋找相乘等於 +12、相加等於 -7 的兩個數字。',
        options: [
          'x = -3 與 x = -4',
          'x = 3 與 x = 4',
          'x = 1 與 x = 12',
          'x = -7 與 x = 12'
        ],
        correctAnswerIndex: 1,
        explanation: '$x^2 - 7x + 12 = (x - 3)(x - 4) = 0$。因此 $x - 3 = 0 \\implies x = 3$，且 $x - 4 = 0 \\implies x = 4$。',
        optionExplanations: [
          '不正確。雖然 $(-3)(-4) = 12$，但當方程等於0時，$x - 3 = 0 \\implies x = +3$。',
          '答對了！分解得 $(x - 3)(x - 4) = 0$，解得 x = 3 與 x = 4。',
          '不正確。1 + 12 = 13，不等於 7。',
          '不正確。這些是係數，而不是方程的根。'
        ],
        keyTakeaway: '因式分解 $x^2 + bx + c = 0$ 時，令每個因式等於零即可求出根。',
        category: '數學',
        difficulty: 'medium',
        ageGroup: 'secondary',
        source: 'seed',
        topicTag: '代數'
      }
    ],
    adult: [
      {
        id: 'adu_1_hk',
        questionText: '請審視大型語言模型 (LLM) 提示工程指南：\n「為了防止從密集文件中提取事實數據時產生幻覺（Hallucination），檢索增強生成 (RAG) 技術會從向量數據庫中提取明確的情境段落，以錨定 LLM 的回答。」',
        passageText: 'RAG 通過提供檢索到的文件片段作為事實情境，錨定 LLM 的生成過程，從而最大程度減少幻覺。',
        instructionText: '在企業級 AI 系統中，RAG 技術最核心的營運優勢是什麼？',
        options: [
          '它能永久重寫基礎模型底層的神經網絡權重。',
          '它能將回答錨定於經驗證的外部專業事實，無需重新訓練模型即可減少幻覺。',
          '它能將所有文本直接轉換為語音助理專用的 MP3 音訊流。',
          '它能完全擺脫對任何 API 金鑰或 GPU 算力基礎設施的需求。'
        ],
        correctAnswerIndex: 1,
        explanation: 'RAG 動態地將相關文檔段落注入 LLM 提示中，確保回答有據可查，大幅減少幻覺，且無需昂貴的模型微調（Fine-tuning）。',
        optionExplanations: [
          '不正確。微調或預訓練才會改變權重，RAG 不會。',
          '答對了！RAG 在不修改模型權重的情況下，將生成結果錨定於檢索到的文檔片段。',
          '不正確。語音合成 (TTS) 負責處理音訊，而非 RAG。',
          '不正確。RAG 依然需要推理 API 和向量檢索基礎設施。'
        ],
        keyTakeaway: 'RAG 連接了 LLM 與領域知識庫，確保生成事實的準確性。',
        category: '科技與 AI',
        difficulty: 'medium',
        ageGroup: 'adult',
        source: 'seed',
        topicTag: '人工智能'
      },
      {
        id: 'adu_2_hk',
        questionText: '在項目管理（PMI / Agile 敏捷框架）中，CPM 網絡圖中的關鍵路徑（Critical Path）有何獨特特徵？',
        instructionText: '回想關鍵路徑上任務的時差/浮動時間 (Float/Slack) 定義。',
        options: [
          '獲得最高資金預算分配的路徑',
          '決定項目最短可能工期的最長相依任務序列（總浮動時間 Total Float = 0）',
          '僅包含指派給初級承包商任務的路徑',
          '系統崩潰時觸發的緊急風險緩解工作流'
        ],
        correctAnswerIndex: 1,
        explanation: '關鍵路徑是相依活動中最長的一條路徑。關鍵路徑上任何任務的延誤，都會直接導致整個項目的竣工日期延誤。',
        optionExplanations: [
          '不正確。預算分配不決定關鍵路徑順序。',
          '答對了！它代表總浮動時間為零的最長相依活動序列。',
          '不正確。資源資歷與進度表邏輯無關。',
          '不正確。那是應急預案或事件響應計劃。'
        ],
        keyTakeaway: '關鍵路徑 = 最長相依任務序列 = 零總浮動時間。',
        category: '項目管理',
        difficulty: 'hard',
        ageGroup: 'adult',
        source: 'seed',
        topicTag: '營運管理'
      },
      {
        id: 'adu_3_hk',
        questionText: '在財務會計 (IFRS / US GAAP) 的間接法下，應收賬款 (Accounts Receivable) 的增加對現金流量表有何影響？',
        instructionText: '分析權責發生制收入與實際收到的現金之間的關係。',
        options: [
          '因銷售額增加，在營運現金流下加回至純利 (Net Income)。',
          '因已確認收入但尚未收到現金，在營運現金流下從純利中扣除。',
          '歸類為資本支出的投資現金流出。',
          '對現金流量表的任何部分均零影響。'
        ],
        correctAnswerIndex: 1,
        explanation: '應收賬款增加意味著收入已計入損益表，但現金尚未落袋。因此，在調整為現金餘額時，必須從純利中扣除。',
        optionExplanations: [
          '不正確。加回會雙重計算未收到的現金。',
          '答對了！未催收收入增加了純利但無現金流入，故須在營運活動中扣除。',
          '不正確。應收賬款屬於營運營運資金，非投資項目。',
          '不正確。營運資金變動直接用於將純利調和為營運現金流。'
        ],
        keyTakeaway: '資產類營運資金增加（如應收賬款）= 現金流出（從純利中扣除）。',
        category: '財務與會計',
        difficulty: 'hard',
        ageGroup: 'adult',
        source: 'seed',
        topicTag: '財務報告'
      },
      {
        id: 'adu_4_hk',
        questionText: '為什麼認知負荷理論 (Cognitive Load Theory) 在設計成人學習與培訓課程時至關重要？',
        instructionText: '關注工作記憶容量（Working Memory Capacity）的限制。',
        options: [
          '因為成人學習者擁有無限的工作記憶容量',
          '通過最小化外在負荷並管理內在負荷，優化教學設計以適應工作記憶限制',
          '強迫學習者在沒有視覺輔助的情況下背誦 500 頁純文字',
          '因為該理論要求所有考試必須在 10 秒內完成'
        ],
        correctAnswerIndex: 1,
        explanation: '工作記憶同時只能處理有限的資訊元素。認知負荷理論優化了資訊結構，避免工作記憶被無關干擾（外在負荷）壓垮。',
        optionExplanations: [
          '不正確。人類工作記憶極受限制（通常為 4-7 個組塊）。',
          '答對了！管理認知負荷能最大化知識保持與深刻理解。',
          '不正確。過載的文字會增加外在負荷，阻礙學習。',
          '不正確。該理論關注資訊處理，而非人為時間限制。'
        ],
        keyTakeaway: '最小化外在認知負荷，以最大化長期記憶圖式的形成。',
        category: '教學法與學習科學',
        difficulty: 'medium',
        ageGroup: 'adult',
        source: 'seed',
        topicTag: '認知心理學'
      }
    ]
  },

  'zh-CN': {
    toddler: [
      {
        id: 'tod_1_cn',
        questionText: '哪种小动物会发出“汪汪”叫声，而且最喜欢玩接球游戏？',
        instructionText: '看一看动物图片并听听它们的叫声！',
        options: ['🐶 汪汪小狗', '🐱 喵喵小猫', '🦆 呱呱小鸭'],
        correctAnswerIndex: 0,
        explanation: '小狗会叫“汪汪”！它们最喜欢摇尾巴和玩接球了！',
        optionExplanations: [
          '答对了！小狗叫声是汪汪！🐶',
          '小猫的叫声是喵喵哦！🐱',
          '小鸭的叫声是呱呱哦！🦆'
        ],
        keyTakeaway: '小狗叫声是汪汪，最爱玩接球游戏。',
        category: '动物世界',
        difficulty: 'easy',
        ageGroup: 'toddler',
        source: 'seed',
        topicTag: '自然声响'
      },
      {
        id: 'tod_2_cn',
        questionText: '成熟的香蕉是什么颜色的？ 🍌',
        instructionText: '选出香蕉甜甜熟透时的亮丽颜色！',
        options: ['🟡 鲜艳黄色', '🔵 深深蓝色'],
        correctAnswerIndex: 0,
        explanation: '真香！成熟的香蕉是亮黄色的，非常美味！',
        optionExplanations: [
          '答对了！成熟香蕉是鲜艳黄色！🍌',
          '蓝色是大海和天空的颜色，不是香蕉哦！'
        ],
        keyTakeaway: '香蕉熟透时会变成亮黄色。',
        category: '色彩与水果',
        difficulty: 'easy',
        ageGroup: 'toddler',
        source: 'seed',
        topicTag: '颜色认知'
      },
      {
        id: 'tod_3_cn',
        questionText: '这里一共有多少个红苹果？ 🍎 🍎 🍎',
        instructionText: '我们一起来数一数：一... 二...',
        options: ['2 个苹果', '3 个苹果', '5 个苹果'],
        correctAnswerIndex: 1,
        explanation: '我们一起数：1、2、3 个红彤彤的甜苹果！',
        optionExplanations: [
          '差一点点！再多数一个苹果吧！',
          '太棒了！1、2、3 个苹果！🍎🍎🍎',
          '5 个太多啰！这里没有那么多苹果。'
        ],
        keyTakeaway: '我们顺序数数：一、二、三！',
        category: '趣味数字',
        difficulty: 'easy',
        ageGroup: 'toddler',
        source: 'seed',
        topicTag: '基础数数'
      },
      {
        id: 'tod_4_cn',
        questionText: '哪一个形状像足球一样圆滚滚的？ ⚽',
        instructionText: '点击那个圆圆的形状！',
        options: ['🔴 圆形', '🟦 正方形'],
        correctAnswerIndex: 0,
        explanation: '圆形是圆滚滚的，可以像篮球或足球一样顺畅滚动！',
        optionExplanations: [
          '太棒了！圆形是完美圆滚滚的！🔴',
          '正方形有4个尖尖的角和直直的边哦！'
        ],
        keyTakeaway: '圆形是圆润的，没有尖锐的角。',
        category: '图形形状',
        difficulty: 'easy',
        ageGroup: 'toddler',
        source: 'seed',
        topicTag: '图形认知'
      }
    ],
    primary: [
      {
        id: 'pri_1_cn',
        questionText: '爱阅读船长找到了一张藏宝图！请仔细阅读提示：\n“穿过小河，走过3棵高大的松树，在红色的石头下面挖掘。”',
        passageText: '提示：穿过小河，走过3棵高大的松树，在红色的石头下面挖掘。',
        instructionText: '请仔细阅读上面的线索，找出宝藏埋藏的位置。',
        options: [
          '蓝色小河的水底',
          '走过3棵松树后的红色石头下面',
          '最高那一棵松树的树顶',
          '河边的一个旧木桶里面'
        ],
        correctAnswerIndex: 1,
        explanation: '线索明确写着：“在红色的石头下面挖掘”。仔细阅读能帮助我们按步骤跟随指示！',
        optionExplanations: [
          '不正确。文中说是穿过小河，而不是在水底挖。',
          '答对了！文章明确写着“在红色的石头下面挖掘”。',
          '不正确。提示说走过松树，而不是爬上树顶。',
          '不正确。爱阅读船长的线索中完全没有提到木桶！'
        ],
        keyTakeaway: '阅读时务必找出具体动作词（“挖掘”）与位置（“红色石头下面”）。',
        category: '阅读理解',
        difficulty: 'easy',
        ageGroup: 'primary',
        source: 'seed',
        topicTag: '冒险故事'
      },
      {
        id: 'pri_2_cn',
        questionText: '胡须博士猫咪做了一个科学预测：\n“如果我把一杯冰水放在阳光下，冰块会吸收热能并融化成液体水。”',
        passageText: '预测：如果把冰水放在阳光下，冰块会吸收热能并融化成液体水。',
        instructionText: '冰块受热时发生了什么形态变化？',
        options: [
          '气态变固态',
          '固态变液态（融化）',
          '液态变固态（凝固）',
          '等离子态变烈火'
        ],
        correctAnswerIndex: 1,
        explanation: '固态的冰块吸收阳光中的热能，经由融化过程变成液态的水。',
        optionExplanations: [
          '不正确。气态变固态是凝华（例如形成霜）。',
          '答对了！固态冰块受热时会融化成液态水。',
          '不正确。液态变固态是水在冰箱结冰的过程。',
          '不正确。冰块在阳光下是不会变成等离子或火的！'
        ],
        keyTakeaway: '加热固态冰块会使其经由融化变成液态。',
        category: '科学趣味',
        difficulty: 'easy',
        ageGroup: 'primary',
        source: 'seed',
        topicTag: '物质形态'
      },
      {
        id: 'pri_3_cn',
        questionText: '神奇花园里有 4 只小龙，每只小龙每天早上吃 6 颗火焰果。请算算小龙们一个早上总共吃多少颗火焰果？',
        instructionText: '阅读数字：4 只小龙，每只吃 6 颗。',
        options: [
          '10 颗火焰果',
          '24 颗火焰果 (4 x 6 = 24)',
          '16 颗火焰果',
          '46 颗火焰果'
        ],
        correctAnswerIndex: 1,
        explanation: '4 只小龙乘以每只吃 6 颗果子，4 x 6 = 24 颗总数！',
        optionExplanations: [
          '不正确。4 + 6 = 10 是加法，但每只小龙都吃了 6 颗果子！',
          '答对了！4 组 6 等于 24 颗火焰果。',
          '不正确。4 x 4 = 16，但每只小龙吃的是 6 颗。',
          '不正确。46 只是把数字 4 和 6 拼在一起，而不是乘法。'
        ],
        keyTakeaway: '等组问题需要使用乘法计算：组数 x 每组数量。',
        category: '数学应用题',
        difficulty: 'medium',
        ageGroup: 'primary',
        source: 'seed',
        topicTag: '乘法运算'
      },
      {
        id: 'pri_4_cn',
        questionText: '下列哪一句英文句子的标点符号与大小写使用正确？',
        instructionText: '找出句首有大写字母且句末有正确标点符号的句子。',
        options: [
          'where is my favorite book',
          'My dog, Rufus, loves chasing tennis balls in the park.',
          'my Dog rufus loves Tennis balls.',
          'My dog rufus loves chasing tennis balls'
        ],
        correctAnswerIndex: 1,
        explanation: '句子 B 开头是大写字母 M，专有名词“Rufus”前后使用了正确的逗号，句末有句号。',
        optionExplanations: [
          '不正确。句首缺少大写 W，句末缺少问号 ?。',
          '答对了！开头大写，专有名词与逗号使用正确，句末有句号。',
          '不正确。my 需要大写，Dog 和 Tennis 不需要随意大写。',
          '不正确。人名/狗名 Rufus 缺少大写，句末缺少句号。'
        ],
        keyTakeaway: '句子开头要大写，专有名词要大写，句末要有句号或问号。',
        category: '语法与英文',
        difficulty: 'easy',
        ageGroup: 'primary',
        source: 'seed',
        topicTag: '标点符号'
      }
    ],
    secondary: [
      {
        id: 'sec_1_cn',
        questionText: '阅读高中生物学课本摘要：\n“光合作用分为两个主要阶段：在类囊体膜发生的光反应（Light-Dependent Reactions），以及在基质发生的暗反应/卡尔文循环（Calvin Cycle）。卡尔文循环利用光反应产生的 ATP 和 NADPH 将二氧化碳转化为 G3P（葡萄糖前驱物）。”',
        passageText: '光反应在类囊体膜发生。卡尔文循环在基质中发生，利用 ATP 和 NADPH 固定二氧化碳。',
        instructionText: '请仔细分析卡尔文循环发生的位置与所需原料。',
        options: [
          '卡尔文循环在类囊体中发生，并利用光照产生 ATP。',
          '卡尔文循环在基质中发生，利用 ATP 和 NADPH 固定 CO2。',
          '卡尔文循环在细胞呼吸期间于线粒体中进行。',
          '卡尔文循环分解水分子以向大气释放氧气。'
        ],
        correctAnswerIndex: 1,
        explanation: '段落明确指出卡尔文循环在叶绿体基质（stroma）中进行，依赖光反应提供的 ATP 和 NADPH 来合成糖类。',
        optionExplanations: [
          '不正确。类囊体是光反应进行的地点，而非卡尔文循环。',
          '答对了！基质是反应地点，光反应产生的 ATP/NADPH 为二氧化碳固定提供能量。',
          '不正确。线粒体进行的是三碳酸循环和氧化磷酸化，而非光合作用。',
          '不正确。水的光解发生于类囊体膜的光反应阶段。'
        ],
        keyTakeaway: '卡尔文循环 = 基质位置 + 利用 ATP/NADPH 固定 CO2。',
        category: '生物学',
        difficulty: 'medium',
        ageGroup: 'secondary',
        source: 'seed',
        topicTag: '光合作用'
      },
      {
        id: 'sec_2_cn',
        questionText: '一辆汽车在平直公路上由静止（0 m/s）开始以匀加速度行驶，6 秒内速度达到 30 m/s。请问汽车的平均加速度大小是多少？',
        instructionText: '使用加速度公式 $a = \\frac{\\Delta v}{\\Delta t}$。',
        options: [
          '180 m/s²',
          '5 m/s² ($a = \\frac{30 - 0}{6} = 5$)',
          '36 m/s²',
          '0.2 m/s²'
        ],
        correctAnswerIndex: 1,
        explanation: '平均加速度 $a = \\frac{v_f - v_i}{t} = \\frac{30 - 0}{6} = 5 \\text{ m/s}^2$。',
        optionExplanations: [
          '不正确。30 x 6 = 180 错误地使用了乘法而非除法。',
          '答对了！速度变化量 (30 m/s) 除以时间 (6 s) 等于 5 m/s²。',
          '不正确。30 + 6 = 36 是加法。',
          '不正确。6 / 30 = 0.2 倒置了时间与速度。'
        ],
        keyTakeaway: '加速度是速度的变化率：$a = \\Delta v / \\Delta t$。',
        category: '物理学',
        difficulty: 'medium',
        ageGroup: 'secondary',
        source: 'seed',
        topicTag: '运动学'
      },
      {
        id: 'sec_3_cn',
        questionText: '请识别乔治·奥威尔名著《动物农场》中名句所使用的修辞手法：\n“所有动物生而平等，但有些动物比其他动物更平等。”',
        instructionText: '思考这种看似自我矛盾、实则揭露政治虚伪深刻真相的手法。',
        options: [
          '夸张 (Hyperbole)',
          '悖论 / 讽刺 (Paradox / Irony)',
          '拟声 (Onomatopoeia)',
          '头韵 (Alliteration)'
        ],
        correctAnswerIndex: 1,
        explanation: '这句话是一个悖论（Paradox）——逻辑上自相矛盾的表述（“更平等”），深刻揭露了政治特权与虚伪。',
        optionExplanations: [
          '不正确。夸张是言过其实的描述（如“饿到能吃下一匹马”）。',
          '答对了！“更平等”是逻辑悖论与戏剧讽刺，突出了腐败本质。',
          '不正确。拟声是模仿声音。',
          '不正确。头韵是重复句首辅音。'
        ],
        keyTakeaway: '悖论利用自相矛盾的句型来揭示更深层次的真理。',
        category: '文学与英文',
        difficulty: 'hard',
        ageGroup: 'secondary',
        source: 'seed',
        topicTag: '修辞手法'
      },
      {
        id: 'sec_4_cn',
        questionText: '解二次方程 $x^2 - 7x + 12 = 0$ 中 x 的值。',
        instructionText: '将二次式因式分解为 $(x - a)(x - b) = 0$，寻找相乘等于 +12、相加等于 -7 的两个数字。',
        options: [
          'x = -3 与 x = -4',
          'x = 3 与 x = 4',
          'x = 1 与 x = 12',
          'x = -7 与 x = 12'
        ],
        correctAnswerIndex: 1,
        explanation: '$x^2 - 7x + 12 = (x - 3)(x - 4) = 0$。因此 $x - 3 = 0 \\implies x = 3$，且 $x - 4 = 0 \\implies x = 4$。',
        optionExplanations: [
          '不正确。虽然 $(-3)(-4) = 12$，但当方程等于0时，$x - 3 = 0 \\implies x = +3$。',
          '答对了！分解得 $(x - 3)(x - 4) = 0$，解得 x = 3 与 x = 4。',
          '不正确。1 + 12 = 13，不等于 7。',
          '不正确。这些是系数，而不是方程的根。'
        ],
        keyTakeaway: '因式分解 $x^2 + bx + c = 0$ 时，令每个因式等于零即可求出根。',
        category: '数学',
        difficulty: 'medium',
        ageGroup: 'secondary',
        source: 'seed',
        topicTag: '代数'
      }
    ],
    adult: [
      {
        id: 'adu_1_cn',
        questionText: '请审视大型语言模型 (LLM) 提示工程指南：\n“为了防止从密集文档中提取事实数据时产生幻觉（Hallucination），检索增强生成 (RAG) 技术会从向量数据库中提取明确的情境段落，以锚定 LLM 的回答。”',
        passageText: 'RAG 通过提供检索到的文档片段作为事实情境，锚定 LLM 的生成过程，从而最大程度减少幻觉。',
        instructionText: '在企业级 AI 系统中，RAG 技术最核心的运营优势是什么？',
        options: [
          '它能永久重写基础模型底层的神经网络权重。',
          '它能将回答锚定于经验证的外部专业事实，无需重新训练模型即可减少幻觉。',
          '它能将所有文本直接转换为语音助手专用的 MP3 音频流。',
          '它能完全摆脱对任何 API 密钥或 GPU 算力基础设施的需求。'
        ],
        correctAnswerIndex: 1,
        explanation: 'RAG 动态地将相关文档段落注入 LLM 提示中，确保回答有据可查，大幅减少幻觉，且无需昂贵的模型微调（Fine-tuning）。',
        optionExplanations: [
          '不正确。微调或预训练才会改变权重，RAG 不会。',
          '答对了！RAG 在不修改模型权重的情况下，将生成结果锚定于检索到的文档片段。',
          '不正确。语音合成 (TTS) 负责处理音频，而非 RAG。',
          '不正确。RAG 依然需要推理 API 和向量检索基础设施。'
        ],
        keyTakeaway: 'RAG 连接了 LLM 与领域知识库，确保生成事实的准确性。',
        category: '科技与 AI',
        difficulty: 'medium',
        ageGroup: 'adult',
        source: 'seed',
        topicTag: '人工智能'
      },
      {
        id: 'adu_2_cn',
        questionText: '在项目管理（PMI / Agile 敏捷框架）中，CPM 网络图中的关键路径（Critical Path）有何独特特征？',
        instructionText: '回想关键路径上任务的时差/浮动时间 (Float/Slack) 定义。',
        options: [
          '获得最高资金预算分配的路序',
          '决定项目最短可能工期的最长相依任务序列（总浮动时间 Total Float = 0）',
          '仅包含指派给初级承包商任务的路序',
          '系统崩溃时触发的紧急风险缓解工作流'
        ],
        correctAnswerIndex: 1,
        explanation: '关键路径是相依活动中最长的一条路序。关键路径上任何任务的延误，都会直接导致整个项目的竣工日期延误。',
        optionExplanations: [
          '不正确。预算分配不决定关键路径顺序。',
          '答对了！它代表总浮动时间为零的最长相依活动序列。',
          '不正确。资源资历与进度表逻辑无关。',
          '不正确。那是应急预案或事件响应计划。'
        ],
        keyTakeaway: '关键路径 = 最长相依任务序列 = 零总浮动时间。',
        category: '项目管理',
        difficulty: 'hard',
        ageGroup: 'adult',
        source: 'seed',
        topicTag: '运营管理'
      },
      {
        id: 'adu_3_cn',
        questionText: '在财务会计 (IFRS / US GAAP) 的间接法下，应收账款 (Accounts Receivable) 的增加对现金流量表有何影响？',
        instructionText: '分析权责发生制收入与实际收到的现金之间的关系。',
        options: [
          '因销售额增加，在运营现金流下加回至净利润 (Net Income)。',
          '因已确认收入但尚未收到现金，在运营现金流下从净利润中扣除。',
          '归类为资本支出的投资现金流出。',
          '对现金流量表的任何部分均零影响。'
        ],
        correctAnswerIndex: 1,
        explanation: '应收账款增加意味着收入已计入损益表，但现金尚未到账。因此，在调整为现金余额时，必须从净利润中扣除。',
        optionExplanations: [
          '不正确。加回会双重计算未收到的现金。',
          '答对了！未催收收入增加了净利润但无现金流入，故须在运营活动中扣除。',
          '不正确。应收账款属于运营营运资金，非投资项目。',
          '不正确。营运资金变动直接用于将净利润调和为运营现金流。'
        ],
        keyTakeaway: '资产类营运资金增加（如应收账款）= 现金流出（从净利润中扣除）。',
        category: '财务与会计',
        difficulty: 'hard',
        ageGroup: 'adult',
        source: 'seed',
        topicTag: '财务报告'
      },
      {
        id: 'adu_4_cn',
        questionText: '为什么认知负荷理论 (Cognitive Load Theory) 在设计成人学习与培训课程时至关重要？',
        instructionText: '关注工作记忆容量（Working Memory Capacity）的限制。',
        options: [
          '因为成人学习者拥有无限的工作记忆容量',
          '通过最小化外在负荷并管理内在负荷，优化教学设计以适应工作记忆限制',
          '强迫学习者在没有视觉辅助的情况下背诵 500 页纯文本',
          '因为该理论要求所有考试必须在 10 秒内完成'
        ],
        correctAnswerIndex: 1,
        explanation: '工作记忆同时只能处理有限的信息元素。认知负荷理论优化了信息结构，避免工作记忆被无关干扰（外在负荷）压垮。',
        optionExplanations: [
          '不正确。人类工作记忆极受限制（通常为 4-7 个组块）。',
          '答对了！管理认知负荷能最大化知识保持与深刻理解。',
          '不正确。过载的文本会增加外在负荷，阻碍学习。',
          '不正确。该理论关注信息处理，而非人为时间限制。'
        ],
        keyTakeaway: '最小化外在认知负荷，以最大化长期记忆图式的形成。',
        category: '教学法与学习科学',
        difficulty: 'medium',
        ageGroup: 'adult',
        source: 'seed',
        topicTag: '认知心理学'
      }
    ]
  }
};

export function getAgeQuestionBank(ageGroup: AgeGroup, lang: Language = 'zh-HK'): Question[] {
  const targetLang = lang || 'zh-HK';
  const zhLang = targetLang === 'zh-CN' ? 'zh-CN' : 'zh-HK';

  const userBank = (MULTILINGUAL_QUESTION_BANKS[targetLang] && MULTILINGUAL_QUESTION_BANKS[targetLang][ageGroup]) || [];
  const enBank = MULTILINGUAL_QUESTION_BANKS['en-GB'][ageGroup] || [];
  const zhBank = MULTILINGUAL_QUESTION_BANKS[zhLang][ageGroup] || MULTILINGUAL_QUESTION_BANKS['zh-HK'][ageGroup] || [];

  return userBank.map((q, idx) => {
    const isChineseSubject = q.category.includes('中文') || q.category.includes('中國語文') || q.category.includes('中国语文');
    const isEnglishSubject = q.category.includes('英文') || q.category.includes('英國語文') || q.category.includes('英国语文') || q.category.includes('English') || q.category.includes('Grammar');

    if (isChineseSubject) {
      return zhBank[idx] || q;
    }
    if (isEnglishSubject) {
      return enBank[idx] || q;
    }
    // Math, Science, Social Studies, General -> depend on user's chosen language (userBank)
    return q;
  });
}

// Backwards compatibility default export
export const AGE_QUESTION_BANKS: Record<string, Question[]> = MULTILINGUAL_QUESTION_BANKS['en-GB'];
