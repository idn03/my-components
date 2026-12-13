import { AppText, ComponentScreenLayout } from '@/src/shared/components';
import { ScrollingNumberPreview } from './components/ScrollingNumberPreview';
import { scrollingNumberProps, usage } from './scrolling-number-docs';

export const ScrollingNumberScreen = () => (
  <ComponentScreenLayout
    preview={<ScrollingNumberPreview />}
    usage={usage}
    props={scrollingNumberProps}
    dependencies={[
      { name: 'React Native Reanimated', version: '4.5.1' },
      { name: 'React Native Worklets', version: '0.10.1' },
      { name: 'Expo Blur', version: '57.0.3' },
    ]}
    notes={(
      <AppText>
        Each digit completes a vertical revolution before settling into place, including zeros.
        Blur layers soften the top and bottom edges while keeping the center readable.
        On Android versions before 12, the blur uses a translucent fallback.
        Reduced motion shows the final value immediately. Screen readers read the complete value
        once instead of the individual animation frames. The digit reels use the app’s Nunito Bold
        font and a fixed text size to keep each row aligned.
      </AppText>
    )}
  />
);
