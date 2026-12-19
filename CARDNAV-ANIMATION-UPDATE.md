# HUMBLE MUSIC — CardNav Animation Update

- Replaced the previous horizontal navigation and separate mobile menu with a full-width CardNav-inspired expandable navigation.
- The bar has a menu/close morphing hamburger, centered HUMBLE MUSIC logo, theme toggle, and download CTA.
- Clicking Menu expands the panel with three large cards: Discover, Explore, and HUMBLE Studio.
- Cards rise into place with staggered delays; the panel expands with a smooth spring-like easing.
- Links close the menu after selection; outside click and Escape close it too.
- Responsive layout switches to stacked cards on mobile.
- Preserves the existing dark/light theme toggle and the app's current routes.
- Uses native JavaScript and CSS in the existing Vite app; no React rewrite or additional dependencies required.
- `node --check src/main.js` passed. Full Vite build not run because dependencies are not installed in this workspace.
