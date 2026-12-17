---
name: FindKids Chore
description: A warm, rounded bilingual family chore app landing page.
colors:
  paper: "#fafbf8"
  ink: "#20251d"
  muted: "#626b5e"
  green: "#92bd16"
  green-deep: "#436313"
  orange: "#ec8400"
  soft-green: "#edf5da"
  white: "#fff"
  feature-blue: "#e8f4ff"
  feature-peach: "#fff0df"
  feature-green: "#edf9e1"
  footer: "#1d2419"
typography:
  display:
    fontFamily: "Nunito, sans-serif"
    fontSize: "clamp(44px, 5.55vw, 80px)"
    fontWeight: 950
    lineHeight: 1.16
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Nunito, sans-serif"
    fontSize: "clamp(32px, 3.5vw, 48px)"
    fontWeight: 900
    lineHeight: 1.17
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Nunito, sans-serif"
    fontSize: "35px"
    fontWeight: 900
    lineHeight: 1.17
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Nunito, sans-serif"
    fontSize: "17px"
    lineHeight: 1.65
  label:
    fontFamily: "Nunito, sans-serif"
    fontSize: "16px"
    fontWeight: 850
    lineHeight: 1.4
rounded:
  control: "12px"
  standard: "16px"
  reward: "18px"
  chore-panel: "22px"
  demo-mobile: "24px"
  demo: "32px"
  phone: "44px"
spacing:
  small: "8px"
  control-gap: "12px"
  card-gap: "16px"
  content-gap: "24px"
  section-mobile: "72px"
  section: "100px"
components:
  button-primary:
    backgroundColor: "{colors.green}"
    textColor: "#243307"
    typography: "{typography.label}"
    rounded: "{rounded.standard}"
    padding: "14px 25px"
  button-primary-hover:
    backgroundColor: "#a3ce24"
  button-secondary:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.standard}"
    padding: "14px 25px"
  button-secondary-hover:
    backgroundColor: "#f4f8e9"
  demo-tab:
    backgroundColor: "transparent"
    textColor: "#5c6b4a"
    rounded: "{rounded.control}"
    padding: "12px 20px"
  demo-tab-selected:
    backgroundColor: "{colors.white}"
    textColor: "#426019"
  reward-card:
    backgroundColor: "{colors.white}"
    rounded: "{rounded.reward}"
    padding: "24px 15px 20px"
  chore-row:
    backgroundColor: "{colors.white}"
    rounded: "{rounded.control}"
    padding: "8px"
  chore-row-done:
    backgroundColor: "#e4f1cd"
  faq:
    backgroundColor: "{colors.white}"
    rounded: "{rounded.standard}"
  faq-open:
    backgroundColor: "#eef5df"
---

# Design System: FindKids Chore

## Overview

**Creative North Star: "The Family App Showcase"**

FindKids Chore uses a friendly, rounded family-app presentation: generous warm paper, confident Nunito headings, lime actions, and orange headline emphasis. Soft blue, peach, and green sections support white illustrated interface cards; a deep green footer anchors the page.

Depth belongs to the app previews and floating cards. Text stays direct and spacious in Vietnamese and English, while the interface illustration supplies the playful detail.

**Key Characteristics:**

- Warm paper with lime actions and orange emphasis.
- Rounded Nunito typography with strong headline weights.
- Softly layered cards, circular symbols, and rounded devices.
- Responsive compositions that preserve the complete five-phone ensemble.

Recorded from `src/components/landing/landing.css` and `landing-page.tsx`, with the user-selected NeatKid reference and confirmed mobile ensemble correction.

## Colors

The palette combines warm neutral space, a fresh lime action color, orange emphasis, and quiet pastel illustration grounds.

### Primary

