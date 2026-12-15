import type React from 'react';
import type { ReactNode } from 'react';
import { ScrollView, View } from 'react-native';
import { Gesture, GestureDetector, type GestureType } from 'react-native-gesture-handler';
import { useMemo } from 'react';
import { AppHeader } from './AppHeader';
import { AppText } from './AppText';
import { CodePreview } from './CodePreview';
import { FloatingBackButton } from './FloatingBackButton';

export interface ComponentPropInfo {
  name: string;
  type: string;
  description: string;
  defaultValue?: string;
}

export interface ComponentUsageExample {
  code: string;
  description?: string;
}

export interface ComponentDependencyInfo {
  name: string;
  version: string;
}

export interface ComponentScreenLayoutProps {
  preview: ReactNode;
  usage: ComponentUsageExample[];
  props: ComponentPropInfo[];
  dependencies: ComponentDependencyInfo[];
  notes?: ReactNode;
  author?: ReactNode;
  scrollGesture?: GestureType;
}

export const ComponentScreenLayout: React.FC<ComponentScreenLayoutProps> = ({
  preview,
  usage,
  props,
  dependencies,
  notes,
  author,
  scrollGesture,
}) => {
  const fallbackGesture = useMemo(() => Gesture.Native(), []);
  return (
    <View className="flex-1 bg-white">
      <GestureDetector gesture={scrollGesture ?? fallbackGesture}>
        <ScrollView
          className="flex-1"
          contentContainerClassName="gap-7 px-5 pb-12 pt-5"
          showsVerticalScrollIndicator={false}
        >
          <AppHeader />

          <View className="gap-3">
            <AppText variant="heading">Preview</AppText>
            {preview}
          </View>

          <View className="gap-3">
            <AppText variant="heading">Usage</AppText>
            {usage.map((example, index) => (
              <View key={`${index}-${example.code}`} className="gap-3">
                {example.description ? <AppText>{example.description}</AppText> : null}
                <CodePreview>{example.code}</CodePreview>
              </View>
            ))}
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
                {prop.defaultValue ? (
                  <AppText variant="caption" className="text-gray-500">
                    Default: {prop.defaultValue}
                  </AppText>
                ) : null}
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
          </View>

          {notes ? (
            <View className="gap-3">
              <AppText variant="heading">Note</AppText>
              {notes}
            </View>
          ) : null}

          {author ? (
            <View className="gap-3">
              <AppText variant="heading">Author</AppText>
              {author}
            </View>
          ) : null}
        </ScrollView>
      </GestureDetector>
      <FloatingBackButton href="/component-list" />
    </View>
  );
};
