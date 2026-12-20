import './style.css'

const ROOT = ''
// DOWNLOAD LINKS: Update RELEASE.arm64 / RELEASE.arm32 when new APKs are published.
// iOS and Android TV are intentionally unavailable until official packages are ready.
const RELEASE = {
  tag: 'https://github.com/humblelyy/Humble-Music-Player-/releases/tag/v2.0.0',
  arm32: '',
  arm64: 'https://github.com/humblelyy/Humble-Music-Player-/releases/download/v2.0.0/Humble_Music_v2.0.0.apk',
}
const app = document.querySelector('#app')
const path = window.location.pathname.replace(/\/+$/, '') || '/'
const logo = '/assets/humble-music-classic-logo.webp'

const platformMarks = {
  android: `<img src="/assets/platforms/android.svg" alt="" aria-hidden="true">`,
  apple: `<img src="/assets/platforms/apple.svg" alt="" aria-hidden="true">`,
  androidtv: `<img src="/assets/platforms/android-tv.svg" alt="" aria-hidden="true">`
}

const nav = `
<header class="site-header cardnav-header">
  <div class="cardnav-shell wrap">
    <div class="card-nav" data-card-nav data-open="false">
      <div class="card-nav__panel">
        <div class="card-nav__bar">
          <button class="card-nav__menu" type="button" data-cardnav-toggle aria-expanded="false" aria-controls="cardnav-content">
            <span class="card-nav__burger" aria-hidden="true"><span class="card-nav__line card-nav__line--top"></span><span class="card-nav__line card-nav__line--bottom"></span></span>
            <span class="card-nav__menu-label"><span class="card-nav__word card-nav__word--open">Menu</span><span class="card-nav__word card-nav__word--close">Close</span></span>
          </button>
          <a class="card-nav__logo" href="/" aria-label="HUMBLE MUSIC home"><img src="${logo}" alt="HUMBLE MUSIC"/></a>
          <div class="card-nav__actions">
            <a class="card-nav__cta" href="/download">Get HUMBLE <span>↗</span></a>
          </div>
        </div>
        <div class="card-nav__content" id="cardnav-content" aria-hidden="true">
          <div class="card-nav__cards">
            <section class="card-nav__card">
              <div class="card-nav__card-head"><span class="card-nav__label">Discover</span><p class="card-nav__description">Explore the app and everything inside it.</p></div>
              <ul class="card-nav__links"><li><a class="card-nav__link" href="/#about">About HUMBLE <span class="card-nav__arrow">↗</span></a></li><li><a class="card-nav__link" href="/#latest-screens">App screenshots <span class="card-nav__arrow">↗</span></a></li></ul>
            </section>
            <section class="card-nav__card">
              <div class="card-nav__card-head"><span class="card-nav__label">Explore</span><p class="card-nav__description">Get the latest build and release information.</p></div>
              <ul class="card-nav__links"><li><a class="card-nav__link" href="/download">Download app <span class="card-nav__arrow">↗</span></a></li><li><a class="card-nav__link" href="/updates">What's new <span class="card-nav__arrow">↗</span></a></li></ul>
            </section>
            <section class="card-nav__card">
              <div class="card-nav__card-head"><span class="card-nav__label">HUMBLE Studio</span><p class="card-nav__description">Meet the creator and find the project links.</p></div>
              <ul class="card-nav__links"><li><a class="card-nav__link" href="/dev">Developer <span class="card-nav__arrow">↗</span></a></li><li><a class="card-nav__link" href="https://github.com/humblelyy" target="_blank" rel="noreferrer">GitHub <span class="card-nav__arrow">↗</span></a></li></ul>
            </section>
            <section class="card-nav__card card-nav__support">
              <div class="card-nav__card-head"><span class="card-nav__label">Support</span><p class="card-nav__description">Found an issue or have an idea? Send it to us.</p></div>
              <ul class="card-nav__links"><li><a class="card-nav__link" href="/report">Report a bug / feedback <span class="card-nav__arrow">↗</span></a></li></ul>
            </section>
          </div>
          <div class="card-nav__bottom"><span>HUMBLE MUSIC <i>— Your music. Your space.</i></span><a href="/download">Get the latest version ↗</a></div>
        </div>
        <span class="card-nav__rim" aria-hidden="true"></span>
      </div>
    </div>
  </div>
</header>
<div class="site-support-notice" role="note">
  <span class="site-support-notice__icon" aria-hidden="true">♡</span>
  <span><strong>A little support keeps HUMBLE MUSIC going.</strong> This website displays ads to help cover hosting, development and maintenance costs. Thanks for understanding.</span>
</div>`

const footer = `
<section class="site-ad-section wrap" aria-label="Advertisement">
  <div class="site-ad-section__head">
    <span class="site-ad-section__eyebrow">SUPPORTED BY ADS</span>
    <span class="site-ad-section__label">ADVERTISEMENT</span>
  </div>
  <div class="site-ad-section__slot" id="humble-footer-ad">
    <span class="site-ad-section__mark" aria-hidden="true">H</span>
    <strong>Advertisement space</strong>
    <p>Ads help us cover hosting, development and maintenance costs. Thank you for supporting HUMBLE MUSIC.</p>
    <a class="humble-sponsored-link" href="https://uplcm.com/4/12530772" target="_blank" rel="sponsored noopener noreferrer">Visit sponsor ↗</a>
  </div>
</section>
<footer class="footer wrap">
  <div class="footer-main"><div class="brand footer-brand"><img src="${logo}" alt=""/><span>HUMBLE<span class="brand-light"> MUSIC</span></span></div><p>A music app for Android, made by HUMBLE Studio.</p></div>
  <div class="footer-links"><a href="/download">Download</a><a href="/updates">Updates</a><a href="/report">Report a bug</a><a href="https://github.com/humblelyy/Humble-Music-Player-/releases" target="_blank" rel="noopener">GitHub releases ↗</a><a href="/privacy">Privacy</a><a href="/cookies">Cookies</a><a href="/terms">Terms</a></div>
  <div class="footer-bottom"><span>© ${new Date().getFullYear()} HUMBLE Studio</span><span>Independent project · Not affiliated with Spotify</span></div>
</footer>`

