# WakeTide Website design

## Brand and thesis

- Public brand: WakeTide.
- The app source uses Dawn as an internal codename. Do not rename app code.
- Site type: product showcase.
- One line: A calm alarm that actually wakes you. WakeTide replaces harsh sirens with gradual wake, then checks you are awake.
- Brand voice: plain, dry, understated. The craft does the talking.
- No medical claims. No never-fail reliability claim. No claim about billing unless verified in app store details.
- Specific beats generic. Every claim is falsifiable from app source.

## Audience and one job

- Audience: people who hate harsh mornings, deep sleepers, professionals, students, people with morning anxiety, routine optimizers.
- One job: understand in seconds what WakeTide does, why it fixes a bad morning, then go to mobile app links.
- Primary actions: `Get it from Play Store` and `Get it from App Store`. Standard buttons. Placeholders until verified store URLs are added.
- Take users to the app. Use app onboarding and app-side trial flow. Do not say users must pay on this website.
- Mobile-first. Visitors arrive from search and AI answer engines. Visitors decide in seconds.

## Palette

OKLCH only. Light morning theme. No pure black or white. Neutrals tinted toward the brand hue. One committed saturated accent. Named roles:

- `bg`: oklch(0.965 0.012 85), warm morning paper, not pure white.
- `surface`: oklch(0.985 0.006 85), quiet panel.
- `surface-2`: oklch(0.925 0.012 85), raised surface.
- `ink`: oklch(0.20 0.018 250), readable ink.
- `muted`: oklch(0.42 0.018 250), secondary text.
- `eyebrow`: oklch(0.42 0.120 28), warm label text in the accent hue.
- `line`: oklch(0.82 0.012 85), hairline.
- `accent`: oklch(0.63 0.180 28), sunrise accent. Used sparingly.
- `accent-ink`: oklch(0.985 0.006 85), text on accent.

Accent use is capped. No gradient text. No glassmorphism. No second accent.

## Type

- Display: Fraunces, light to medium, short lines.
- Body: Space Grotesk, not Inter. Readable at 1rem base, comfortable line height.
- Utility: JetBrains Mono, short labels only, sentence case except product names. No mono paragraphs.
- Scale: fluid but restrained. Headlines short. Captions 3 to 5 words, one accented word each.
- Sentence case everywhere except mono utility text.
- No em dashes anywhere. Use a hyphen or rewrite.
- No restated headings. No intro that repeats the title.

## Layout and spacing

- Spine: Hero (the object, alive) -> thesis moment -> three stages timeline (theta, alpha, beta) -> hold to confirm feature moment -> editorial gallery -> store buttons -> footer.
- One primary action per screen.
- Large typography, whitespace, tinted surfaces. Rounded UI where it fits.
- No identical card grids. No big-number hero metrics. No emoji bullets. No spec-sheet clutter.
- Hairlines are a tool, not the whole style. Not broadsheet.
- Mobile responsive. Visible keyboard focus. Skip link. `prefers-reduced-motion` respected.


## Signature element

- A quiet sunrise over a tide line. Inline SVG behind the hero object: one accent sun that rises on load above three drawn tide lines, with a low-opacity accent glow.
- It ties the name (wake + tide) to the form without a literal illustration. One accent only. No gradient text, no glassmorphism.
- Draw-once on load (sun rise, tide lines draw left to right). Never loops. Hidden or static under reduced motion.

## Motion

- Style: Calm, premium. Hero load-in rise, signature sunrise draw-once, gentle scroll reveals with a short stagger, subtle hero-object parallax, restrained hover and press states.
- Marketing scroll reveal only. Once. `IntersectionObserver`. Fire once. Reveal stagger capped at 3 steps, 80ms apart.
- Hero object parallax: translate only, max 18px, rAF throttled, fine pointer only, off under reduced motion.
- `transform` and `opacity` only. No animating width, height, margin, padding, top, left. No `scale(0)`. No `ease-in` on UI. No ungated hover motion.
- `--ease-out`: cubic-bezier(0.23, 1, 0.32, 1). `--ease-in-out`: cubic-bezier(0.77, 0, 0.175, 1).
- Hero load: 760ms ease-out, stagger 90ms. Signature: sun 900ms, tide lines 760ms, glow 1100ms. Scroll reveal: 480ms ease-out. Button press: 160ms ease-out, scale 0.97. Button hover lift: 160ms ease-out. `@media (hover: hover) and (pointer: fine)`.
- Nav settles to a hairline border and soft shadow after scroll. No blur.
- No inertia scrolling, no heavy pinned sections, no scroll-scrub. No grain, custom cursor, or magnetic pull.
- `prefers-reduced-motion`: reveal content immediately, signature and tide static, parallax off, hover and press motion off. No JS requirement.
- Text always legible over images.

## Performance (LCP)

