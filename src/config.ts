/* ============================================================================
 * MUFASA — LANDING PAGE CONFIG
 * ----------------------------------------------------------------------------
 * Everything campaign-specific lives here. To go live, change the values in the
 * CONTACT block below to your real WhatsApp number + email. Nothing else in the
 * codebase hardcodes contact details.
 * ==========================================================================*/

/* -------------------------------------------------------------------------- */
/*  CONTACT — 👇 REPLACE THESE WITH YOUR REAL DETAILS BEFORE GOING LIVE        */
/* -------------------------------------------------------------------------- */
export const CONTACT = {
    /** Digits only, full international format, no "+" or spaces. Used in wa.me links. */
    whatsappNumber: '255624036021',
    /** Human-readable version shown on buttons/labels. */
    whatsappDisplay: '+255 624 036 021',
    /** Used for the tel: link. */
    phone: '+255624036021',
    /** Used for the mailto: link + contact section. */
    email: 'info@kingmufasaexpeditions.com',
    /** The default message pre-filled when a visitor taps a WhatsApp button. */
    whatsappGreeting:
        'Ciao Mufasa! Sono interessato/a a un safari in Tanzania. Potete aiutarmi a organizzare il viaggio e indicarmi le disponibilità?',
}

/** Convenience: a ready-to-use wa.me link with the default greeting. */
export const whatsappLink = (message: string = CONTACT.whatsappGreeting) =>
    `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(message)}`

/* -------------------------------------------------------------------------- */
/*  LEAD EMAIL — Web3Forms delivers each form submission to your inbox.        */
/*  No backend, no database: the browser POSTs the fields to Web3Forms and     */
/*  they email the address you registered the key with. This runs IN PARALLEL  */
/*  with the WhatsApp handoff, so a lead is captured even if the visitor never  */
/*  sends the WhatsApp message.                                                 */
/* -------------------------------------------------------------------------- */
export const WEB3FORMS = {
    /**
     * Web3Forms access key. Delivers each form submission to the inbox this key
     * was registered with at https://web3forms.com (free tier: 250/month).
     *
     * Not a secret: the form POSTs from the browser, so this value is visible in
     * the shipped page either way. It only permits submitting THIS form to your
     * inbox (worst case: spam, which the honeypot blocks). Leave it '' to skip
     * the email step — the form still opens WhatsApp.
     */
    accessKey: '8ecfc2c4-197c-4a99-bdf7-31f5154766d2',
    endpoint: 'https://api.web3forms.com/submit',
}

/* -------------------------------------------------------------------------- */
/*  LEAD SOURCE — how the lead email identifies where the request came from.   */
/*  Mufasa also takes quote requests by phone, from the main website and from  */
/*  agents, so every lead this page sends is stamped with the label below —     */
/*  in the email subject AND as the first row of the email body — so it is      */
/*  obvious at a glance that it came from the campaign landing page.            */
/* -------------------------------------------------------------------------- */
export const LEAD_SOURCE = {
    /** Short tag prefixed to the email subject, e.g. "[Landing Page IT]". */
    tag: 'Landing Page IT',
    /** Human-readable line shown at the top of the email body. */
    label: 'Italian Tanzania safari landing page (Google Ads campaign)',
}

/* -------------------------------------------------------------------------- */
/*  GOOGLE ADS — conversion tracking.                                          */
/*  The base gtag (AW-17771738706) + Consent Mode v2 live in Layout.astro.     */
/*  This is the conversion action fired on form submit; value/currency come    */
/*  from the conversion action's defaults set in the Google Ads UI.            */
/* -------------------------------------------------------------------------- */
export const GOOGLE_ADS = {
    /** Full `send_to` ("AW-<id>/<label>") from the conversion event snippet. */
    conversionSendTo: 'AW-17771738706/9EswCNn09NIcENLsnJpC',
}

