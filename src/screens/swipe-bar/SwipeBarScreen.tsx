import { View } from 'react-native';
import { AppText, ComponentScreenLayout } from '@/src/shared/components';
import { SwipeBarPreview } from './components/SwipeBarPreview';

const usage = [{
  description: 'Use default icons, or pass up to two icons for the thumb. The completion icon replaces the starting icon after a successful swipe.',
  code: `import { SwipeBar } from './components/SwipeBar';
import { Lock, Unlock } from 'lucide-react-native/icons';

<SwipeBar label="Slide to unlock" startIcon={Lock} completeIcon={Unlock}
  onComplete={() => openHomeScreen()} />

<SwipeBar startIcon={<MyBrandMark />} onComplete={handleUnlock} />`,
}];

const props = [
  { name: 'label', type: 'string', description: 'Instruction shown in the track.', defaultValue: "'Slide to unlock'" },
  { name: 'onComplete', type: '() => void', description: 'Called once the thumb reaches the end.' },
  { name: 'resetKey', type: 'string | number', description: 'Change this value to reset the bar after completing.', defaultValue: 'undefined' },
  { name: 'disabled', type: 'boolean', description: 'Prevents dragging while true.', defaultValue: 'false' },
  { name: 'startIcon', type: 'LucideIcon | ReactElement', description: 'Icon in the draggable thumb. Accepts a Lucide component or a custom React element.' },
  { name: 'completeIcon', type: 'LucideIcon | ReactElement', description: 'Optional icon shown inside the thumb after a successful swipe. Accepts a Lucide component or a custom React element; defaults to a check.' },
];

export const SwipeBarScreen = () => (
  <ComponentScreenLayout
    preview={<SwipeBarPreview />}
    usage={usage}
    props={props}
    dependencies={[
      { name: 'React Native Gesture Handler', version: '2.32.0' },
      { name: 'React Native Reanimated', version: '4.5.1' },
      { name: 'NativeWind', version: '4.2.7' },
    ]}
    notes={(
      <AppText>
        SwipeBar is a visual interaction, not device security. The thumb returns to its starting position
        after completion, with the same inset from the track edge as its starting position. Change resetKey
        to enable a new swipe and clear the completed state.
      </AppText>
    )}
  />
);
