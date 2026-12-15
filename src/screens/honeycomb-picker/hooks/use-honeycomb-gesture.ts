import { useEffect } from 'react';
import { Gesture, type GestureType } from 'react-native-gesture-handler';
import { cancelAnimation, useSharedValue, useReducedMotion, withSpring } from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';
import { bubbleScale, bubbleSize, clampOffset, nearestEnabledPoint } from '../helpers/honeycomb-geometry';
import type { HoneycombPoint } from '../helpers/honeycomb-types';

interface Options {
  points: HoneycombPoint[];
  selectedIndex: number;
  selectionVersion: number;
  width: number;
  height: number;
  size: number;
  select: (index: number) => void;
  scrollGesture?: GestureType;
}

export const useHoneycombGesture = ({
  points, selectedIndex, selectionVersion, width, height, size, select, scrollGesture,
}: Options) => {
  const reducedMotion = useReducedMotion();
  const x = useSharedValue(0);
  const y = useSharedValue(0);
  const startX = useSharedValue(0);
  const startY = useSharedValue(0);
  const dragging = useSharedValue(false);
  const spring = { damping: 22, stiffness: 220, overshootClamping: true };
  const target = points[selectedIndex];
  const targetX = target ? -target.x : 0;
  const targetY = target ? -target.y : 0;
  const minX = Math.min(0, ...points.map(point => -point.x));
  const maxX = Math.max(0, ...points.map(point => -point.x));
  const minY = Math.min(0, ...points.map(point => -point.y));
  const maxY = Math.max(0, ...points.map(point => -point.y));

  useEffect(() => {
    dragging.value = false;
    x.value = withSpring(targetX, { damping: 22, stiffness: 220, overshootClamping: true });
    y.value = withSpring(targetY, { damping: 22, stiffness: 220, overshootClamping: true });
  }, [dragging, targetX, targetY, selectionVersion, x, y]);

  const pan = Gesture.Pan().minDistance(8).maxPointers(1).enabled(selectedIndex >= 0)
    .onStart(() => {
      cancelAnimation(x);
      cancelAnimation(y);
      startX.value = x.value;
      startY.value = y.value;
      dragging.value = true;
    })
    .onUpdate(event => {
      if (!dragging.value) return;
      x.value = clampOffset(startX.value + event.translationX, minX, maxX);
      y.value = clampOffset(startY.value + event.translationY, minY, maxY);
    })
    .onEnd(() => {
      if (!dragging.value) return;
      const index = nearestEnabledPoint(points, -x.value, -y.value);
      if (index < 0) return;
      x.value = withSpring(-points[index].x, spring);
      y.value = withSpring(-points[index].y, spring);
      scheduleOnRN(select, index);
    })
    .onFinalize((_event, success) => {
      dragging.value = false;
      if (!success) {
        x.value = withSpring(targetX, spring);
        y.value = withSpring(targetY, spring);
      }
    });
  const tap = Gesture.Tap().maxDistance(8).onEnd((event, success) => {
    if (!success) return;
    const localX = event.x - width / 2 - x.value;
    const localY = event.y - height / 2 - y.value;
    const index = nearestEnabledPoint(points, localX, localY);
    if (index < 0) return;
    const point = points[index];
    const scale = reducedMotion ? 1 : bubbleScale(Math.hypot(point.x + x.value, point.y + y.value), Math.min(width, height) / 2);
    const diameter = bubbleSize(size, index === selectedIndex);
    if (Math.hypot(point.x - localX, point.y - localY) > diameter * scale / 2) return;
    scheduleOnRN(select, index);
  });
  if (scrollGesture) pan.blocksExternalGesture(scrollGesture);
  return { gesture: Gesture.Race(pan, tap), x, y };
};
