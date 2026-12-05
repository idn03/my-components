import { type EntryAnimationsValues, ReduceMotion, withTiming } from 'react-native-reanimated';

// Move the clipping boundary while counter-moving its contents to keep the toast still.
export const wipeFromLeft = (values: EntryAnimationsValues) => {
  'worklet';
  return {
    initialValues: { transform: [{ translateX: -values.targetWidth }] },
    animations: {
      transform: [{ translateX: withTiming(0, { duration: 240, reduceMotion: ReduceMotion.System }) }],
    },
  };
};

export const wipeContents = (values: EntryAnimationsValues) => {
  'worklet';
  return {
    initialValues: { transform: [{ translateX: values.targetWidth }] },
    animations: {
      transform: [{ translateX: withTiming(0, { duration: 240, reduceMotion: ReduceMotion.System }) }],
    },
  };
};
