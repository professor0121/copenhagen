# Google Stitch UI Prompt Guide — Copenhagen Website

> Ready-to-use prompts for [Google Stitch](https://stitch.withgoogle.com) tailored to Copenhagen's brand palette (`.agent/color.md`), architecture (`.agent/arch.md`), and UI requirements.

## Generated Stitch Resources
- **Project ID:** `16197467904271773649` (`projects/16197467904271773649` — *Copenhagen Enterprise Website*)
- **Design System Asset:** `assets/0bb4e4e3412d40e294a034f0f405365d` (*Copenhagen*)
- **Generated Home Screen ID:** `2936cd92a5cc4501a7e0a191ba25fc71` (`projects/16197467904271773649/screens/2936cd92a5cc4501a7e0a191ba25fc71`)

---

## 1. Master Prompt (Home Page + Global Design System)

Copy and paste this prompt directly into Google Stitch (`Desktop` mode):

```text
Design a modern, editorial, enterprise-grade technology company website for "Copenhagen" in a refined Nordic minimalist aesthetic.

COLOR SYSTEM & TOKENS (Consistent UI):
- Background (Light): #F5F0E6 (Warm Cream)
- Elevated Surface / Cards: #FBF8F2 and #FFFFFF
- Primary Brand / Dark Surface / Main Text: #1E3B2F (Deep Forest Green)
- Secondary Brand / Muted Accent / Icons: #7F8C6A (Muted Sage)
- Highlight Accent / Active Indicator / CTA Button on Dark: #C8B48A (Warm Sand)
- Borders: 1px hairline rgba(30, 59, 47, 0.16)
- Typography: Geist Sans for headings and body copy, Geist Mono for eyebrows, tags, and technical labels. Clean architectural spacing (max-width 1200px, generous vertical whitespace, uniform 12px/20px corner radii).

REQUIRED SECTIONS & COMPONENTS:
1. Sticky Header:
   - Frosted cream/glass header bar with hairline bottom border.
   - Left: "Copenhagen" wordmark with a small #C8B48A circular accent dot.
   - Center: Clean navigation links ("Home", "About", "Services", "Pricing", "Blog").
   - Right: Accessible 3-state Light/Dark/System theme toggle pill + solid #1E3B2F "Contact" button.

2. Home Hero Section with Interactive Slider:
   - Full-container 2-column split architectural hero featuring a 3-slide interactive carousel/slider.
   - Left column: Monospace eyebrow pill badge, bold editorial H1 headline ("Resilient web architecture engineered for clarity, speed, and scale."), concise value proposition, primary button ("Explore Services") and outline secondary button ("About Copenhagen"), plus slide progress bar, dot indicators, and prev/next arrow controls.
   - Right column: High-craft framed imagery container (16:10 / 4:3 rounded 20px card) showing calm Nordic studio architecture, sleek dark-green/sand interface mockups, and soft studio lighting matching #1E3B2F and #F5F0E6.
   - Include subtle onload staggered entrance cue and smooth crossfade slide transitions.

3. Animated Feature Cards Grid (Core Engineering Pillars):
   - 2x2 grid of elevated cards (#FBF8F2 surface, hairline border) with numbered monospace tags ("01 / DESIGN SYSTEM", "02 / TECHNICAL SEO", "03 / MOTION & SPEED", "04 / CONTENT & STATE"), crisp linear Lucide-style icons inside #EAE3D5/50 rounded icon badges, titles, descriptions, and bottom-right animated arrow indicators.
   - Design cards to clearly express interactive hover state (elevated border shifting to #7F8C6A, gentle upward lift, subtle icon shift).

4. Services & Case Highlights Carousel (Images + Icons + Horizontal Carousel):
   - Horizontal interactive card carousel with prev/next circular buttons and pagination dots.
   - Each slide card contains a clean 16:9 editorial technology photograph/visual header (with subtle hover zoom container), linear category icon, service title, short description, key deliverables list with checkmark icons, and "View Details ->" link.

5. Common Hero Pattern Preview / Architecture Showcase Band:
   - Split section showcasing the reusable inner-page "Common Hero" layout pattern (breadcrumb trail, eyebrow pill, bold H1, concise subtitle) alongside interactive design-token swatches (--brand-forest, --brand-sage, --brand-sand, --brand-cream) and active stack checklist with sage checkmark icons.

6. Common CTA Banner:
   - Full-width rounded (20px) high-contrast banner in #1E3B2F Deep Forest Green with #F5F0E6 Warm Cream typography ("Ready to customize for your brand"), supporting copy, and a #C8B48A Warm Sand primary CTA button ("Get in Touch ->").

7. Consistent Footer:
   - #FBF8F2 surface footer with top hairline border.
   - Left 2 columns: Brand name, concise description, clickable email ("hello@example.com") and location ("Copenhagen").
   - Right 2 columns: "Company" links and "Capabilities" links.
   - Bottom bar: Copyright notice, "Privacy Policy" and "Terms of Service" legal links, and GitHub / LinkedIn social links.

ART DIRECTION & IMAGERY:
- Minimalist Nordic editorial photography blended with crisp geometric UI visuals in warm cream, sage, sand, and deep forest tones—no neon gradients, no cluttered stock photos.
```

---

## 2. Inner Pages Follow-Up Prompt (Consistent Common Hero + Cards + Common CTA)

Use this prompt inside the **same Stitch project** so it reuses the exact generated design system:

```text
Using the exact Copenhagen design system (#F5F0E6 background, #1E3B2F forest primary, #7F8C6A sage secondary, #C8B48A sand accent, Geist Sans & Geist Mono), generate the Services Listing and Blog Listing screens sharing these consistent global elements:

1. Identical Sticky Header and Consistent Footer.
2. Common Hero Section at the top of each inner page:
   - Breadcrumb navigation ("Home > Services" / "Home > Blog"), monospace eyebrow pill, large editorial H1, concise 2-line subtitle, and subtle hairline bottom divider.
3. Animated Cards & Imagery:
   - Services page: 2-column grid of interactive cards with editorial imagery thumbnails, linear service icons, timeline pill, deliverables checklist, and hover-animated outline CTA button.
   - Blog page: Category filter pills ("All Articles", "Architecture", "Technical SEO", "Frontend Engineering"), featured post horizontal carousel with imagery, and 2-column animated article cards with category badge, reading-time icon, publish date, and tag chips.
4. Identical Common CTA Banner (#1E3B2F card with #C8B48A button) above the footer.
```

---

## 3. Dark Mode Variant Prompt (Optional)

```text
Create the Dark Mode variant of the Copenhagen Home screen using the exact token inversion:
- Page background: #12241D
- Elevated card surface: #1E3B2F and #244739
- Primary text: #F5F0E6 (Warm Cream)
- Primary CTA fill: #C8B48A (Warm Sand) with #1E3B2F text
- Secondary/accent icons & active borders: #7F8C6A (Muted Sage)
Keep the identical Home Hero Slider, Animated Cards, Image Carousel, Common CTA, Header (with Dark icon active in Theme Switcher), and Footer.
```

---

## 4. Mapping Checklist (10/10 User Requirements)

| # | Requirement | Where Addressed in Prompt |
|---|---|---|
| 1 | Slider in Home Hero Section | 3-slide split hero carousel with indicators & prev/next controls |
| 2 | Common Hero Section | Breadcrumb + eyebrow + H1 + subtitle inner-page hero pattern |
| 3 | Images, Icons, Carousels | 16:9/16:10 editorial photography frames, linear Lucide icons, horizontal carousel |
| 4 | Common CTA | Shared `#1E3B2F` rounded banner with `#C8B48A` CTA button |
| 5 | Header | Sticky frosted header, links, 3-state theme toggle, `Contact` CTA, mobile drawer |
| 6 | Footer | 4-column surface footer with contact info, nav columns, legal & social links |
| 7 | Consistent UI | Unified `#1E3B2F / #7F8C6A / #C8B48A / #F5F0E6` tokens, radii, and Geist typography |
| 8 | Animation onload & onhover | Staggered onload hero entrance + hover border/lift/arrow/image zoom micro-interactions |
| 9 | Animated Cards | Elevated Bento/service/blog cards with hover states & animated action arrows |
| 10 | Imagery | Cohesive Nordic architectural & calm technology art direction matching brand palette |
