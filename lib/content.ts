/**
 * M&A Dental Aesthetics, Orthodontics and Implant Center — site content.
 *
 * VERIFIED = from the clinic's public Google listing (business.google.com,
 * crawled 5 Dec 2026), Marham.pk (clinic + both doctors' pages, crawled
 * 5 Dec 2026), oladoc, and the clinic's Instagram @ma_dentalaesthetics.
 * UNIVERSAL = standard services/content every dental website has, added at
 * the clinic's discretion. The clinic has NO website of its own and no
 * published email. Do not invent prices, degrees, testimonials, services,
 * hours or claims.
 *
 * NOTES:
 * - Marham lists a consultation fee (Rs 1,000) — deliberately NOT shown
 *   anywhere on this site (no prices rule).
 * - Dr. Khaula Nasir appears on oladoc at this clinic but is marked "not
 *   available at the selected location right now"; Marham lists only 2
 *   dentists here — so the team is the 2 verified dentists.
 * - Hours are the clinic's Google listing hours (Mon–Thu 12–10 PM,
 *   Fri–Sun 4–10 PM). Marham's per-doctor 4–10 PM timings are the doctors'
 *   consultation windows, not the clinic's hours.
 */

export const clinic = {
  name: "M&A Dental Aesthetics, Orthodontics and Implant Center",
  shortName: "M&A Dental",
  tagline: "Orthodontics & implant dentistry · Bahria Town, Lahore",
  // VERIFIED (Google listing): phone 0323 8839996.
  phoneDisplay: "0323 8839996",
  phoneTel: "+923238839996",
  whatsappUrl:
    "https://wa.me/923238839996?text=Hello%2C%20I%20would%20like%20to%20book%20an%20appointment%20at%20M%26A%20Dental%20Aesthetics.",
  // Prefilled message for the floating WhatsApp button and the booking form.
  whatsappBookUrl:
    "https://wa.me/923238839996?text=Assalam-o-Alaikum%2C%20I%27d%20like%20to%20book%20an%20appointment%20at%20M%26A%20Dental%20Aesthetics.",
  // No email published anywhere for this clinic — intentionally absent.
  // VERIFIED (Google listing): Plaza No 71-E, Ground Floor, Nishtar
  // Commercial, near Clock Tower, Lavandus Block, Bahria Town, Lahore 53720.
  address:
    "Plaza No 71-E, Ground Floor, Nishtar Commercial, near Clock Tower, Lavandus Block, Bahria Town, Lahore 53720",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=M%26A+Dental+Aesthetics+Orthodontics+and+Implant+Center+Bahria+Town+Lahore",
  // VERIFIED (Google listing, freshest count 5 Dec 2026): 5.0 stars,
  // 100 reviews.
  rating: "5.0",
  reviewCount: 100,
  // VERIFIED (Instagram post by @ma_dentalaesthetics, 8 Aug 2026):
  // "Celebrating 3 amazing years!" in Bahria Town Lahore.
  yearsInBahria: 3,
  // VERIFIED (Instagram): @ma_dentalaesthetics.
  instagramHandle: "@ma_dentalaesthetics",
  instagramUrl: "https://www.instagram.com/ma_dentalaesthetics",
  doctors: {
    lead: {
      name: "Dr. Mohib Ullah Khan",
      title: "Dentist — Restorative Dentistry, Root Canals & Implants",
      initials: "MK",
      // VERIFIED (Marham): BDS from Hamdard University Karachi, RDS from
      // CMH Lahore; 5 years' experience; special areas Restorative
      // Dentistry, Root Canal Treatment, Teeth Whitening, Scaling, Dental
      // Implants, Dentures. Patients say his digital implants are planned
      // with precision, explained step by step, and pain-free.
      bio: "Dr. Mohib Ullah Khan — BDS from Hamdard University Karachi, RDS from CMH Lahore — is the dentist behind the clinic's digital implants. His patients say the same things about him: every step is explained clearly before it starts, the procedure is smooth and pain-free, and the result feels completely natural. He also handles root canals, whitening, scaling and dentures.",
    },
    partner: {
      name: "Dr. Amnah",
      title: "Dentist — Aesthetic Restorations",
      initials: "A",
      // VERIFIED (Marham): BDS from Hamdard College of Medicine &
      // Dentistry, Karachi; special areas Aesthetic Restorations, Scaling
      // & Polishing, Bone Grafting, Jewel Teeth. Patients say she is very
      // professional, and call her the best dentist in Bahria Town.
      bio: "Dr. Amnah — BDS from Hamdard College of Medicine & Dentistry, Karachi — looks after the aesthetic side of the clinic: restorations, scaling and polishing, and smile care. Her patients call her very professional, and the clinic a really professional and clean dental facility.",
    },
  },
};

