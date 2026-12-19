# Flipable Card

`FlipableCard` reveals a second face with a horizontal 3D rotation. It accepts arbitrary React nodes for both faces, flips on press, and supports either internal or parent-controlled state. The visible face is announced as one accessible button, and the transition respects the system reduced-motion setting.

## Usage

```tsx
import { FlipableCard } from './components/FlipableCard';

<FlipableCard
  front={<MembershipFront />}
  back={<MembershipDetails />}
  frontAccessibilityLabel="Membership card front"
  backAccessibilityLabel="Membership details"
/>
```

## Structure and customization

- `components/FlipableCard.tsx` contains the reusable component, controlled and uncontrolled state handling, accessibility labels, and Reanimated rotation.
- The front face determines the component's size. The back face fills the same area; give both faces compatible layouts and dimensions for a clean flip.
- `components/FlipableCardPreview.tsx` demonstrates a studio membership pass and an external flip control.
- `flipable-card-docs.ts` holds the usage examples and prop descriptions shown on the guide screen.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `front` | `ReactNode` | Required | Content displayed on the front face and used to size the card. |
| `back` | `ReactNode` | Required | Content displayed on the reverse face. |
| `flipped` | `boolean` | `undefined` | Controls the visible face when supplied. |
| `defaultFlipped` | `boolean` | `false` | Initial face for an uncontrolled card. |
| `onFlip` | `(flipped: boolean) => void` | `undefined` | Called with the next face after a press. |
| `flipDuration` | `number` | `500` | Flip duration in milliseconds. |
| `disabled` | `boolean` | `false` | Prevents flipping and dims the card. |
| `className` | `string` | `''` | NativeWind classes for the outer pressable. |
| `frontClassName` | `string` | `''` | NativeWind classes for the front face. |
| `backClassName` | `string` | `''` | NativeWind classes for the back face. |
| `frontAccessibilityLabel` | `string` | `'Card front'` | Accessible label for the front face. |
| `backAccessibilityLabel` | `string` | `'Card back'` | Accessible label for the back face. |

## Dependencies

- React `19.2.3` for state and face content.
- React Native `0.86.3` for layout and press interactions.
- React Native Reanimated `4.5.1` for the rotation animation and reduced-motion support.
- NativeWind `4.2.7` for the example card styling.
