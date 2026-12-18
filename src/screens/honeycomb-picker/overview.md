# Honeycomb Picker

`HoneycombPicker` displays circular items in a watch-inspired honeycomb grid. Drag in any direction and release to center and select the nearest enabled item, or tap an icon to select it directly. The selected item's label appears below the grid. Selection does not automatically open a screen or trigger another action.

Items shrink with their distance from the selected item, with nearby items larger than distant ones. The selected bubble is 8 points larger than `itemSize` (72 by default) and uses `shadow-sm`. Disabled items have dashed borders and cannot be selected. Selection colors, border width (2 to 4 points), diameter, and distance-based scale transition over 250 ms. Reduced motion applies selection styling and scale immediately; labeled bubbles support screen-reader activation.

## Usage

```tsx
import { useState } from 'react';
import { View } from 'react-native';
import { Heart, Music, Sun } from 'lucide-react-native';
import { HoneycombPicker } from './components/HoneycombPicker';

const items = [
  { id: 'music', label: 'Music', Icon: Music },
  { id: 'health', label: 'Health', Icon: Heart },
  { id: 'weather', label: 'Weather', Icon: Sun },
];

export const Example = () => {
  const [selectedId, setSelectedId] = useState('music');
  return (
    <HoneycombPicker
      inverted
      items={items}
      selectedId={selectedId}
      onSelect={item => setSelectedId(item.id)}
      renderItem={({ item, isSelected }) => (
        <View className={`h-full w-full items-center justify-center ${isSelected ? 'bg-black' : 'bg-white'}`}>
          <item.Icon color={isSelected ? 'white' : 'black'} size={28} />
        </View>
      )}
      itemSize={64}
      gap={12}
      style={{ height: 360 }}
    />
  );
};
```

Each `HoneycombBubble` contains an icon supplied through `renderItem`. The preview uses Lucide icons to simulate app icons; replace them or customize their appearance to suit your project. Keep this content decorative: the bubble handles selection and accessibility. Both selected and unselected render variants stay mounted for the crossfade, so keep renderItem free of side effects and avoid nested controls. Use an opaque background for each variant when changing icon colors.

Omit `selectedId` for internal selection. Invalid or disabled IDs fall back to the first enabled item without calling `onSelect`. The callback runs only for user selection changes, not on mount or external updates. Use unique IDs and moderate lists: every item is mounted, without virtualization.

## Structure and customization

- [HoneycombPicker.tsx](components/HoneycombPicker.tsx) manages selection, viewport measurement, empty states, and the selected label.
- [HoneycombBubbleContent.tsx](components/HoneycombBubbleContent.tsx) crossfades the selected visual over the unselected visual, resuming from the current opacity when selection changes quickly.
- [HoneycombBubble.tsx](components/HoneycombBubble.tsx) renders each accessible bubble with distance-based scaling, selection styling, and clipped icon content. Keep `shadow-none` on unselected items so NativeWind initializes its variable provider before switching to `shadow-sm`.
- [use-honeycomb-gesture.ts](hooks/use-honeycomb-gesture.ts) handles dragging, bounds, snapping, cancellation, and tap hit areas.
- [honeycomb-geometry.ts](helpers/honeycomb-geometry.ts) contains pure layout, nearest-item, scale, and diameter calculations.
- [honeycomb-types.ts](helpers/honeycomb-types.ts) defines the generic item and component props.
- [HoneycombPickerPreview.tsx](components/HoneycombPickerPreview.tsx) shows 20 items with a white grid, black icons and borders, and a black selected item with a white icon. It has no auxiliary buttons or instruction text.
- [HoneycombPickerScreen.tsx](HoneycombPickerScreen.tsx) integrates the preview and shared documentation layout; [honeycomb-picker-docs.ts](honeycomb-picker-docs.ts) supplies usage examples and prop descriptions.

Inside a scrolling screen, wrap a React Native `ScrollView` in a `GestureDetector` with a stable `Gesture.Native()` instance and pass that same instance as `scrollGesture`. This gives picker drags priority over page scrolling. Do not wrap an already gesture-enabled Gesture Handler `ScrollView` with another Native gesture.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `readonly T[]` | Required | Items with unique `id`, `label`, and optional `disabled`; custom fields reach `renderItem` and `onSelect`. |
| `selectedId` | `string` | Internal selection | Controlled selection when supplied. |
| `onSelect` | `(item: T) => void` | — | Called when the user selects a different enabled item. |
| `renderItem` | `({ item: T, isSelected: boolean }) => ReactNode` | Required | Icon or other decorative content inside the bubble. |
| `itemSize` | `number` | `64` | Base diameter in points, minimum 44; selection adds 8 before distance scaling. |
| `gap` | `number` | `12` | Nonnegative spacing used to lay out base-size bubbles. |
| `inverted` | `boolean` | `false` | Use a white grid with black bubble borders. Match custom icon colors in `renderItem`. |
| `style` | `StyleProp<ViewStyle>` | Height `360` | Grid viewport style; width follows its parent. |
| `scrollGesture` | `GestureType` | — | Native gesture attached to the enclosing ScrollView. |

## Dependencies

- React Native Gesture Handler `2.32.0` for drag and tap gestures; the host app needs `GestureHandlerRootView`.
- React Native Reanimated `4.5.1` and React Native Worklets `0.10.1` for movement, scaling, and selection callbacks.
- NativeWind `4.2.7` for styling; configure the host app to scan the copied component files.
- Lucide React Native `1.84.0` and React Native SVG `15.16.1` for the preview icons; other icon implementations can be used.

To reuse the picker, copy its `components`, `hooks`, and `helpers` folders and configure the dependencies in the destination app.
