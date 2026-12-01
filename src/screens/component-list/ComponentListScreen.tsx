import { useMemo } from 'react';
import { SectionList, View } from 'react-native';
import Animated, { FadeInLeft } from 'react-native-reanimated';
import { AppText, FloatingBackButton } from '@/src/shared-components';
import { ListItem, SearchBar } from './components';
import { useComponentList } from './hooks';

export const ComponentListScreen = () => {
  const { query, setQuery, componentSections, hasNoResults } = useComponentList();
  const itemDelays = useMemo(() => {
    const delays = new Map<string, number>();
    let index = 0;

    componentSections.forEach((section) => {
      section.data.forEach((item) => {
        delays.set(item.id, index * 500);
        index += 1;
      });
    });

    return delays;
  }, [componentSections]);

  return (
    <View className="flex-1 gap-4 bg-white px-5 pt-5">
      <AppText variant="title" className="text-center">
        Components
      </AppText>
      <SearchBar
        input={query}
        onSearch={setQuery}
        hasNoResults={hasNoResults}
      />
      <SectionList
        sections={componentSections}
        keyExtractor={(component) => component.id}
        keyboardShouldPersistTaps="handled"
        contentContainerClassName="gap-6 pb-6"
        showsVerticalScrollIndicator={false}
        renderSectionHeader={({ section }) => (
          <Animated.View
            entering={FadeInLeft.duration(500).delay(
              itemDelays.get(section.data[0]?.id) ?? 0,
            )}
          >
            <AppText variant="heading" className="bg-white">
              {section.title}
            </AppText>
          </Animated.View>
        )}
        renderItem={({ item }) => (
          <Animated.View
            entering={FadeInLeft.duration(500).delay(itemDelays.get(item.id) ?? 0)}
          >
            <ListItem {...item} />
          </Animated.View>
        )}
      />
      <FloatingBackButton />
    </View>
  );
};
