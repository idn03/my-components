import type { ComponentPropInfo, ComponentUsageExample } from '@/src/shared/components/ComponentScreenLayout';

export const usage: ComponentUsageExample[] = [
  {
    description: 'Pass the front and back faces as React nodes. The component flips when pressed and manages its own state by default.',
    code: `import { FlipableCard } from './components/FlipableCard';

<FlipableCard
  front={<MembershipFront />}
  back={<MembershipDetails />}
  frontAccessibilityLabel="Membership card front"
  backAccessibilityLabel="Membership card details"
/>`,
  },
  {
    description: 'Control the visible face from a parent or tune the animation duration. The onFlip callback reports the requested state.',
    code: `const [flipped, setFlipped] = useState(false);

<FlipableCard
  front={<CardFront />}
  back={<CardBack />}
  flipped={flipped}
  onFlip={setFlipped}
  flipDuration={650}
/>`,
  },
];

export const flipableCardProps: ComponentPropInfo[] = [
  { name: 'front', type: 'ReactNode', description: 'Content for the front face. Its layout determines the card dimensions.' },
  { name: 'back', type: 'ReactNode', description: 'Content for the reverse face. It is positioned over and sized from the front face.' },
  { name: 'flipped', type: 'boolean', description: 'Controls the visible face when provided. Omit it to let the card manage its own state.', defaultValue: 'undefined' },
  { name: 'defaultFlipped', type: 'boolean', description: 'Initial face for an uncontrolled card. Changing this after mount does not control the card.', defaultValue: 'false' },
  { name: 'onFlip', type: '(flipped: boolean) => void', description: 'Called when the user presses the card, with the requested next face.' },
  { name: 'flipDuration', type: 'number', description: 'Flip animation duration in milliseconds. Reduced-motion settings and zero duration show the next face immediately.', defaultValue: '500' },
  { name: 'disabled', type: 'boolean', description: 'Prevents the card from flipping and dims the component.', defaultValue: 'false' },
  { name: 'className', type: 'string', description: 'NativeWind classes for the outer pressable card.' },
  { name: 'frontClassName', type: 'string', description: 'NativeWind classes for the front face.' },
  { name: 'backClassName', type: 'string', description: 'NativeWind classes for the back face.' },
  { name: 'frontAccessibilityLabel', type: 'string', description: 'Accessible label announced while the front face is visible.', defaultValue: "'Card front'" },
  { name: 'backAccessibilityLabel', type: 'string', description: 'Accessible label announced while the back face is visible.', defaultValue: "'Card back'" },
];
