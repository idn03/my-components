import type { ComponentPropInfo, ComponentUsageExample } from '@/src/shared/components/ComponentScreenLayout';

export const usage: ComponentUsageExample[] = [
  {
    description: 'Digits scroll upward when the component mounts or the value changes. Symbols and the currency suffix stay still.',
    code: `import { ScrollingNumber } from './components/ScrollingNumber';

<ScrollingNumber value={505000} suffix=" $" />`,
  },
  {
    description: 'Change replayKey to replay the animation. Pass a string to preserve decimal places, separators, or leading zeros.',
    code: `const [replayKey, setReplayKey] = useState(0);

<ScrollingNumber
  value="505000"
  suffix=" $"
  direction="top-to-bottom"
  duration={1100}
  stagger={70}
  replayKey={replayKey}
/>
<Button title="Replay" onPress={() => setReplayKey(key => key + 1)} />`,
  },
];

export const scrollingNumberProps: ComponentPropInfo[] = [
  { name: 'value', type: 'number | string', description: 'Value to display. Digits animate; punctuation is rendered as static text.' },
  { name: 'direction', type: "'top-to-bottom' | 'bottom-to-top'", defaultValue: "'bottom-to-top'", description: 'Vertical travel direction. Changing direction replays the animation.' },
  { name: 'suffix', type: 'string', defaultValue: "''", description: 'Static text after the value. Include a leading space when needed.' },
  { name: 'fontSize', type: 'number', defaultValue: '40', description: 'Text size in points. Choose a size that fits the available width.' },
  { name: 'duration', type: 'number', defaultValue: '1100', description: 'Duration of each digit animation in milliseconds.' },
  { name: 'stagger', type: 'number', defaultValue: '70', description: 'Delay in milliseconds between character positions.' },
  { name: 'color', type: 'string', defaultValue: "'#000000'", description: 'Color of the digits, punctuation, and suffix.' },
  { name: 'replayKey', type: 'number', defaultValue: '0', description: 'Change this value to restart the animation with the same number.' },
];
