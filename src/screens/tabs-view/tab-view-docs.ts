export const usage = [{
  description: 'Render your content for each tab inside a container with a defined height.',
  code: `import { TabView } from './components/TabView';

const items = [
  { key: 'dashboard', label: 'Dashboard' },
  { key: 'message', label: 'Message' },
];

<View className="h-[320px]">
  <TabView
    items={items}
    initialIndex={1}
    onIndexChange={(index) => console.log(items[index].key)}
    renderScene={(item) => <AppText>{item.label}</AppText>}
  />
</View>`,
}];

export const tabViewProps = [
  {
    name: 'items', type: 'readonly TabItem[]',
    description: 'Tabs in page order, each with a unique key and a text label. An empty list renders nothing.',
  },
  {
    name: 'renderScene', type: '(item: TabItem, index: number) => ReactNode',
    description: 'Renders the content of each page. Pages stay mounted when switching tabs.',
  },
  {
    name: 'initialIndex', type: 'number', defaultValue: '0',
    description: 'Starting tab on mount, clamped to the available pages.',
  },
  {
    name: 'onIndexChange', type: '(index: number) => void',
    description: 'Called when a tap or swipe changes the selected page; not called for the initial page.',
  },
  {
    name: 'swipeEnabled', type: 'boolean', defaultValue: 'true',
    description: 'Allows horizontal swipes between pages. Tapping tabs always works.',
  },
];
