# HUMBLE MUSIC — Screenshot Visibility & Copy Cleanup

## Screenshots
- Confirmed all five supplied screenshot files are present in `public/assets/app-screens/`.
- Fixed the gallery so screenshot cards and images are visible by default, rather than starting at `opacity: 0` and relying on an observer to reveal them.
- Kept a gentle scroll-entry animation when the observer runs; it is no longer required for visibility.
- Added explicit image dimensions and async decoding to reduce layout shifts.

## Copy and readability
- Reworked prominent marketing copy into shorter, more natural wording.
- Improved contrast for body copy, headings, labels, metadata and screenshot captions in both themes.
- Increased line-height for more comfortable reading.
- No literal AI labels or AI feature references were present in the current website copy; no AI feature has been added.

## Validation
- `node --check src/main.js` passed.
- Confirmed all five screenshot assets exist.
- ZIP integrity checked after packaging.
