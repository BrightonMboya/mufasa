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
/*  TRIPADVISOR — real aggregate pulled from their public page.                */
/*  Update `rating`/`reviewCount` when they change.                            */
/* -------------------------------------------------------------------------- */
export const TRIPADVISOR = {
    url: 'https://www.tripadvisor.com/Attraction_Review-g297913-d27415878-Reviews-King_Mufasa_Expeditions-Arusha_Arusha_Region.html',
    rating: '5,0',
    reviewCount: 35,
}

/* -------------------------------------------------------------------------- */
/*  IMAGES — placeholder Unsplash safari photos. Swap for Mufasa's own.        */
/* -------------------------------------------------------------------------- */
export const IMAGES = {
    // Served from /public. Swap the file to change it.
    hero: '/hero-serengeti-ngorongoro-manyara.jpg',
    experience: '/experience-wildlife-safaris.jpg',
}
