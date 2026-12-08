export const usage = [
  {
    description: 'Provide ordered snap points, render sheet content, and present it from a trigger.',
    code: `import { useRef } from 'react';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { BottomSheetPanel } from './components/BottomSheetPanel';

const sheetRef = useRef<BottomSheetModal>(null);

<Button onPress={() => sheetRef.current?.present()}>Open sheet</Button>
<BottomSheetPanel ref={sheetRef} snapPoints={['45%', '85%']}>
  <YourSheetContent />
</BottomSheetPanel>`,
  },
  {
    description: 'Control the sheet with its ref from buttons or other actions.',
    code: `sheetRef.current?.snapToIndex(1);
sheetRef.current?.dismiss();`,
  },
];

export const bottomSheetProps = [
  {
    name: 'ref',
    type: 'Ref<BottomSheetModal>',
    description: 'Presents and controls the modal sheet with methods such as present, snapToIndex, and dismiss.',
  },
  {
    name: 'snapPoints',
    type: 'Array<number | string>',
    description: 'Sheet heights from smallest to largest. Percentage strings are supported.',
  },
  {
    name: 'children',
    type: 'ReactNode',
    description: 'Content displayed inside the sheet.',
  },
];
