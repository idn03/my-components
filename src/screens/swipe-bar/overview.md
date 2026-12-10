# Swipe Bar

`SwipeBar` is a horizontal slider for confirming an action with a deliberate swipe. Drag the white thumb to the right; releasing it after it passes 78% of the available travel completes the action. A successful bar stays in its completed state and shows `Unlocked` with the completion icon.

Change `resetKey` to move the thumb back to its starting position and enable another swipe. The bar also resets when its measured width changes. When disabled, it dims and ignores swipe gestures.

## Usage

```tsx
import { useState } from 'react';
import { Lock, LockOpen } from 'lucide-react-native/icons';
import { SwipeBar } from './components/SwipeBar';

export const Example = () => {
  const [resetKey, setResetKey] = useState(0);

  return (
    <SwipeBar
      label="Slide to unlock"
      startIcon={Lock}
      completeIcon={LockOpen}
      resetKey={resetKey}
      onComplete={() => openHomeScreen()}
    />
  );
};
```

Use a Lucide icon component or a custom React element for either thumb icon. If a custom completion icon is omitted, the bar shows a check mark after completion.

## Structure and customization

- `components/SwipeBar.tsx` contains the reusable bar, its props, gesture handling, measured width, completion state, and spring animation. The `THUMB` constant controls thumb size; the travel inset is `16` points and completion is triggered after 78% of travel.
- The `useEffect` resets the offset and completion state when `resetKey` changes or the track width is measured again. After successful completion, the thumb stays at the end until a reset.
- Edit the track and thumb NativeWind classes in `SwipeBar.tsx` to change color, height, radius, label style, or disabled appearance. Keep custom visual styles on the component rather than the preview.
- `components/SwipeBarPreview.tsx` demonstrates the lock icons and increments `resetKey` from its Try again action. `SwipeBarScreen.tsx` contains the showcase documentation and example code.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | `'Slide to unlock'` | Instruction displayed in the track and used as the accessibility label. |
| `onComplete` | `() => void` | Required | Called once when the thumb passes 78% of its travel. |
| `resetKey` | `string \| number` | `undefined` | Change this value to reset the thumb and completed state. |
| `disabled` | `boolean` | `false` | Dims the bar and prevents dragging while true. |
| `startIcon` | `LucideIcon \| ReactElement` | Arrow right | Optional icon shown in the thumb before completion. |
| `completeIcon` | `LucideIcon \| ReactElement` | Check | Optional icon shown in the thumb after completion. |

## Dependencies

- React `19.2.3` for component state and effects.
- React Native `0.86.3` for layout and measurement.
- React Native Gesture Handler `2.32.0` for swipe gestures.
- React Native Reanimated `4.5.1` for thumb movement and spring reset.
- Lucide React Native `1.84.0` for the default and optional icons.
- Shared `AppText` component for the track label (project component; no package version).