// VERIFIED (Google listing hours).
export const hoursNote =
  "Monday–Thursday 12:00 PM – 10:00 PM · Friday–Sunday 4:00 PM – 10:00 PM.";

// VERIFIED (Google listing amenities): wheelchair accessible entrance and
// wheelchair accessible parking lot; restroom.
export const accessNote =
  "Wheelchair-accessible entrance and parking lot.";

export type ServiceGroup = {
  title: string;
  blurb: string;
  items: string[];
  image?: string;
  imageAlt?: string;
};

// Treatments below are VERIFIED from the clinic's own Google listing
// about ("teeth whitening, root canal treatment, extractions, digital
// dental implants, dentures, scaling and polishing, Hollywood smile
// makeovers, and zirconium & PFM crowns"), its Instagram anniversary post
// (Digital Dental Implants, Teeth Whitening, Scaling and Polishing, Root
// Canal Treatments, Zirconium and E-max Crowns, Flexible Dentures), and
// its name (Orthodontics). Blurbs are factual definitions, tied to what
// patients actually say.
export const serviceGroups: ServiceGroup[] = [
  {
    title: "Digital Dental Implants",
    blurb:
      "A missing tooth replaced at the root, planned digitally with precision. Patients here say every step was explained before starting — and the implant now feels completely natural, in look and in function.",
    items: [
      "Digitally planned implant placement",
      "Every step explained before starting",
      "Natural look and feel",
    ],
    // Stock photo (Unsplash): gloved hand pointing at 3D dental scans.
    image:
      "https://images.unsplash.com/photo-1600170311833-c2cf5280ce49?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "A gloved hand pointing at 3D dental scans on a tablet",
  },
  {
    title: "Teeth Whitening",
    blurb:
      "A brighter smile, done properly. Patients here say the treatment was quick and comfortable, with no sensitivity — and the aftercare was explained properly too.",
    items: [
      "Noticeably brighter teeth",
      "Quick and comfortable, no sensitivity",
      "Aftercare explained properly",
    ],
    // Stock photo (Unsplash): dentist with loupes, close-up care.
    image:
      "https://images.unsplash.com/photo-1588776813677-77aaf5595b83?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "A dentist wearing loupes, working closely on a patient",
  },
  {
    title: "Root Canal Treatment",
    blurb:
      "Root canal treatment saves an infected or decayed tooth instead of removing it — pain-free, with digital X-rays and local anaesthesia, exactly as the clinic describes it.",
    items: [
      "Pain-free, with digital X-rays",
      "Saves the tooth instead of removing it",
      "Local anaesthesia, explained first",
    ],
    // Stock photo (Unsplash): dentist explaining an X-ray to a patient.
    image:
      "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Dentist explaining an X-ray to a patient",
  },
  {
    title: "Scaling & Polishing",
    blurb:
      "A professional clean that removes plaque, tartar and surface stains — above and below the gum line. The starting point for healthy gums and fresh breath.",
    items: [
      "Scaling & polishing",
      "Plaque and tartar removal",
      "Six-monthly check-ups",
    ],
  },
  {
    title: "Hollywood Smile Makeovers",
    blurb:
      "A full-smile plan for a brighter, more confident smile — whitening and aesthetic care, planned around your teeth, not a template.",
    items: [
      "A complete plan for your smile",
      "Whitening and cosmetic care",
      "Results that look natural",
    ],
  },
  {
    title: "Zirconium & E-max Crowns",
    blurb:
      "Strong, natural-looking crowns that protect a damaged tooth and blend in with the rest of your smile — zirconium, E-max and PFM crowns.",
    items: [
      "Zirconium crowns",
      "E-max crowns",
      "PFM crowns",
    ],
  },
  {
    title: "Dentures",
    blurb:
      "Flexible and full dentures that replace missing teeth and restore your bite — made to fit, and to look like your own teeth.",
    items: [
      "Flexible dentures",
      "Full and partial dentures",
      "Made to fit your mouth",
    ],
  },
  {
    title: "Extractions",
    blurb:
      "Gentle removal of a tooth that can't be saved — damaged or decayed beyond repair. Done unhurried, with the aftercare explained properly.",
    items: [
      "Damaged or decayed teeth",
      "Gentle, unhurried care",
      "Aftercare explained properly",
    ],
  },
  {
    title: "Orthodontics",
    blurb:
      "Braces and aligners that straighten teeth and correct the bite — for teenagers and adults who want teeth that work better and look better.",
    items: [
      "Braces and aligners",
      "Correcting misaligned teeth",
      "Bite correction",
    ],
  },
];

