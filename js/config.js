/**
 * ==========================================================================
 * Orin the Piper — Site Configuration
 * Edit this single file to update Orin's text, photos, videos, rates,
 * contact details, and email/booking notifications.
 * ==========================================================================
 */

window.SITE_CONFIG = {
  brandName: "Orin the Piper",
  tagline: "Pipe Major · Highland Bagpiper",
  domain: "orinthepiper.com",
  serviceAreaLabel: "Available for Bookings · Western Illinois & Eastern Iowa",

  heroHeadline: "Timeless Bagpipe Music for Life’s Most Meaningful Moments",
  heroDescription:
    "From weddings and graduations to memorials and formal ceremonies, Orin brings poised, traditional Highland piping tailored to your event.",

  // Set `src` to a photo path like "assets/photos/orin-hero.jpg" once you have it.
  // Leave `src: ""` to show the clean Azure & Argent placeholder frame.
  heroPhoto: {
    src: "",
    alt: "Portrait of Orin in full Highland bagpipe attire",
    placeholderTitle: "Portrait Coming Soon",
    placeholderSub: "New photos of Orin in formal Highland dress will be posted shortly.",
  },

  aboutHeading: "Tradition, Presence, and Attention to Detail",
  aboutLead:
    "Full biography coming soon.",
  aboutBody:
    "Check back shortly to read more about Orin’s piping background, training, and performance experience. In the meantime, browse the occasions he performs for or head to the booking page to estimate your rate.",

  aboutMeta: [
    { label: "Service Area", value: "Western IL, Eastern IA & Beyond" },
    { label: "Attire", value: "Formal Highland Dress" },
    { label: "Events", value: "Weddings, Memorials & Ceremonies" },
    { label: "Response Time", value: "Usually within 24 hours" },
  ],

  occasions: [
    {
      title: "Weddings",
      description:
        "Ceremony processional, recessional, cocktail hour entrance, or a dramatic send-off for the couple.",
    },
    {
      title: "Funerals & Memorials",
      description:
        "Respectful, dignified performances for church services, graveside tributes, and celebrations of life.",
    },
    {
      title: "Graduations & Ceremonies",
      description:
        "Commencements, fraternity & civic events, inaugurations, and formal processions.",
    },
    {
      title: "Galas & Private Events",
      description:
        "Corporate dinners, Burns Night suppers, anniversaries, golf outings, and holiday celebrations.",
    },
  ],

  // Add real images to assets/photos/ and set `src` to each file path.
  photos: [
    {
      src: "",
      alt: "Orin performing outdoors at a wedding ceremony",
      caption: "Wedding Ceremony",
      placeholderSub: "Coming soon",
    },
    {
      src: "",
      alt: "Portrait of Orin with Great Highland Bagpipes",
      caption: "Full Highland Dress",
      placeholderSub: "Coming soon",
    },
    {
      src: "",
      alt: "Bagpipe performance at a memorial service",
      caption: "Memorial Tribute",
      placeholderSub: "Coming soon",
    },
    {
      src: "",
      alt: "Orin leading a formal procession",
      caption: "Ceremonial Procession",
      placeholderSub: "Coming soon",
    },
    {
      src: "",
      alt: "Close-up of bagpipes and tartan detail",
      caption: "The Great Highland Pipes",
      placeholderSub: "Coming soon",
    },
    {
      src: "",
      alt: "Orin playing at an evening gala",
      caption: "Corporate & Gala Event",
      placeholderSub: "Coming soon",
    },
  ],

  // Each video supports:
  //   type: "youtube"  -> set `url` to a YouTube watch/share/embed link
  //   type: "vimeo"    -> set `url` to a Vimeo link
  //   type: "mp4"      -> set `url` to "assets/videos/your-video.mp4"
  //   type: "placeholder" -> displays a preview card until you add a real link
  videos: [
    {
      type: "placeholder",
      url: "",
      thumbnail: "",
      label: "Featured Performance",
      title: "Amazing Grace (Live Recording)",
      description:
        "A live solo performance of Amazing Grace — recording coming soon.",
    },
    {
      type: "placeholder",
      url: "",
      thumbnail: "",
      label: "Wedding Sample",
      title: "Processional & Recessional Medley",
      description:
        "A preview of indoor and outdoor wedding ceremony piping — recording coming soon.",
    },
    {
      type: "placeholder",
      url: "",
      thumbnail: "",
      label: "Event Highlight",
      title: "Scotland the Brave & Traditional Marches",
      description:
        "Traditional Highland marches for celebrations and public events — recording coming soon.",
    },
    {
      type: "placeholder",
      url: "",
      thumbnail: "",
      label: "Memorial Tribute",
      title: "Flowers of the Forest (Slow Lament)",
      description:
        "A respectful solo lament for funerals and graveside services — recording coming soon.",
    },
    {
      type: "placeholder",
      url: "",
      thumbnail: "",
      label: "Graduation & Ceremony",
      title: "Formal Processional March",
      description:
        "Leading graduations, inaugurations, and fraternity or civic ceremonies — recording coming soon.",
    },
    {
      type: "placeholder",
      url: "",
      thumbnail: "",
      label: "Gala & Private Event",
      title: "Highland Cathedral & Evening Set",
      description:
        "A live evening set for dinners, Burns Night suppers, and private events — recording coming soon.",
    },
  ],

  // Interactive rate estimator — $250 base (includes 0–30 min travel from
  // Monmouth, IL and 0–30 min performance), then +$25 per additional 15 min
  // for both travel time and performance length.
  ratesDisclaimer:
    "Rates start at $250 (includes up to 30 minutes of travel from Monmouth, IL and up to 30 minutes of performance). Any clarifying questions will be answered upon contact.",
  ratesFootnote:
    "For both travel time and performance length, each additional 15-minute increment beyond 30 minutes adds $25 (for example, 31–45 min is +$25, 46–60 min is +$50, 61–75 min is +$75). Clarifying questions will be answered upon contact.",

  rateCalculator: {
    basePrice: 250,
    travelOptions: [
      { label: "0–30 minutes", extra: 0 },
      { label: "31–45 minutes", extra: 25 },
      { label: "46–60 minutes", extra: 50 },
      { label: "61–75 minutes", extra: 75 },
      { label: "76–90 minutes", extra: 100 },
      { label: "91–105 minutes", extra: 125 },
      { label: "106–120 minutes", extra: 150 },
      { label: "Over 2 hours (contact for quote)", extra: null },
    ],
    durationOptions: [
      { label: "0–30 minutes", extra: 0 },
      { label: "31–45 minutes", extra: 25 },
      { label: "46–60 minutes", extra: 50 },
      { label: "61–75 minutes", extra: 75 },
      { label: "76–90 minutes", extra: 100 },
      { label: "91–105 minutes", extra: 125 },
      { label: "106–120 minutes", extra: 150 },
      { label: "Over 2 hours (contact for quote)", extra: null },
    ],
    breakdown: [
      { label: "Base rate (0–30 min travel & 0–30 min performance)", value: "$250" },
      { label: "31–45 minutes (travel or performance)", value: "+$25" },
      { label: "46–60 minutes (travel or performance)", value: "+$50" },
      { label: "Each additional 15 min past 60 min (travel or performance)", value: "+$25" },
      { label: "Included with every performance", value: "Formal Highland Dress & tune coordination" },
    ],
  },

  contact: {
    email: "Coming soon", // Confirm whether booking@orinthepiper.com is still active
    phone: "(620) 238-2324",
    location: "Based in Monmouth, IL · Western IL & Eastern IA",
    travelNote: "Serving western Illinois, eastern Iowa, and surrounding areas — travel further out available upon request.",
  },

  /**
   * NOTIFICATION SETTINGS
   * ------------------------------------------------------------------------
   * How Orin gets notified when someone submits a booking or message:
   *
   *   mode: "demo"
   *     Works immediately offline/locally. Saves requests in your browser's
   *     localStorage and previews the exact notification email on screen.
   *
   *   mode: "formspree"
   *     No backend required. Sign up free at https://formspree.io, create a
   *     form pointing to Orin's email, and paste the form URL in `endpoint`.
   *
   *   mode: "web3forms"
   *     No backend required. Get a free key at https://web3forms.com and set
   *     `accessKey` below (endpoint is filled automatically).
   *
   *   (This site is hosted on GitHub Pages, which only serves static files,
   *   so PHP mail handlers are not used.)
   */
  notifications: {
    mode: "web3forms", // "web3forms" | "formspree" | "demo" | "mailto"
    endpoint: "", // Used for "formspree" (e.g. "https://formspree.io/f/xxxxxxxx")
    // TODO: Paste your Web3Forms access key from https://web3forms.com below.
    // While empty, forms safely show "Online Booking Coming Soon" instead of erroring.
    // Tip: In Web3Forms settings, restrict allowed domain to orinthepiper.com.
    accessKey: "",
    recipientLabel: "orin@orinthepiper.com", // Replace once Orin chooses his email
  },

  /**
   * OPTIONAL INSTANT SCHEDULING EMBED (Cal.com or Calendly)
   * If Orin wants people to pick directly from his live calendar with automatic
   * email/SMS reminders and double-booking protection, paste the booking URL
   * here (e.g. "https://calendly.com/orinthepiper/consultation").
   * Leave blank ("") to keep the built-in booking form only.
   */
  bookingEmbedUrl: "",
};
