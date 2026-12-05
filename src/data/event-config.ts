// ============================================================================
// PARALLAX — Centralized Event Configuration
// ============================================================================
// All event-specific information lives here. To update the website content,
// modify the values below. No other files need to be changed for content updates.
// ============================================================================

export const EVENT_CONFIG = {
  // ── Core Identity ──────────────────────────────────────────────────────
  name: "Parallax'27",
  type: "Promptathon",
  tagline: "Decode, Adapt, Sustain.",
  date: "Jan 7th",
  year: "2027",
  fullEventLine: "National Level Inter University Event",

  // ── Institution ────────────────────────────────────────────────────────
  institution: {
    name: "Kristu Jayanti Deemed To Be University",
    shortName: "KJDBU",
    school: "School of Computational and Physical Sciences",
    department: "Department of Computational Studies",
  },

  // ── Clubs ───────────────────────────────────────────────────────────────
  clubs: [
    {
      name: "AIVORA",
      tagline: "Artificial Intelligence And Machine Learning Club",
      description: [
        "Aivora is the AI and Machine Learning Club of the School of Computational and Physical Sciences, Department of Computational Studies at Kristu Jayanti Deemed to be University, created to bring together students passionate about Artificial Intelligence, Machine Learning, and emerging technologies.",
        "Through technical events, workshops, competitions, research initiatives, and hands-on learning, Aivora provides a platform for students to learn, experiment, collaborate, and build with AI.",
      ],
    },
    {
      name: "DATASPHERE",
      tagline: "Data Science Club",
      description: [
        "DataSphere is a student-led club for data science students, built to give them a space to learn beyond the classroom. It exists to bridge the gap between theory and practice, giving students hands-on exposure to how data works in the real world.",
        "The club runs guest lectures, practical hands-on sessions, datathons, and study jams, so members get to learn from industry voices, build real skills, and tackle problems together. Whether you're just starting out or already deep into data, DataSphere is a place to explore, collaborate, and grow with people who share the same interest.",
      ],
    },
  ],

  // ── Venue ──────────────────────────────────────────────────────────────
  venue: {
    hall: "M1 Auditorium",
    floor: "First Floor",
    block: "Science Block 1",
    campus: "Central Campus",
    area: "K Narayanapura, Bangalore",
    institution: "Kristu Jayanti Deemed To Be University",
    full: "M1 Auditorium, First Floor, Science Block 1, Central Campus, K Narayanapura, Bangalore",
    mapEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.1726553029207!2d77.64949!3d13.06847!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae19555555555%3A0x70db5363b0d3cc9c!2sKristu%20Jayanti%20College!5e0!3m2!1sen!2sin!4v1695000000000!5m2!1sen!2sin",
    mapUrl: "https://maps.google.com/?q=Kristu+Jayanti+College+Bangalore",
  },

  // ── Registration ───────────────────────────────────────────────────────
  registrationUrl: "https://kjusys-events.kristujayanti.edu.in/#/?id=6b123c7842e2e605e20fdb49",

  // ── Brochure ───────────────────────────────────────────────────────────
  brochureUrl: "https://kjusys-events.kristujayanti.edu.in/#/?id=6b123c7842e2e605e20fdb49",

  // ── About Section ──────────────────────────────────────────────────────
  about: {
    title: "About Parallax'27",
    paragraphs: [
      "Parallax'27 is a Generative AI and Prompt Engineering competition that challenges participants to think beyond conventional approaches. Compete across three intense rounds designed to test your ability to communicate with cutting-edge AI systems.",
      "Whether you're a seasoned prompt engineer or just beginning to explore the world of AI, Parallax'27 offers a platform to showcase your skills, learn from peers, and push the boundaries of what's possible with intelligent systems.",
    ],
  },

  // ── Rounds ─────────────────────────────────────────────────────────────
  rounds: [
    {
      number: "01",
      title: "Cipher",
      description:
        "An AI-powered game of telephone. Translate a hidden concept into prompts, pass the AI-generated output forward, and decode the original idea without ever seeing the source.",
      tags: ["Interpretation", "Prompt Chaining", "Accuracy"],
    },
    {
      number: "02",
      title: "Aperture",
      description:
        "Every image is a sentence, every prompt moves the story forward. Craft a sequential 4-part visual narrative under timed checkpoints while maintaining strict continuity and character consistency.",
      tags: ["Visual Storytelling", "Continuity", "Checkpoints"],
    },
    {
      number: "03",
      title: "Catalyst",
      description:
        "Tackle real-world environmental challenges using AI. Engineer practical solutions, go head-to-head in prompt battles, and pitch your final concept to the judges.",
      tags: ["Sustainability", "Prompt Battles", "Pitching"],
    },
  ],

  // ── Prizes ─────────────────────────────────────────────────────────────
  prizes: {
    status: "announced" as "announced" | "coming-soon",
    headline: "Prizes",
    items: [
      {
        place: "1st Place",
        prize: "₹5,000",
        icon: "🥇",
      },
      {
        place: "2nd Place",
        prize: "₹3,000",
        icon: "🥈",
      },
      {
        place: "3rd Place",
        prize: "₹1,000",
        icon: "🥉",
      },
    ],
  },

  // ── Sponsors ───────────────────────────────────────────────────────────
  sponsors: {
    status: "announced" as "announced" | "coming-soon",
    headline: "Our Sponsors",
    items: [
      {
        name: "ABNEZER — Stone of Help",
        logo: "/assets/logos/abnezer-logo.png",
        tier: "Event Sponsor",
      },
    ] as { name: string; logo: string; tier: string }[],
  },

  // ── Contact ────────────────────────────────────────────────────────────
  contacts: [
    {
      role: "Contact Person 1",
      name: "Justin Johnson",
      phone: "+91 7696811958",
      email: "24aiml27@kristujayanti.com",
    },
    {
      role: "Contact Person 2",
      name: "Fathimath Rifa",
      phone: "+91 7411872026",
      email: "24aiml20@kristujayanti.com",
    },
  ],

  // ── Assets / Logos ─────────────────────────────────────────────────────
  logos: {
    university: "/assets/logos/kju-banner.png",
    parallax: "/assets/logos/parallax-logo.png",
  },

  // ── Navigation ─────────────────────────────────────────────────────────
  navLinks: [
    { label: "Home", href: "#hero" },
    { label: "About", href: "#about" },
    { label: "Clubs", href: "#club" },
    { label: "Details", href: "#details" },
    { label: "Rounds", href: "#rounds" },
    { label: "Prizes", href: "#prizes" },
    { label: "Contact", href: "#contact" },
  ],

  // ── SEO / Meta ─────────────────────────────────────────────────────────
  meta: {
    title: "Parallax'27 — Promptathon | Kristu Jayanti Deemed To Be University",
    description:
      "Parallax'27 is a National Level Inter University Promptathon Event on Jan 7th 2027 at Kristu Jayanti Deemed To Be University. Compete across three rounds of AI prompt engineering challenges.",
    keywords: [
      "Parallax'27",
      "Promptathon",
      "AI",
      "Prompt Engineering",
      "Generative AI",
      "Kristu Jayanti",
      "University Event",
      "Tech Event",
      "Hackathon",
      "AIVORA",
    ],
    ogImage: "/assets/logos/parallax-logo.jpg",
  },
} as const;

// ── Type Exports ───────────────────────────────────────────────────────────
export type EventConfig = typeof EVENT_CONFIG;
export type Round = (typeof EVENT_CONFIG.rounds)[number];
export type Prize = (typeof EVENT_CONFIG.prizes.items)[number];
export type Contact = (typeof EVENT_CONFIG.contacts)[number];
export type NavLink = (typeof EVENT_CONFIG.navLinks)[number];