- **Lime Green** (#92bd16): primary actions, completion indicators, progress bars, and illustrated app actions.
- **Deep Green** (#436313): brand text, selected language, and keyboard focus.

### Secondary

- **Orange** (#ec8400): underlined hero headline emphasis.
- **Soft Green** (#edf5da): supporting palette primitive.

### Neutral

- **Paper** (#fafbf8): page ground and section gradient endpoints.
- **Ink** (#20251d): main text.
- **Muted Green Gray** (#626b5e): supporting text.
- **White** (#fff): navigation, cards, and secondary actions.
- **Feature Blue** (#e8f4ff), **Feature Peach** (#fff0df), and **Feature Green** (#edf9e1): soft feature-section gradient centers.
- **Footer Green** (#1d2419): footer ground.

**The Action and Emphasis Rule.** Lime identifies primary actions; orange identifies the hero headline emphasis.

## Typography

**Display / Body / Label Fonts:** Nunito, sans-serif. The locally hosted variable font spans weights 200–1000. Rounded heavy headings carry the friendly character; body text uses generous leading.

### Hierarchy

- **Display:** the frontmatter display role is the desktop hero. Mobile uses clamp(39px, 8.8vw, 64px), 1.2 leading, and 37px at widths up to 360px.
- **Headline:** centered section headings use the headline role; feature headings use clamp(30px, 3.2vw, 46px). On mobile they use 34px and 33px respectively.
- **Title:** demonstration headings use 35px on desktop and 28px on mobile.
- **Body:** the base is 17px/1.65. Hero supporting text is 20px/1.7; feature and section copy typically uses 18px with 1.7–1.85 leading.
- **Label:** primary button text uses 16px, weight 850, and 1.4 leading. Navigation uses 15px/800; language choices use 13px/900.

This is an observed hierarchy rather than a fixed mathematical type scale. Headings use balanced wrapping.

## Layout

The centered container is min(1200px, calc(100% - 80px)). At 1100px it uses 56px total gutters; at 767px it uses 40px; at 360px it uses 32px. The sticky header is 84px high on desktop and 74px on mobile.

Feature sections use equal columns with an 85px gap, narrowing to 48px at 1100px. At 767px they stack copy above artwork. Section padding is 100px, feature padding 110px, and both become 72px on mobile. FAQ uses two columns with an 18px gap, then one column at 767px.

The showcase is a fixed 1200×700px stage inside a 1200:720 responsive figure. A ResizeObserver sets the scale to the figure width divided by 1200, with CSS fallbacks at each breakpoint. The five phones keep their relative positions: 280px outer devices and a 302px center device. The entire stage scales together, including at narrow widths.

**The Whole Ensemble Rule.** Keep all five hero phones in the same scaled stage at every viewport width.

## Elevation & Depth

Warm halos and section gradients provide ambient depth; floating cards and devices carry stronger shadows.

### Shadow Vocabulary

- **Ambient card:** 0 8px 28px rgb(36 48 21 / 9%); reward cards.
- **Floating task:** 0 14px 23px rgb(33 53 64 / 13%); illustrated task stack.
- **Floating family:** 0 13px 20px rgb(35 60 20 / 13%); family illustration.
- **Demonstration card:** 0 15px 35px rgb(40 65 20 / 9%); interactive chores panel.
- **FAQ:** 0 3px 12px rgb(35 45 20 / 5%); accordion cards.
- **Device:** 0 3px 0 2px #6b6f65, 0 0 0 4px #d2d5cf, 0 20px 36px rgb(32 42 17 / 22%); phone casing and depth.
- **Primary hover:** 0 6px 15px rgb(68 97 15 / 13%); lifted action state.

## Shapes

Buttons and FAQ cards use 16px corners; smaller controls use 12px; reward cards use 18px; the interactive chore panel uses 22px. The demonstration backdrop uses 32px corners on desktop and 24px on mobile. Phones use 44px casings and 37px screens. Circular avatars, checks, reward symbols, and warm halo rings recur in illustrations. Fine borders separate navigation and mock form rows.

## Components

**Buttons — rounded, confident actions.** Primary lime and secondary white variants share 54px minimum height, 14px 25px padding, and 12px icon gaps. Hover lifts them 2px; active returns to baseline. Primary hover uses #a3ce24; secondary hover uses #f4f8e9. Mobile hero actions use 50px minimum height, 13px 17px padding, and 14px text.

**Navigation — compact and explicit.** A white sticky header joins the app logo, anchor links, VI/EN switch, and CTA. Links underline on hover; the current language is deep green and underlined. The header CTA hides at 1100px; at 767px the menu button replaces desktop navigation. Menu links are at least 48px high; Escape closes the open menu and restores toggle focus.

**Tabs — soft segmented controls.** The 17px rounded, #eaf0df tab group holds 12px rounded controls. Selection uses a white face and soft shadow; hover darkens text. Arrow keys, Home, and End move between tabs.

**Chore rows — tactile illustrated tasks.** White 12px rounded rows combine a circular check, colored task symbol, label, time, and star value. Interactive rows change to #e4f1cd when checked; hover uses #f0f6df. The larger live demonstration uses #f8faf3 resting rows and exposes progress updates.

**Reward cards — friendly collectible tiles.** White 18px rounded cards use centered circular symbols, bold labels, star amounts, and ambient shadows in a two-column grid. Compact phone cards use 13px corners and smaller type.

**FAQ — calm expanding cards.** Native details elements use 16px corners, 24px summary padding, and a chevron that rotates when open. The open background is #eef5df; mobile summary padding is 20px.

**Pet walkthrough — Bông as a companion.** The fourth exploration tab uses a #f5edf6 surface with #654265 text and the original Mobile Lottie artwork. Visitors can preview the 3-, 30-, and 101-day streak stages. Load the player only when this tab opens; pause when offscreen or hidden, respect reduced motion, and provide a pause control. The four main tabs form a two-column grid on mobile and retain arrow/Home/End keyboard navigation.

**Phone ensemble — the signature illustration.** Five layered devices show family, chore creation, chores, rewards, and wallet previews. A taller center phone sits above a warm concentric ring; a paper-colored bottom fade blends the composition into the next section. Illustrative previews have an explicit caption.

All interactive controls share a 3px deep green focus outline with 5px offset. Disabled buttons use 0.5 opacity and the default cursor. The center-phone entrance runs 0.9s with cubic-bezier(0.16, 1, 0.3, 1); hover transitions typically last 0.2–0.25s. Reduced motion disables animations, transitions, and smooth scrolling. No input or error component is established by this landing page; mock form fields are illustration.

## Do's and Don'ts

### Do:

- **Do** use #92bd16 for primary actions and #436313 for visible focus.
- **Do** use Nunito with its 200–1000 variable weight range and preserve Vietnamese diacritics.
- **Do** retain all five hero phones together when scaling the 1200px stage.
- **Do** use 16px button and FAQ corners, with larger 32px desktop demonstration panels.
- **Do** label illustrative app data and preserve visible keyboard focus.

### Don't:

- **Don't** turn the mobile hero into an isolated enlarged center phone.
- **Don't** replace the soft ambient shadows with hard offset outlines.
- **Don't** use the orange headline emphasis as the default paragraph color.
- **Don't** replace the established rounded display typography with a system display face.
