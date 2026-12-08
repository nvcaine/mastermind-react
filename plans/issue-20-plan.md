# Issue #20: Code Refactoring Plan

## Summary
Completed all `TODO` items across `ColorMenu.tsx`, `GuideScreen.tsx`, `LevelsScreen.tsx`, and `PlayScreen.tsx`.

## Explanations

### 1. Why `ColorMenu.tsx` has `useEffect(() => { setSelectedColors([]); }, [availableColors, colorsLength])`
This hook resets `selectedColors` whenever `availableColors` or `colorsLength` changes (for example, when switching between levels). Because `ColorMenu` remains mounted across level changes, `selectedColors` would otherwise retain disabled color pegs from the previous level if `RESET_SETS` was not emitted for that prop transition.

### 2. Why `PlayScreen.tsx` initializes `eventEmitter` using `useState`
Using `useState<NativeEventEmitter>(() => new NativeEventEmitter())` with a lazy initializer ensures the `NativeEventEmitter` instance is created **once** on initial mount and preserves the exact same object reference across all subsequent re-renders. If `new NativeEventEmitter()` were called directly in the component body, a new emitter instance would be created on every render, breaking event subscriptions in child components (`ColorMenu`, `SetList`).
