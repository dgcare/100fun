import { SyllabusUpload } from '../types';

export const SAMPLE_SYLLABUSES: SyllabusUpload[] = [
  {
    id: 'sample_primary_science',
    title: 'Primary Science: Ecosystems & Living Things',
    ageGroup: 'primary',
    subject: 'Science',
    content: `
CHAPTER 3: ECOSYSTEMS & FOOD WEBS
Living organisms interact with each other and their physical environment. 
Producers, such as plants, make their own food through photosynthesis using sunlight, water, and carbon dioxide. 
Consumers cannot make their own food. Primary consumers (herbivores) eat plants. Secondary consumers (carnivores or omnivores) eat primary consumers. 
Decomposers like fungi and bacteria break down dead organic matter and return nutrients back to the soil.

FUN FACT: Did you know that earthworms eat dead leaves and turn them into rich soil? They are nature's tiny recyclers!

SAMPLE EXAM QUESTION:
What role do mushrooms play in a forest food web?
A) Producers because they grow in the soil
B) Decomposers breaking down fallen logs and returning nutrients
C) Primary consumers eating live oak leaves
D) Apex predators hunting smaller plants
Correct Answer: B
    `.trim(),
    parsedQuestions: [
      {
        id: 'ps_1',
        questionText: 'According to the passage, how do producers like oak trees create their own food?',
        passageText: 'Producers, such as plants, make their own food through photosynthesis using sunlight, water, and carbon dioxide.',
        instructionText: 'Read the passage carefully to spot the mechanism plants use.',
        options: [
          'By consuming tiny insects from the soil',
          'Through photosynthesis using sunlight, water, and carbon dioxide',
          'By decomposing fallen leaves at night',
          'By absorbing heat from surrounding rocks'
        ],
        correctAnswerIndex: 1,
        explanation: 'Trees and plants are producers because they produce food using light energy, water, and carbon dioxide via photosynthesis.',
        optionExplanations: [
          'Incorrect. Consuming insects makes an organism a consumer (like a Venus flytrap), not a producer.',
          'Correct! The text states plants make food through photosynthesis using sunlight, water, and carbon dioxide.',
          'Incorrect. Decomposing organic matter is the job of decomposers like fungi.',
          'Incorrect. Heat from rocks cannot power photosynthesis.'
        ],
        keyTakeaway: 'Producers make their own food using sunlight via photosynthesis.',
        category: 'Science',
        difficulty: 'easy',
        ageGroup: 'primary',
        source: 'syllabus',
        topicTag: 'Ecosystems'
      },
      {
        id: 'ps_2',
        questionText: 'Why are earthworms nicknamed "nature\'s tiny recyclers" in the reading?',
        passageText: 'Earthworms eat dead leaves and turn them into rich soil. They are nature\'s tiny recyclers!',
        instructionText: 'Find the specific reason earthworms get this fun nickname.',
        options: [
          'They plastic-wrap dead leaves to preserve them',
          'They eat dead leaves and turn them back into nutrient-rich soil',
          'They collect glass bottles underground',
          'They build tiny houses out of fallen twigs'
        ],
        correctAnswerIndex: 1,
        explanation: 'Recyclers take old waste and turn it into something useful again. Earthworms convert dead leaf waste into fertile soil!',
        optionExplanations: [
          'Incorrect. Plastic is human-made; earthworms break down natural organic matter.',
          'Correct! They digest dead plant matter and convert it into fertile soil nutrients.',
          'Incorrect. Earthworms do not handle human glass recycling.',
          'Incorrect. They digest leaves rather than building twig structures.'
        ],
        keyTakeaway: 'Decomposers and recyclers break down dead matter into reusable soil nutrients.',
        category: 'Science',
        difficulty: 'medium',
        ageGroup: 'primary',
        source: 'syllabus',
        topicTag: 'Decomposers'
      }
    ],
    createdAt: Date.now() - 86400000 * 2
  },
  {
    id: 'sample_secondary_physics',
    title: 'Secondary Physics: Newton’s Laws of Motion & Momentum',
    ageGroup: 'secondary',
    subject: 'Physics',
    content: `
UNIT 4: NEWTON'S LAWS OF MOTION

1. Newton's First Law (Inertia): An object remains at rest or continues moving at a constant velocity unless acted upon by a net external force.
2. Newton's Second Law ($F = ma$): The acceleration of an object is directly proportional to the net force acting on it and inversely proportional to its mass.
3. Newton's Third Law (Action & Reaction): For every action force, there is an equal and opposite reaction force acting on a DIFFERENT body.

IMPORTANT PAST PAPER TRAP:
Many students confuse action-reaction pairs with balanced forces. Action-reaction pairs ALWAYS act on two DIFFERENT objects (e.g., Earth pulling a apple down, and the apple pulling Earth up). Balanced forces act on the SAME object (e.g., gravity pulling a book down, table normal force pushing book up).
    `.trim(),
    parsedQuestions: [
      {
        id: 'sp_1',
        questionText: 'A heavy book rests on a table. Why are the downward gravitational force and the upward normal force NOT a Newton’s Third Law action-reaction pair?',
        passageText: 'Action-reaction pairs ALWAYS act on two DIFFERENT objects. Balanced forces act on the SAME object (e.g., gravity pulling a book down, table normal force pushing book up).',
        instructionText: 'Pay close attention to the distinction between balanced forces and action-reaction pairs.',
        options: [
          'Because the normal force is always greater than gravity',
          'Because both forces act on the SAME object (the book)',
          'Because action-reaction forces must act in perpendicular directions',
          'Because friction cancels out gravitational acceleration'
        ],
        correctAnswerIndex: 1,
        explanation: 'Newton\'s Third Law requires pairs to act on TWO DIFFERENT bodies. Here, both gravity and normal force act on the single book, making them balanced forces.',
        optionExplanations: [
          'Incorrect. For a stationary book, normal force equals gravity in magnitude.',
          'Correct! The text highlights that forces on the SAME object are balanced forces, whereas Third Law pairs act on DIFFERENT objects.',
          'Incorrect. Third Law pairs are collinear and opposite in direction, not perpendicular.',
          'Incorrect. Friction plays no role in vertical static equilibrium here.'
        ],
        keyTakeaway: 'Newton\'s Third Law pairs act on TWO DIFFERENT objects, never on the same object.',
        category: 'Physics',
        difficulty: 'hard',
        ageGroup: 'secondary',
        source: 'syllabus',
        topicTag: 'Mechanics'
      }
    ],
    createdAt: Date.now() - 86400000
  },
  {
    id: 'sample_university_economics',
    title: 'University Microeconomics: Elasticity & Market Dynamics',
    ageGroup: 'adult',
    subject: 'Economics',
    content: `
MODULE 2: PRICE ELASTICITY OF DEMAND (PED)

Price Elasticity of Demand measures the responsiveness of quantity demanded to a change in price:
PED = (% Change in Quantity Demanded) / (% Change in Price)

- If |PED| > 1: Demand is elastic. Price increases lead to total revenue DECREASES.
- If |PED| < 1: Demand is inelastic. Price increases lead to total revenue INCREASES.
- Cross-Price Elasticity (XED): Positive for substitutes (coffee vs tea), negative for complements (printer vs ink cartridges).
    `.trim(),
    parsedQuestions: [
      {
        id: 'ue_1',
        questionText: 'If a coffee shop owner calculates that the Price Elasticity of Demand for espresso is -2.5, what strategy maximizes total revenue?',
        passageText: 'If |PED| > 1: Demand is elastic. Price increases lead to total revenue DECREASES.',
        instructionText: 'Evaluate the magnitude of elasticity (|PED|) and its revenue implication.',
        options: [
          'Raise espresso prices because demand is inelastic',
          'Lower espresso prices because demand is elastic (|PED| = 2.5 > 1)',
          'Keep prices identical because revenue is strictly constant',
          'Discontinue espresso sales and sell only complements'
        ],
        correctAnswerIndex: 1,
        explanation: 'When demand is elastic (|PED| = 2.5 > 1), percentage increase in quantity demanded outweighs the percentage reduction in price, raising total revenue.',
        optionExplanations: [
          'Incorrect. Raising prices when demand is elastic causes revenue to drop significantly.',
          'Correct! |PED| = 2.5 > 1 indicates elastic demand. Lowering prices boosts total revenue.',
          'Incorrect. Total revenue changes unless PED is unit elastic (|PED| = 1).',
          'Incorrect. Discontinuing a profitable elastic product makes no economic sense.'
        ],
        keyTakeaway: 'For elastic demand (|PED| > 1), lowering price increases total revenue.',
        category: 'Economics',
        difficulty: 'hard',
        ageGroup: 'adult',
        source: 'syllabus',
        topicTag: 'Microeconomics'
      }
    ],
    createdAt: Date.now()
  }
];