const home = `${nav}<main>
<section class="hero wrap">
  <div class="hero-copy reveal"><div class="eyebrow"><span class="eyebrow-line"></span> HUMBLE MUSIC · ANDROID</div><h1>A music player that feels like yours.<br><span class="hero-italic">Made for the way you listen.</span></h1><p class="hero-description" data-scroll-reveal>Your playlists, saved tracks and everyday listening — all in one place.</p><div class="hero-actions"><a class="button button-light" href="/download">Get HUMBLE <span>↗</span></a><a class="text-button" href="#latest-screens">View app screens <span>↓</span></a></div><div class="hero-footnote"><span class="availability-dot"></span> Available for Android <span class="footnote-divider">/</span> iOS and Android TV coming soon</div></div>
  <div class="hero-visual reveal"><div class="hero-glow"></div><div class="hero-device device-back"><img src="/assets/app-screens/now-playing.jpeg" alt="HUMBLE MUSIC now playing screen"/></div><div class="hero-device device-front"><img src="/assets/app-screens/home.jpeg" alt="HUMBLE MUSIC home screen"/></div><div class="floating-note"><span class="note-dot"></span><span><b>One focused experience</b><small>HUMBLE MUSIC for Android</small></span></div><div class="visual-index">H / 02</div></div>
</section>

<section class="intro-section wrap" id="about"><div class="section-kicker">01 — ABOUT THE APP</div><div class="intro-grid"><h2 data-scroll-float>Made for your<br><span>music routine.</span></h2><div class="intro-copy"><p data-scroll-reveal>Sign in with Spotify to access your playlists, liked songs and library in one clean, unified interface.</p><a class="inline-link" href="#latest-screens">Explore the app <span>↗</span></a></div></div></section>


<section class="falling-feature wrap" aria-label="Interactive HUMBLE MUSIC message">
  <div class="falling-feature-head">
    <span class="section-kicker">A DIFFERENT WAY TO LISTEN</span>
    <span class="falling-hint">MOVE YOUR POINTER OVER THE WORDS</span>
  </div>
  <div class="falling-stage" data-falling-text>
    <p class="falling-copy" data-falling-copy>Some things are made to be heard. Let the music <span class="falling-highlight">move</span> you, and let the noise <span class="falling-highlight">fall away.</span></p>
  </div>
</section>
<section class="live-stats-section wrap" aria-labelledby="live-stats-title">
  <div class="live-stats-panel">
    <div class="live-stats-copy">
      <div class="section-kicker">LIVE PROJECT STATS / GITHUB</div>
      <h2 id="live-stats-title">The community<br><em>keeps it playing.</em></h2>
      <p>This count comes from the HUMBLE MUSIC GitHub releases and updates automatically.</p>
    </div>
    <div class="live-stat" aria-live="polite" aria-atomic="true">
      <span class="live-stat-label"><i class="live-pulse"></i> TOTAL APK DOWNLOADS</span>
      <strong class="count-up-text" data-live-downloads data-from="0" data-duration="1">—</strong>
      <span class="live-stat-foot" data-download-status>Loading download count…</span>
    </div>
  </div>
</section>
<section class="latest-screens-section wrap" id="latest-screens" aria-labelledby="latest-screens-title">
  <div class="section-kicker">02 — THE APP INTERFACE</div>
  <div class="latest-screens-heading">
    <div><h2 id="latest-screens-title">The HUMBLE MUSIC <em>experience.</em></h2><p>Here’s a look at the app, one screen at a time.</p></div>
    <span class="latest-screens-count">ONE INTERFACE / 05 SCREENS</span>
  </div>
  <div class="scroll-stack-gallery" data-scroll-stack-gallery>
    <figure class="latest-screen-card scroll-stack-card" data-stack-index="0" style="--stack-top:92px;z-index:1"><div class="latest-screen-image"><img src="/assets/app-screens/home.jpeg" alt="HUMBLE MUSIC home screen with playlists and daily mixes" loading="eager" decoding="async" width="716" height="1599"></div><figcaption><span>01</span><strong>Home</strong><small>Discover & daily mixes</small></figcaption><span class="scroll-stack-card__shade" aria-hidden="true"></span></figure>
    <figure class="latest-screen-card scroll-stack-card" data-stack-index="1" style="--stack-top:108px;z-index:2"><div class="latest-screen-image"><img src="/assets/app-screens/library.jpeg" alt="HUMBLE MUSIC search and browse screen" loading="lazy" decoding="async" width="716" height="1599"></div><figcaption><span>02</span><strong>Search</strong><small>Browse music & genres</small></figcaption><span class="scroll-stack-card__shade" aria-hidden="true"></span></figure>
    <figure class="latest-screen-card scroll-stack-card" data-stack-index="2" style="--stack-top:124px;z-index:3"><div class="latest-screen-image"><img src="/assets/app-screens/artist-page.jpeg" alt="HUMBLE MUSIC library screen" loading="lazy" decoding="async" width="716" height="1599"></div><figcaption><span>03</span><strong>Your library</strong><small>Saved music in one place</small></figcaption><span class="scroll-stack-card__shade" aria-hidden="true"></span></figure>
    <figure class="latest-screen-card scroll-stack-card" data-stack-index="3" style="--stack-top:140px;z-index:4"><div class="latest-screen-image"><img src="/assets/app-screens/search.jpeg" alt="HUMBLE MUSIC artist page" loading="lazy" decoding="async" width="716" height="1599"></div><figcaption><span>04</span><strong>Artist page</strong><small>Profiles & popular tracks</small></figcaption><span class="scroll-stack-card__shade" aria-hidden="true"></span></figure>
    <figure class="latest-screen-card scroll-stack-card" data-stack-index="4" style="--stack-top:156px;z-index:5"><div class="latest-screen-image"><img src="/assets/app-screens/now-playing.jpeg" alt="HUMBLE MUSIC now playing screen" loading="lazy" decoding="async" width="716" height="1599"></div><figcaption><span>05</span><strong>Now playing</strong><small>Playback & track controls</small></figcaption><span class="scroll-stack-card__shade" aria-hidden="true"></span></figure>
  </div>
</section>
<section class="details-section"><div class="wrap details-inner"><div class="section-kicker">03 — APP DETAILS</div><h2 data-scroll-float>Everything you need to <em>enjoy your music.</em></h2><div class="detail-grid"><article><span class="detail-number">01</span><div class="detail-symbol">♫</div><h3>Spotify library</h3><p>Find your playlists, liked songs and saved tracks together.</p></article><article><span class="detail-number">02</span><div class="detail-symbol">◈</div><h3>No audio ads</h3><p>Listen without Spotify Free audio ads.</p></article><article><span class="detail-number">03</span><div class="detail-symbol">♬</div><h3>Lossless support</h3><p>Lossless playback is available when the source and your device support it.</p></article><article><span class="detail-number">04</span><div class="detail-symbol">↗</div><h3>Audio quality</h3><p>Pick the audio quality that works best for your device.</p></article></div></div></section>
<section class="platform-section wrap"><div class="section-kicker">04 — PLATFORMS</div><div class="platform-heading"><h2 data-scroll-float>Available <em>platforms.</em></h2><p>HUMBLE MUSIC is available on Android. Other versions aren't ready yet.</p></div><div class="platform-grid"><a class="platform-card available" href="/download"><div class="platform-icon android-icon">${platformMarks.android}</div><div><h3>Android</h3><p>Available now · ARM64 / ARM32</p></div><span class="platform-arrow">↗</span></a><div class="platform-card coming" aria-disabled="true" title="Unavailable"><div class="platform-icon apple-icon">${platformMarks.apple}</div><div><h3>iOS</h3><p>Coming soon</p></div><span class="coming-label"> UNAVAILABLE </span></div><div class="platform-card coming" aria-disabled="true" title="Unavailable"><div class="platform-icon tv-icon">${platformMarks.androidtv}</div><div><h3>Android TV</h3><p>Coming soon</p></div><span class="coming-label">UNAVAILABLE </span></div></div></section>
<section class="closing-cta wrap"><div><div class="section-kicker">05 — DOWNLOAD</div><h2>Your music.<br><em>Your interface.</em></h2></div><a class="button button-light" href="/download">Download for Android <span>↗</span></a></section>
</main>${footer}`

