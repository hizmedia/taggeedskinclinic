// Tagged Skin Clinic: facts used across the homepage mock and treatment pages.
// Sources (pulled December 2026): taggedskinclinic.com and the clinic's Fresha listing
// (fresha.com/a/tagged-skin-clinic-central-london-w1-london-98-crawford-street-uryordv2).
// Prices, hours, address and phone are exactly as published on Fresha.

const FRESHA_VENUE = "https://www.fresha.com/a/tagged-skin-clinic-central-london-w1-london-98-crawford-street-uryordv2";

export const fresha = (offerItemId?: string) =>
  offerItemId ? `${FRESHA_VENUE}/booking?offerItemId=${offerItemId}` : `${FRESHA_VENUE}/booking`;

export const CLINIC = {
  name: "Tagged Skin Clinic",
  founder: "Karla",
  street: "98 Crawford Street",
  area: "Marylebone",
  city: "London",
  postcode: "W1H 2HL",
  phoneDisplay: "07715 061470",
  phoneHref: "tel:+447715061470",
  email: "bajanskincare@gmail.com",
  hours: [
    { days: "Friday", time: "10:00 to 19:00" },
    { days: "Saturday", time: "10:00 to 19:00" },
    { days: "Sunday", time: "10:00 to 17:00" },
    { days: "Monday to Thursday", time: "Closed" },
  ],
  instagram: "https://www.instagram.com/skintag.free/",
  tiktok: "https://www.tiktok.com/@skintag.free",
  facebook: "https://www.facebook.com/profile.php?id=61565348305560",
  freshaProfile: FRESHA_VENUE,
  mapEmbed: "https://www.google.com/maps?q=98%20Crawford%20Street%2C%20London%20W1H%202HL&output=embed",
  mapLink: "https://www.google.com/maps/search/?api=1&query=98%20Crawford%20Street%2C%20London%20W1H%202HL",
  review: {
    quote: "I had an amazing experience I would recommend.",
    author: "Teisha F",
    source: "Fresha",
    date: "October 2026",
    rating: 5,
  },
};

export type Price = { name: string; detail: string; price: string; book: string };

export const BLEMISH_PRICES: Price[] = [
  { name: "Skin blemish consultation", detail: "30 minutes. Includes removal of one small blemish where suitable. Fee comes off your treatment if you go ahead.", price: "£30", book: fresha("s:25786866") },
  { name: "One blemish", detail: "One skin tag, or one milia or blood spot", price: "£60", book: fresha("s:25786992") },
  { name: "15-minute blemish removal", detail: "Skin tags, thread veins, blood spots and milia. Charged by time, not by count.", price: "£140", book: fresha("s:25787084") },
  { name: "30-minute blemish removal", detail: "For larger areas or several blemishes in one visit.", price: "£220", book: fresha("s:25787101") },
];

export const DPN_PRICES: Price[] = [
  { name: "DPN consultation", detail: "30 minutes. Includes removal of one small spot where suitable. Fee comes off your treatment if you go ahead.", price: "£30", book: fresha("s:25787232") },
  { name: "40-minute DPN removal", detail: "Face, neck, chest and back. Charged by time, not by count.", price: "£140", book: fresha("s:25787258") },
  { name: "60-minute DPN removal", detail: "For wider areas or a full face and neck session.", price: "£220", book: fresha("s:25787271") },
];

export const FOLLOW_UP: Price = {
  name: "6-week follow-up",
  detail: "A check of how your skin has healed and what comes next.",
  price: "Free",
  book: fresha("s:25787324"),
};

export type Treatment = {
  slug: string;
  name: string;
  short: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  image: string;
  imageAlt: string;
  from: string;
  what: string[];
  who: string;
  expect: string[];
  prices: Price[];
  faqs: { q: string; a: string }[];
};

const SHARED_EXPECT = [
  "A consultation first: your medical history, the blemishes you want treated and whether they are suitable. Some marks need a short GP note before treatment.",
  "Numbing cream is usually applied beforehand, so most clients feel only mild discomfort.",
  "Each blemish is treated with advanced electrolysis: a fine probe and a short burst of heat, with no cutting and no stitches.",
  "Tiny scabs form and settle over roughly 7 to 14 days. You get written aftercare and a free follow-up at 6 weeks.",
];

