import { View } from 'react-native';
import { AppText, ComponentScreenLayout } from '@/src/shared/components';
import { SwipeBarPreview } from './components/SwipeBarPreview';

const usage = [{
  description: 'Use the default arrow icons, or pass icon components or custom React elements at either end.',
  code: `import { SwipeBar } from './components/SwipeBar';
import { Lock, Unlock } from 'lucide-react-native/icons';

<SwipeBar label="Slide to unlock" startIcon={Lock} endIcon={Unlock}
  onComplete={() => openHomeScreen()} />

<SwipeBar startIcon={<MyBrandMark />} onComplete={handleUnlock} />`,
}];

const props = [
  { name: 'label', type: 'string', description: 'Instruction shown in the track.', defaultValue: "'Slide to unlock'" },
  { name: 'onComplete', type: '() => void', description: 'Called once the thumb reaches the end.' },
  { name: 'resetKey', type: 'string | number', description: 'Change this value to reset the bar after completing.', defaultValue: 'undefined' },
  { name: 'disabled', type: 'boolean', description: 'Prevents dragging while true.', defaultValue: 'false' },
  { name: 'startIcon', type: 'LucideIcon | ReactElement', description: 'Icon in the draggable thumb. Accepts a Lucide component or a custom React element.' },
  { name: 'endIcon', type: 'LucideIcon | ReactElement', description: 'Icon at the end of the track. Accepts a Lucide component or a custom React element.' },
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
        after completion. Change resetKey to enable a new swipe and clear the completed state.
      </AppText>
    )}
  />
);
