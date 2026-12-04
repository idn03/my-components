export const usage = [{
  description: 'Control visibility in the parent. The left X and auto-dismiss both call onDismiss.',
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
  description: 'Set duration to 0 to keep the toast visible until the X is tapped.',
  code: `<ToastMessage
  message="Please check your connection and try again."
  visible={visible}
  onDismiss={dismiss}
  duration={0}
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
    description: 'Called by the left X or the timer. Set visible to false in this callback.',
  },
  {
    name: 'duration', type: 'number', defaultValue: '4000',
    description: 'Milliseconds before dismissal. Set to 0 to disable the timer.',
  },
];
