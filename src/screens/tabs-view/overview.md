# TabView

Text-only tabs based on reference style 5: a light rounded bar with a dark indicator
at the bottom, rounded on its upper corners. Tapping a tab animates the native pager;
swiping a page moves the indicator with the gesture. The selected tab scrolls into view
when the labels exceed the bar width.

```tsx
import { View } from 'react-native';
import { AppText } from '@/src/shared/components/AppText';
import { TabView } from './components/TabView';

const items = [
  { key: 'dashboard', label: 'Dashboard' },
  { key: 'message', label: 'Message' },
];

export const Example = () => (
  <View className="h-[320px]">
    <TabView
      items={items}
      initialIndex={1}
      onIndexChange={(index) => console.log(items[index].key)}
      renderScene={(item) => <AppText>{item.label}</AppText>}
    />
  </View>
);
```

- `items`: tabs with unique string keys and labels. Keep their order and keys stable
  for a mounted TabView; change the component's React `key` to reset a different tab set.
  An empty list renders nothing.
- `renderScene(item, index)`: page content. All scenes stay mounted to preserve local state.
- `initialIndex`: selected page on mount, default `0`, clamped to valid indices.
- `onIndexChange(index)`: notification when the selected page changes through a tap or
  swipe. The initial selection does not trigger it.
- `swipeEnabled`: enables native paging gestures, default `true`. Tabs remain tappable.

Give the parent a bounded height or `flex-1` within a bounded screen. Open **Tabs View**
in the component catalog (`/tab-view`) for the preview and prop reference.

Uses [Callstack's react-native-pager-view](https://github.com/callstack/react-native-pager-view)
`8.0.2`, selected by `expo install` for this project's Expo SDK, plus the existing
Reanimated and NativeWind dependencies and shared `AppText`. Supports iOS and Android.
Install dependencies with `pnpm install`; rebuild a custom development client after
adding the native pager module.
