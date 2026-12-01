import type React from 'react';
import { Platform, ScrollView, Text, View } from 'react-native';

export interface CodePreviewProps {
  children: string;
}

const codeFont = Platform.select({
  ios: 'Menlo',
  android: 'monospace',
  default: 'monospace',
});

export const CodePreview: React.FC<CodePreviewProps> = ({ children }) => {
  const lines = children.replace(/\r\n/g, '\n').split('\n');

  return (
    <View className="w-full rounded-2xl shadow-sm">
      <ScrollView
        horizontal
        className="w-full rounded-2xl bg-gray-100"
        contentContainerStyle={{ minWidth: '100%', padding: 16 }}
        showsHorizontalScrollIndicator
        accessible
        accessibilityLabel="Code sample. Scroll horizontally to read long lines."
      >
        <View className="items-start">
          {lines.map((line, index) => (
            <Text
              key={`${index}-${line}`}
              selectable
              numberOfLines={1}
              style={{ fontFamily: codeFont, fontSize: 13, lineHeight: 20, color: '#1f2937' }}
            >
              {line || ' '}
            </Text>
          ))}
        </View>
      </ScrollView>
    </View>
  );
};
