export type Track = {
  index: string;
  name: string;
  desc: string;
  icon: "web" | "app" | "blockchain" | "ai" | "cyber" | "open";
};

export const TRACKS: Track[] = [
  {
    index: "01",
    name: "Web Development",
    desc: "Fast, expressive web apps — from realtime interfaces to local-first tools.",
    icon: "web",
  },
  {
    index: "02",
    name: "App Development",
    desc: "Native and cross-platform apps that feel effortless in the palm.",
    icon: "app",
  },
  {
    index: "03",
    name: "Blockchain",
    desc: "New rails for trust and ownership — DeFi, payments and on-chain tools.",
    icon: "blockchain",
  },
  {
    index: "04",
    name: "AI/ML",
    desc: "Agents, vision and generative models that reason, learn and act.",
    icon: "ai",
  },
  {
    index: "05",
    name: "Cybersecurity",
    desc: "Hunt vulnerabilities, harden systems and defend the dark hours.",
    icon: "cyber",
  },
  {
    index: "06",
    name: "Open Innovation",
    desc: "No box, no limits. Build the unexpected.",
    icon: "open",
  },
];

export type Theme = {
  index: string;
  kicker: string;
  title: string;
  desc: string;
  image: string;
  alt: string;
  position: string;
};

export const THEMES: Theme[] = [
  {
    index: "01",
    kicker: "Civic tech · Belonging",
    title: "Community Building",
    desc: "Local circles and shared spaces that make a neighbourhood feel like a network.",
    image: "/images/themes/community-building.jpg",
    alt: "Illustrated friends gathered under fairy lights around a cluttered table with laptops, mug seedlings, and a sleeping calico cat on a yarn map",
    position: "50% 44%",
  },
  {
    index: "02",
    kicker: "Security · Privacy",
    title: "Cybersecurity",
    desc: "Zero-trust defences and private-by-default systems for the services we rely on.",
    image: "/images/themes/cybersecurity.jpg",
    alt: "Illustrated student peeking over a taped-webcam laptop inside a fairy-lit blanket fort with a padlock and a grumpy guard cat",
    position: "50% 45%",
  },
  {
    index: "03",
    kicker: "Resilience · Response",
    title: "Disaster Management",
    desc: "Early-warning networks and offline-first tools that survive when the grid goes down.",
    image: "/images/themes/disaster-management.jpg",
    alt: "Illustrated student tuning a vintage ham radio beside a glowing lantern, rolled map, first-aid tin, and a kitten sleeping in a knitted scarf under a stormy arched window",
    position: "50% 45%",
  },
  {
    index: "04",
    kicker: "Fintech · Access",
    title: "Finance",
    desc: "Transparent rails that make everyday money work for more people.",
    image: "/images/themes/finance.jpg",
    alt: "Illustrated student balancing a tower of gold coins next to a pink piggy bank, receipt-filled notebook, and a cat in a shoebox",
    position: "50% 45%",
  },
  {
    index: "05",
    kicker: "Food systems · Equity",
    title: "Food and Hunger",
    desc: "Smarter supply chains and community kitchens that get good food to every table.",
    image: "/images/themes/food-and-hunger.jpg",
    alt: "Illustrated student in a crooked apron stirring a steaming pot in a warm midnight kitchen surrounded by tiffin boxes, fresh produce, a map tablet, and a cat on a stool",
    position: "52% 40%",
  },
  {
    index: "06",
    kicker: "Health · Care",
    title: "Healthcare",
    desc: "Low-bandwidth care, assistive diagnostics and private records for the next clinic.",
    image: "/images/themes/healthcare.jpg",
    alt: "Illustrated roommate in a cardigan and stethoscope gently putting a pink bandage on a sleepy friend beside herbal tea and a heartbeat tablet",
    position: "50% 42%",
  },
  {
    index: "07",
    kicker: "Justice · Access",
    title: "Law and Justice",
    desc: "Plain-language legal aid and case tracking that make justice easier to reach.",
    image: "/images/themes/law-and-justice.jpg",
    alt: "Illustrated sleepy student in headphones between tall sticky-tabbed law book stacks while a tabby cat tilts a brass balance scale beside a glowing laptop and wooden gavel",
    position: "50% 42%",
  },
  {
    index: "08",
    kicker: "Open source · Wildcard",
    title: "Open Innovation",
    desc: "Open hardware and wildcard ideas that don't fit a box but move the world forward.",
    image: "/images/tracks/open-innovation.jpg",
    alt: "Illustrated maker in crooked goggles soldering at a cluttered workbench with a cardboard rocket, solar weather gizmo, and fairy-light jar",
    position: "44% 44%",
  },
];

export type TimelineItem = {
  phase: string;
  date: string;
  title: string;
  desc: string;
  calendarStart: string;
  calendarEnd: string;
  allDay?: boolean;
};