// MANUAL PLATFORM LINK CONFIGURATION: Android APK URLs are defined in RELEASE.arm64 and RELEASE.arm32 above.
// iOS: paste the App Store/TestFlight/IPA distribution URL into its future-platform card href when released.
// Android TV: paste the Android TV APK/release URL into its future-platform card href when released.
// What's New: edit public/update.json (latestVersion, releaseDate, changelog array) — preview and /updates page both read it.
const download = `${nav}<main class="subpage wrap download-page"><div class="section-kicker">HUMBLE MUSIC / DOWNLOAD</div><div class="download-heading"><h1>Download<br><em>HUMBLE MUSIC.</em></h1><p>Choose the Android download that matches your phone.</p></div>
<section class="platform-downloads"><article class="download-platform selected"><div class="download-platform-head"><span class="platform-icon brand-platform-icon"><img src="/assets/platforms/android.svg" alt="Android logo"></span><span class="availability-pill"><i></i> AVAILABLE NOW</span></div><h2>Android</h2><p>Choose the version that matches your phone.</p><div class="architecture-grid"><article class="architecture-card"><div class="architecture-top"><strong>64</strong><span>RECOMMENDED</span></div><h3>ARM 64-bit</h3><p>For most newer Android phones.<br><code>arm64-v8a</code></p><button class="button button-light download-trigger" data-arch="arm64">Download ARM64 <span>↓</span></button></article><article class="architecture-card"><div class="architecture-top"><strong>32</strong><span>COMPATIBILITY</span></div><h3>ARM 32-bit</h3><p>For older phones that use a 32-bit processor.<br><code>armeabi-v7a</code></p><button class="button button-outline download-trigger" data-arch="arm32">Download ARM32 <span>↓</span></button></article></div><div class="release-info"><span>Current release <b id="release-version">2.3.1</b></span><a href="${RELEASE.tag}" target="_blank" rel="noopener">View release notes ↗</a></div></article>
<div class="future-platforms"><article class="coming-platform" aria-disabled="true"><div class="platform-icon apple-icon">${platformMarks.apple}</div><div><h3>iOS</h3><p>We're working on it.</p></div><span class="coming-label">COMING SOON</span></article><article class="coming-platform" aria-disabled="true"><div class="platform-icon tv-icon">${platformMarks.androidtv}</div><div><h3>Android TV</h3><p>A bigger-screen experience is on the way.</p></div><span class="coming-label">COMING SOON </span></article></div></section>

<section class="download-live-strip" aria-live="polite">
  <div><span class="section-kicker">COMMUNITY DOWNLOADS</span><strong class="count-up-text" data-live-downloads data-from="0" data-duration="1">—</strong><span>total APK downloads</span></div>
  <small data-download-status>Loading download count…</small>
</section>
<section class="download-help"><div><div class="section-kicker">NOT SURE WHICH ONE?</div><h2>64-bit or 32-bit?</h2></div><p>Most newer Android phones use ARM64. ARM32 is for older devices. If you're unsure, check your phone's processor details before downloading.</p></section><p class="download-note">Only download APK files from the official HUMBLE MUSIC release links. Android may ask you to allow installation from your browser or file manager.</p></main>${footer}`

const updates = `${nav}<main class="subpage wrap legal-page"><div class="section-kicker">HUMBLE MUSIC / RELEASE NOTES</div><div class="download-heading"><h1>What's<br><em>new.</em></h1><p>See what changed in each release.</p></div><section class="release-card"><div class="release-card-top"><span class="availability-pill"><i></i> CURRENT RELEASE</span><a href="${RELEASE.tag}" target="_blank" rel="noopener">GitHub release ↗</a></div><h2 id="updates-version">HUMBLE MUSIC 2.0.0</h2><p class="release-date" id="release-date">Published 10 November 2026</p><ul id="updates-changelog"><li>Release details will appear here when a new version is published.</li></ul><div class="release-card-bottom"><span>HUMBLE MUSIC</span><span>VERSION <b id="release-version-small">2.3.1</b></span></div></section></main>${footer}`

const privacy = `${nav}<main class="subpage wrap legal-page"><div class="section-kicker">HUMBLE STUDIO / LEGAL</div><div class="download-heading"><h1>Privacy<br><em>policy.</em></h1><p>Last updated: 17 November 2026</p></div><section class="legal-content"><h2>1. About this website</h2><p>This website provides information about HUMBLE MUSIC and links to official Android releases. It is operated as an independent project by HUMBLE Studio.</p><h2>2. Information and server logs</h2><p>This website does not currently provide account registration or a contact form. The hosting provider may process standard technical and security logs, including IP address, request time and browser information, to deliver and protect the service.</p><h2>3. Local storage</h2><p>The website may use browser storage for basic interface preferences. These values remain in your browser.</p><h2>4. Third-party services</h2><p>Download links open GitHub Releases. These services may process data under their own privacy policies. This website does not control third-party services.</p><h2>5. Music service account</h2><p>HUMBLE MUSIC connects to Spotify using a Spotify account. Spotify's own privacy policy and terms govern Spotify's handling of account and listening data. Review the app's disclosures and the relevant service policies before use.</p><h2>6. Advertising</h2><p>This website does not intentionally load third-party advertising scripts, advertising placements, or advertising redirects.</p><h2>7. Contact</h2><p>For questions, visit <a href="https://maheshmadhav.vercel.app/" target="_blank" rel="noopener">the developer website</a>.</p></section></main>${footer}`

const cookies = `${nav}<main class="subpage wrap legal-page"><div class="section-kicker">HUMBLE STUDIO / LEGAL</div><div class="download-heading"><h1>Cookie<br><em>notice.</em></h1><p>Last updated: 17 November 2026</p></div><section class="legal-content"><h2>Current website storage</h2><p>This website may use browser storage for basic interface preferences. It does not intentionally load third-party advertising scripts.</p><h2>Third-party links</h2><p>When you follow a GitHub release link, that service may use its own cookies or similar technologies under its own policies.</p><h2>Advertising</h2><p>No third-party advertising placements or advertising redirects are intentionally included in this website build.</p><h2>Manage your preferences</h2><p>You can clear this site's stored preferences through your browser's site-data settings.</p></section></main>${footer}`

