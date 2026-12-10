// Hizmedia contact details for the floating "Book a call" CTA shown on every page.

export const HIZMEDIA_EMAIL = "director@hizmedia.com";

// The client this pitch was built for.
export const PITCH_CLIENT = "Tagged Skin Clinic";

// Hizmedia's own booking page: the admin's general booking link from the Hizmedia portal
// (portal.hizmedia.com > Admin > All appointments > "Copy link"). It never expires, offers
// the hosts' real free times from their Google Calendars, adds a Meet link, and puts the
// call on the clinic's existing lead (same email or website) or creates one.
// Format: https://portal.hizmedia.com/call/<token>. Set it here, or in .env.local as
// NEXT_PUBLIC_HIZMEDIA_BOOKING_URL.
const PORTAL_CALL_LINK = "https://portal.hizmedia.com/call/VvhWSrXzpiXV";

// Temporary fallback until the portal link is set: a pre-filled Google Calendar invite
// with director@hizmedia.com as a guest.
const inviteUrl = (() => {
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: `Call with Hizmedia: ${PITCH_CLIENT} proposal`,
    details: `A call with Hizmedia to go through the proposal and new homepage for ${PITCH_CLIENT}. Pick a time that suits you and save: ${HIZMEDIA_EMAIL} is already invited.`,
    add: HIZMEDIA_EMAIL,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
})();

export const BOOK_A_CALL_URL = process.env.NEXT_PUBLIC_HIZMEDIA_BOOKING_URL || PORTAL_CALL_LINK || inviteUrl;

export const USING_PORTAL_BOOKING = BOOK_A_CALL_URL !== inviteUrl;
