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
    whatsappNumber: '255788323254', // TODO: replace with Mufasa's WhatsApp number
    /** Human-readable version shown on buttons/labels. */
    whatsappDisplay: '+255 788 323 254',
    /** Used for the tel: link. */
    phone: '+255788323254',
    /** Used for the mailto: link + contact section. */
    email: 'hello@mufasasafaris.com', // TODO: replace with Mufasa's email
    /** The default message pre-filled when a visitor taps a WhatsApp button. */
    whatsappGreeting:
        'Ciao Mufasa! Sono interessato/a a un safari in Tanzania. Potete aiutarmi a organizzare il viaggio e indicarmi le disponibilità?',
}

/** Convenience: a ready-to-use wa.me link with the default greeting. */
export const whatsappLink = (message: string = CONTACT.whatsappGreeting) =>
    `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(message)}`

/* -------------------------------------------------------------------------- */
/*  OFFER                                                                      */
/* -------------------------------------------------------------------------- */
export const OFFER = {
    company: 'Mufasa Safaris',
    destination: 'Tanzania',
    priceFrom: 2500,
    priceFromLabel: '$2.500',
    tripLength: '6 giorni',
    park: 'il Serengeti e il Cratere di Ngorongoro',
}

/* -------------------------------------------------------------------------- */
/*  IMAGES — placeholder Unsplash safari photos. Swap for Mufasa's own.        */
/* -------------------------------------------------------------------------- */
export const IMAGES = {
    hero: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1600&q=80',
    experienceA:
        'https://images.unsplash.com/photo-1549366021-9f761d450615?auto=format&fit=crop&w=800&q=80',
    experienceB:
        'https://images.unsplash.com/photo-1534177616072-ef7dc120449d?auto=format&fit=crop&w=800&q=80',
}