const terms = `${nav}<main class="subpage wrap legal-page"><div class="section-kicker">HUMBLE STUDIO / LEGAL</div><div class="download-heading"><h1>Terms of<br><em>use.</em></h1><p>Last updated: 17 November 2026</p></div><section class="legal-content"><h2>1. Independent project</h2><p>HUMBLE MUSIC is an independent project by HUMBLE Studio. It is not affiliated with, endorsed by, or sponsored by Spotify. Third-party names and trademarks belong to their respective owners.</p><h2>2. Downloads</h2><p>Use the official GitHub release links provided on this website. Check device architecture and compatibility before installing an APK. You are responsible for deciding whether to install software on your device.</p><h2>3. Third-party platforms</h2><p>Spotify, GitHub and other third-party services operate under their own terms and policies. HUMBLE Studio does not control these services.</p><h2>4. Availability and changes</h2><p>Features, releases, links and platform availability may change. We may update, suspend or remove website content.</p><h2>5. No warranty</h2><p>The website and its information are provided on an as-available basis. We do not guarantee uninterrupted availability or compatibility with every device.</p><h2>6. Contact</h2><p>For questions, visit <a href="https://maheshmadhav.vercel.app/" target="_blank" rel="noopener">the developer website</a>.</p></section></main>${footer}`


const report = `${nav}<main class="subpage wrap report-page">
<div class="section-kicker">HUMBLE MUSIC / SUPPORT</div>
<div class="download-heading"><h1>Found a bug?<br><em>Tell us about it.</em></h1><p>Something not working right? Send us the details. The more you share, the easier it is to track down.</p></div>
<form class="report-form" id="bug-report-form">
<div class="report-form-intro"><span class="report-icon">↗</span><div><h2>Bug report & feedback</h2><p>Fill in what happened. You’ll review and submit the report through GitHub.</p></div></div>
<div class="report-fields">
<label class="report-field"><span>What do you want to send?</span><select name="type" required><option value="Bug report">Report a bug</option><option value="Feature request">Suggest a feature</option><option value="General feedback">Share feedback</option></select></label>
<label class="report-field"><span>Short title</span><input name="title" required maxlength="100" placeholder="e.g. App closes when I open my library"></label>
<label class="report-field"><span>What happened?</span><textarea name="description" required rows="6" maxlength="5000" placeholder="Tell us what you were doing, what you expected, and what happened instead…"></textarea></label>
<div class="report-field-row"><label class="report-field"><span>App version</span><input name="version" placeholder="e.g. 2.3.1"></label><label class="report-field"><span>Device / Android version</span><input name="device" placeholder="e.g. Pixel 8 · Android 15"></label></div>
<label class="report-field"><span>Steps to reproduce <small>(optional)</small></span><textarea name="steps" rows="3" maxlength="2000" placeholder="1. Open the app…&#10;2. Tap…&#10;3. The issue appears…"></textarea></label>
<label class="report-field"><span>Additional details <small>(optional)</small></span><textarea name="extra" rows="3" maxlength="2000" placeholder="Anything else that might help us?"></textarea></label>
</div>
<div class="report-submit-row"><button class="fold-send" id="fold-send-report" type="submit"><span class="fold-send__flap" aria-hidden="true"></span><span class="fold-send__plane" aria-hidden="true">➤</span><span class="fold-send__label">Send report</span></button><p class="report-submit-note" id="report-submit-note" aria-live="polite">Your report opens as a GitHub issue for you to review before submitting.</p></div>
</form>
<p class="report-privacy-note">Please don't include passwords, access tokens, or private account information in a report.</p>
</main>${footer}`

const pages = {'/': home, '/report': report, '/download': download, '/updates': updates, '/privacy': privacy, '/cookies': cookies, '/terms': terms}
app.innerHTML = pages[path] || home
if (!pages[path]) history.replaceState({}, '', '/')

// Persistent floating support launcher + quick report modal on every route.
const reportFormMarkup = report.match(/<form class="report-form" id="bug-report-form">[\s\S]*?<\/form>/)?.[0] || ''
const floatingFormMarkup = reportFormMarkup.replace('id="bug-report-form"','id="floating-bug-report-form"').replace('id="fold-send-report"','id="floating-fold-send-report"').replace('id="report-submit-note"','id="floating-report-submit-note"')
document.body.insertAdjacentHTML('beforeend', `
  <button class="report-fab" type="button" aria-haspopup="dialog" aria-controls="report-quick-dialog" aria-expanded="false"><span class="report-fab__icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8A8.5 8.5 0 0 1 8.7 3.9a8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5Z"/><path d="M12 8v8M8 12h8"/></svg></span><span>Report an issue</span></button>
  <div class="report-dialog" id="report-quick-dialog" aria-hidden="true">
    <button class="report-dialog__backdrop" type="button" data-report-close aria-label="Close report form"></button>
    <section class="report-dialog__panel" role="dialog" aria-modal="true" aria-labelledby="report-dialog-title">
      <div class="report-dialog__top"><div><span class="section-kicker">HUMBLE MUSIC / SUPPORT</span><h2 id="report-dialog-title">How can we help?</h2><p>Send a bug report, feature idea or feedback.</p></div><button class="report-dialog__close" type="button" data-report-close aria-label="Close">×</button></div>
      ${floatingFormMarkup}
      <p class="report-privacy-note">Your report will open as a pre-filled GitHub issue. Review it there and click Submit new issue.</p>
    </section>
  </div>`)
const reportDialog = document.querySelector('#report-quick-dialog')
const reportFab = document.querySelector('.report-fab')
function setReportDialog(open) {
  reportDialog?.classList.toggle('is-open', open)
  reportDialog?.setAttribute('aria-hidden', String(!open))
  reportFab?.setAttribute('aria-expanded', String(open))
  document.body.classList.toggle('report-dialog-open', open)
  if (open) reportDialog?.querySelector('input[name="title"]')?.focus()
}
reportFab?.addEventListener('click', () => setReportDialog(true))
reportDialog?.querySelectorAll('[data-report-close]').forEach(el => el.addEventListener('click', () => setReportDialog(false)))
document.addEventListener('keydown', event => { if (event.key === 'Escape' && reportDialog?.classList.contains('is-open')) setReportDialog(false) })

