import { AppText, ComponentScreenLayout } from '@/src/shared/components';
import { DragLiftListPreview } from './components/DragLiftListPreview';

const usage = [{
  description: 'Drag a row by its grip to change its position. The list reports the new item order after each completed lift.',
  code: `import { DragLiftList } from './components/DragLiftList';

<DragLiftList
  items={tasks}
  keyExtractor={(task) => task.id}
  onReorder={setTasks}
  renderItem={(task) => <TaskRow task={task} />}
/>`,
}];

const props = [
  { name: 'items', type: 'T[]', description: 'Items in their current display order.' },
  { name: 'keyExtractor', type: '(item: T) => string', description: 'Returns a stable, unique key for each item.' },
  { name: 'onReorder', type: '(items: T[]) => void', description: 'Called with the updated order after a drag ends.' },
  { name: 'renderItem', type: '(item: T, index: number) => ReactNode', description: 'Renders the content of each row.' },
  { name: 'disabled', type: 'boolean', description: 'Disables dragging for every row.', defaultValue: 'false' },
  { name: 'rowHeight', type: 'number', description: 'Fixed row height in points, used to calculate the drop position.', defaultValue: '64' },
];

export const DragLiftListScreen = () => (
  <ComponentScreenLayout
    preview={<DragLiftListPreview />}
    usage={usage}
    props={props}
    dependencies={[
      { name: 'React Native Gesture Handler', version: '~2.32.0' },
      { name: 'React Native Reanimated', version: '4.5.1' },
    ]}
    notes={<AppText>
      {`Drag rows from the grip on the right. The list uses a fixed row height to calculate the destination, so keep custom rows at the configured height.
Pass the resulting array back through items to keep the component controlled.
Each item needs a stable, unique key from keyExtractor.`}
    </AppText>}
  />
);