export const TREATMENTS: Treatment[] = [
  {
    slug: "dpn-removal",
    name: "DPN removal",
    short: "Small dark raised spots on the face, neck and chest, common in deeper skin tones.",
    title: "DPN removal in Marylebone, London",
    metaTitle: "DPN Removal London | From £140 | Tagged Skin Clinic",
    metaDescription: "Specialist DPN (dermatosis papulosa nigra) removal in Marylebone, W1. Advanced electrolysis for all skin tones. Consultation £30, 40-minute session £140.",
    image: "/clinic-images/dpn-close-up.jpg",
    imageAlt: "Close-up of dermatosis papulosa nigra spots on a cheek",
    from: "£140",
    what: [
      "Dermatosis papulosa nigra (DPN) is a common, harmless skin condition: small dark brown or black raised spots, usually on the face, neck and upper chest.",
      "It is most common in medium to deep skin tones (Fitzpatrick types III to VI) and often starts in the teens, becoming more noticeable from the late twenties. The spots are often mistaken for moles or skin tags.",
    ],
    who: "Anyone with DPN who wants smoother skin on the face, neck, chest or back. Treatment removes the spots treated; new ones can still appear with age, so some clients return for top-ups.",
    expect: SHARED_EXPECT,
    prices: DPN_PRICES,
    faqs: [
      { q: "Is DPN removal safe for dark skin?", a: "Advanced electrolysis is well suited to deeper skin tones because it treats each spot individually, without lasers. Your consultation includes a check of how your skin responds." },
      { q: "How many sessions will I need?", a: "It depends on how many spots you have and where they are. Treatment is booked by time, so we can clear as many as is safe in each session." },
      { q: "Will DPN come back?", a: "Spots that are treated are removed. New spots can develop over time, especially if DPN runs in your family." },
    ],
  },
  {
    slug: "skin-tag-removal",
    name: "Skin tag removal",
    short: "Soft, harmless growths on the neck, underarms, eyelids and body.",
    title: "Skin tag removal in Marylebone, London",
    metaTitle: "Skin Tag Removal London W1 | From £60 | Tagged Skin Clinic",
    metaDescription: "Skin tag removal in Marylebone, London, from £60 for one tag. Advanced electrolysis by a VTCT-qualified practitioner. Book a £30 consultation on Fresha.",
    image: "/clinic-images/skin-tag.jpg",
    imageAlt: "A single skin tag on the underarm",
    from: "£60",
    what: [
      "Skin tags (acrochordons) are small, soft, harmless growths that form where skin rubs against skin or clothing: the neck, underarms, eyelids, groin and under the breasts.",
      "They are not dangerous, but they can catch on jewellery and clothing, become sore, or simply bother you.",
    ],
    who: "Anyone with one or several skin tags who wants them gone without home remedies, which can cause irritation, infection or scarring.",
    expect: SHARED_EXPECT,
    prices: BLEMISH_PRICES,
    faqs: [
      { q: "How much does skin tag removal cost?", a: "One skin tag is £60. For several, a 15-minute session is £140 and a 30-minute session is £220, charged by time rather than by the number of tags." },
      { q: "Is there any downtime?", a: "You can go straight back to your day. Small scabs form where tags were removed and settle over one to two weeks." },
      { q: "Can skin tags grow back?", a: "Treated tags are removed. New tags can form over time in the same areas, especially with friction." },
    ],
  },
  {
    slug: "milia-removal",
    name: "Milia removal",
    short: "Tiny, hard white bumps under the skin, often around the eyes and cheeks.",
    title: "Milia removal in Marylebone, London",
    metaTitle: "Milia Removal London | From £60 | Tagged Skin Clinic",
    metaDescription: "Milia removal in Marylebone, W1. Small white bumps around the eyes and cheeks removed with advanced electrolysis. One blemish £60, 15 minutes £140.",
    image: "/clinic-images/milia.jpg",
    imageAlt: "Milia under the eye",
    from: "£60",
    what: [
      "Milia are small, firm white bumps that sit just under the skin. They form when keratin becomes trapped, and they are most common around the eyes, eyelids and cheeks.",
      "They are harmless but stubborn: squeezing them rarely works and can mark the skin.",
    ],
    who: "Anyone with milia that have not cleared on their own, particularly around the eyes where home removal is risky.",
    expect: SHARED_EXPECT,
    prices: BLEMISH_PRICES,
    faqs: [
      { q: "Can milia near the eyes be treated?", a: "Yes, this is one of the most common areas we treat. Your practitioner assesses each one at the consultation." },
      { q: "How much does milia removal cost?", a: "One milia is £60. Several can be treated in a 15-minute session for £140." },
    ],
  },
  {
    slug: "blood-spot-removal",
    name: "Blood spot removal",
    short: "Bright red, smooth spots (cherry angiomas) on the body and face.",
    title: "Blood spot (cherry angioma) removal in London",
    metaTitle: "Blood Spot & Cherry Angioma Removal London | Tagged Skin Clinic",
    metaDescription: "Cherry angioma (blood spot) removal in Marylebone, W1, with advanced electrolysis. One spot £60, 15-minute session £140. Book a £30 consultation.",
    image: "/clinic-images/blood-spots.jpg",
    imageAlt: "Small red blood spots on the neck",
    from: "£60",
    what: [
      "Blood spots, or cherry angiomas, are small, bright red, smooth spots made of tiny blood vessels. They are very common and become more frequent with age.",
      "They are harmless, but many people prefer them gone, especially on the face, neck and chest.",
    ],
    who: "Anyone with cherry angiomas they would like removed. Any spot that bleeds, changes or looks unusual should be checked by a GP first.",
    expect: SHARED_EXPECT,
    prices: BLEMISH_PRICES,
    faqs: [
      { q: "Do blood spots come back?", a: "Treated spots are removed. New ones can still appear over time." },
      { q: "How much does it cost?", a: "One spot is £60. Several can be treated in a 15-minute session for £140 or a 30-minute session for £220." },
    ],
  },
  {
    slug: "thread-vein-removal",
    name: "Thread vein removal",
    short: "Fine red or purple veins on the cheeks, nose and legs.",
    title: "Thread vein removal in Marylebone, London",
    metaTitle: "Facial Thread Vein Removal London | Tagged Skin Clinic",
    metaDescription: "Thread vein removal in Marylebone, W1. Fine red veins on the cheeks and nose treated with advanced electrolysis. 15-minute session £140.",
    image: "/clinic-images/thread-veins.jpg",
    imageAlt: "Fine red thread veins on the skin",
    from: "£140",
    what: [
      "Thread veins are tiny, visible blood vessels just under the surface of the skin, most often on the cheeks, nose and legs.",
      "They are harmless but can make skin look flushed or uneven.",
    ],
    who: "Anyone with fine thread veins on the face who wants a clearer, more even complexion.",
    expect: SHARED_EXPECT,
    prices: BLEMISH_PRICES,
    faqs: [
      { q: "How many sessions do thread veins need?", a: "Fine facial veins often improve after one session; wider areas may need more. Your practitioner will tell you at the consultation." },
      { q: "How much does it cost?", a: "A 15-minute session is £140 and a 30-minute session is £220." },
    ],
  },
];

export const getTreatment = (slug: string) => TREATMENTS.find((t) => t.slug === slug);

export const HOME_FAQS = [
  { q: "Does it hurt?", a: "Most clients feel only mild discomfort. Numbing cream is usually applied beforehand to keep the treatment as comfortable as possible." },
  { q: "How long does healing take?", a: "Tiny scabs form where each blemish was treated and usually settle within 7 to 14 days. Full skin recovery, including any temporary marks, can take a few weeks depending on your skin." },
  { q: "Will it scar?", a: "Following the aftercare you are given is the best way to prevent scarring. Some temporary darkening or lightening of the skin can occur and usually fades as the skin renews." },
  { q: "Is it suitable for my skin tone?", a: "Advanced electrolysis is used across all skin types, including deeper skin tones, because each blemish is treated individually." },
  { q: "How much does it cost?", a: "Every new client starts with a £30 consultation, which comes off your treatment if you go ahead. One blemish is £60; timed sessions are £140 and £220." },
  { q: "Who can't be treated?", a: "Treatment isn't suitable if you are pregnant or breastfeeding, have a pacemaker, active cancer or keloid scarring, or have had a recent peel or skin treatment." },
];