function wireReportForm(form) {
 if (!form || form.dataset.reportWired === 'true') return
 form.dataset.reportWired = 'true'
 const sendButton = form.querySelector('.fold-send')
 const note = form.querySelector('.report-submit-note')
 const label = sendButton?.querySelector('.fold-send__label')
 const plane = sendButton?.querySelector('.fold-send__plane')
 const flap = sendButton?.querySelector('.fold-send__flap')
 form.addEventListener('submit', async event => {
  event.preventDefault()
  if (!form.reportValidity() || sendButton.disabled) return
  const data = new FormData(form)
  const title = `[${data.get('type')}] ${String(data.get('title')).trim()}`
  const body = [
   `### Description\n${data.get('description')}`,
   `### App version\n${data.get('version') || 'Not provided'}`,
   `### Device / Android version\n${data.get('device') || 'Not provided'}`,
   `### Steps to reproduce\n${data.get('steps') || 'Not provided'}`,
   `### Additional details\n${data.get('extra') || 'Not provided'}`
  ].join('\n\n')
  const issueUrl = `https://github.com/humblelyy/Humble-Music-Player-/issues/new?title=${encodeURIComponent(title)}&body=${encodeURIComponent(body)}`
  // Open synchronously from the click so browsers do not block the tab.
  const githubTab = window.open('about:blank', '_blank')
  if (!githubTab) {
   sendButton.classList.remove('is-success','is-sending'); sendButton.classList.add('is-error')
   label.textContent = 'Allow pop-ups & retry'
   if (note) note.textContent = 'Your browser blocked the GitHub tab. Allow pop-ups for this site, then try again.'
   return
  }
  sendButton.disabled = true
  sendButton.classList.remove('is-error','is-success','is-sending')
  // Force a clean animation restart on every submission.
  void sendButton.offsetWidth
  sendButton.classList.add('is-sending')
  label.textContent = 'Sending'
  plane.textContent = '➤'
  if (note) note.textContent = 'Folding your report…'
  const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  try {
   if (!reduced && flap && plane && flap.animate && plane.animate) {
    const foldAnimation = flap.animate(
     [{transform:'perspective(180px) rotateX(0deg)',opacity:.85},{transform:'perspective(180px) rotateX(155deg)',opacity:1}],
     {duration:480,easing:'cubic-bezier(.22,1,.36,1)',fill:'forwards'}
    )
    await foldAnimation.finished
    if (note) note.textContent = 'Sending your report…'
    const flightAnimation = plane.animate(
     [{transform:'translate(0,0) rotate(0deg) scale(1)',opacity:1},
      {transform:'translate(9px,-7px) rotate(-18deg) scale(1.05)',opacity:1,offset:.55},
      {transform:'translate(34px,-44px) rotate(-38deg) scale(.55)',opacity:0}],
     {duration:570,easing:'cubic-bezier(.22,1,.36,1)',fill:'forwards'}
    )
    await flightAnimation.finished
   } else {
    await new Promise(resolve => window.setTimeout(resolve, 1050))
   }
   githubTab.location.href = issueUrl
   sendButton.classList.remove('is-sending'); sendButton.classList.add('is-success')
   label.textContent = 'Ready on GitHub'; plane.textContent = '✓'
   if (note) note.textContent = 'Your report is filled in on GitHub. Review it there, then click “Submit new issue” to publish it.'
  } catch (error) {
   githubTab.close()
   sendButton.classList.remove('is-sending'); sendButton.classList.add('is-error')
   label.textContent = 'Try again'
   if (note) note.textContent = 'The send animation was interrupted. Please try again.'
  } finally {
   sendButton.disabled = false
  }
 })
}
document.querySelectorAll('.report-form').forEach(wireReportForm)

// CardNav-style full-width animated navigation (native JS implementation).
const cardNav = document.querySelector('[data-card-nav]')
const cardNavToggle = document.querySelector('[data-cardnav-toggle]')
const cardNavContent = document.querySelector('#cardnav-content')
let cardNavOpen = false
let cardNavTimer = 0
function setCardNav(open) {
  if (!cardNav || !cardNavToggle || !cardNavContent || cardNavOpen === open) return
  cardNavOpen = open
  cardNav.dataset.open = String(open)
  cardNav.dataset.shown = String(open)
  cardNavToggle.setAttribute('aria-expanded', String(open))
  cardNavToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu')
  cardNavContent.setAttribute('aria-hidden', String(!open))
  cardNavContent.querySelectorAll('a').forEach(link => link.tabIndex = open ? 0 : -1)
  if (open) {
    cardNavContent.querySelectorAll('.card-nav__card').forEach((card, index) => {
      card.style.transitionDelay = `${index * 90}ms`
    })
  } else {
    cardNavContent.querySelectorAll('.card-nav__card').forEach(card => card.style.transitionDelay = '0ms')
  }
}
cardNavToggle?.addEventListener('click', () => setCardNav(!cardNavOpen))
cardNavContent?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setCardNav(false)))
document.addEventListener('pointerdown', event => {
  if (cardNavOpen && cardNav && !cardNav.contains(event.target)) setCardNav(false)
})
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && cardNavOpen) {
    setCardNav(false)
    cardNavToggle?.focus()
  }
})

// Release data is shared by the download page and the update page.
async function loadReleaseManifest() {
  try {
    const response = await fetch(`/update.json?v=${Date.now()}`, {cache:'no-store'})
    if (!response.ok) throw new Error(`Manifest returned ${response.status}`)
    const release = await response.json()
    const version = String(release.latestVersion || '2.0.0')
    document.querySelectorAll('#release-version, #release-version-small').forEach(node => node.textContent = version)
    const updatesVersion = document.querySelector('#updates-version'); if (updatesVersion) updatesVersion.textContent = `HUMBLE MUSIC ${version}`
    const date = document.querySelector('#release-date'); if (date && release.releaseDate) date.textContent = `Published ${new Date(`${release.releaseDate}T12:00:00`).toLocaleDateString('en-IN',{day:'numeric',month:'long',year:'numeric'})}`
    const previewVersion = document.querySelector('#preview-version'); if (previewVersion) previewVersion.textContent = `HUMBLE MUSIC ${version}`
    const previewList = document.querySelector('#preview-changelog'); if (previewList) { const changes = Array.isArray(release.changelog) ? release.changelog : []; previewList.innerHTML = ''; (changes.slice(0,3).length ? changes.slice(0,3) : ['Latest updates will appear here.']).forEach(item => { const li = document.createElement('li'); li.textContent = item; previewList.append(li) }) }
    const list = document.querySelector('#updates-changelog')
    if (list) { const items = Array.isArray(release.changelog) ? release.changelog : []; list.innerHTML = ''; (items.length ? items : ['Release notes will be published with each version.']).forEach(item => { const li = document.createElement('li'); li.textContent = item; list.append(li) }) }
  } catch (error) { console.warn('HUMBLE MUSIC release manifest could not be loaded.', error) }
}
loadReleaseManifest()

