export const usage = [
  {
    description: 'Provide ordered snap points and render content inside BottomSheetPanel.',
    code: `import { useRef } from 'react';
import BottomSheet from '@gorhom/bottom-sheet';
import { BottomSheetPanel } from './components/BottomSheetPanel';

const sheetRef = useRef<BottomSheet>(null);

<BottomSheetPanel ref={sheetRef} snapPoints={['45%', '85%']}>
  <YourSheetContent />
</BottomSheetPanel>`,
  },
  {
    description: 'Control the sheet with its ref from buttons or other actions.',
    code: `sheetRef.current?.snapToIndex(1);
sheetRef.current?.close();`,
  },
];

export const bottomSheetProps = [
  {
    name: 'ref',
    type: 'Ref<BottomSheet>',
    description: 'Gives access to snapToIndex, expand, collapse, and close methods.',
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
