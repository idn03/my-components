import { useEffect, useState } from 'react';
import { View, TextInput, Pressable } from 'react-native';
import { Search } from 'lucide-react-native/icons';
import { AppText } from '@/src/shared/components';

interface SearchBarProps {
  input?: string;
  isDisabled?: boolean;
  hasNoResults?: boolean;
  onSearch?: (query: string) => void;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  input = '',
  isDisabled = false,
  hasNoResults = false,
  onSearch,
}) => {
  const [query, setQuery] = useState(input);

  useEffect(() => {
    setQuery(input);
  }, [input]);

  const updateQuery = (text: string) => {
    setQuery(text);
    onSearch?.(text);
  };

  const submitSearch = () => onSearch?.(query);

  return (
    <View className="gap-1">
      <View className="flex-row items-center gap-2 rounded-[12px] bg-white px-4 py-3 shadow-sm">
        <TextInput
          className="flex-1"
          value={query}
          onChangeText={updateQuery}
          editable={!isDisabled}
          placeholder="Which component are you looking for?"
          returnKeyType="search"
          accessibilityLabel="Search components"
          onSubmitEditing={submitSearch}
        />
        <Pressable
          onPress={submitSearch}
          disabled={isDisabled}
          accessibilityRole="button"
          accessibilityLabel="Search"
          hitSlop={8}
        >
          <Search size={18} />
        </Pressable>
      </View>

      {hasNoResults && query.trim().length > 0 && (
        <AppText variant="caption">There are no results. Try another search.</AppText>
      )}
    </View>
  );
};