// Ad-supported download interstitial: clearly disclosed, cancellable, and time-limited.
document.querySelectorAll('.download-trigger').forEach(button => {
  const arch = button.dataset.arch
  const url = arch === 'arm64' ? RELEASE.arm64 : RELEASE.arm32
  if (!url) {
    button.disabled = true
    button.textContent = 'Not available in this release'
    button.setAttribute('aria-disabled', 'true')
    return
  }

  button.addEventListener('click', () => {
    if (document.querySelector('.download-ad-modal')) return

    let remaining = 20
    let intervalId = null
    const modal = document.createElement('div')
    modal.className = 'download-ad-modal'
    modal.setAttribute('role', 'dialog')
    modal.setAttribute('aria-modal', 'true')
    modal.setAttribute('aria-labelledby', 'download-ad-title')
    modal.innerHTML = `
      <div class="download-ad-backdrop" data-ad-close></div>
      <section class="download-ad-card">
        <button class="download-ad-close" type="button" aria-label="Cancel download" data-ad-close>×</button>
        <span class="download-ad-kicker">SUPPORTED BY ADS</span>
        <h2 id="download-ad-title">Your download is almost ready.</h2>
        <p class="download-ad-copy">This website displays ads to help cover hosting, development and maintenance costs. Your support helps us keep HUMBLE MUSIC available. Thank you!</p>
        <div class="download-ad-slot" aria-label="Advertisement">
          <span class="download-ad-label">ADVERTISEMENT</span>
          <div class="download-ad-slot-content">
            <span class="download-ad-slot-mark">H</span>
            <strong>Advertisement</strong>
            <small>Support HUMBLE MUSIC through our sponsor</small>
            <a class="humble-sponsored-link" href="https://uplcm.com/4/12530772" target="_blank" rel="sponsored noopener noreferrer">Visit sponsor ↗</a>
          </div>
        </div>
        <div class="download-ad-timer" aria-live="polite">
          <span class="download-ad-count" data-ad-count>20</span>
          <span><strong>Preparing your download</strong><small>Your download will start automatically when the timer ends.</small></span>
        </div>
        <div class="download-ad-progress"><span data-ad-progress></span></div>
        <button class="download-ad-continue" type="button" disabled data-ad-continue>Preparing… 20s</button>
        <button class="download-ad-cancel" type="button" data-ad-close>Cancel and return</button>
        <p class="download-ad-footnote">No additional software is installed. The APK download comes directly from the official HUMBLE MUSIC GitHub release.</p>
      </section>`
    document.body.append(modal)
    document.body.classList.add('download-ad-open')

    const count = modal.querySelector('[data-ad-count]')
    const progress = modal.querySelector('[data-ad-progress]')
    const continueButton = modal.querySelector('[data-ad-continue]')
    const close = () => {
      if (intervalId) window.clearInterval(intervalId)
      modal.remove()
      document.body.classList.remove('download-ad-open')
    }
    modal.querySelectorAll('[data-ad-close]').forEach(el => el.addEventListener('click', close))
    const startDownload = () => {
      close()
      window.location.assign(url)
    }
    intervalId = window.setInterval(() => {
      remaining -= 1
      count.textContent = String(remaining)
      progress.style.width = `${((20 - remaining) / 20) * 100}%`
      continueButton.textContent = `Preparing… ${remaining}s`
      if (remaining <= 0) {
        window.clearInterval(intervalId)
        intervalId = null
        continueButton.disabled = false
        continueButton.textContent = 'Download now ↓'
        count.textContent = '✓'
        continueButton.addEventListener('click', startDownload, { once: true })
        startDownload()
      }
    }, 1000)
    continueButton.addEventListener('click', () => {
      if (!continueButton.disabled) startDownload()
    })
    modal.querySelector('.download-ad-cancel').focus()
  })
})

// Lightweight entrance motion; respects users who prefer reduced motion.
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target) } }), {threshold:0.12})
  document.querySelectorAll('.reveal, .feature-card, .platform-card, .screen, .detail-grid article, .intro-grid h2, .intro-copy, .section-top, .platform-heading, .closing-cta > *, .download-heading, .platform-downloads, .release-card, .live-stats-panel, .download-live-strip, .legal-content').forEach((el, index) => {
    el.style.transitionDelay = `${Math.min(index % 4, 3) * 85}ms`
    observer.observe(el)
  })
} else document.querySelectorAll('.reveal, .feature-card, .platform-card, .screen, .detail-grid article, .intro-grid h2, .intro-copy, .section-top, .platform-heading, .closing-cta > *, .download-heading, .platform-downloads, .release-card, .live-stats-panel, .download-live-strip, .legal-content').forEach(el => el.classList.add('is-visible'))

// Subtle pointer interactions for image cards and controls.
const motionOK = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
if (motionOK && window.matchMedia('(pointer:fine)').matches) {
  document.querySelectorAll('.screen, .architecture-card, .platform-card.available').forEach(el => {
    el.addEventListener('pointermove', event => {
      const rect = el.getBoundingClientRect(), x = (event.clientX - rect.left) / rect.width, y = (event.clientY - rect.top) / rect.height
      el.style.setProperty('--tilt-x', `${(0.5-y)*5}deg`); el.style.setProperty('--tilt-y', `${(x-0.5)*5}deg`)
    })
    el.addEventListener('pointerleave', () => { el.style.setProperty('--tilt-x','0deg'); el.style.setProperty('--tilt-y','0deg') })
  })
  document.querySelectorAll('.button-light, .button-outline, .nav-download').forEach(btn => {
    btn.addEventListener('pointermove', event => { const r=btn.getBoundingClientRect(); btn.style.setProperty('--shine-x', `${event.clientX-r.left}px`); btn.style.setProperty('--shine-y', `${event.clientY-r.top}px`) })
  })
}
// What's New hover preview is populated from update.json and supports keyboard focus.
const whatsNewLink = document.querySelector('.whats-new-link')
const whatsNewPreview = document.querySelector('#whats-new-preview')
if (whatsNewLink && whatsNewPreview) {
  whatsNewLink.addEventListener('mouseenter', () => whatsNewPreview.setAttribute('aria-hidden','false'))
  whatsNewLink.addEventListener('mouseleave', () => whatsNewPreview.setAttribute('aria-hidden','true'))
  whatsNewLink.addEventListener('focus', () => whatsNewPreview.setAttribute('aria-hidden','false'))
  whatsNewLink.addEventListener('blur', () => whatsNewPreview.setAttribute('aria-hidden','true'))
}

