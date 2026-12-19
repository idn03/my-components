import { AppText, ComponentScreenLayout } from '@/src/shared/components';
import { FlipableCardPreview } from './components/FlipableCardPreview';
import { flipableCardProps, usage } from './flipable-card-docs';

export const FlipableCardScreen = () => (
  <ComponentScreenLayout
    preview={<FlipableCardPreview />}
    usage={usage}
    props={flipableCardProps}
    dependencies={[
      { name: 'React', version: '19.2.3' },
      { name: 'React Native', version: '0.86.3' },
      { name: 'React Native Reanimated', version: '4.5.1' },
      { name: 'NativeWind', version: '4.2.7' },
    ]}
    notes={(
      <AppText>
        {`The front face sets the component's width and height; the back face fills those same bounds.
Use compatible dimensions and layouts on both sides to avoid a visual shift during the flip.
The component reads the system reduced-motion setting and switches faces without rotating when reduced motion is enabled.
Only the visible face is exposed as the card's accessible label.
Avoid placing independently interactive controls inside the card faces because the whole card is one press target.`}
      </AppText>
    )}
  />
);
