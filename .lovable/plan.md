## Typography Update: Sora + Manrope

Swap the site's fonts to a bold, modern pairing:
- **Headings:** Sora (700/800) — confident, geometric
- **Body:** Manrope (400/500/600) — clean, highly readable

### Steps
1. Install fonts: `bun add @fontsource/sora @fontsource/manrope`.
2. Import the needed weights in `src/routes/__root.tsx` (Sora 600/700/800, Manrope 400/500/600).
3. In `src/styles.css`, update the `@theme` tokens:
   - `--font-sans: "Manrope", ui-sans-serif, system-ui, sans-serif;`
   - `--font-display: "Sora", "Manrope", sans-serif;` (new token for headings)
4. Add a base rule so `h1–h6` use `var(--font-display)` with tighter tracking (`letter-spacing: -0.02em`) and heavier weight, while body text inherits Manrope.
5. Verify nav, hero name, section titles, project cards, and timeline render with Sora headings + Manrope body.

No layout or color changes — typography only.