# Auto-scroll Text

`AutoScrollText` displays a single line of text that moves continuously from right to left in a loop. It repeats short text as well as long text, and clips the moving line to the width available in its parent. An optional Lucide icon appears before the text.

The animation runs by default. Set `isStopped` to pause it and set the prop back to `false` to resume.

## Usage

```tsx
import { Bell } from 'lucide-react-native/icons';
import { AutoScrollText } from './components/AutoScrollText';

<AutoScrollText icon={Bell} speed="normal">
  Hello, how are you today? This message will keep looping.
</AutoScrollText>
```

To control whether the text is moving, pass a boolean `isStopped` prop:

```tsx
<AutoScrollText isStopped={isPaused}>
  Your notification message goes here.
</AutoScrollText>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `string` | Required | Text to display and scroll. |
| `icon` | `LucideIcon` | — | Optional Lucide icon component rendered before the text. Pass the component, such as `icon={Bell}`. |
| `speed` | `'slow' \| 'normal' \| 'fast'` | `'normal'` | Controls how quickly the text moves. |
| `isStopped` | `boolean` | `false` | Pauses the loop when `true`; resumes it when `false`. |

## Dependencies

- React Native `0.86.3` for layout and text measurement.
- React Native Reanimated `4.5.1` for the looping horizontal animation.
- Lucide React Native `1.84.0` for the optional icon.
- Shared `AppText` component for the text style (project component; no package version).
