# Herman Photography Transformation — Design System & Content Inventory

## 1. Visual Design System (Reference: Mango Studios)

### Typography
- **Display / Editorial Serif**: `"Bodoni Moda", Didot, "Bodoni MT", Georgia, serif`
  - Used for editorial hero sub-headings (`.gal-h2`: `66px` desktop / `34px` mobile, weight `400`, line-height `1.08`, italic gold-gradient `<em>`), italic story subheadings (`.life-h2`: `30px` italic), blog/story card titles (`.post-title`: `17px`, line-height `1.35`), publication badges (`.g-pub-n`: `26px`).
- **UI / Headings / Buttons / Navigation**: `"Open Sauce Sans", "Helvetica Neue", Helvetica, sans-serif`
  - Hero mega wordmark: `min(132px, 9.6cqi)` (mobile `17.5cqi`), weight `800`, tracking `-0.04em`, line-height `0.9`.
  - Section H2 (`.h2`): `34px` desktop / `26px` mobile, weight `700`, line-height `1.1`, tracking `-0.01em`, uppercase.
  - Kickers (`.kicker`): `12px`, weight `600`, tracking `0.14em`, uppercase, `#5a5a5a` (light) / `#bdbdbd` (dark).
  - Gallery Card Titles (`.g-name`): `25px` desktop / `13px` mobile, weight `700`, uppercase, `#ffffff`.
  - Gallery Card Locations (`.g-loc`): `13px` desktop / `10px` mobile, weight `700`, tracking `0.03em`, uppercase.
  - Sticky Navigation Links: `12px`, weight `600`, tracking `0.08em`, uppercase.
  - Buttons (`.btn`): `13px` (`11px` compact gold), weight `700`/`600`, tracking `0.08em`/`0.14em`, uppercase, min-height `52px` (`42px` compact).
- **Editorial Body Copy**: `"EB Garamond", Garamond, Georgia, serif`
  - Base size `20px` desktop / `18px` mobile, line-height `1.6`, max-width `34em` (`text-wrap: pretty`).

### Color Palette
- **Canvas White**: `#ffffff`
- **Soft Warm Cream (Alternating Sections)**: `#f4f2ee`
- **Charcoal / Obsidian Dark Sections & Footer**: `#0f0f0f` (Press/Location strip `#000000`, Hero/Band `#111111`)
- **Primary Ink**: `#0d0d0d`
- **Secondary Muted Ink**: `#5a5a5a` (light surface) / `#bdbdbd` (dark surface)
- **Hairline Borders**: `1.5px solid #0d0d0d` (editorial section dividers), `1px solid #e4e1db` (subtle light borders), `1px solid #333333` (dark footer dividers)
- **Satin Gold Accent System**:
  - Primary Gold: `#d9bd80`
  - Deep Bronze Gold: `#b48d49`, `#9a7431`, `#7a5a1e`, `#84601f`, `#b98f45`
  - Champagne Highlight: `#f3e3b8`, `#f3e6c0`
  - Dark Ink on Gold: `#17110a`

### Layout & Spacing
- **Max Container Width (`.wrap`)**: `1440px`, horizontal padding `68px` (desktop), `32px` (`<=1100px`), `16px` (`<=700px`).
- **Section Vertical Rhythm (`.sec`)**: `96px 0` (desktop), `56px 0` (mobile `<=700px`).
- **Grids**:
  - Featured Galleries Grid: `3` columns (`gap: 24px`), `aspect-ratio: 568 / 773`; mobile `2` columns (`gap: 10px`) with first card spanning `1 / -1` at `4 / 5`.
  - Split Storytelling Sections: `2` equal columns (`gap: 72px`, image height `620px` or `460px`).
  - Testimonial Showcase: `5fr / 6fr` split (`gap: 72px`, image height `560px`) with interactive couple pill/square tabs.
  - Publications / Signature Strip: `5` columns (`max-width: 1040px`, `gap: 14px`, `aspect-ratio: 410 / 525`).
  - Instagram Strip: `6` columns (`gap: 14px`, `aspect-ratio: 1 / 1`), `3` columns on tablet/mobile.
  - Editorial Story / Blog Grid: `3` columns (`gap: 32px`, `aspect-ratio: 3 / 2`).
  - Footer Grid: `1.5fr 1fr 1fr 1fr` (`gap: 48px`, `padding: 80px 0 36px`).

