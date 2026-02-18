# Task: Theme 2 Hero Adjustment and Physics Configuration

## Problem
- The user reported that "theme2 hero falls down out of screen after jump".
- This was caused by the hardcoded physics body size (100x120) and offset (20x40) being designed for the larger Theme 1 hero (139x201).
- Theme 2 hero is smaller (115x140). The large body offset (40) plus the body height (120) meant the physics body extended significantly below the sprite, or was misaligned with the visual feet position, causing landing issues or visual disconnection.

## Solution
- **Dynamic Physics Configuration**: Updated `themeLayoutConfig` to include physics body properties: `bodyW`, `bodyH`, `bodyOffX`, `bodyOffY`.
- **Theme 2 Calibration**:
  - Adjusted Theme 2 to use a smaller body and tighter offsets.
  - New Config: `bodyW: 70, bodyH: 100, bodyOffX: 22, bodyOffY: 20`
  - Also adjusted `heroYOffset` to `70` for Theme 2.
- **Game Logic Update**: Updated `GameScene` to read these values dynamically when creating the hero.

This ensures each hero, regardless of sprite size, has a physics body that accurately represents its visual dimensions.
