"use client";

import { usePreferencesStore } from "@/lib/store/usePreferencesStore";
import { useNutritionTargets } from "@/hooks/useNutritionTargets";
import {
  ACTIVITY_LEVELS,
  ACTIVITY_LEVEL_META,
  WEIGHT_GOALS,
  GOAL_META,
  SEXES,
  SEX_META,
} from "@/lib/constants/profile";
import { DIET_TAGS, DIET_TAG_META, ALLERGENS, ALLERGEN_META } from "@/lib/constants/taxonomy";
import type {
  ActivityLevel,
  BiologicalSex,
  UnitSystem,
  UserProfile,
  WeightGoal,
} from "@/types/preferences";
import type { Allergen, DietTag } from "@/types/recipe";
import type { NutritionTargets } from "@/types/nutrition";

// --- unit conversion constants ---
const CM_PER_INCH = 2.54;
const KG_PER_LB = 0.453592;

// --- metric stepper config ---
const HEIGHT_METRIC_STEP = 1;
const HEIGHT_METRIC_MIN = 100;
const HEIGHT_METRIC_MAX = 250;

const WEIGHT_METRIC_STEP = 1;
const WEIGHT_METRIC_MIN = 30;
const WEIGHT_METRIC_MAX = 300;

// --- imperial stepper config ---
const HEIGHT_IMPERIAL_STEP = 1;
const HEIGHT_IMPERIAL_MIN = 39;
const HEIGHT_IMPERIAL_MAX = 98;

const WEIGHT_IMPERIAL_STEP = 1;
const WEIGHT_IMPERIAL_MIN = 66;
const WEIGHT_IMPERIAL_MAX = 661;

// --- age stepper config ---
const AGE_STEP = 1;
const AGE_MIN = 16;
const AGE_MAX = 100;

// --- custom calorie stepper config ---
const CUSTOM_CALORIE_STEP = 50;
const CUSTOM_CALORIE_MIN = 1200;
const CUSTOM_CALORIE_MAX = 5000;

/** One option in an activity-level selector. */
export interface ActivityOption {
  value: ActivityLevel;
  label: string;
  description: string;
}

/** One option in a weight-goal selector. */
export interface GoalOption {
  value: WeightGoal;
  label: string;
  description: string;
}

/** One option in a typed selector (diet tag, allergen, or other string union). */
export interface SelectOption<T extends string> {
  value: T;
  label: string;
}

/** One option in a sex selector. */
export interface SexOption {
  value: BiologicalSex;
  label: string;
}

/**
 * All data and handlers needed by the Profile / Goals page.
 * All logic lives here; the page and components are purely presentational.
 */
export interface ProfileFormData {
  // --- profile state ---
  profile: UserProfile;
  targets: NutritionTargets;

  // --- display helpers ---
  /** Height value in the current unit system (rounded integer). */
  displayHeight: number;
  /** Weight value in the current unit system (rounded integer). */
  displayWeight: number;
  heightUnitLabel: "cm" | "in";
  weightUnitLabel: "kg" | "lb";
  heightStep: number;
  heightMin: number;
  heightMax: number;
  weightStep: number;
  weightMin: number;
  weightMax: number;
  ageStep: number;
  ageMin: number;
  ageMax: number;

  // --- custom calorie config ---
  hasCustomCalories: boolean;
  customCalorieStep: number;
  customCalorieMin: number;
  customCalorieMax: number;

  // --- option lists ---
  activityOptions: ActivityOption[];
  goalOptions: GoalOption[];
  sexOptions: SexOption[];
  dietTagOptions: SelectOption<DietTag>[];
  allergenOptions: SelectOption<Allergen>[];

  // --- field handlers ---
  setName: (name: string) => void;
  setSex: (sex: BiologicalSex) => void;
  setAge: (age: number) => void;
  /** Receives the value in the current unit (cm or in), converts to metric. */
  setHeight: (displayValue: number) => void;
  /** Receives the value in the current unit (kg or lb), converts to metric. */
  setWeight: (displayValue: number) => void;
  setActivityLevel: (level: ActivityLevel) => void;
  setGoal: (goal: WeightGoal) => void;
  setUnitSystem: (system: UnitSystem) => void;
  toggleDietPreference: (tag: DietTag) => void;
  toggleAllergen: (allergen: Allergen) => void;
  resetProfile: () => void;

  // --- calorie target handlers ---
  toggleCustomCalories: (on: boolean) => void;
  setCustomCalories: (calories: number) => void;
}

/**
 * Centralises all state and logic for the Profile / Goals page. Reads the
 * persisted preferences store and the live nutrition targets; exposes typed
 * field handlers that convert units before writing back to the store.
 */
