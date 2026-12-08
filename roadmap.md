# Roadmap

## Public About page
- [x] Add /about with accurate photo, voice and wellness guidance information
- [x] Link directly to the existing sign-up form and preserve dashboard flows
- [x] Add existing route metadata and sitemap entry
- [x] Verify public mobile/desktop page and sign-up navigation; clean preview build, no runtime errors, not published

## Approved SEO remediation
- [x] Add clear Home and Workout page headings without changing app flows
- [x] Remove unsupported Shop aggregate-rating markup
- [ ] Domain-related scanner findings: blocked by scanner targeting the old Lovable address; preserve verified heyvellyn.com setup, and set heyvellyn.com as Primary in Domains before rechecking
- [x] Verify signed-in preview headings and rendered Shop JSON-LD; clean build and no runtime errors; record two completed findings without publishing

## Payments (complete)
- [x] Enable Stripe payments (test environment)
- [x] Create Vellyn Premium product + £5.99/month price
- [x] Audit existing premium/entitlement/billing logic
- [x] Shared payment utility + create-checkout + payments-webhook + create-portal-session
- [x] Subscription billing columns, entitlement helper, entitlement wiring in usePremium
- [x] Checkout UI in PremiumModal + test mode banner + manage billing + return page
- [x] Premium gating for Strict Weight Loss Mode
- [x] Preview testing guide with test card (shared in chat)

## Hey Vellyn conversational voice agent
- [x] Add secure spoken Vellyn replies and mobile audio playback
- [x] Coordinate listening, thinking, speaking, confirmation, and saving
- [x] Support multi-meal recap and safe multi-action completion
- [x] Move the later-day recap prompt into Hey Vellyn
- [x] Verify voice, text, errors, mobile layout, and backend calls
- [x] Launch the full hands-free Hey Vellyn flow from the Ask Vellyn microphone

## Vellyn brand update (complete)
- [x] Replace the visible logo and app icons with the supplied Vellyn mark
- [x] Remove the logo from the main top header
- [x] Use the Vellyn mark as the Ask Vellyn identity
- [x] Update sitewide and existing route SEO wording

## Camera-first UI upgrade (complete)
- [x] Refine authentication and onboarding presentation
- [x] Recompose the Home dashboard around capture and diary scanning
- [x] Restyle meal suggestions as a swipeable visual carousel
- [x] Verify mobile layouts and capture interactions

## Cal AI-level redesign + fixes (in progress)
- [ ] Accessibility fixes: contrast (buttons, small text, borders), 44px water controls
- [ ] Dashboard: one primary CTA, "Log" verbs, copy fix, MacroBar semantic colours
- [ ] Neutral-first palette, strict 12/14/16/20/24/32 type scale, 4px spacing
- [ ] Reusable choice row, segmented toggle, wheel + ruler pickers, pace slider
- [ ] Thin progress bar + back arrow, disabled→enabled Continue states
- [ ] Info/projection screen + final goal summary screen (real calculated values only)
- [ ] Skip fabricated social-proof screen (no fake reviews/user counts)
- [ ] Press states, spring motion, ring fill animation, lucide meal icons, skeletons, hero fallback
- [ ] Smallest realistic change card reliability (UI/state only)
- [ ] Hey Vellyn auto-start on open
- [ ] More realistic AI suggested meal imagery
- [ ] Today's mode prompt first on app open
