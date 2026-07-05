# Mufasa — Tanzania Safari Landing Page

A fast, single-page paid-ads landing page for Mufasa Safaris, built with **Astro 5 + Tailwind v4**. Ships **zero JavaScript framework** — the only client JS is a tiny inline script for the WhatsApp form and the sticky mobile CTA, so the page loads near-instantly.

## Run it

```bash
bun install
bun run dev       # http://localhost:4321
bun run build     # static output in dist/
bun run preview   # serve the built site
```

## 🔧 Before going live — edit ONE file

All campaign-specific values live in **`src/config.ts`**. Update the `CONTACT` block with your real details:

```ts
export const CONTACT = {
  whatsappNumber: '255788323254',   // digits only, no + or spaces
  whatsappDisplay: '+255 788 323 254',
  phone: '+255788323254',
  email: 'hello@mufasasafaris.com',
  ...
}
```

Also in `config.ts`:
- `OFFER` — price ($2,500), trip length (6 days), destination
- `IMAGES` — hero + experience photos (currently placeholder Unsplash safari images; swap for Mufasa's own)

## How the form works

There's **no backend**. Both inquiry forms (hero + bottom) compose the visitor's name, email, travel month, and message into a WhatsApp message and open `wa.me/<yourNumber>` prefilled — so the lead lands directly in your WhatsApp inbox. Direct WhatsApp / call / email buttons are wired to the same `CONTACT` values.

If you later want leads emailed or stored, replace the submit handler in `src/components/InquiryForm.astro` with a POST to Formspree / Web3Forms / your own API.

## Structure

- `src/pages/index.astro` — the whole page (hero → trust → experience → what's included → itinerary → why book → testimonials → 2nd form → FAQ → footer). All copy/data lives in arrays at the top of the file.
- `src/components/InquiryForm.astro` — WhatsApp lead form
- `src/components/Icon.astro` — inline SVG icons (no icon library shipped)
- `src/layouts/Layout.astro` — `<head>`, SEO meta, `noindex` (ads page), JSON-LD schema

## Notes

- The page is `noindex, nofollow` on purpose — it's a paid-ads landing page, not for organic search.
- No analytics/conversion pixels are wired in yet. Add your Google Ads / Meta pixel in `src/layouts/Layout.astro` when ready.