export function useProfileForm(): ProfileFormData {
  const profile = usePreferencesStore((s) => s.profile);
  const updateProfile = usePreferencesStore((s) => s.updateProfile);
  const toggleDietPreference = usePreferencesStore((s) => s.toggleDietPreference);
  const toggleAllergen = usePreferencesStore((s) => s.toggleAllergen);
  const resetProfile = usePreferencesStore((s) => s.resetProfile);

  const targets = useNutritionTargets();

  const isImperial = profile.unitSystem === "imperial";

  // --- display values (store is always metric) ---
  const displayHeight = isImperial
    ? Math.round(profile.heightCm / CM_PER_INCH)
    : Math.round(profile.heightCm);

  const displayWeight = isImperial
    ? Math.round(profile.weightKg / KG_PER_LB)
    : Math.round(profile.weightKg);

  // --- field handlers ---
  const setName = (name: string) => updateProfile({ name });
  const setSex = (sex: BiologicalSex) => updateProfile({ sex });
  const setAge = (age: number) => updateProfile({ age });

  const setHeight = (displayValue: number) => {
    const heightCm = isImperial
      ? Math.round(displayValue * CM_PER_INCH)
      : displayValue;
    updateProfile({ heightCm });
  };

  const setWeight = (displayValue: number) => {
    const weightKg = isImperial
      ? Math.round(displayValue * KG_PER_LB * 10) / 10
      : displayValue;
    updateProfile({ weightKg });
  };

  const setActivityLevel = (activityLevel: ActivityLevel) =>
    updateProfile({ activityLevel });

  const setGoal = (goal: WeightGoal) => updateProfile({ goal });

  const setUnitSystem = (unitSystem: UnitSystem) =>
    updateProfile({ unitSystem });

  // --- custom calorie handlers ---
  const hasCustomCalories = profile.customCalorieTarget !== undefined;

  const toggleCustomCalories = (on: boolean) =>
    updateProfile({
      customCalorieTarget: on ? targets.calories : undefined,
    });

  const setCustomCalories = (calories: number) =>
    updateProfile({ customCalorieTarget: calories });

  // --- option lists (derived from constants, stable shape) ---
  const activityOptions: ActivityOption[] = ACTIVITY_LEVELS.map((level) => ({
    value: level,
    label: ACTIVITY_LEVEL_META[level].label,
    description: ACTIVITY_LEVEL_META[level].description,
  }));

  const goalOptions: GoalOption[] = WEIGHT_GOALS.map((goal) => ({
    value: goal,
    label: GOAL_META[goal].label,
    description: GOAL_META[goal].description,
  }));

  const sexOptions: SexOption[] = SEXES.map((sex) => ({
    value: sex,
    label: SEX_META[sex].label,
  }));

  const dietTagOptions: SelectOption<DietTag>[] = DIET_TAGS.map((tag) => ({
    value: tag,
    label: DIET_TAG_META[tag].label,
  }));

  const allergenOptions: SelectOption<Allergen>[] = ALLERGENS.map((allergen) => ({
    value: allergen,
    label: ALLERGEN_META[allergen].label,
  }));

  return {
    profile,
    targets,
    displayHeight,
    displayWeight,
    heightUnitLabel: isImperial ? "in" : "cm",
    weightUnitLabel: isImperial ? "lb" : "kg",
    heightStep: isImperial ? HEIGHT_IMPERIAL_STEP : HEIGHT_METRIC_STEP,
    heightMin: isImperial ? HEIGHT_IMPERIAL_MIN : HEIGHT_METRIC_MIN,
    heightMax: isImperial ? HEIGHT_IMPERIAL_MAX : HEIGHT_METRIC_MAX,
    weightStep: isImperial ? WEIGHT_IMPERIAL_STEP : WEIGHT_METRIC_STEP,
    weightMin: isImperial ? WEIGHT_IMPERIAL_MIN : WEIGHT_METRIC_MIN,
    weightMax: isImperial ? WEIGHT_IMPERIAL_MAX : WEIGHT_METRIC_MAX,
    ageStep: AGE_STEP,
    ageMin: AGE_MIN,
    ageMax: AGE_MAX,
    hasCustomCalories,
    customCalorieStep: CUSTOM_CALORIE_STEP,
    customCalorieMin: CUSTOM_CALORIE_MIN,
    customCalorieMax: CUSTOM_CALORIE_MAX,
    activityOptions,
    goalOptions,
    sexOptions,
    dietTagOptions,
    allergenOptions,
    setName,
    setSex,
    setAge,
    setHeight,
    setWeight,
    setActivityLevel,
    setGoal,
    setUnitSystem,
    toggleDietPreference,
    toggleAllergen,
    resetProfile,
    toggleCustomCalories,
    setCustomCalories,
  };
}