// VERIFIED numbers only — Google rating/reviews (freshest count), team size
// (2 named dentists on Marham), and the count of core treatments listed
// on this site.
export const stats: {
  value: number;
  decimals?: number;
  suffix?: string;
  label: string;
  sub: string;
}[] = [
  { value: 100, label: "Google reviews", sub: "From real patients" },
  { value: 5.0, decimals: 1, suffix: " / 5", label: "Average rating", sub: "On Google" },
  { value: 2, label: "Dentists on the team", sub: "Dr. Mohib & Dr. Amnah" },
  { value: 9, label: "Core treatments", sub: "Implants to whitening" },
];

// No real photo of this clinic exists publicly — no "from the clinic"
// section. The hero and service images are stock (Unsplash), noted in code.
export const heroImage = {
  // Stock photo (Unsplash): dentist talking with a patient in the chair.
  src: "https://images.unsplash.com/photo-1601288496920-b6154fe3626a?auto=format&fit=crop&w=1600&q=80",
  alt: "A dentist talking with a patient in the dental chair",
};

// Stock photo (Unsplash): a bright, modern dental treatment room.
export const operatoryImage = {
  src: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=1600&q=80",
  alt: "A bright, modern dental treatment room",
};

// VERIFIED (Marham). No degrees claimed beyond what Marham publishes.
export const team: { name: string; role: string; initials: string }[] = [
  { name: "Dr. Mohib Ullah Khan", role: "Dentist — Restorative Dentistry, Root Canals & Implants", initials: "MK" },
  { name: "Dr. Amnah", role: "Dentist — Aesthetic Restorations", initials: "A" },
];

// Reviews are PARAPHRASES of real patient feedback from the clinic's
// Google listing and Marham — never word-for-word quotes. Labelled as
// such on-page, with the public reviewer's first name and initial as
// shown on Google / Marham.
export const reviews: { quote: string; note: string }[] = [
  {
    quote:
      "I had a digital dental implant done by Dr. Mohib. The whole process was planned digitally and every step was explained clearly before starting, which made me feel confident throughout. The procedure was smooth and pain-free, and the implant feels completely natural — in look and in function.",
    note: "Paraphrase of a Google review — Ibh, 5 stars, on a digital implant by Dr. Mohib.",
  },
  {
    quote:
      "I went in for teeth whitening after a colleague recommended the clinic, and I'm really glad I gave it a try. The treatment didn't take too long and wasn't uncomfortable at all — no sensitivity issues — and the staff explained the aftercare properly too. My teeth look noticeably brighter.",
    note: "Paraphrase of a Google review — Muhammad A., 5 stars, on teeth whitening.",
  },
  {
    quote:
      "I had my whitening and aligners done with Dr. Amnah. She is very professional, and the whole environment of the clinic is clean and well kept — the best dentist in Bahria Town.",
    note: "Paraphrase of a Marham review — M.K., 5 stars, on treatment with Dr. Amnah.",
  },
];

export const faqs: { q: string; a: string }[] = [
  {
    q: "What are your opening hours?",
    a: "Monday to Thursday 12:00 PM – 10:00 PM, and Friday to Sunday 4:00 PM – 10:00 PM. Call or WhatsApp 0323 8839996 to confirm today's timings.",
  },
  {
    q: "How much will my visit cost?",
    a: "It depends on what you need, and we won't guess. Call or WhatsApp us, tell us what's going on, and we will give you a clear price before you book. No surprises at the desk.",
  },
  {
    q: "Do I need an appointment?",
    a: "It's best to book ahead so we can give you a time that suits you. Call or WhatsApp 0323 8839996 and we will find you the nearest slot.",
  },
  {
    q: "Do you do dental implants?",
    a: "Yes — digital dental implants are a core treatment here. The implant is planned digitally, every step is explained first, and patients say the result feels completely natural.",
  },
  {
    q: "Do you do braces and aligners?",
    a: "Yes — orthodontics is part of the clinic's name for a reason. Ask us about braces and aligners when you book.",
  },
  {
    q: "Where exactly are you?",
    a: "Plaza No 71-E, Ground Floor, Nishtar Commercial, near the Clock Tower, Lavandus Block, Bahria Town, Lahore. Call or WhatsApp us if you need directions.",
  },
  {
    q: "I'm nervous about the dentist. Can you help?",
    a: "Tell us when you book. Patients here say the doctors explain every step before anything is done, and that treatments here were pain-free.",
  },
  {
    q: "Is the clinic wheelchair accessible?",
    a: "Yes — wheelchair-accessible entrance and parking lot.",
  },
];
