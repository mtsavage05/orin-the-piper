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
    placeholderTitle: "Featured Portrait",
    placeholderSub: "Drop a portrait (4:5 ratio) at assets/photos/orin-hero.jpg",
  },

  aboutHeading: "Tradition, Presence, and Attention to Detail",
  aboutLead:
    "Orin Weiss is a longtime Highland bagpiper originally from Girard, Kansas, now a music education major at Monmouth College (Class of ’29), pipe major (captain) of the Monmouth College Pipe Band, and a proud member of Phi Delta Theta performing across western Illinois, eastern Iowa, and surrounding areas.",
  aboutBody:
    "A Grade 2/3 solo competitor with the Midwest Pipe Band Association, Orin previously studied under world-champion piper and Monmouth College alumnus Zephan Knichel (’14) and was mentored by fellow Phi Delta Theta brother Anthony St. Clair (’11). Whether leading a wedding processional, honoring a loved one with Amazing Grace, or greeting guests at a formal gathering, every performance is coordinated carefully with your family, venue, or event planner.",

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
      placeholderSub: "assets/photos/wedding.jpg (4:3)",
    },
    {
      src: "",
      alt: "Portrait of Orin with Great Highland Bagpipes",
      caption: "Full Highland Dress",
      placeholderSub: "assets/photos/portrait.jpg (4:3)",
    },
    {
      src: "",
      alt: "Bagpipe performance at a memorial service",
      caption: "Memorial Tribute",
      placeholderSub: "assets/photos/memorial.jpg (4:3)",
    },
    {
      src: "",
      alt: "Orin leading a formal procession",
      caption: "Ceremonial Procession",
      placeholderSub: "assets/photos/procession.jpg (4:3)",
    },
    {
      src: "",
      alt: "Close-up of bagpipes and tartan detail",
      caption: "The Great Highland Pipes",
      placeholderSub: "assets/photos/pipes-detail.jpg (4:3)",
    },
    {
      src: "",
      alt: "Orin playing at an evening gala",
      caption: "Corporate & Gala Event",
      placeholderSub: "assets/photos/gala.jpg (4:3)",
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
        "Add a YouTube link, Vimeo link, or local MP4 file in js/config.js to play here.",
    },
    {
      type: "placeholder",
      url: "",
      thumbnail: "",
      label: "Wedding Sample",
      title: "Processional & Recessional Medley",
      description:
        "Showcase how the pipes sound indoors or outdoors at a ceremony venue.",
    },
    {
      type: "placeholder",
      url: "",
      thumbnail: "",
      label: "Event Highlight",
      title: "Scotland the Brave & Traditional Marches",
      description:
        "Great for letting prospective clients hear tone, volume, and stage presence.",
    },
    {
      type: "placeholder",
      url: "",
      thumbnail: "",
      label: "Memorial Tribute",
      title: "Flowers of the Forest (Slow Lament)",
      description:
        "A respectful solo recording option for families planning funerals or graveside services.",
    },
    {
      type: "placeholder",
      url: "",
      thumbnail: "",
      label: "Graduation & Ceremony",
      title: "Formal Processional March",
      description:
        "Preview how Orin leads graduations, inaugurations, and fraternity or civic ceremonies.",
    },
    {
      type: "placeholder",
      url: "",
      thumbnail: "",
      label: "Gala & Private Event",
      title: "Highland Cathedral & Evening Set",
      description:
        "Add a live clip from a dinner, Burns Night supper, or celebration for future guests.",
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
    email: "orin@orinthepiper.com", // Replace with Orin's real email once set up
    phone: "(Replace with Orin's phone)",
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
   *   mode: "php"
   *     For SiteGround hosting. Uses contact.php included in this folder.
   *     Update `$toEmail` inside contact.php with Orin's email address.
   */
  notifications: {
    mode: "mailto", // "mailto" | "demo" | "formspree" | "web3forms" | "php"
    endpoint: "", // Used for "formspree" (e.g. "https://formspree.io/f/xxxxxxxx")
    accessKey: "", // Used for "web3forms"
    phpEndpoint: "contact.php", // Used for "php"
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
