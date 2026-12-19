# HUMBLE MUSIC — Luxury Motion Update

## Visual direction
- Replaced the electric-lime/olive palette with deep charcoal, muted emerald, warm ivory, and restrained champagne gold.
- Kept the dark neo-brutalist structure but softened borders, corners, shadows, and contrast for a more premium music-product feel.
- Palette balance: approximately 60% deep charcoal, 30% emerald surfaces, 10% champagne accent.

## Motion
- Added a vanilla-JavaScript FallingText interaction: pointer/focus activation scatters individual words and restores them after two seconds.
- Added ScrollFloat-inspired character-by-character entrance motion on key section headings.
- Added ScrollReveal-inspired word-level blur/rise reveal on selected copy.
- All effects use IntersectionObserver/CSS and respect `prefers-reduced-motion`.

## Architecture
The current website entry point is vanilla JavaScript. These interactions reproduce the supplied React Bits behaviours without adding a separate React rendering root or extra runtime dependencies.
