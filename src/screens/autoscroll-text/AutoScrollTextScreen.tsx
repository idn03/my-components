import { View } from 'react-native';
import { Bell } from 'lucide-react-native/icons';
import { AppText, ComponentScreenLayout } from '@/src/shared/components';
import { AutoScrollText } from './components/AutoScrollText';

const usage = [
  {
    description: 'Pass the message as children. A Lucide icon and speed are optional.',
    code: `import { Bell } from 'lucide-react-native/icons';
import { AutoScrollText } from './components/AutoScrollText';

<AutoScrollText icon={Bell} speed="normal">
  Hello, how are you today? This message will keep looping.
</AutoScrollText>`,
  },
  {
    description: 'Control the animation from your own state with isStopped.',
    code: `<AutoScrollText isStopped={isPaused}>
  Your notification message goes here.
</AutoScrollText>`,
  },
];

const props = [
  {
    name: 'children',
    type: 'string',
    description: 'Text to display and scroll.',
  },
  {
    name: 'icon',
    type: 'LucideIcon',
    defaultValue: 'undefined',
    description: 'Optional Lucide icon component shown before the text.',
  },
  {
    name: 'speed',
    type: "'slow' | 'normal' | 'fast'",
    defaultValue: "'normal'",
    description: 'Controls how quickly the text moves.',
  },
  {
    name: 'isStopped',
    type: 'boolean',
    defaultValue: 'false',
    description: 'Pauses the loop when true and resumes it when false.',
  },
];

const dependencies = [
  { name: 'React', version: '19.2.3' },
  { name: 'React Native', version: '0.86.3' },
  { name: 'React Native Reanimated', version: '4.5.1' },
  { name: 'Lucide React Native', version: '1.84.0' },
];

export const AutoScrollTextScreen = () => (
  <ComponentScreenLayout
    preview={(
      <View className="my-3">
        <AutoScrollText icon={Bell}>
          Hello, how are you today? This short message repeats continuously.
        </AutoScrollText>
      </View>
    )}
    usage={usage}
    props={props}
    dependencies={dependencies}
    notes={(
      <View className="gap-2">
        <AppText>
          The text is rendered with the shared AppText component, so its font follows the app’s text style.
        </AppText>
        <AppText>
          {'Pass a Lucide icon component to the icon prop.\nThe icon stays fixed while the text loops beside it.'}
        </AppText>
        <AppText>
          {'AutoScrollText does not pause on touch.\nSet isStopped from the parent when you need to control the animation.'}
        </AppText>
      </View>
    )}
  />
);