export const TIMELINE: TimelineItem[] = [
  {
    phase: "Phase 01",
    date: "05 Jan 2027",
    title: "Registrations Open",
    desc: "Assemble your team, pick your track and lock in your spot.",
    calendarStart: "2027-01-05",
    calendarEnd: "2027-01-06",
    allDay: true,
  },
  {
    phase: "Phase 02",
    date: "20 Jan 2027",
    title: "Idea Submission",
    desc: "Submit your abstract and a two-minute pitch.",
    calendarStart: "2027-01-20",
    calendarEnd: "2027-01-21",
    allDay: true,
  },
  {
    phase: "Phase 03",
    date: "28 Jan 2027",
    title: "Shortlist Revealed",
    desc: "Selected squads get confirmation and a mentor match.",
    calendarStart: "2027-01-28",
    calendarEnd: "2027-01-29",
    allDay: true,
  },
  {
    phase: "Phase 04",
    date: "12 Feb 2027 · 18:00",
    title: "Hackathon Begins",
    desc: "Thirty-six hours on the clock. Build through the night.",
    calendarStart: "2027-02-12T18:00:00+05:30",
    calendarEnd: "2027-02-14T06:00:00+05:30",
  },
  {
    phase: "Phase 05",
    date: "14 Feb 2027 · 06:00",
    title: "Submissions Close",
    desc: "Repos locked. No extensions after zero hour.",
    calendarStart: "2027-02-14T05:30:00+05:30",
    calendarEnd: "2027-02-14T06:30:00+05:30",
  },
  {
    phase: "Phase 06",
    date: "14 Feb 2027 · 16:00",
    title: "Grand Finale",
    desc: "Top teams pitch at NIT Patna. Winners announced.",
    calendarStart: "2027-02-14T16:00:00+05:30",
    calendarEnd: "2027-02-14T19:00:00+05:30",
  },
];

export const EVENT_START = "2027-02-12T18:00:00+05:30";

export type SponsorIcon =
  | "diamond"
  | "hex"
  | "sun"
  | "orbit"
  | "signal"
  | "anvil"
  | "pixel"
  | "circle"
  | "stack";

export type Sponsor = {
  name: string;
  tier: string;
  style: "display" | "default" | "serif";
  icon: SponsorIcon;
};

export const SPONSORS: {
  title: Sponsor[];
  gold: Sponsor[];
  community: Sponsor[];
} = {
  title: [
    { name: "Aurelion", tier: "Title Sponsor", style: "display", icon: "diamond" },
    { name: "Nexalab", tier: "Powered By", style: "default", icon: "hex" },
  ],
  gold: [
    { name: "Helios Cloud", tier: "Gold Partner", style: "serif", icon: "sun" },
    { name: "Orbit Pay", tier: "Gold Partner", style: "default", icon: "orbit" },
    { name: "Signalworks", tier: "Gold Partner", style: "display", icon: "signal" },
  ],
  community: [
    { name: "Forge Labs", tier: "Community Partner", style: "default", icon: "anvil" },
    { name: "Pixel Union", tier: "Community Partner", style: "serif", icon: "pixel" },
    { name: "Dev Circle", tier: "Community Partner", style: "display", icon: "circle" },
    { name: "Open Stack", tier: "Community Partner", style: "default", icon: "stack" },
  ],
};

export const TEAM_STAGES = [
  "Registered",
  "Idea Review",
  "Shortlisted",
  "Build Sprint",
  "Grand Finale",
];

export type FaqItem = {
  id: string;
  q: string;
  a: string;
  tag: string;
};

export const FAQS: FaqItem[] = [
  {
    id: "team-size",
    tag: "Teams",
    q: "How big can our team be, and can we mix colleges?",
    a: "Teams of 1 to 4 builders are welcome. Cross-college and cross-year squads are completely fine — bring whoever ships best with you.",
  },
  {
    id: "cost",
    tag: "Access",
    q: "Is there a registration fee?",
    a: "No, Love For Code 2.0 is completely free for all shortlisted participants. Food, chai, Wi-Fi, and workspace are covered throughout the 36-hour sprint.",
  },
  {
    id: "eligibility",
    tag: "Who",
    q: "Who can participate — do we need prior hackathon experience?",
    a: "Any college or university student with a valid student ID can apply. First-timers are strongly encouraged — mentors will be on the floor all night to help unblock your build.",
  },
  {
    id: "prebuilt",
    tag: "Rules",
    q: "Can we start coding before Zero Hour?",
    a: "You can brainstorm, sketch wireframes, and pick your stack beforehand, but all project code and designs must be created during the 36-hour window starting 12 Feb 2027 at 18:00 IST. Open-source libraries and APIs are allowed.",
  },
  {
    id: "tracks-themes",
    tag: "Scope",
    q: "How do tracks and themes work together?",
    a: "Pick one track (the tech arena you're building in, like Web, App, AI/ML, Blockchain, Cyber, or Open) and pair it with a theme (the problem space you're solving for). You can switch until idea submission closes.",
  },
  {
    id: "bring",
    tag: "Venue",
    q: "What should we bring to NIT Patna?",
    a: "Your laptop, chargers, an extension cord, valid college ID, water bottle, and a hoodie — the venue gets chilly after midnight. We'll take care of power strips, high-speed Wi-Fi, snacks, and meals.",
  },
  {
    id: "judging",
    tag: "Judging",
    q: "How are projects judged in the Grand Finale?",
    a: "Judges evaluate working functionality, technical execution, originality, impact on the chosen theme, and clarity of your live demo. A sharp working prototype always beats a fancy slide deck.",
  },
  {
    id: "solo",
    tag: "Help",
    q: "What if I don't have a team yet?",
    a: "Register anyway and mark your team size accordingly. Once shortlists are announced, we'll host a quick team-formation mixer before the clock starts so nobody codes alone unless they want to.",
  },
];
