# Floating Navigator

`FloatingNavigator` displays a floating button at the bottom right of its parent. Tapping it opens a fading modal with a dark backdrop and a vertical list of destinations. The active destination is highlighted with larger white text and a square marker. Long lists can scroll within the available safe area.

Selecting an item closes the menu and calls `onSelect` with its key. Tap the backdrop or the button again to close the menu without selecting an item. The component manages its open state internally; the parent controls the active destination.

## Usage

```tsx
import { useState } from 'react';
import { View } from 'react-native';
import { FloatingNavigator } from './components/FloatingNavigator';

const items = [
  { key: 'home', label: 'Home' },
  { key: 'explore', label: 'Explore' },
  { key: 'settings', label: 'Settings' },
];

export const ExampleScreen = () => {
  const [activeKey, setActiveKey] = useState('home');

  return (
    <View className="flex-1">
      {/* Render your content for activeKey here. */}
      <FloatingNavigator
        items={items}
        activeKey={activeKey}
        onSelect={setActiveKey}
      />
    </View>
  );
};
```

Place the navigator beside your screen content in a full-height container, within a `SafeAreaProvider`. To use it with a router, provide route paths as item keys, pass the current path as `activeKey`, and navigate in `onSelect`.

## Structure and customization

- `components/FloatingNavigator.tsx` exports `FloatingNavigatorItem` and `FloatingNavigator`. It owns the open/closed state, modal, backdrop dismissal, safe-area placement, selection callback, and private `FloatingButton`.
- The `items` and `activeKey` props are supplied by the parent. The navigator does not own the selected route; `onSelect` reports the chosen key so the parent can update state or navigate.
- Customize the closed button position (`right-7 bottom-5`), open menu position, backdrop color, and selected/unselected label styles in `FloatingNavigator.tsx`.
- `FloatingNavigatorScreen.tsx` wires the component to Expo Router for the preview. The `child-screens/` files are temporary preview destinations, not dependencies of the reusable navigator.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `readonly FloatingNavigatorItem[]` | Required | Destinations to display. Each item has a unique `key: string` and a `label: string`. |
| `activeKey` | `string` | Required | Key of the active destination. The matching item receives highlighted text and a square marker. |
| `onSelect` | `(key: string) => void` | Required | Called with the selected item's key after requesting that the menu close. Use it to update the active destination or navigate. |

## Dependencies

- React `19.2.3` for the internal open state.
- React Native `0.86.3` for the modal, pressable controls, layout, and scrollable menu.
- NativeWind `4.2.7` for utility-class styling.
- Lucide React Native `1.84.0` for the floating button's `Columns3` icon.
- React Native Safe Area Context `5.7.0` for menu positioning within the safe area; requires a `SafeAreaProvider` ancestor.
- Expo Status Bar `57.0.1` for the dark status-bar style while the menu is open.
- Shared `AppText` component for menu labels (project component; no package version).