/* -------------------------------------------------------------------------- */
/*  OFFER                                                                      */
/* -------------------------------------------------------------------------- */
export const OFFER = {
    company: 'Mufasa Safaris',
    destination: 'Tanzania',
    priceFrom: 1420,
    priceFromLabel: '€1.420',
    tripLength: '6 giorni',
    park: 'il Serengeti e il Cratere di Ngorongoro',
    /** Group size the `priceFrom` tier requires — shown as fine print wherever the "from" price appears. */
    priceFromGroupSize: 6,
}

/* -------------------------------------------------------------------------- */
/*  PRICING — per-person price by group size.                                  */
/*  Rooms assume double occupancy. `price: null` renders as "n/d*" + footnote. */
/* -------------------------------------------------------------------------- */
export const PRICING = {
    /** Validity caption under the table. */
    validFrom: '1 gennaio 2026',
    validTo: '31 dicembre 2026',
    tiers: [
        { people: 2, label: '2 persone', rooms: '1 camera', price: 1980, badge: 'Più richiesto' },
        { people: 3, label: '3 persone', rooms: '2 camere', price: 1700 },
        { people: 4, label: '4 persone', rooms: '2 camere', price: 1560 },
        { people: 5, label: '5 persone', rooms: '3 camere', price: 1490 },
        { people: 6, label: '6 persone', rooms: '3 camere', price: 1420, badge: 'Miglior prezzo' },
        { people: 7, label: '7+ persone', rooms: '—', price: null },
    ] as { people: number; label: string; rooms: string; price: number | null; badge?: string }[],
}

/** Per-person price for a given group size, or null if quoted on request. */
export const priceFor = (people: number) =>
    PRICING.tiers.find((t) => t.people === people)?.price ?? null

/**
 * Format a number as an Italian-style euro price: 1980 → "€1.980".
 * Done by hand rather than via toLocaleString('it-IT') — the build's ICU data
 * doesn't reliably carry the it-IT locale, and silently drops the separator.
 */
export const eur = (n: number) => `€${n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.')}`

/* -------------------------------------------------------------------------- */
/*  TRIPADVISOR — real aggregate pulled from their public page.                */
/*  Update `rating` when it changes. The review count is deliberately not      */
/*  shown: 35 reads as thin next to operators quoting thousands, so the page   */
/*  leads with the 5,0 rating and lets the linked profile carry the volume.    */
/* -------------------------------------------------------------------------- */
export const TRIPADVISOR = {
    url: 'https://www.tripadvisor.com/Attraction_Review-g297913-d27415878-Reviews-King_Mufasa_Expeditions-Arusha_Arusha_Region.html',
    rating: '5,0',
}

/* -------------------------------------------------------------------------- */
/*  IMAGES — placeholder Unsplash safari photos. Swap for Mufasa's own.        */
/* -------------------------------------------------------------------------- */
export const IMAGES = {
    // Served from /public. Swap the file to change it.
    hero: '/hero-serengeti-ngorongoro-manyara.jpg',
}

/* -------------------------------------------------------------------------- */
/*  LODGE PHOTOGRAPHY — reused from Ratiba, not copied into this repo.         */
/* -------------------------------------------------------------------------- */
/**
 * Ratiba's R2 bucket, served over a custom domain with Cloudflare Image
 * Transformations enabled on the zone. Photo `key`s below are the object paths
 * from Ratiba's `accommodation_images` table, so the two stay in sync: replace
 * a lodge's photos there and this page follows.
 */
export const R2_BASE = 'https://assets.makisala.com'

/**
 * Resize + re-encode through Cloudflare on the way out — the originals are
 * ~230KB desktop JPEGs, and most of this page's traffic is Italian mobile.
 * `format=auto` serves WebP to browsers that accept it (~115KB at 800px).
 */
const cfImage = (key: string, opts: string) => `${R2_BASE}/cdn-cgi/image/${opts}${key}`

/** Full-size gallery photo. */
export const lodgePhoto = (key: string) =>
    cfImage(key, 'format=auto,quality=85,fit=scale-down,width=800')

/** 48px summary thumbnail at 2x — ~3KB, vs ~115KB for the gallery size. */
export const lodgeThumb = (key: string) =>
    cfImage(key, 'format=auto,quality=85,fit=cover,width=96,height=96')
