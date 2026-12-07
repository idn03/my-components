export const usage = [{
  description: 'Control visibility in the parent. The right X and auto-dismiss both call onDismiss.',
  code: `import { useCallback, useState } from 'react';
import { Button, View } from 'react-native';
import { ToastMessage } from './components/ToastMessage';

export const Example = () => {
  const [visible, setVisible] = useState(false);
  const dismiss = useCallback(() => setVisible(false), []);

  return (
    <View className="gap-4 p-5">
      <Button title="Show toast" onPress={() => setVisible(true)} />
      <ToastMessage
        message="Your changes have been saved."
        visible={visible}
        onDismiss={dismiss}
      />
    </View>
  );
};`,
}, {
  description: 'Use the light theme and duration 0 to keep the toast visible until the X is tapped.',
  code: `<ToastMessage
  message="Please check your connection and try again."
  visible={visible}
  onDismiss={dismiss}
  theme="light"
  duration={0}
/>`,
}, {
  description: 'Reveal the toast from the left.',
  code: `<ToastMessage
  message="Your changes have been saved."
  visible={visible}
  onDismiss={dismiss}
  appearEffect="wipe-from-left"
/>`,
}, {
  description: 'Customize the toast container with NativeWind classes.',
  code: `<ToastMessage
  message="Your changes have been saved."
  visible={visible}
  onDismiss={dismiss}
  className="rounded-xl px-4 py-3"
/>`,
}];

export const toastProps = [
  {
    name: 'message', type: 'string',
    description: 'Notification text. Long messages wrap across multiple lines.',
  },
  {
    name: 'visible', type: 'boolean',
    description: 'Controls whether the toast is shown.',
  },
  {
    name: 'onDismiss', type: '() => void',
    description: 'Called by the right X or the timer. Set visible to false in this callback.',
  },
  {
    name: 'duration', type: 'number', defaultValue: '4000',
    description: 'Milliseconds before dismissal. Set to 0 to disable the timer.',
  },
  {
    name: 'theme', type: "'light' | 'dark'", defaultValue: "'dark'",
    description: 'Light uses a white background with black text and X; dark uses a black background with white text and X.',
  },
  {
    name: 'appearEffect', type: "'float-in' | 'wipe-from-left'", defaultValue: "'float-in'",
    description: 'Entrance animation. Both effects respect reduced-motion settings.',
  },
  {
    name: 'leftIcon', type: 'LucideIcon',
    description: 'Optional icon placed 4px before the text. Its color follows the theme.',
  },
  {
    name: 'customize', type: 'StyleProp<ViewStyle>',
    description: 'Optional React Native styles applied to the toast container.',
  },
  {
    name: 'className', type: 'string',
    description: 'Optional NativeWind classes added to the toast container.',
  },
];