// Motion & interaction layer: scroll progress, gentle parallax, tab transitions and magnetic CTA.
(() => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const finePointer = window.matchMedia('(pointer:fine)').matches
  const progress = document.createElement('div'); progress.className = 'scroll-progress'; document.body.append(progress)
  const header = document.querySelector('.site-header')
  let scrollQueued = false
  const updateScrollUI = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight
    document.documentElement.style.setProperty('--scroll-progress', max > 0 ? String(window.scrollY / max) : '0')
    header?.classList.toggle('header-scrolled', window.scrollY > 12)
    scrollQueued = false
  }
  updateScrollUI()
  window.addEventListener('scroll', () => { if (!scrollQueued) { scrollQueued = true; requestAnimationFrame(updateScrollUI) } }, {passive:true})

  // Animate additional content in with a stagger, rather than revealing whole blocks at once.
  if (!reduced && 'IntersectionObserver' in window) {
    const motionObserver = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); motionObserver.unobserve(entry.target) }
    }), {threshold:.1, rootMargin:'0px 0px -35px 0px'})
    document.querySelectorAll('.detail-grid article,.intro-grid h2,.intro-copy,.section-top,.platform-heading,.closing-cta>div,.closing-cta>.button,.download-heading,.platform-downloads,.release-card').forEach((el, index) => {
      el.style.transitionDelay = `${Math.min(index % 5, 4) * 65}ms`
      motionObserver.observe(el)
    })
  } else {
    document.querySelectorAll('.detail-grid article,.intro-grid h2,.intro-copy,.section-top,.platform-heading,.closing-cta>div,.closing-cta>.button,.download-heading,.platform-downloads,.release-card').forEach(el => el.classList.add('is-visible'))
  }

  if (!reduced && finePointer) {
    const visual = document.querySelector('.hero-visual')
    visual?.addEventListener('pointermove', event => {
      const rect = visual.getBoundingClientRect(), px = (event.clientX - rect.left) / rect.width - .5, py = (event.clientY - rect.top) / rect.height - .5
      visual.style.setProperty('--pointer-x', `${px}`); visual.style.setProperty('--pointer-y', `${py}`)
      const glow = visual.querySelector('.hero-glow'), note = visual.querySelector('.floating-note')
      if (glow) glow.style.transform = `translate3d(${px * 24}px,${py * 18}px,0) scale(1.04)`
      if (note) note.style.translate = `${px * 9}px ${py * 7}px`
    })
    visual?.addEventListener('pointerleave', () => {
      const glow = visual.querySelector('.hero-glow'), note = visual.querySelector('.floating-note')
      if (glow) glow.style.transform = ''; if (note) note.style.translate = ''
    })
    document.querySelectorAll('.button-light,.button-outline,.nav-download').forEach(button => {
      button.addEventListener('pointermove', event => {
        const r = button.getBoundingClientRect(), x = (event.clientX - r.left - r.width / 2) * .08, y = (event.clientY - r.top - r.height / 2) * .08
        button.style.transform = `translate3d(${x}px,${y}px,0)`
      })
      button.addEventListener('pointerleave', () => button.style.transform = '')
    })
  }

  // Smooth crossfade the screenshots when switching interface tabs.
  const showcase = document.querySelector('.interface-showcase')
  document.querySelectorAll('.interface-tab,.arrow-button').forEach(control => control.addEventListener('click', () => {
    const images = document.querySelector('.interface-images')
    if (!images || reduced) return
    images.classList.remove('interface-swap'); void images.offsetWidth; images.classList.add('interface-swap')
  }))

  // Small visual tap feedback, without changing button behavior or navigation.
  document.querySelectorAll('.button,.nav-download,.arrow-button,.interface-tab').forEach(control => {
    control.addEventListener('pointerdown', () => { if (!reduced) control.classList.add('is-pressed') })
    const release = () => control.classList.remove('is-pressed')
    control.addEventListener('pointerup', release); control.addEventListener('pointercancel', release); control.addEventListener('pointerleave', release)
  })
})()


// CountUp: lightweight vanilla-JS equivalent of the supplied React Bits component.
// The site is currently a Vite + vanilla JavaScript app (not a React-rendered app),
// so this preserves the CountUp behaviour without introducing a second UI runtime.
const countEase = t => 1 - Math.pow(1 - t, 3)
const countFormat = value => Math.round(value).toLocaleString('en-US')
function animateCountUp(element, target, { from = 0, duration = 1, replayOnHover = true } = {}) {
  if (!element || !Number.isFinite(target)) return
  let frame = 0
  let started = false
  const render = value => { element.textContent = countFormat(value) }
  const play = (start = from, end = target) => {
    cancelAnimationFrame(frame)
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced || duration <= 0) { render(end); return }
    const startAt = performance.now()
    const tick = now => {
      const progress = Math.min(1, (now - startAt) / (duration * 1000))
      render(start + (end - start) * countEase(progress))
      if (progress < 1) frame = requestAnimationFrame(tick)
      else render(end)
    }
    frame = requestAnimationFrame(tick)
  }
  const begin = () => {
    if (started) return
    started = true
    play()
  }
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        begin()
        observer.disconnect()
      }
    }, { threshold: 0.15 })
    observer.observe(element)
  } else begin()
  if (replayOnHover) element.addEventListener('pointerenter', () => {
    if (started && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) play(from, target)
  })
}

async function loadLiveDownloadStats() {
  const counters = [...document.querySelectorAll('[data-live-downloads]')]
  if (!counters.length) return
  const statusNodes = [...document.querySelectorAll('[data-download-status]')]
  const endpoint = 'https://api.github.com/repos/humblelyy/Humble-Music-Player-/releases?per_page=100'
  try {
    const response = await fetch(endpoint, {
      headers: { Accept: 'application/vnd.github+json' },
      cache: 'no-store'
    })
    if (!response.ok) throw new Error(`GitHub API returned ${response.status}`)
    const releases = await response.json()
    const total = releases.reduce((sum, release) =>
      sum + (Array.isArray(release.assets)
        ? release.assets.reduce((assetSum, asset) => assetSum + (Number(asset.download_count) || 0), 0)
        : 0), 0)
    counters.forEach(element => {
      element.textContent = '0'
      animateCountUp(element, total, {
        from: 0,
        duration: Number(element.dataset.duration) || 1,
        replayOnHover: true
      })
      element.setAttribute('aria-label', `${total.toLocaleString('en-US')} total APK downloads`)
    })
    const refreshed = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    statusNodes.forEach(node => node.textContent = `Live GitHub total · refreshed ${refreshed}`)
  } catch (error) {
    console.warn('Live HUMBLE MUSIC download totals are unavailable.', error)
    counters.forEach(element => { element.textContent = '—'; element.setAttribute('aria-label', 'Download total currently unavailable') })
    statusNodes.forEach(node => node.textContent = 'Live total temporarily unavailable')
  }
}
loadLiveDownloadStats()
// Refresh every five minutes while the page is visible; GitHub's public API is rate-limited.
window.setInterval(() => {
  if (document.visibilityState === 'visible') loadLiveDownloadStats()
}, 5 * 60 * 1000)


// React Bits-inspired motion layer for this Vite + vanilla-JS site.
// ScrollFloat: character-by-character float reveal with a fixed stagger.
function setupScrollFloat() {
  const targets = document.querySelectorAll('[data-scroll-float]')
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  targets.forEach((target, targetIndex) => {
    if (target.dataset.floatReady) return
    target.dataset.floatReady = 'true'
    const walker = document.createTreeWalker(target, NodeFilter.SHOW_TEXT)
    const nodes = []
    while (walker.nextNode()) nodes.push(walker.currentNode)
    nodes.forEach(node => {
      const fragment = document.createDocumentFragment()
      Array.from(node.nodeValue).forEach(char => {
        if (char === ' ' || char === '\n') fragment.append(document.createTextNode(char))
        else {
          const piece = document.createElement('span')
          piece.className = 'scroll-float-char'
          piece.textContent = char
          fragment.append(piece)
        }
      })
      node.parentNode.replaceChild(fragment, node)
    })
    const pieces = [...target.querySelectorAll('.scroll-float-char')]
    const reveal = () => {
      if (reduced) { target.classList.add('float-in'); return }
      target.classList.add('float-in')
      pieces.forEach((piece, index) => {
        piece.style.setProperty('--float-delay', `${Math.min(index * 0.018, 0.9)}s`)
      })
    }
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(entries => {
        if (entries.some(entry => entry.isIntersecting)) {
          reveal(); io.disconnect()
        }
      }, { threshold: 0.2 })
      io.observe(target)
    } else reveal()
  })
}