- Hero is the LCP element. Serve AVIF (800w) with WebP srcset (480/800/1280) and PNG fallback. Preload the hero source per viewport. `fetchpriority="high"`, `loading="eager"`.
- All screenshots have width and height set to reserve aspect ratio (no CLS). Below-fold images `loading="lazy"`.
- Fonts: preconnect plus preload of the font CSS, `display=swap`.
- Below-fold sections use `content-visibility: auto` with an intrinsic size hint.

## Components

- Nav with app action.
- Buttons name action. Primary accent. Secondary quiet. Focus ring visible. No `Buy` button.
- Store buttons `Get it from Play Store` and `Get it from App Store`. Standard placeholder buttons. No invented store URL. No official badge artwork invented.
- Hero with real app screenshot.
- Feature moments in prose, not feature lists.
- Gallery of real app screenshots copied to website assets. Not read from app at runtime. Not modify app.
- Footer short.

## Copy rules

- Short headlines.
- Captions 3 to 5 words, one accented word each.
- Specific checkable claim beats adjective.
- No banned marketing words. No medical treatment, no guaranteed outcome, no never-fail claim.
- No feature lists, no jargon, no restated headings.
- Buttons name the action.
- Brand voice plain, dry, understated.

## Real app facts allowed

- Gradual preparation window before wake time.
- Default preparation duration 30 minutes.
- Three stages: theta, alpha, beta. Equal thirds for default 30 minutes. Under 5 minutes uses simplified ramp.
- Intensity soft, normal, strong.
- Sound profiles exist. Do not claim distinct sound quality if source reuses same assets.
- Gradual volume. Starts quiet but audible. No sudden max-volume shock.
- Wake confirmation. Long-press `I'm awake` for 3 seconds. No accidental single tap.
- Fallback escalation. If not confirmed, ramp up. Fallback delays soft 3 minutes, normal 2 minutes, strong 1 minute. Bounded max window 10 minutes. Stops safely. Deliberate dismissal.
- Snooze per alarm. Default 5 minutes, limit 3, max 15 minutes. Bounded.
- Repeats, one-time alarms, repeat days, timezone-aware scheduling.
- Offline-first. Restart recovery. Exact alarm and notification permission handling. Not claim never fail.
- Wake history: completed, missed, cancelled. Basic stats.
- Pro entitlement exists. Do not claim a price, subscription model, or access level unless verified.
- No sleep tracking, no medical claims, no social features, no e-commerce checkout on website.

## Assets plan

- `assets/screenshots/`: copied real app screenshots, plus LCP derivatives generated with ffmpeg (WebP at 480/800/1280, hero AVIF at 800). Source app not modified. Not read from app at runtime.
- `assets/favicon.svg`: simple quiet mark.
- No generated fake reviews. No fake user images. No invented official store badge artwork.
- This model cannot view image input. Copied screenshots are not visually inspected here.

## Conversion essentials

- Primary actions `Get it from Play Store` and `Get it from App Store`.
- Placeholders. Play Store not uploaded yet. User will provide Play Store URL. App Store URL later.
- No `Buy` button. No paid wording. No direct statement that users must pay. No price shown.
- No invented email, phone, address, store URL, or purchase link.
- No e-commerce checkout on website.

## Anti-patterns

- No templated cream plus serif plus terracotta. No near-black plus acid accent. No broadsheet hairlines.
- No gradient text. No glassmorphism. No identical card grids. No big-number hero metrics. No emoji bullets. No Inter body.
- No pure `#000000` or `#ffffff`. No non-OKLCH color.
- No em dash. No banned marketing words. No medical or never-fail claims.
- No app code changes. No reading app at runtime. No secrets in client code.

## References

- `C:\Users\giris\Downloads\WakeTide Website\AGENTS.md`
- `C:\Users\giris\Downloads\WakeTide Website\MASTER_PROMPT.md`
- `C:\Users\giris\Downloads\WakeTide Website\products.md`
- `C:\Users\giris\Downloads\WakeTide\ApkForDawn\AGENTS.md`
- `C:\Users\giris\Downloads\WakeTide\ApkForDawn\Products.md.md`
- `C:\Users\giris\Downloads\WakeTide\ApkForDawn\marketing\positioning.md`
- `C:\Users\giris\Downloads\WakeTide\ApkForDawn\marketing\README.md`
- `C:\Users\giris\Downloads\WakeTide\ApkForDawn\app.json`
- `C:\Users\giris\Downloads\WakeTide\ApkForDawn\metadata.json`

## Verification plan

- Serve locally. Check mobile, keyboard, focus, contrast, reduced motion, no console errors.
- Check no em dash, no banned words, no pure black or white, OKLCH only, one accent.
- Check robots.txt, llms.txt, JSON-LD, sitemap.xml.
- Check app source unchanged.
- Do not claim checks ran unless run.
