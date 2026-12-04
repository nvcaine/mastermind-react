# Implementation Plan — Issue #17: Interface updates

> [!NOTE]
> **Branch:** `task/17/interface-updates`  
> **Merge target:** `develop`  
> **Issue:** [nvcaine/mastermind-react#17](https://github.com/nvcaine/mastermind-react/issues/17)

---

## 1. Overview & Requirements

1. Remove the `Overall` and `Pegs` badges from the top right.
2. Centralise the `Tier / Level` badge.
3. Remove the `Clues` section in the play screen.
4. Remove `Select peg color` label.
5. Move the `Undo` button on the right of the current combination.
6. Remove the `Undo` text but keep the icon.
7. Allow the user to select one available colour only once; when a colour is selected the peg should be disabled, and when the selection is undone the peg should be enabled again.

---

## 2. Proposed Changes

- **`src/components/LevelHeading.tsx`**: Remove `chipsContainer` (`Overall #...`, `... Pegs`), center `topRow` (`justifyContent: 'center'`), and remove `legendRow` (`Clues`).
- **`src/components/ColorMenu.tsx`**: Remove `SELECT PEG COLOR` label and `dockHeader` (moving `Undo` out), and track `selectedColors` to disable already-selected pegs in `<ColorList />`.
- **`src/components/ColorSet.tsx`**: Render the icon-only `Undo` button on the right of the active combination row (`cluesContainer` when `hideLabels` is `true`).
- **`src/components/SetList.tsx`**: Pass `onUndo` to the active `<ColorSet />` row.
- **`src/components/ColorList.tsx` & `src/components/ColorButton.tsx`**: Support `disabledColors?: string[]` and visual disabled state on pegs.

---

## 3. Verification & PR

- Run `npx tsc --noEmit` and `npx expo lint`
- Commit each item individually on `task/17/interface-updates`
- Push and open a PR targeting `develop` via `gh pr create`
