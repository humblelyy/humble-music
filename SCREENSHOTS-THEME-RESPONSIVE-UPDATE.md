# HUMBLE MUSIC — Screenshots, Theme Wipe & Responsive Update

## Real app screenshots
The five screenshots supplied in the December 19, 2026 ZIP are copied into `public/assets/app-screens/`:
- `home.jpeg`
- `search.jpeg`
- `library.jpeg`
- `artist-page.jpeg`
- `now-playing.jpeg`

The homepage's latest-build screenshot gallery references these real images. The HUMBLE UI interface preview uses the supplied home and now-playing screenshots.

## Dark / light mode
- Added a persistent theme toggle to desktop navigation and the mobile menu.
- Dark premium emerald theme remains the default.
- Light theme uses warm ivory, muted forest green and antique brass.
- Theme choice is saved in localStorage.
- Theme changes use a circular clip-path wipe from the toggle's pointer position.
- The wipe and transitions respect reduced-motion preferences.

## Responsive work
- Refined desktop navigation and tablet breakpoints.
- Added dedicated tablet, mobile and narrow-phone layouts.
- Adjusted typography, spacing, screenshot grid, buttons, menu and card sizing.
- Improved touch target sizing and prevented horizontal overflow in key layouts.

## Run
`npm install`
`npm run dev`
