import { AppText, ComponentScreenLayout } from '@/src/shared/components';
import { ToastPreview } from './components/ToastPreview';
import { toastProps, usage } from './toast-docs';

export const ToastScreen = () => (
  <ComponentScreenLayout
    preview={<ToastPreview />}
    usage={usage}
    props={toastProps}
    dependencies={[
      { name: 'React', version: '19.2.3' },
      { name: 'React Native', version: '0.86.3' },
      { name: 'NativeWind', version: '4.2.7' },
      { name: 'React Native Reanimated', version: '4.5.1' },
      { name: 'Lucide React Native', version: '1.84.0' },
    ]}
    notes={(
      <AppText className="text-black">
        Black and white only, with light and dark themes and a dismiss X on the right. ToastMessage renders
        where you place it; use an absolutely positioned parent for an overlay. Customize its container
        with NativeWind classes through className or React Native styles through customize.
        Timers are cleared when hidden or unmounted.
        For repeated notifications while visible, change its React key to restart
        the timer, as the preview does. Animations respect reduced-motion settings.
      </AppText>
    )}
  />
);
