import { SectionList, View } from 'react-native';
import { AppText } from '@/src/shared-components';
import { ListItem, SearchBar } from './components';
import { useComponentList } from './hooks';

export const ComponentListScreen = () => {
  const { query, setQuery, componentSections, hasNoResults } = useComponentList();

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
          <AppText variant="subtitle" className="bg-white font-nunito-bold">
            {section.title}
          </AppText>
        )}
        renderItem={({ item }) => <ListItem {...item} />}
      />
    </View>
  );
};
