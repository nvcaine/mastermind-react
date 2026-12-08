# Issue #19: Tier Themes Plan

## Goal
Give each of the 4 tiers its own color theme (green, blue, orange, red) reflected in both the Levels screen accordion headings and the Play screen interface, and clean up the Levels screen spec labels.

## Proposed Changes

1. **Define Tier Themes (`src/constants/GameLevels.ts`)**
   - Add a `TierTheme` interface (e.g., `color`, `bg`, `border`) and attach a `theme` (green `#10B981`, blue `#38BDF8`, orange `#F59E0B`, red `#EF4444`) to each entry in `GameTiers`.
   - Update `getTierInfo` (or export a helper) to return the tier's `title` (or second label, e.g. `Novice`, `Apprentice`, `Master`, `Grandmaster`) and `theme`.

2. **Levels Screen Updates**
   - **`src/components/LevelSpecs.tsx`**:
     - Remove the `Code Pegs` and `Color Pool` labels, keeping just the numeric counts (e.g., `{props.colorsLength}` and `{props.availableColors} Colors` — or `{props.colorsLength} Pegs` / `{props.availableColors} Colors`? Issue says: "remove the `Code Pegs` and `Color Pool` labels" and "replace the label `Pool` with `Colors`", so `{props.colorsLength}` and `{props.availableColors} Colors`).
   - **`src/components/TierAccordion.tsx`**:
     - Use `tier.theme` for the accordion heading's icon badge, border/background accents, and progress badge so each tier heading matches the green → blue → orange → red progression.

3. **Play Screen Updates**
   - **`src/components/LevelHeading.tsx`**:
     - Apply the current tier's `theme` to the level badge (icon color, text/border/background tint).
     - Append the second label from the tier title (e.g., `TIER 1 • LEVEL 1 • NOVICE`) to the level title.
   - **`src/components/screens/PlayScreen.tsx`**:
     - Pass or apply the tier's `theme` to the Play screen's main interface accents (e.g., `LevelHeading`, `ColorMenu` / `SetList` accent borders or highlights where appropriate).

## Verification
- Run `npx tsc --noEmit` to verify there are no TypeScript errors.
- Commit and push changes to `task/19/tier-themes`.
