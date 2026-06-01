import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Allergen, DietTag } from "@/types/recipe";
import type { UserProfile } from "@/types/preferences";
import { DEFAULT_PROFILE } from "@/lib/constants/profile";

interface PreferencesState {
  profile: UserProfile;
  /** Merge a partial update into the profile. */
  updateProfile: (patch: Partial<UserProfile>) => void;
  /** Toggle a diet preference on or off. */
  toggleDietPreference: (tag: DietTag) => void;
  /** Toggle an allergen exclusion on or off. */
  toggleAllergen: (allergen: Allergen) => void;
  /** Restore the default profile. */
  resetProfile: () => void;
}

const PERSIST_KEY = "verdure-preferences";

const toggleInList = <T,>(list: T[], value: T): T[] =>
  list.includes(value)
    ? list.filter((item) => item !== value)
    : [...list, value];

/**
 * Persisted store for the user's profile and dietary preferences — the inputs
 * that drive computed targets and personalised recipe matching.
 */
export const usePreferencesStore = create<PreferencesState>()(
  persist(
    (set) => ({
      profile: DEFAULT_PROFILE,
      updateProfile: (patch) =>
        set((state) => ({ profile: { ...state.profile, ...patch } })),
      toggleDietPreference: (tag) =>
        set((state) => ({
          profile: {
            ...state.profile,
            dietPreferences: toggleInList(state.profile.dietPreferences, tag),
          },
        })),
      toggleAllergen: (allergen) =>
        set((state) => ({
          profile: {
            ...state.profile,
            allergens: toggleInList(state.profile.allergens, allergen),
          },
        })),
      resetProfile: () => set({ profile: DEFAULT_PROFILE }),
    }),
    { name: PERSIST_KEY },
  ),
);
