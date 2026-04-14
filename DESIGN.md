# Design System Specification: The Architectural Intelligence

## 1. Overview & Creative North Star
### The Creative North Star: "The Insight Architect"
For a Customer Experience Management (CEM) platform, trust is not built through rigid boxes; it is built through clarity and intentionality. This design system moves away from the "cluttered dashboard" trope and toward a **High-End Editorial** experience. We treat data like a curated exhibition—structured, breathing, and authoritative.

The "Insight Architect" philosophy breaks the traditional enterprise grid by utilizing **intentional asymmetry** and **tonal layering**. Instead of boxing information in, we use expansive white space and shifting surface planes to guide the eye. This creates a "Digital Sanctuary" where complex customer data feels manageable, collaborative, and premium.

---

## 2. Colors & Surface Philosophy
The palette is rooted in `primary` (#0057bb), but its soul lies in the sophisticated interaction between the `surface` tiers and `tertiary` accents.

### The "No-Line" Rule
**Borders are a failure of hierarchy.** Within this system, 1px solid lines for sectioning are strictly prohibited. Boundaries must be defined through:
*   **Background Shifts:** Transitioning from `surface` (#f8f9ff) to `surface-container-low` (#eef4ff).
*   **Tonal Transitions:** Using `surface-container` (#e5efff) to house nested data without a stroke.

### Surface Hierarchy & Nesting
Treat the UI as a series of physical layers of fine paper.
*   **Base:** `surface` (#f8f9ff) - The canvas.
*   **Sections:** `surface-container-low` (#eef4ff) - Large structural areas.
*   **Interactive Cards:** `surface-container-lowest` (#ffffff) - Elements that demand the most "lift."
*   **Utility Panels:** `surface-container-high` (#dbe9ff) - Contextual sidebars or floating tools.

### The "Glass & Gradient" Rule
To escape the "flat" enterprise look, use **Glassmorphism** for floating overlays (e.g., Command Palettes, Tooltips).
*   **Token:** `surface-container-lowest` at 80% opacity with a `24px` backdrop-blur.
*   **Signature Texture:** Primary CTAs should utilize a subtle linear gradient from `primary` (#0057bb) to `primary_container` (#1e6fe2) at a 135-degree angle to provide a "lit from within" professional polish.

---

## 3. Typography
We use a dual-typeface system to balance editorial authority with functional precision.

*   **Display & Headlines (Manrope):** Chosen for its modern, geometric structure. Use `display-lg` (3.5rem) with tighter letter-spacing (-0.02em) for high-impact data summaries.
*   **Body & Labels (Inter):** The workhorse for data. Inter’s tall x-height ensures readability in dense CEM reports.
*   **The Power of Contrast:** Pair a `headline-sm` (Manrope, Semi-bold) with a `label-md` (Inter, Medium, Uppercase) in `on_surface_variant` (#424753) to create an immediate hierarchy of "Subject vs. Metadata."

---

## 4. Elevation & Depth
Depth is an environmental property, not an ornament.

*   **The Layering Principle:** Avoid shadows for static elements. A `surface-container-lowest` card sitting on a `surface-container-low` background creates a "soft lift" that feels architectural rather than digital.
*   **Ambient Shadows:** For floating modals or dropdowns, use "Long Shadows." 
    *   *Recipe:* `0px 20px 40px rgba(13, 28, 45, 0.06)`. Note the use of `on_surface` (#0d1c2d) as the shadow tint rather than pure black.
*   **The "Ghost Border" Fallback:** If a container sits on a background of the same color, use a 1px border of `outline_variant` (#c2c6d6) at **15% opacity**. Never 100%.

---

## 5. Components

### Buttons
*   **Primary:** Gradient fill (`primary` to `primary_container`), `md` (0.375rem) corner radius. Use `on_primary` (#ffffff) for text.
*   **Secondary:** `surface-container-highest` (#d4e4fa) background with `on_secondary_container` (#405681) text. No border.
*   **Tertiary/Ghost:** No background. Use `primary` text. Use for low-priority actions like "Cancel" or "Learn More."

### Input Fields
*   **The "Soft Inset" Look:** Use `surface-container-lowest` (#ffffff) with a subtle `outline_variant` (#c2c6d6) border. On focus, transition the border to `primary` (#0057bb) and add a 2px outer glow of `primary` at 10% opacity.

### Cards & Data Lists
*   **Rule:** Forbid divider lines. 
*   **Alternative:** Use `16px` or `24px` of vertical whitespace to separate list items. For dense tables, use alternating row backgrounds: `surface` and `surface-container-low`.
*   **Header:** `headline-sm` (Manrope) for card titles to maintain the editorial feel.

### Collaborative Rich-Text Areas
*   **Styling:** Use `surface-container-lowest` for the editor canvas. Use `tertiary` (#984000) for "Active Collaborator" cursors or highlights to provide a warm, human contrast to the professional blue.

### Insight Badges
*   **Status:** Use high-tonal contrast. Success badges use `on_surface` text on a background of `Success #10B981` at **15% opacity**. This keeps the interface clean and "data-first" rather than overwhelming the user with bright status colors.

---

## 6. Do’s and Don’ts

### Do
*   **DO** use asymmetric padding (e.g., more padding at the top of a card than the bottom) to create an editorial flow.
*   **DO** leverage `tertiary` (#984000) for "Insight" moments—this warm orange should only appear when the system provides a smart recommendation.
*   **DO** use `surface_bright` to highlight the most important "Quick Action" area on a dashboard.

### Don’t
*   **DON'T** use 100% black text. Always use `on_surface` (#0d1c2d) to maintain tonal harmony with the blue-tinted grays.
*   **DON'T** use `full` (pill-shaped) buttons for primary actions. Stick to `md` (0.375rem) to maintain an enterprise-grade, "structured" feel.
*   **DON'T** crowd the edges. If a component feels "stuck" to a corner, increase the `spacing` scale. The "Insight Architect" needs room to breathe.