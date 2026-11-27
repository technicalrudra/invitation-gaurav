// weddingData.ts
// Single source of truth for the whole invitation.
// Every slide/component reads from here — never hardcode content in JSX.
// Details below are transcribed from the physical invitation (Madhu & Gaurav).
// TODO markers = things the card didn't specify; fill before launch.

export interface Person {
  name: string;
  relation: string; // e.g. "Bride's brother", "Groom's sister"
}

export interface FamilySide {
  label: string; // "Bride's Family" / "Groom's Family"
  members: Person[];
  addresses?: string[];
}

export interface EventItem {
  title: string; // "Wedding Ceremony", "Reception", "Mehendi"...
  date: string; // display string, e.g. "12 May 2026"
  day?: string; // "Tuesday"
  time?: string; // "7:30 PM onwards"
  note?: string;
  venue?: string[];
  directionsUrl?: string;
}

export interface Blessings {
  title: string;
  names: string[];
  note: string;
}

export const weddingData = {
  // ---- Blessing / shlok (couple slide) --------------------------------
  invocation: {
    devanagari: '॥ श्री गणेशाय नमः ॥',
    mantra: 'वक्रतुण्ड महाकायसूर्यकोटि समप्रभः।निर्विघ्नं कुरु मे देवसर्वकार्येषु सर्वदा ॥',
    // Optional fuller Ganesh vandana if you want a longer line somewhere:
    vandana:
      'वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ।\nनिर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा॥',
    eyebrow: 'Together with their families',
  },

  // ---- The couple -----------------------------------------------------
  couple: {
    bride: {
      firstName: 'Madhu',
      lineage: 'Daughter of Rakesh Giri & Uma Devi',
    },
    groom: {
      firstName: 'Gaurav',
      lineage: 'Son of Dr. S.K. Giri & Smt. Rekha Giri',
    },
    invitationLine:
      'Cordially invite you to celebrate their wedding ceremony and bless them as they begin a beautiful new journey together.',
  },

  // ---- Date & time ----------------------------------------------------
  // Primary ceremony. Add more objects to `events` if there's mehendi/haldi/
  // sangeet/reception and the timeline slide will render each one.
  primaryEvent: {
    title: 'Wedding',
    date: '2nd December 2026',
    time: '9:30 PM onwards',
  } as EventItem,

  // ISO datetime for an optional countdown (Asia/Kolkata, +05:30).
  countdownTargetISO: '2026-12-02T21:30:00+05:30',

  events: [
    {
      title: 'Haldi',
      date: '2nd December 2026',
      time: '8:00 AM',
      venue: ['SK-201, Sector 112, Noida'],
      directionsUrl: 'https://maps.app.goo.gl/HnHvSVQw5h3X7uoY9?g_st=aw',
    },
    {
      title: 'Katha-Matkor',
      date: '2nd December 2026',
      time: '11:00 AM',
      venue: ['SK-201, Sector 112, Noida'],
      directionsUrl: 'https://maps.app.goo.gl/HnHvSVQw5h3X7uoY9?g_st=aw',
    },
    {
      title: 'Wedding',
      date: '2nd December 2026',
      time: '9:30 PM onwards',
      venue: ['Milantra Green', 'Sector-48, Noida'],
    },
  ] as EventItem[],

  // ---- Venue ----------------------------------------------------------
  venue: {
    name: 'Milantra Green',
    address: 'Sector-48, Noida',
    // Query-based embed — needs NO API key or billing. Renders in an <iframe>.
    // VERIFY the pin lands correctly; if not, open Google Maps → Share → Embed a map
    // and paste that src here instead (it will contain a stable place ID).
    mapEmbedUrl:
      'https://maps.google.com/maps?q=Milantra%20Green%2C%20Sector-48%2C%20Noida&z=15&output=embed',
    // Opens turn-by-turn directions in the user's Maps app.
    directionsUrl:
      'https://www.google.com/maps/dir/?api=1&destination=Milantra+Green%2C+Sector-48%2C+Noida',
  },

  // ---- Family ---------------------------------------------------------
  // Parents are from the card. Siblings/relatives are placeholders — fill or delete.
  family: [
    {
      label: "Groom's Family",
      members: [
        { name: 'Dr. S.K. Giri', relation: 'Father of the groom' },
        { name: 'Smt. Rekha Giri', relation: 'Mother of the groom' },
        // { name: 'TODO', relation: "Groom's sibling" },
      ],
      addresses: ['Manpur, G.S. Bangra, Jalalpur, Chapra, Bihar', 'Sarfabad, Sector 73, Noida, UP, IN'],
    },
    {
      label: "Bride's Family",
      members: [
        { name: 'Rakesh Giri', relation: 'Father of the bride' },
        { name: 'Uma Devi', relation: 'Mother of the bride' },
        // { name: 'TODO', relation: "Bride's sibling" },
      ],
      addresses: ['Haziyapur, Gopalganj, Bihar'],
    },
  ] as FamilySide[],

  // ---- Closing --------------------------------------------------------
  closing: {
    message: 'Your presence will make our celebration truly special.',
    signoff: 'With love, we await your presence',
    // Zero-backend RSVP options — pick one and wire the button on the last slide.
    // rsvpFormUrl: 'https://forms.gle/XXXXXXXX',
    // rsvpMailto: 'mailto:family@example.com?subject=RSVP%20-%20Madhu%20%26%20Gaurav',
  },

  blessings: {
    title: 'Seeking Your Gracious Presence',
    names: [
      'Shri Ganesh Giri',
      'Breej Bihari Giri',
      'Akhilesh Giri (Journalist)',
      'Mithlesh Giri (Teacher)',
      'Jitendra Giri',
      'Vinay Giri (Mantu)',
      'Mrityunjay Giri (Pintu)',
      'Naveen Giri',
      'Anuj Giri',
      'Anurag Giri',
      'Vikas Giri',
      'Saksham Giri',
      'Shubham Giri',
      'Satyam Giri',
      'Shivansh',
      'Divyansh',
    ],
    note: 'and the entire Giri family',
  } as Blessings,
} as const;

export type WeddingData = typeof weddingData;
