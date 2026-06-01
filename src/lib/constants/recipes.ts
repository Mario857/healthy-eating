import type { Recipe } from "@/types/recipe";

/**
 * The built-in recipe library. Every recipe is fully cookable: real
 * ingredient amounts, step-by-step method, and per-serving nutrition so the
 * planner and dashboard can aggregate intake accurately.
 */
export const RECIPES: Recipe[] = [
  {
    id: "overnight-oats-berries",
    slug: "overnight-oats-berries",
    title: "Berry Almond Overnight Oats",
    summary:
      "Creamy no-cook oats soaked overnight with chia, almond butter, and a fresh berry layer. Five minutes tonight, breakfast ready by morning.",
    emoji: "🥣",
    accent: "fiber",
    mealTypes: ["breakfast", "snack"],
    dietTags: ["vegetarian", "dairy-free"],
    allergens: ["nuts"],
    difficulty: "easy",
    prepMinutes: 5,
    cookMinutes: 0,
    servings: 1,
    ingredients: [
      { name: "Rolled oats", quantity: "1/2 cup" },
      { name: "Chia seeds", quantity: "1 tbsp" },
      { name: "Unsweetened almond milk", quantity: "3/4 cup" },
      { name: "Almond butter", quantity: "1 tbsp" },
      { name: "Mixed berries", quantity: "1/2 cup", note: "fresh or frozen" },
      { name: "Maple syrup", quantity: "1 tsp", note: "optional" },
    ],
    steps: [
      {
        title: "Combine the base",
        description:
          "In a jar, stir together the oats, chia seeds, almond milk, and a pinch of salt until evenly mixed.",
      },
      {
        title: "Sweeten and enrich",
        description:
          "Swirl in the almond butter and maple syrup. The chia will thicken everything as it sits.",
      },
      {
        title: "Rest overnight",
        description:
          "Seal and refrigerate for at least 6 hours, or up to 3 days.",
        durationMinutes: 1,
      },
      {
        title: "Top and serve",
        description:
          "In the morning, loosen with a splash of milk if needed and pile the berries on top.",
      },
    ],
    tips: [
      "Make three jars at once for grab-and-go mornings.",
      "Frozen berries thaw overnight and release a lovely syrup.",
    ],
    nutritionPerServing: {
      calories: 390,
      protein: 13,
      carbs: 48,
      fat: 16,
      fiber: 12,
      sugar: 14,
      sodium: 150,
    },
    featured: true,
  },
  {
    id: "green-power-smoothie",
    slug: "green-power-smoothie",
    title: "Green Power Smoothie",
    summary:
      "Spinach you can't taste, banana for creaminess, and a scoop of plant protein. A fast, nutrient-dense start or post-workout refuel.",
    emoji: "🥤",
    accent: "fiber",
    mealTypes: ["breakfast", "snack"],
    dietTags: ["vegan", "gluten-free", "dairy-free", "high-protein"],
    allergens: [],
    difficulty: "easy",
    prepMinutes: 5,
    cookMinutes: 0,
    servings: 1,
    ingredients: [
      { name: "Baby spinach", quantity: "2 cups" },
      { name: "Frozen banana", quantity: "1 medium" },
      { name: "Pea protein powder", quantity: "1 scoop" },
      { name: "Ground flaxseed", quantity: "1 tbsp" },
      { name: "Unsweetened almond milk", quantity: "1 cup" },
      { name: "Ice", quantity: "1/2 cup" },
    ],
    steps: [
      {
        title: "Layer the blender",
        description:
          "Add the liquid first, then spinach, banana, protein, and flax. This helps everything blend smoothly.",
      },
      {
        title: "Blend",
        description:
          "Blend on high for 45–60 seconds until completely smooth and bright green.",
        durationMinutes: 1,
      },
      {
        title: "Adjust and pour",
        description:
          "Add ice for a thicker texture or more milk to loosen. Pour and drink right away while cold.",
      },
    ],
    tips: [
      "Freeze ripe bananas in chunks so you always have smoothie fuel ready.",
      "A tablespoon of nut butter makes it more filling for a full breakfast.",
    ],
    nutritionPerServing: {
      calories: 280,
      protein: 25,
      carbs: 34,
      fat: 7,
      fiber: 9,
      sugar: 15,
      sodium: 220,
    },
    featured: false,
  },
  {
    id: "veggie-egg-scramble",
    slug: "veggie-egg-scramble",
    title: "Garden Veggie Egg Scramble",
    summary:
      "Soft-scrambled eggs folded with sautéed peppers, tomato, and spinach. High protein, low carb, and on the table in ten minutes.",
    emoji: "🍳",
    accent: "protein",
    mealTypes: ["breakfast"],
    dietTags: ["vegetarian", "gluten-free", "low-carb", "high-protein"],
    allergens: ["eggs"],
    difficulty: "easy",
    prepMinutes: 5,
    cookMinutes: 8,
    servings: 1,
    ingredients: [
      { name: "Large eggs", quantity: "3" },
      { name: "Bell pepper", quantity: "1/2", note: "diced" },
      { name: "Cherry tomatoes", quantity: "1/2 cup", note: "halved" },
      { name: "Baby spinach", quantity: "1 cup" },
      { name: "Olive oil", quantity: "1 tsp" },
      { name: "Salt and pepper", quantity: "to taste" },
    ],
    steps: [
      {
        title: "Soften the vegetables",
        description:
          "Heat the oil over medium. Cook the pepper for 3 minutes, then add tomatoes and spinach until the spinach wilts.",
        durationMinutes: 4,
      },
      {
        title: "Whisk the eggs",
        description:
          "Beat the eggs with a pinch of salt and pepper until uniform and slightly frothy.",
      },
      {
        title: "Scramble low and slow",
        description:
          "Lower the heat, pour in the eggs, and fold gently with a spatula until just set but still glossy.",
        durationMinutes: 3,
      },
      {
        title: "Serve",
        description: "Slide onto a plate and finish with cracked pepper.",
      },
    ],
    tips: [
      "Pull the eggs off the heat while slightly underdone — residual heat finishes them.",
      "A sprinkle of feta adds a savory hit if you tolerate dairy.",
    ],
    nutritionPerServing: {
      calories: 320,
      protein: 22,
      carbs: 9,
      fat: 22,
      fiber: 3,
      sugar: 5,
      sodium: 360,
    },
    featured: false,
  },
  {
    id: "mediterranean-quinoa-bowl",
    slug: "mediterranean-quinoa-bowl",
    title: "Mediterranean Quinoa Bowl",
    summary:
      "Fluffy quinoa with cucumber, tomato, chickpeas, olives, and a lemon-herb dressing. Meal-prep friendly and great cold.",
    emoji: "🥙",
    accent: "carbs",
    mealTypes: ["lunch", "dinner"],
    dietTags: ["vegan", "gluten-free", "dairy-free", "mediterranean"],
    allergens: [],
    difficulty: "easy",
    prepMinutes: 15,
    cookMinutes: 15,
    servings: 2,
    ingredients: [
      { name: "Quinoa", quantity: "1 cup", note: "dry, rinsed" },
      { name: "Cucumber", quantity: "1", note: "diced" },
      { name: "Cherry tomatoes", quantity: "1 cup", note: "halved" },
      { name: "Canned chickpeas", quantity: "1 cup", note: "drained" },
      { name: "Kalamata olives", quantity: "1/4 cup" },
      { name: "Lemon", quantity: "1", note: "juiced" },
      { name: "Olive oil", quantity: "2 tbsp" },
      { name: "Fresh parsley", quantity: "1/4 cup", note: "chopped" },
    ],
    steps: [
      {
        title: "Cook the quinoa",
        description:
          "Simmer quinoa in 2 cups water for 15 minutes until the liquid is absorbed, then fluff and cool slightly.",
        durationMinutes: 15,
      },
      {
        title: "Make the dressing",
        description:
          "Whisk lemon juice, olive oil, salt, and pepper into a bright vinaigrette.",
      },
      {
        title: "Assemble",
        description:
          "Toss the quinoa with cucumber, tomatoes, chickpeas, olives, and parsley, then coat with the dressing.",
      },
      {
        title: "Rest and serve",
        description:
          "Let it sit 5 minutes so the flavors meld, then divide between two bowls.",
      },
    ],
    tips: [
      "Keeps for 4 days — the flavor deepens overnight.",
      "Add grilled halloumi or chicken for extra protein.",
    ],
    nutritionPerServing: {
      calories: 480,
      protein: 15,
      carbs: 62,
      fat: 19,
      fiber: 11,
      sugar: 6,
      sodium: 420,
    },
    featured: true,
  },
  {
    id: "grilled-chicken-power-bowl",
    slug: "grilled-chicken-power-bowl",
    title: "Grilled Chicken Power Bowl",
    summary:
      "Lean grilled chicken over brown rice with roasted broccoli, avocado, and a yogurt-lime drizzle. Balanced macros in one bowl.",
    emoji: "🍗",
    accent: "protein",
    mealTypes: ["lunch", "dinner"],
    dietTags: ["high-protein", "gluten-free"],
    allergens: ["dairy"],
    difficulty: "medium",
    prepMinutes: 15,
    cookMinutes: 25,
    servings: 2,
    ingredients: [
      { name: "Chicken breast", quantity: "2", note: "about 350g total" },
      { name: "Brown rice", quantity: "1 cup", note: "dry" },
      { name: "Broccoli florets", quantity: "3 cups" },
      { name: "Avocado", quantity: "1", note: "sliced" },
      { name: "Greek yogurt", quantity: "1/3 cup" },
      { name: "Lime", quantity: "1", note: "juiced" },
      { name: "Olive oil", quantity: "1 tbsp" },
      { name: "Smoked paprika", quantity: "1 tsp" },
    ],
    steps: [
      {
        title: "Cook the rice",
        description:
          "Simmer brown rice per package directions, about 25 minutes, until tender.",
        durationMinutes: 25,
      },
      {
        title: "Season and grill the chicken",
        description:
          "Rub chicken with paprika, salt, and pepper. Grill 5–6 minutes per side until it reaches 74°C, then rest.",
        durationMinutes: 12,
      },
      {
        title: "Roast the broccoli",
        description:
          "Toss broccoli with oil and roast at 220°C for 18 minutes until charred at the edges.",
        durationMinutes: 18,
      },
      {
        title: "Make the drizzle",
        description: "Stir yogurt with lime juice and a pinch of salt.",
      },
      {
        title: "Build the bowls",
        description:
          "Slice the chicken, fan over rice with broccoli and avocado, and finish with the yogurt-lime drizzle.",
      },
    ],
    tips: [
      "Pound the chicken to an even thickness so it cooks evenly.",
      "Batch the rice and broccoli on Sunday for fast weeknight bowls.",
    ],
    nutritionPerServing: {
      calories: 610,
      protein: 48,
      carbs: 52,
      fat: 22,
      fiber: 9,
      sugar: 4,
      sodium: 380,
    },
    featured: true,
  },
  {
    id: "salmon-sweet-potato",
    slug: "salmon-sweet-potato",
    title: "Baked Salmon & Sweet Potato",
    summary:
      "Omega-3 rich salmon roasted alongside sweet potato wedges and asparagus on a single tray. Minimal cleanup, maximal nutrition.",
    emoji: "🐟",
    accent: "protein",
    mealTypes: ["dinner"],
    dietTags: ["high-protein", "gluten-free", "dairy-free", "mediterranean"],
    allergens: ["fish"],
    difficulty: "medium",
    prepMinutes: 10,
    cookMinutes: 25,
    servings: 2,
    ingredients: [
      { name: "Salmon fillets", quantity: "2", note: "about 300g total" },
      { name: "Sweet potato", quantity: "2", note: "cut into wedges" },
      { name: "Asparagus", quantity: "1 bunch", note: "trimmed" },
      { name: "Olive oil", quantity: "2 tbsp" },
      { name: "Lemon", quantity: "1", note: "sliced" },
      { name: "Garlic", quantity: "2 cloves", note: "minced" },
    ],
    steps: [
      {
        title: "Start the sweet potatoes",
        description:
          "Toss wedges with half the oil and roast at 210°C for 12 minutes — they need a head start.",
        durationMinutes: 12,
      },
      {
        title: "Add salmon and asparagus",
        description:
          "Push potatoes aside, add salmon and asparagus, drizzle with the rest of the oil, garlic, and lemon.",
      },
      {
        title: "Finish roasting",
        description:
          "Roast another 12–14 minutes until the salmon flakes easily and the potatoes are tender.",
        durationMinutes: 13,
      },
      {
        title: "Serve",
        description: "Squeeze a roasted lemon slice over each fillet and serve.",
      },
    ],
    tips: [
      "Salmon is done at 50–52°C internal for a silky center.",
      "Swap asparagus for green beans or broccolini depending on the season.",
    ],
    nutritionPerServing: {
      calories: 540,
      protein: 38,
      carbs: 40,
      fat: 25,
      fiber: 8,
      sugar: 10,
      sodium: 200,
    },
    featured: true,
  },
  {
    id: "chickpea-spinach-curry",
    slug: "chickpea-spinach-curry",
    title: "Chickpea & Spinach Curry",
    summary:
      "A cozy, fiber-packed coconut curry that simmers in twenty minutes. Plant-based comfort food that loves to be made ahead.",
    emoji: "🍛",
    accent: "fiber",
    mealTypes: ["dinner", "lunch"],
    dietTags: ["vegan", "gluten-free", "dairy-free"],
    allergens: [],
    difficulty: "easy",
    prepMinutes: 10,
    cookMinutes: 20,
    servings: 3,
    ingredients: [
      { name: "Canned chickpeas", quantity: "2 cups", note: "drained" },
      { name: "Baby spinach", quantity: "4 cups" },
      { name: "Light coconut milk", quantity: "1 can (400ml)" },
      { name: "Diced tomatoes", quantity: "1 can (400g)" },
      { name: "Onion", quantity: "1", note: "diced" },
      { name: "Garlic", quantity: "3 cloves", note: "minced" },
      { name: "Curry powder", quantity: "2 tbsp" },
      { name: "Olive oil", quantity: "1 tbsp" },
    ],
    steps: [
      {
        title: "Build the base",
        description:
          "Soften the onion in oil for 4 minutes, then add garlic and curry powder and cook until fragrant.",
        durationMinutes: 5,
      },
      {
        title: "Simmer",
        description:
          "Add tomatoes, coconut milk, and chickpeas. Simmer for 12 minutes to thicken and meld.",
        durationMinutes: 12,
      },
      {
        title: "Wilt the greens",
        description:
          "Stir in the spinach a handful at a time until just wilted. Season with salt to taste.",
        durationMinutes: 3,
      },
      {
        title: "Serve",
        description: "Spoon over rice or eat as is with warm flatbread.",
      },
    ],
    tips: [
      "Tastes even better the next day once the spices settle.",
      "A squeeze of lime at the end brightens the whole pot.",
    ],
    nutritionPerServing: {
      calories: 360,
      protein: 14,
      carbs: 44,
      fat: 15,
      fiber: 13,
      sugar: 9,
      sodium: 410,
    },
    featured: false,
  },
  {
    id: "turkey-lettuce-wraps",
    slug: "turkey-lettuce-wraps",
    title: "Asian Turkey Lettuce Wraps",
    summary:
      "Savory ginger-garlic turkey spooned into crisp lettuce cups. Light, high protein, and genuinely low carb without feeling like a diet.",
    emoji: "🥬",
    accent: "protein",
    mealTypes: ["lunch", "dinner"],
    dietTags: ["high-protein", "low-carb", "dairy-free"],
    allergens: ["soy"],
    difficulty: "easy",
    prepMinutes: 10,
    cookMinutes: 12,
    servings: 2,
    ingredients: [
      { name: "Ground turkey", quantity: "350g", note: "lean" },
      { name: "Butter lettuce", quantity: "1 head", note: "leaves separated" },
      { name: "Water chestnuts", quantity: "1/2 cup", note: "diced" },
      { name: "Low-sodium soy sauce", quantity: "2 tbsp" },
      { name: "Fresh ginger", quantity: "1 tbsp", note: "grated" },
      { name: "Garlic", quantity: "2 cloves", note: "minced" },
      { name: "Green onions", quantity: "3", note: "sliced" },
      { name: "Sesame oil", quantity: "1 tsp" },
    ],
    steps: [
      {
        title: "Brown the turkey",
        description:
          "Cook turkey in sesame oil over medium-high, breaking it up, until no longer pink.",
        durationMinutes: 6,
      },
      {
        title: "Add aromatics",
        description:
          "Stir in ginger, garlic, and water chestnuts and cook another 2 minutes.",
        durationMinutes: 2,
      },
      {
        title: "Glaze",
        description:
          "Pour in the soy sauce and toss to coat, then fold through most of the green onions.",
      },
      {
        title: "Wrap and eat",
        description:
          "Spoon into lettuce cups, top with remaining green onion, and eat with your hands.",
      },
    ],
    tips: [
      "Chicken or crumbled tofu work just as well as turkey.",
      "A drizzle of sriracha brings welcome heat.",
    ],
    nutritionPerServing: {
      calories: 330,
      protein: 40,
      carbs: 12,
      fat: 14,
      fiber: 3,
      sugar: 4,
      sodium: 620,
    },
    featured: false,
  },
  {
    id: "lentil-veggie-soup",
    slug: "lentil-veggie-soup",
    title: "Hearty Lentil & Vegetable Soup",
    summary:
      "A one-pot lentil soup loaded with carrots, celery, and tomato. Deeply satisfying, freezer-friendly, and under 300 calories a bowl.",
    emoji: "🍲",
    accent: "fiber",
    mealTypes: ["lunch", "dinner"],
    dietTags: ["vegan", "gluten-free", "dairy-free", "mediterranean"],
    allergens: [],
    difficulty: "easy",
    prepMinutes: 15,
    cookMinutes: 35,
    servings: 4,
    ingredients: [
      { name: "Dry green lentils", quantity: "1 cup", note: "rinsed" },
      { name: "Carrots", quantity: "2", note: "diced" },
      { name: "Celery", quantity: "2 stalks", note: "diced" },
      { name: "Onion", quantity: "1", note: "diced" },
      { name: "Diced tomatoes", quantity: "1 can (400g)" },
      { name: "Vegetable broth", quantity: "6 cups" },
      { name: "Garlic", quantity: "3 cloves", note: "minced" },
      { name: "Cumin", quantity: "1 tsp" },
      { name: "Olive oil", quantity: "1 tbsp" },
    ],
    steps: [
      {
        title: "Sweat the vegetables",
        description:
          "Cook onion, carrot, and celery in oil for 6 minutes until softened, then add garlic and cumin.",
        durationMinutes: 7,
      },
      {
        title: "Simmer the soup",
        description:
          "Add lentils, tomatoes, and broth. Bring to a boil, then simmer for 28 minutes until lentils are tender.",
        durationMinutes: 28,
      },
      {
        title: "Season and finish",
        description:
          "Season with salt and pepper. Mash a few lentils against the pot to thicken the broth.",
      },
      {
        title: "Serve",
        description: "Ladle into bowls with a drizzle of olive oil on top.",
      },
    ],
    tips: [
      "Freezes beautifully in single portions for up to 3 months.",
      "Stir in a handful of spinach at the end for extra greens.",
    ],
    nutritionPerServing: {
      calories: 290,
      protein: 16,
      carbs: 44,
      fat: 5,
      fiber: 15,
      sugar: 8,
      sodium: 480,
    },
    featured: false,
  },
  {
    id: "greek-yogurt-parfait",
    slug: "greek-yogurt-parfait",
    title: "Greek Yogurt & Berry Parfait",
    summary:
      "Thick Greek yogurt layered with berries, toasted nuts, and a whisper of honey. A high-protein snack that feels like dessert.",
    emoji: "🍓",
    accent: "protein",
    mealTypes: ["snack", "breakfast"],
    dietTags: ["vegetarian", "gluten-free", "high-protein"],
    allergens: ["dairy", "nuts"],
    difficulty: "easy",
    prepMinutes: 5,
    cookMinutes: 0,
    servings: 1,
    ingredients: [
      { name: "Plain Greek yogurt", quantity: "1 cup", note: "0–2% fat" },
      { name: "Mixed berries", quantity: "1/2 cup" },
      { name: "Chopped walnuts", quantity: "2 tbsp" },
      { name: "Honey", quantity: "1 tsp" },
      { name: "Cinnamon", quantity: "1 pinch" },
    ],
    steps: [
      {
        title: "Toast the nuts",
        description:
          "Toast the walnuts in a dry pan for 2 minutes until fragrant — it transforms them.",
        durationMinutes: 2,
      },
      {
        title: "Layer the parfait",
        description:
          "Spoon half the yogurt into a glass, add berries, then repeat with the rest.",
      },
      {
        title: "Finish",
        description:
          "Top with toasted walnuts, a drizzle of honey, and a pinch of cinnamon.",
      },
    ],
    tips: [
      "Choose Greek yogurt with at least 15g protein per cup.",
      "Swap honey for mashed berries to keep it lower in sugar.",
    ],
    nutritionPerServing: {
      calories: 300,
      protein: 24,
      carbs: 28,
      fat: 11,
      fiber: 4,
      sugar: 22,
      sodium: 80,
    },
    featured: false,
  },
  {
    id: "hummus-veggie-plate",
    slug: "hummus-veggie-plate",
    title: "Hummus & Crunchy Veggie Plate",
    summary:
      "Creamy hummus with a rainbow of crisp vegetables and whole-grain crackers. The snack that actually keeps you full till dinner.",
    emoji: "🫓",
    accent: "fiber",
    mealTypes: ["snack", "lunch"],
    dietTags: ["vegan", "dairy-free", "mediterranean"],
    allergens: ["soy"],
    difficulty: "easy",
    prepMinutes: 10,
    cookMinutes: 0,
    servings: 1,
    ingredients: [
      { name: "Hummus", quantity: "1/3 cup" },
      { name: "Carrot sticks", quantity: "1 cup" },
      { name: "Cucumber spears", quantity: "1 cup" },
      { name: "Bell pepper strips", quantity: "1 cup" },
      { name: "Cherry tomatoes", quantity: "1/2 cup" },
      { name: "Whole-grain crackers", quantity: "4" },
    ],
    steps: [
      {
        title: "Prep the vegetables",
        description:
          "Cut carrots, cucumber, and pepper into sticks and strips for easy dipping.",
      },
      {
        title: "Plate it",
        description:
          "Mound the hummus in the center and arrange the vegetables and crackers around it.",
      },
      {
        title: "Finish",
        description:
          "Drizzle the hummus with olive oil and a sprinkle of paprika for color.",
      },
    ],
    tips: [
      "Pre-cut veggies on Sunday so healthy snacking is the easy choice.",
      "Make it a meal by adding a hard-boiled egg or a handful of olives.",
    ],
    nutritionPerServing: {
      calories: 340,
      protein: 12,
      carbs: 42,
      fat: 15,
      fiber: 11,
      sugar: 12,
      sodium: 520,
    },
    featured: false,
  },
  {
    id: "tofu-veggie-stir-fry",
    slug: "tofu-veggie-stir-fry",
    title: "Crispy Tofu Veggie Stir-Fry",
    summary:
      "Golden pan-crisped tofu with snap peas, peppers, and a quick garlic-ginger sauce. A weeknight plant-protein dinner in 25 minutes.",
    emoji: "🥡",
    accent: "protein",
    mealTypes: ["dinner"],
    dietTags: ["vegan", "dairy-free", "high-protein"],
    allergens: ["soy"],
    difficulty: "medium",
    prepMinutes: 15,
    cookMinutes: 15,
    servings: 2,
    ingredients: [
      { name: "Firm tofu", quantity: "400g", note: "pressed, cubed" },
      { name: "Snap peas", quantity: "2 cups" },
      { name: "Bell pepper", quantity: "1", note: "sliced" },
      { name: "Cornstarch", quantity: "2 tbsp" },
      { name: "Low-sodium soy sauce", quantity: "3 tbsp" },
      { name: "Fresh ginger", quantity: "1 tbsp", note: "grated" },
      { name: "Garlic", quantity: "3 cloves", note: "minced" },
      { name: "Sesame oil", quantity: "1 tbsp" },
    ],
    steps: [
      {
        title: "Crisp the tofu",
        description:
          "Toss tofu with cornstarch and pan-fry in sesame oil until golden on all sides, then set aside.",
        durationMinutes: 8,
      },
      {
        title: "Stir-fry the vegetables",
        description:
          "In the same pan, stir-fry the pepper and snap peas over high heat for 3 minutes until crisp-tender.",
        durationMinutes: 3,
      },
      {
        title: "Add the sauce",
        description:
          "Add garlic and ginger for 30 seconds, then return the tofu and pour in the soy sauce to glaze.",
        durationMinutes: 2,
      },
      {
        title: "Serve",
        description:
          "Toss everything to coat and serve over rice or on its own.",
      },
    ],
    tips: [
      "Pressing the tofu for 15 minutes is the secret to a crisp crust.",
      "High heat and a roomy pan keep the vegetables snappy, not soggy.",
    ],
    nutritionPerServing: {
      calories: 380,
      protein: 26,
      carbs: 28,
      fat: 19,
      fiber: 6,
      sugar: 8,
      sodium: 720,
    },
    featured: false,
  },
  {
    id: "avocado-egg-toast",
    slug: "avocado-egg-toast",
    title: "Avocado Toast with Soft Egg",
    summary:
      "Whole-grain toast under smashed avocado, a jammy egg, and chili flakes. The brunch classic, balanced for an everyday breakfast.",
    emoji: "🥑",
    accent: "fat",
    mealTypes: ["breakfast"],
    dietTags: ["vegetarian", "dairy-free"],
    allergens: ["gluten", "eggs"],
    difficulty: "easy",
    prepMinutes: 5,
    cookMinutes: 8,
    servings: 1,
    ingredients: [
      { name: "Whole-grain bread", quantity: "2 slices" },
      { name: "Avocado", quantity: "1/2" },
      { name: "Large egg", quantity: "1" },
      { name: "Lemon juice", quantity: "1 tsp" },
      { name: "Chili flakes", quantity: "1 pinch" },
      { name: "Salt and pepper", quantity: "to taste" },
    ],
    steps: [
      {
        title: "Soft-boil the egg",
        description:
          "Lower the egg into boiling water for 7 minutes, then chill in ice water and peel.",
        durationMinutes: 7,
      },
      {
        title: "Toast and smash",
        description:
          "Toast the bread. Mash the avocado with lemon juice, salt, and pepper.",
      },
      {
        title: "Assemble",
        description:
          "Spread the avocado, halve the egg on top, and finish with chili flakes and cracked pepper.",
      },
    ],
    tips: [
      "Seven minutes gives a just-set, jammy yolk; go to 9 for fully firm.",
      "A few cherry tomatoes or microgreens add freshness and color.",
    ],
    nutritionPerServing: {
      calories: 360,
      protein: 16,
      carbs: 34,
      fat: 19,
      fiber: 10,
      sugar: 4,
      sodium: 380,
    },
    featured: false,
  },
];
