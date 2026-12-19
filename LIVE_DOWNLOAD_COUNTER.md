# Live download counter

- The website requests public release assets from the GitHub Releases API for `humblelyy/Humble-Music-Player-`.
- It sums `download_count` across the first 100 published releases and animates the result with a CountUp-style easing animation.
- The total refreshes every five minutes while the page is visible.
- If GitHub's public API is unavailable or rate-limited, the UI displays an unavailable state rather than inventing a number.
- The supplied React Bits component targets React + `motion/react`; this site currently renders through vanilla JavaScript (`src/main.js`). The counter therefore uses a small native implementation with the same view-triggered count-up behaviour and no new dependency.
- GitHub's download count is not instantaneous analytics: GitHub updates the asset download counts, and this website reflects the latest value returned by the API.
