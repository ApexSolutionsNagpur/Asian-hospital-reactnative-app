# Design System Specification: High-End Healthcare Editorial

## 1. Overview & Creative North Star
The Creative North Star for this design system is **"The Clinical Sanctuary."** 

In an industry often defined by cold sterility or cluttered utility, this design system shifts the paradigm toward a high-end editorial experience. We are moving away from the "standard app" look by treating the mobile interface like a luxury concierge service. We achieve "Trust" through authoritative, oversized typography and "Efficiency" through a rigid commitment to tonal depth rather than structural lines. The goal is to make the user feel cared for in a space that is as sophisticated as it is accessible.

By utilizing intentional asymmetry—such as offset headline placements and overlapping card elements—we break the "grid-lock" of typical healthcare apps, creating a rhythmic, breathing interface that feels human and premium.

---

## 2. Colors & Surface Philosophy
The palette utilizes deep, authoritative blues (`primary`) balanced by a vibrant, life-affirming coral (`secondary`).

### The "No-Line" Rule
To achieve a signature premium feel, **1px solid borders are strictly prohibited for sectioning.** Boundaries must be defined through background color shifts or tonal transitions.
*   Use `surface-container-low` to define large content areas on top of the `surface` background.
*   Use `surface-container-highest` for high-priority interactive elements to provide a natural "recessed" or "elevated" look without a stroke.

### Surface Hierarchy & Nesting
Treat the UI as a physical stack of materials. 
*   **Level 0 (Base):** `surface` (#f7f9fc)
*   **Level 1 (Sectioning):** `surface-container-low` (#f2f4f7)
*   **Level 2 (Interactive Cards):** `surface-container-lowest` (#ffffff)
*   **Level 3 (Pop-overs):** `surface-bright` (#f7f9fc) with Glassmorphism.

### The "Glass & Gradient" Rule
Standard flat colors feel "out-of-the-box." To elevate the experience:
*   **Hero Sections:** Use a subtle linear gradient from `primary` (#003754) to `primary-container` (#1f4e6d) at a 135-degree angle.
*   **Floating Navigation:** Apply a `surface-container-lowest` background at 80% opacity with a `backdrop-blur` of 20px. This allows healthcare imagery to bleed through softly, grounding the UI in the real world.

---

## 3. Typography
We use a dual-typeface system to balance medical authority with modern accessibility.

*   **Headlines (Manrope):** Chosen for its geometric precision and modern "editorial" feel. Use `display-lg` and `headline-lg` with tight tracking (-2%) to create a sense of premium confidence.
*   **Body & Labels (Public Sans):** A neutral, highly legible sans-serif that ensures medical data is never misread. 

**Editorial Hierarchy:**
*   **Over-sized Headers:** Don't be afraid to use `display-sm` for welcome screens or section starts.
*   **Data as Art:** Use `title-lg` in `primary` for key metrics (e.g., Heart Rate, Appointment Time) to make them the focal point of the layout.

---

## 4. Elevation & Depth
Depth in this design system is achieved through **Tonal Layering**, not shadows.

*   **The Layering Principle:** Place a `surface-container-lowest` card (Pure White) on a `surface-container-low` background. This creates a soft, natural lift that feels lighter and cleaner than a heavy drop shadow.
*   **Ambient Shadows:** If a shadow is required for a floating CTA, use a highly diffused blur (24px+) with a 6% opacity of the `on-surface` color. It should feel like a soft glow, not a dark edge.
*   **The "Ghost Border":** For input fields or secondary buttons, use `outline-variant` at **15% opacity**. This creates a suggestion of a boundary that guides the eye without cluttering the visual field.

---

## 5. Components

### Buttons
*   **Primary:** A gradient fill (Primary to Primary-Container). Roundedness: `full` (9999px). This provides a "thumb-friendly" pill shape that feels approachable.
*   **Secondary:** No fill. Use a "Ghost Border" (outline-variant at 20%) with `on-primary-fixed-variant` text.
*   **Tertiary:** Text-only in `secondary` (#b2273b). Used for low-priority actions like "Learn More."

### Cards & Lists
*   **Cards:** Use `lg` (1rem/16px) or `xl` (1.5rem/24px) corner radius. **Never use dividers.** Separate list items using 12px of vertical white space and a background shift to `surface-container-lowest`.
*   **Chips:** Use `secondary-container` for active filters and `surface-container-high` for inactive ones. Roundedness must be `full`.

### Specialized Healthcare Components
*   **Vitals Tracker:** Use `surface-container-lowest` cards with a subtle 4px left-accent bar in `secondary` to denote urgency or status.
*   **Doctor Profiles:** Use an asymmetrical layout where the profile image breaks the top boundary of the card, creating a layered, editorial look.

### Input Fields
*   **Style:** Filled style using `surface-container-high`. No bottom line.
*   **Focus State:** Shift background to `surface-container-lowest` and apply a 2px "Ghost Border" in `primary`.

---

## 6. Do's and Don'ts

### Do
*   **Do** use extreme white space. If a section feels "busy," double the padding.
*   **Do** use `secondary` (#b2273b) sparingly as a "heartbeat" color—only for critical alerts or the primary action in a medical flow.
*   **Do** ensure all touch targets are at least 48dp, leaning into the "thumb-friendly" requirement.

### Don't
*   **Don't** use pure black (#000000). Always use `on-surface` (#191c1e) for text to maintain a premium, soft-contrast feel.
*   **Don't** use standard "Material Design" blue. Stick to our `primary` (#003754) for a more sophisticated, trustworthy tone.
*   **Don't** use sharp corners. Everything in a healthcare context should feel "soft" and "safe"—stick to the `lg` and `xl` rounding scale.
*   **Don't** use 1px dividers to separate content. Use the Spacing Scale or Tonal Layering.