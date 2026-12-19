# HUMBLE MUSIC — Theme Toggle & Screenshot ScrollStack

## Theme toggle repair
- Moved the theme controller into the HTML shell so it initializes independently of the Vite page module.
- Uses delegated document click handling, so dynamically rendered desktop and mobile controls both work.
- Persists the selected theme in localStorage and synchronizes both controls.
- Adds accessible labels and pressed state.
- Applies the theme attribute before the app renders and retains the circular wipe transition.
- Added explicit light-theme styling for the major site surfaces, typography, cards, navigation and footer.

## Screenshot ScrollStack
- Replaced the normal screenshot grid with five sticky cards.
- Cards reveal as they enter the viewport and stack at stepped positions during page scroll.
- Layout adapts to desktop and mobile widths.
- Uses native JavaScript and CSS to match the supplied React Bits interaction without requiring a React rewrite.
- Respects reduced-motion preferences.

## Validation
- `node --check` passed for the main JavaScript module.
- `node --check` passed for the standalone theme controller.
- ZIP integrity checked after packaging.
