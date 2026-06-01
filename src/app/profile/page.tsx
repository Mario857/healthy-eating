"use client";

import { RotateCcw } from "lucide-react";
import { useProfileForm } from "@/hooks/useProfileForm";
import { ProfileSection } from "@/components/profile/ProfileSection";
import { PersonalDetailsFields } from "@/components/profile/PersonalDetailsFields";
import { ActivityGoalFields } from "@/components/profile/ActivityGoalFields";
import { PreferencePicker } from "@/components/profile/PreferencePicker";
import { CalorieTargetField } from "@/components/profile/CalorieTargetField";
import { TargetsPreview } from "@/components/profile/TargetsPreview";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Button } from "@/components/shared/Button";
import { Card } from "@/components/shared/Card";
import { mergeClassNames } from "@/lib/helpers/mergeClassNames";

/**
 * Profile & Goals page — lets users personalise their profile and see their
 * computed nutrition targets update live. All logic is in `useProfileForm`.
 */
export default function ProfilePage() {
  const {
    profile,
    targets,
    displayHeight,
    displayWeight,
    heightUnitLabel,
    weightUnitLabel,
    heightStep,
    heightMin,
    heightMax,
    weightStep,
    weightMin,
    weightMax,
    ageStep,
    ageMin,
    ageMax,
    hasCustomCalories,
    customCalorieStep,
    customCalorieMin,
    customCalorieMax,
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
  } = useProfileForm();

  const resetAction = (
    <Button
      variant="ghost"
      size="sm"
      leftIcon={RotateCcw}
      onClick={resetProfile}
      aria-label="Reset profile to defaults"
    >
      Reset
    </Button>
  );

  const mainColumn = (
    <div className="space-y-5">
      {/* Personal details */}
      <ProfileSection
        title="Personal details"
        description="Used to compute your BMR and set measurement units."
      >
        <PersonalDetailsFields
          name={profile.name}
          onNameChange={setName}
          sex={profile.sex}
          onSexChange={setSex}
          age={profile.age}
          onAgeChange={setAge}
          ageStep={ageStep}
          ageMin={ageMin}
          ageMax={ageMax}
          displayHeight={displayHeight}
          onHeightChange={setHeight}
          heightUnitLabel={heightUnitLabel}
          heightStep={heightStep}
          heightMin={heightMin}
          heightMax={heightMax}
          displayWeight={displayWeight}
          onWeightChange={setWeight}
          weightUnitLabel={weightUnitLabel}
          weightStep={weightStep}
          weightMin={weightMin}
          weightMax={weightMax}
          unitSystem={profile.unitSystem}
          onUnitSystemChange={setUnitSystem}
          sexOptions={sexOptions}
        />
      </ProfileSection>

      {/* Activity & goal */}
      <ProfileSection
        title="Activity & goal"
        description="How active you are and what you're working towards."
      >
        <ActivityGoalFields
          activityLevel={profile.activityLevel}
          onActivityChange={setActivityLevel}
          goal={profile.goal}
          onGoalChange={setGoal}
          activityOptions={activityOptions}
          goalOptions={goalOptions}
        />
      </ProfileSection>

      {/* Diet preferences */}
      <ProfileSection
        title="Diet preferences"
        description="Recipes will be matched and filtered to your style."
      >
        <PreferencePicker
          options={dietTagOptions}
          selected={profile.dietPreferences}
          onToggle={toggleDietPreference}
          ariaLabel="Diet preferences"
        />
      </ProfileSection>

      {/* Allergens */}
      <ProfileSection
        title="Allergens"
        description="Recipes containing these ingredients will be flagged."
      >
        <PreferencePicker
          options={allergenOptions}
          selected={profile.allergens}
          onToggle={toggleAllergen}
          ariaLabel="Allergen exclusions"
        />
      </ProfileSection>

      {/* Calorie target */}
      <ProfileSection
        title="Calorie target"
        description="Override the auto-calculated target if you prefer a specific number."
      >
        <CalorieTargetField
          hasCustomCalories={hasCustomCalories}
          onToggleCustom={toggleCustomCalories}
          customValue={profile.customCalorieTarget}
          onCustomChange={setCustomCalories}
          computedCalories={targets.calories}
          customCalorieStep={customCalorieStep}
          customCalorieMin={customCalorieMin}
          customCalorieMax={customCalorieMax}
        />
      </ProfileSection>
    </div>
  );

  const previewColumn = (
    <div className="lg:sticky lg:top-6">
      <Card variant="elevated" padding="lg">
        <TargetsPreview targets={targets} />
      </Card>
    </div>
  );

  return (
    <div
      className={mergeClassNames(
        "mx-auto w-full max-w-5xl",
        "px-4 py-8 sm:px-6 lg:px-8",
      )}
    >
      <SectionHeading
        title="Your Profile"
        description="These details personalise your daily targets and recipe matches."
        action={resetAction}
        className="mb-8"
      />

      <div
        className={mergeClassNames(
          "grid grid-cols-1 gap-6",
          "lg:grid-cols-3",
        )}
      >
        <div className="lg:col-span-2">{mainColumn}</div>
        {previewColumn}
      </div>
    </div>
  );
}
