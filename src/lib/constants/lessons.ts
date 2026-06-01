import type { Lesson } from "@/types/lesson";

/**
 * Cooking-school curriculum. Each lesson is a short, self-contained guide that
 * builds a foundational skill — the kind of know-how that makes cooking
 * healthy food sustainable rather than a chore.
 */
export const LESSONS: Lesson[] = [
  {
    id: "knife-skills-basics",
    slug: "knife-skills-basics",
    title: "Knife Skills That Save You Time",
    summary:
      "The grip, the claw, and three cuts that cover 90% of cooking. Learn to prep vegetables faster and far more safely.",
    emoji: "🔪",
    accent: "carbs",
    category: "knife-skills",
    difficulty: "easy",
    durationMinutes: 12,
    steps: [
      {
        title: "Hold the knife properly",
        description:
          "Pinch the blade just above the handle with thumb and forefinger, wrapping the rest around the handle. This 'pinch grip' gives you control, not the handle-only grip most people start with.",
        tip: "A sharp knife is safer than a dull one — it bites instead of slipping.",
      },
      {
        title: "Make the claw",
        description:
          "Curl the fingertips of your guiding hand under, knuckles forward. The flat of the blade rides against your knuckles so the edge can never reach your fingertips.",
      },
      {
        title: "Learn the rock chop",
        description:
          "Keep the knife tip on the board and rock the blade down and forward through the food. Let the knife do the work — no sawing, no lifting it fully off the board.",
      },
      {
        title: "Practice the three cuts",
        description:
          "Dice (even cubes for stews), slice (thin coins for stir-fries), and mince (fine, for garlic and herbs). Master these three and you can prep almost any recipe.",
      },
    ],
    keyTakeaways: [
      "The pinch grip gives you control and reduces fatigue.",
      "The claw keeps fingertips out of the blade's path.",
      "A sharp knife is the single biggest safety upgrade.",
    ],
    featured: true,
  },
  {
    id: "build-a-balanced-plate",
    slug: "build-a-balanced-plate",
    title: "How to Build a Balanced Plate",
    summary:
      "A no-math framework for assembling meals that keep you full and energized — half veg, a palm of protein, a fist of carbs, a thumb of fat.",
    emoji: "🍽️",
    accent: "calories",
    category: "nutrition",
    difficulty: "easy",
    durationMinutes: 8,
    steps: [
      {
        title: "Fill half with vegetables",
        description:
          "Aim for half your plate to be non-starchy vegetables. They add volume, fiber, and micronutrients for very few calories, so meals are filling without being heavy.",
      },
      {
        title: "Add a palm of protein",
        description:
          "A portion roughly the size and thickness of your palm covers most protein needs per meal. Protein is the most satiating macro — it's what keeps hunger away.",
      },
      {
        title: "Include a fist of smart carbs",
        description:
          "A cupped-handful of whole grains, legumes, or starchy veg gives steady energy. Whole sources digest slower than refined ones, avoiding the crash.",
      },
      {
        title: "Finish with a thumb of fat",
        description:
          "A thumb-sized amount of olive oil, nuts, or avocado adds flavor, helps absorb vitamins, and rounds out the meal. Fat is calorie-dense, so portion it with intent.",
      },
    ],
    keyTakeaways: [
      "Use your hand as a portion guide — it scales to your body.",
      "Vegetables for volume, protein for fullness, carbs for energy.",
      "No weighing or counting required to eat well day to day.",
    ],
    featured: true,
  },
  {
    id: "perfect-grains",
    slug: "perfect-grains",
    title: "Cook Perfect Grains Every Time",
    summary:
      "Stop gummy rice and crunchy quinoa for good. The ratios, the resting trick, and how to batch grains for the week.",
    emoji: "🍚",
    accent: "carbs",
    category: "cooking-methods",
    difficulty: "easy",
    durationMinutes: 10,
    steps: [
      {
        title: "Rinse first",
        description:
          "Rinse rice and quinoa under cold water until it runs clear. This removes surface starch (and quinoa's bitter coating) so grains cook up fluffy, not sticky.",
      },
      {
        title: "Use the right ratio",
        description:
          "Quinoa and white rice: 1 part grain to 2 parts water. Brown rice: 1 to 2.25 and a longer simmer. Bring to a boil, then drop to the lowest simmer and cover.",
      },
      {
        title: "Don't peek, then rest",
        description:
          "Keep the lid on the whole time so the steam stays trapped. When the timer's up, let it rest off the heat for 5 minutes before fluffing — this finishes the cook evenly.",
        tip: "Fluff with a fork, not a spoon, to keep grains separate.",
      },
      {
        title: "Batch and store",
        description:
          "Cook a big pot and refrigerate for up to 5 days. Cooled grains reheat well and are the backbone of fast bowls all week.",
      },
    ],
    keyTakeaways: [
      "Rinsing is the difference between fluffy and gummy.",
      "The 5-minute rest off heat is non-negotiable.",
      "Batch-cooked grains make weeknight bowls effortless.",
    ],
    featured: false,
  },
  {
    id: "roast-any-vegetable",
    slug: "roast-any-vegetable",
    title: "Roast Any Vegetable Perfectly",
    summary:
      "High heat, enough space, and a little patience turn any vegetable into a caramelized favorite. One method, endless variations.",
    emoji: "🔥",
    accent: "fiber",
    category: "cooking-methods",
    difficulty: "easy",
    durationMinutes: 9,
    steps: [
      {
        title: "Crank the oven",
        description:
          "Preheat to 220°C (425°F). Roasting needs high heat to caramelize the natural sugars — that browning is where all the flavor lives.",
      },
      {
        title: "Cut for even cooking",
        description:
          "Chop into similar-sized pieces so everything finishes together. Denser vegetables (potatoes, carrots) want smaller pieces than quick ones (zucchini, peppers).",
      },
      {
        title: "Oil, salt, and space",
        description:
          "Toss with just enough oil to coat, season with salt, and spread in a single layer. Crowding steams instead of roasts — use two trays if needed.",
        tip: "Leave space between pieces; a crowded pan is the #1 cause of soggy vegetables.",
      },
      {
        title: "Roast and flip",
        description:
          "Roast 20–30 minutes, flipping halfway, until deeply golden at the edges. Finish with lemon, herbs, or a sprinkle of parmesan.",
      },
    ],
    keyTakeaways: [
      "High heat plus space equals caramelization, not steam.",
      "Uniform pieces cook evenly.",
      "Browning is flavor — let them get truly golden.",
    ],
    featured: false,
  },
  {
    id: "sunday-meal-prep",
    slug: "sunday-meal-prep",
    title: "A 90-Minute Sunday Meal Prep",
    summary:
      "Set up your week in one focused session: prep components, not full meals, so you can mix and match all week without burnout.",
    emoji: "🥡",
    accent: "calories",
    category: "meal-prep",
    difficulty: "medium",
    durationMinutes: 14,
    steps: [
      {
        title: "Plan and shop first",
        description:
          "Decide on 2 proteins, 2 grains, and a few vegetables. Prepping components (not five identical lunches) keeps the week varied and prevents 'meal-prep fatigue'.",
      },
      {
        title: "Start the slow things",
        description:
          "Get grains simmering and vegetables roasting first — they cook hands-off while you work on everything else. Always run the oven and stove in parallel.",
      },
      {
        title: "Cook proteins in bulk",
        description:
          "Bake a tray of chicken and a tray of tofu or fish. Season them differently so they don't taste the same in every bowl.",
      },
      {
        title: "Make one sauce",
        description:
          "A single bright sauce or dressing ties everything together and fights boredom. A lemon-yogurt or tahini drizzle transforms plain components into a meal.",
        tip: "Store components separately and assemble fresh — things stay better than pre-built boxes.",
      },
      {
        title: "Portion and cool",
        description:
          "Cool everything before sealing to keep it fresh longer, then store in clear containers so you actually see and use them.",
      },
    ],
    keyTakeaways: [
      "Prep components, not finished meals, for variety.",
      "Run oven and stovetop in parallel to save time.",
      "One good sauce makes simple components exciting.",
    ],
    featured: true,
  },
  {
    id: "season-like-a-cook",
    slug: "season-like-a-cook",
    title: "Season Food Like a Cook",
    summary:
      "Why restaurant food tastes better, and how salt, acid, and fresh herbs let you cut back on heavy sauces without losing flavor.",
    emoji: "🌿",
    accent: "fat",
    category: "flavor",
    difficulty: "easy",
    durationMinutes: 8,
    steps: [
      {
        title: "Salt in layers",
        description:
          "Season lightly at each stage rather than dumping it all at the end. Salt added during cooking penetrates the food; salt only at the end just sits on the surface.",
      },
      {
        title: "Add acid to brighten",
        description:
          "A squeeze of lemon or splash of vinegar at the end wakes up a dish that tastes flat. Acid is often what a 'missing something' meal actually needs — not more salt or fat.",
      },
      {
        title: "Finish with fresh herbs",
        description:
          "Stir delicate herbs (parsley, basil, cilantro) in at the very end so they stay vibrant. They add huge flavor and color for zero calories.",
      },
      {
        title: "Toast your spices",
        description:
          "Bloom dried spices in a little oil for 30 seconds before adding liquids. Heat unlocks their aroma, giving far more flavor from the same amount.",
        tip: "Taste as you go — seasoning is a conversation, not a one-time decision.",
      },
    ],
    keyTakeaways: [
      "Salt in layers; acid brightens; herbs finish.",
      "Acid often fixes a 'flat' dish better than more salt.",
      "Tasting as you cook is the most important habit.",
    ],
    featured: false,
  },
  {
    id: "smart-swaps",
    slug: "smart-swaps",
    title: "Healthy Swaps That Actually Taste Good",
    summary:
      "Lighten everyday meals without the sad-diet feeling. Swaps that keep the satisfaction while quietly improving the nutrition.",
    emoji: "🔁",
    accent: "fiber",
    category: "nutrition",
    difficulty: "easy",
    durationMinutes: 7,
    steps: [
      {
        title: "Upgrade your base",
        description:
          "Swap white rice or pasta for the whole-grain version, or go half-and-half to start. You gain fiber and a slower energy release while keeping the dish familiar.",
      },
      {
        title: "Boost volume with vegetables",
        description:
          "Bulk up bowls, pastas, and stir-fries with extra vegetables. You eat the same satisfying volume for fewer calories and more nutrients.",
      },
      {
        title: "Swap creamy for tangy",
        description:
          "Use Greek yogurt in place of mayo or sour cream in dressings and dips. You roughly double the protein and cut the fat, with a pleasant tang.",
      },
      {
        title: "Make sweetness work harder",
        description:
          "Lean on fruit, cinnamon, and vanilla for sweetness instead of added sugar. Your palate adjusts within a couple of weeks and naturally wants less.",
        tip: "Change one thing at a time so swaps stick instead of overwhelming you.",
      },
    ],
    keyTakeaways: [
      "Whole-grain bases add fiber without sacrificing comfort.",
      "Greek yogurt is a high-protein stand-in for creamy fats.",
      "Small, gradual swaps beat dramatic overhauls.",
    ],
    featured: false,
  },
];
