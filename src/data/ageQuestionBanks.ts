import { Question } from '../types';

export const AGE_QUESTION_BANKS: Record<string, Question[]> = {
  toddler: [
    {
      id: 'tod_1',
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
      id: 'tod_2',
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
      id: 'tod_3',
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
      id: 'tod_4',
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
      id: 'pri_1',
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
      id: 'pri_2',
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
      id: 'pri_3',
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
      id: 'pri_4',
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
      id: 'sec_1',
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
      id: 'sec_2',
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
      id: 'sec_3',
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
      id: 'sec_4',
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
      id: 'adu_1',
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
      id: 'adu_2',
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
      id: 'adu_3',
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
      id: 'adu_4',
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
};
