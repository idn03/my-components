import { ScrollView, View } from 'react-native';
import { Bell } from 'lucide-react-native/icons';
import { AppHeader, CodePreview, FloatingBackButton, AppText } from '@/src/shared/components';
import { AutoScrollText } from './components/AutoScrollText';

const usageExample = `import { Bell } from 'lucide-react-native/icons';
import { AutoScrollText } from './components/AutoScrollText';

<AutoScrollText icon={Bell} speed="normal">
  Hello, how are you today? This message will keep looping.
</AutoScrollText>`;

const controlledExample = `<AutoScrollText isStopped={isPaused}>
  Your notification message goes here.
</AutoScrollText>`;

const props = [
  {
    name: 'children',
    type: 'string',
    defaultValue: 'Required',
    description: 'Text to display and scroll.',
  },
  {
    name: 'icon',
    type: 'LucideIcon',
    defaultValue: 'None',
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

export const AutoScrollTextScreen = () => {
  return (
    <View className="flex-1 bg-white">
      <ScrollView
        className="flex-1"
        contentContainerClassName="gap-7 px-5 pb-12 pt-5"
        showsVerticalScrollIndicator={false}
      >
        <AppHeader />

        <View className="gap-3">
          <AppText variant="heading">Preview</AppText>
          <AutoScrollText icon={Bell}>
            Hello, how are you today? This short message repeats continuously.
          </AutoScrollText>
          <View className="mb-3" />
        </View>

        <View className="gap-3">
          <AppText variant="heading">Usage</AppText>
          <AppText>Pass the message as children. A Lucide icon and speed are optional.</AppText>
          <CodePreview>{usageExample}</CodePreview>
          <AppText>You can pause or resume the animation from your own state:</AppText>
          <CodePreview>{controlledExample}</CodePreview>
        </View>

        <View className="gap-3">
          <AppText variant="heading">Props</AppText>
          {props.map((prop) => (
            <View key={prop.name} className="gap-1 pb-3">
              <View className="flex-row flex-wrap items-center gap-x-2">
                <AppText className="font-nunito-bold">{prop.name}</AppText>
                <AppText variant="caption" className="text-gray-500">{prop.type}</AppText>
              </View>
              <AppText>{prop.description}</AppText>
              <AppText variant="caption" className="text-gray-500">Default: {prop.defaultValue}</AppText>
            </View>
          ))}
        </View>

        <View className="gap-3">
          <AppText variant="heading">Dependencies</AppText>
          {dependencies.map((dependency) => (
            <View key={dependency.name} className="flex-row items-center justify-between">
              <AppText>{dependency.name}</AppText>
              <AppText variant="caption" className="text-gray-500">{dependency.version}</AppText>
            </View>
          ))}
          <AppText variant="caption" className="text-gray-500">
            Uses the project’s shared AppText for its text styling.
          </AppText>
        </View>
      </ScrollView>
      <FloatingBackButton />
    </View>
  );
};