// ScrollReveal: word-level fade/rise/blur, tied to the first viewport entry.
function setupScrollReveal() {
  const targets = document.querySelectorAll('[data-scroll-reveal]')
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  targets.forEach(target => {
    if (target.dataset.revealReady) return
    target.dataset.revealReady = 'true'
    const walker = document.createTreeWalker(target, NodeFilter.SHOW_TEXT)
    const nodes = []
    while (walker.nextNode()) nodes.push(walker.currentNode)
    nodes.forEach(node => {
      const words = node.nodeValue.split(/(\s+)/)
      const fragment = document.createDocumentFragment()
      words.forEach(word => {
        if (!word.trim()) fragment.append(document.createTextNode(word))
        else {
          const span = document.createElement('span')
          span.className = 'scroll-reveal-word'
          span.textContent = word
          fragment.append(span)
        }
      })
      node.parentNode.replaceChild(fragment, node)
    })
    const reveal = () => {
      if (reduced) target.classList.add('reveal-words-in')
      else {
        target.classList.add('reveal-words-in')
        target.querySelectorAll('.scroll-reveal-word').forEach((word, index) => {
          word.style.setProperty('--word-delay', `${index * 0.045}s`)
        })
      }
    }
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(entries => {
        if (entries.some(entry => entry.isIntersecting)) {
          reveal(); io.disconnect()
        }
      }, { threshold: 0.2 })
      io.observe(target)
    } else reveal()
  })
}

// FallingText: interactive word pieces with staggered drop, hover trigger and timed restore.
function setupFallingText() {
  document.querySelectorAll('[data-falling-text]').forEach(stage => {
    const copy = stage.querySelector('[data-falling-copy]')
    if (!copy || stage.dataset.fallingReady) return
    stage.dataset.fallingReady = 'true'
    const original = copy.innerHTML
    const tokens = original.match(/<span class="falling-highlight">.*?<\/span>|[^<>\s]+|<[^>]+>|\s+/g) || []
    copy.innerHTML = ''
    const pieces = []
    tokens.forEach(token => {
      if (token.startsWith('<span')) {
        const wrapper = document.createElement('span')
        wrapper.className = 'falling-piece falling-highlight'
        wrapper.textContent = token.replace(/<[^>]+>/g, '')
        copy.append(wrapper); pieces.push(wrapper)
      } else if (/^\s+$/.test(token)) copy.append(document.createTextNode(token))
      else if (token.startsWith('<')) return
      else {
        const piece = document.createElement('span')
        piece.className = 'falling-piece'
        piece.textContent = token
        copy.append(piece); pieces.push(piece)
      }
    })
    let restoreTimer
    let active = false
    const fall = () => {
      if (active || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
      active = true
      stage.classList.add('is-falling')
      pieces.forEach((piece, index) => {
        const x = (Math.random() - .5) * 150
        const rotate = (Math.random() - .5) * 65
        const y = 150 + Math.random() * 190
        piece.style.setProperty('--fall-x', `${x}px`)
        piece.style.setProperty('--fall-y', `${y}px`)
        piece.style.setProperty('--fall-r', `${rotate}deg`)
        piece.style.setProperty('--fall-delay', `${index * 35}ms`)
      })
      clearTimeout(restoreTimer)
      restoreTimer = setTimeout(() => {
        pieces.forEach(piece => {
          piece.style.setProperty('--fall-x', '0px')
          piece.style.setProperty('--fall-y', '0px')
          piece.style.setProperty('--fall-r', '0deg')
          piece.style.setProperty('--fall-delay', '0ms')
        })
        setTimeout(() => { stage.classList.remove('is-falling'); active = false }, 850)
      }, 2000)
    }
    stage.addEventListener('pointerenter', fall)
    stage.addEventListener('focusin', fall)
    stage.addEventListener('click', fall)
    stage.addEventListener('keydown', event => { if (event.key === 'Enter' || event.key === ' ') fall() })
    stage.tabIndex = 0
    stage.setAttribute('role', 'button')
    stage.setAttribute('aria-label', 'Hover or activate to scatter and restore the words')
  })
}
setupScrollFloat()
setupScrollReveal()
setupFallingText()


// Screenshot reveal: keep every image visible by default; add a gentle entrance
// as each card reaches the viewport. No card depends on JS to remain visible.
(() => {
  const gallery = document.querySelector('[data-scroll-stack-gallery]')
  if (!gallery) return
  const cards = [...gallery.querySelectorAll('[data-stack-index]')]
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduced || !('IntersectionObserver' in window)) {
    cards.forEach(card => card.classList.add('stack-card-revealed'))
    return
  }
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return
      entry.target.classList.add('stack-card-revealed')
      observer.unobserve(entry.target)
    })
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.01 })
  cards.forEach(card => observer.observe(card))
})()


// Advertising disclosure: shown to every visitor on each new page visit.
(() => {

  const notice = document.createElement('div')
  notice.className = 'first-visit-ad-notice'
  notice.setAttribute('role', 'dialog')
  notice.setAttribute('aria-modal', 'true')
  notice.setAttribute('aria-labelledby', 'first-visit-ad-title')
  notice.innerHTML = `
    <section class="first-visit-ad-notice__card">
      <span class="first-visit-ad-notice__eyebrow">A QUICK HEADS-UP</span>
      <div class="first-visit-ad-notice__symbol" aria-hidden="true">H</div>
      <h2 id="first-visit-ad-title">A note before you explore.</h2>
      <p>HUMBLE MUSIC is supported by advertisements. Ads help us cover the costs of hosting, maintaining and improving this project, so we can keep bringing you updates.</p>
      <p class="first-visit-ad-notice__thanks">Thanks for supporting an independent project. We hope you enjoy your music experience.</p>
      <button class="first-visit-ad-notice__continue" type="button">I understand, continue <span aria-hidden="true">↗</span></button>
      <small>Some advertisements may open in a new tab. You can continue browsing after acknowledging this notice.</small>
    </section>`
  document.body.append(notice)
  document.body.classList.add('first-visit-ad-notice-open')

  const continueButton = notice.querySelector('button')
  const dismiss = () => {
    notice.remove()
    document.body.classList.remove('first-visit-ad-notice-open')
  }
  continueButton.addEventListener('click', dismiss)
  continueButton.focus()
  notice.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      // The notice requires acknowledgement; Escape does not silently dismiss it.
      event.preventDefault()
    }
  })
})()
