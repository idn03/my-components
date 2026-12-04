import { View } from 'react-native';
import { AppText, ComponentScreenLayout } from '@/src/shared/components';
import { TabView } from './components/TabView';
import { tabViewProps, usage } from './tab-view-docs';

const items = [
  { key: 'dashboard', label: 'Dashboard' },
  { key: 'workout', label: 'Workout' },
  { key: 'message', label: 'Message' },
  { key: 'analytics', label: 'Analytics' },
  { key: 'profile', label: 'Profile' },
];

const descriptions: Record<string, string> = {
  dashboard: 'Your daily overview and recent activity.',
  workout: 'Your training sessions and weekly progress.',
  message: 'Your conversations, all in one place.',
  analytics: 'Your trends and activity over time.',
  profile: 'Your personal details and preferences.',
};

export const TabsViewScreen = () => (
  <ComponentScreenLayout
    preview={(
      <View className="h-[320px] rounded-[24px] bg-[#f1f0eb] p-3">
        <TabView items={items} initialIndex={2}
          renderScene={(item) => (
            <View className="flex-1 items-center justify-center gap-2 rounded-2xl bg-white px-6">
              <AppText variant="heading" className="text-[#303832]">{item.label}</AppText>
              <AppText className="text-center text-[#60615b]">{descriptions[item.key]}</AppText>
              <AppText variant="caption" className="mt-4 text-center text-[#767771]">
                Swipe between pages or tap a tab above.
              </AppText>
            </View>
          )} />
      </View>
    )}
    usage={usage}
    props={tabViewProps}
    dependencies={[
      { name: 'React Native Pager View', version: '8.0.2' },
      { name: 'React Native Reanimated', version: '4.5.1' },
      { name: 'NativeWind', version: '4.2.7' },
    ]}
    notes={(
      <AppText>
        Give TabView a parent with a bounded height. Tabs scroll horizontally when they
        do not fit. This preview starts on Message, matching reference style 5.
        Native paging requires iOS or Android.
      </AppText>
    )}
  />
);
