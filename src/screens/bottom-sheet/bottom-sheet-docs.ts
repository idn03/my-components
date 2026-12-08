export const usage = [
  {
    description: 'The default uses dynamic sizing so the sheet fits its content. Set maxDynamicContentSize to cap its height; the content scrolls above that limit.',
    code: `import { useRef } from 'react';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { BottomSheetPanel } from './components/BottomSheetPanel';

const sheetRef = useRef<BottomSheetModal>(null);

<Button onPress={() => sheetRef.current?.present()}>Open sheet</Button>
<BottomSheetPanel ref={sheetRef} maxDynamicContentSize={560}>
  <YourSheetContent />
</BottomSheetPanel>`,
  },
  {
    description: 'For fixed heights, turn off dynamic sizing and provide snap points in ascending order. Numbers are points; percentage strings are relative to the sheet container height.',
    code: `<BottomSheetPanel
  ref={sheetRef}
  enableDynamicSizing={false}
  snapPoints={[280, '70%']}
  index={1}
>
  <YourSheetContent />
</BottomSheetPanel>`,
  },
  {
    description: 'Use the modal ref to dismiss the sheet programmatically.',
    code: `sheetRef.current?.dismiss();`,
  },
];

export const bottomSheetProps = [
  {
    name: 'ref',
    type: 'Ref<BottomSheetModal>',
    description: 'Presents or dismisses the modal sheet.',
  },
  {
    name: 'children',
    type: 'ReactNode',
    description: 'Sheet content. Use BottomSheetScrollView for content that may exceed the available height.',
  },
  {
    name: 'enableDynamicSizing',
    type: 'boolean',
    defaultValue: 'true',
    description: 'Sizes the sheet to its content. Set false when you need exact snap point heights; snapPoints then becomes required.',
  },
  {
    name: 'maxDynamicContentSize',
    type: 'number',
    description: 'Maximum content-sized height in points. Use this to keep a long sheet from filling the screen; the sheet content can scroll.',
  },
  {
    name: 'snapPoints',
    type: 'Array<number | string>',
    description: "Optional heights in points or percentages, ordered from shortest to tallest. Required when enableDynamicSizing is false. With dynamic sizing on, the measured content height is also added as a snap point and indexes can shift.",
  },
  {
    name: 'index',
    type: 'number',
    defaultValue: '0',
    description: 'Initial snap point index. With fixed snapPoints, index 0 is the shortest and the final index is the tallest.',
  },
];
