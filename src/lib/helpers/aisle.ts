import type { Aisle } from "@/types/shopping";

/** A single aisle-to-keywords mapping entry used in the heuristic table. */
interface AisleKeywordEntry {
  aisle: Aisle;
  keywords: string[];
}

/**
 * Keyword heuristic table ordered from most-specific to most-general.
 * The first entry whose keywords match the ingredient name wins.
 */
const AISLE_KEYWORD_TABLE: AisleKeywordEntry[] = [
  {
    aisle: "frozen",
    keywords: ["frozen"],
  },
  {
    aisle: "produce",
    keywords: [
      "spinach",
      "tomato",
      "pepper",
      "cucumber",
      "broccoli",
      "lettuce",
      "carrot",
      "banana",
      "berries",
      "berry",
      "avocado",
      "onion",
      "garlic",
      "lemon",
      "lime",
      "asparagus",
      "kale",
      "herb",
      "basil",
      "parsley",
      "cilantro",
      "thyme",
      "rosemary",
      "mint",
      "dill",
      "chive",
      "zucchini",
      "mushroom",
      "sweet potato",
      "potato",
      "celery",
      "apple",
      "pear",
      "grape",
      "mango",
      "pineapple",
      "orange",
      "ginger",
      "arugula",
      "endive",
      "radish",
      "beet",
      "leek",
      "scallion",
      "shallot",
      "fennel",
      "bok choy",
      "cabbage",
      "cauliflower",
      "green bean",
      "peas",
    ],
  },
  {
    aisle: "protein",
    keywords: [
      "chicken",
      "salmon",
      "turkey",
      "egg",
      "tofu",
      "shrimp",
      "beef",
      "pork",
      "tuna",
      "cod",
      "tilapia",
      "lamb",
      "duck",
      "tempeh",
      "seitan",
      "crab",
      "lobster",
      "scallop",
      "anchovy",
      "sardine",
    ],
  },
  {
    aisle: "dairy",
    keywords: [
      "yogurt",
      "milk",
      "cheese",
      "feta",
      "butter",
      "cream",
      "mozzarella",
      "parmesan",
      "cheddar",
      "ricotta",
      "brie",
      "gouda",
      "ghee",
      "kefir",
    ],
  },
  {
    aisle: "grains",
    keywords: [
      "oats",
      "rice",
      "quinoa",
      "bread",
      "pasta",
      "flour",
      "noodle",
      "couscous",
      "barley",
      "farro",
      "bulgur",
      "tortilla",
      "cracker",
      "granola",
      "cereal",
      "cornmeal",
      "polenta",
      "wrap",
      "pita",
    ],
  },
  {
    aisle: "pantry",
    keywords: [
      "oil",
      "soy sauce",
      "honey",
      "syrup",
      "spice",
      "paprika",
      "cumin",
      "curry",
      "broth",
      "chickpea",
      "beans",
      "lentil",
      "hummus",
      "olives",
      "chia",
      "nut",
      "seed",
      "vinegar",
      "salt",
      "pepper",
      "sugar",
      "baking",
      "coconut milk",
      "tahini",
      "miso",
      "tomato paste",
      "tomato sauce",
      "canned",
      "dried",
      "stock",
      "mustard",
      "ketchup",
      "mayo",
      "mayonnaise",
      "sauce",
      "dressing",
      "jam",
      "peanut butter",
      "almond butter",
      "nutritional yeast",
      "cocoa",
      "chocolate",
      "vanilla",
      "cinnamon",
      "turmeric",
      "oregano",
      "chili",
      "sriracha",
      "hot sauce",
      "worcestershire",
    ],
  },
];

/**
 * Infer the most likely supermarket aisle for an ingredient by matching
 * keywords against its name. Matching is case-insensitive and stops at the
 * first hit. Returns `'other'` when no keyword matches.
 *
 * @param ingredientName - The raw ingredient name from a recipe.
 * @returns The best-matching `Aisle`, or `'other'` as a fallback.
 */
export function inferAisle(ingredientName: string): Aisle {
  const lower = ingredientName.toLowerCase().trim();

  for (const entry of AISLE_KEYWORD_TABLE) {
    for (const keyword of entry.keywords) {
      if (lower.includes(keyword)) {
        return entry.aisle;
      }
    }
  }

  return "other";
}