### Header & Navigation Behavior
- **Hero Overlay Header** (top of pages with full-bleed hero): transparent over dark gradient, left quick CTA (`CHECK AVAILABILITY`), centered Herman Photography logo (hidden on homepage where hero wordmark sits, visible on inner hero pages), right `MENU` drawer trigger opening full-height dark side navigation drawer.
- **Sticky Navigation Bar** (appears on scroll / solid on inner pages without hero): white `#ffffff` background, subtle bottom border `#e4e1db`, left Herman logo + `MENU` drawer trigger + tap-to-call phone icon with hover tooltip (`647-300-0315`), centered uppercase inline menu (`HOME`, `ABOUT`, `PORTFOLIO` dropdown, `INVESTMENTS`, `KIND WORDS`, `CONTACT`), right dark pill/gold-dot CTA (`GET PRICING & AVAILABILITY`).

---

## 2. Herman Photography Content Inventory

### Brand & Contact Info
- **Brand Name**: Herman Photography / Herman Photography Inc.
- **Principal Photographer**: Herman S (HerMan S)
- **Taglines**: `FOR THE WILDLY IN LOVE` • `based in Toronto, Canada` • `Toronto Wedding Photographer | Specialized in Destination Wedding`
- **Studio Address**: `Herman Photography Inc., 15 Heritage Road Unit 24, Markham, ON, L3P 3T1, Canada`
- **Phone**: `647-300-0315` (`647.300.0315`)
- **Email**: `her.man@hermanphotos.com`
- **Instagram**: `@hermanphotos` (`https://instagram.com/hermanphotos`)

### Original Pages Mapped
1. `/` (`/home`) — Homepage
2. `/about` — About Herman (Bio, Customized Services List, My Fav Things: Coffee Spots Like This / RV Travel / Film Photography, CTA)
3. `/contact` — Contact (Intro copy + Phone/Email + 6-field Inquiry Form: Name*, Phone, Email*, Wedding Date, Wedding Location, Message*)
4. `/investments-top` (`/investments`) — Investments & Packages:
   - Intro text (shareable slideshow, custom USB drive, password-protected online gallery, complimentary consultations & planning assistance)
   - **Toronto Wedding Photography Packages**: Starting at `CAD 3,999`
   - **Destination Wedding Photography Packages**: Starting at `CAD 4,999`
   - **Engagement / Pre-Wedding Photography Session**: Starting at `$4,999` (includes MYU Makeup `http://myumakeup.com`, 5 hours coverage, 25 retouched photos, 1 20x30" Canvas Engagement, Photo Album)
5. `/portfolio` (`/wedding-photography-portfolio`) — Portfolio Hub (Engagement, Weddings, Destination Weddings)
6. `/weddings-portfolio` (`/wedding-portfolio`, `/wedding-portfolio-gallery`, `/wedding-gallery`) — Weddings Portfolio & Gallery (43 Wedding Gallery photos + 35 Curated Wedding Portfolio photos + Individual Wedding Stories)
7. `/engagement-portfolio` (`/engagement-portfolio-gallery`) — Engagement Portfolio & Gallery (35 Engagement Portfolio photos + 51 Engagement Gallery photos + Couple Stories)
8. `/destination-weddings-portfolio` — Destination Weddings Portfolio (24 Destination photos + Stories)
9. `/kind-words-1` (`/kind-words`) + `/kind-words-1/vanessajustin` + `/kind-words-1/michelle-joel-sesyt-xtr9e-r2fyx-w7kbe-4w6fh` — Client Testimonials (Vanessa & Justin; Angel & Vincent)
10. `/stories/:slug` (and `/wedding-gallery/:slug`) — Individual Wedding & Engagement Couple Stories extracted from Herman's portfolio collections
11. `/search` — Search across Herman Photography stories, galleries, and packages
