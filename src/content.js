/* =========================================================================
   EDIT THIS FILE FIRST
   Everything you see on the site comes from here. Swap names, times, links,
   and events without touching the layout.
   ========================================================================= */

export const CHURCH = {
  name: "Living by Faith Community Church",
  shortName: "Living by Faith",
  initials: "LBF",
  tagline: "Rooted in faith. Alive in grace.",
  locality: "Nagcarlan, Laguna",
  address: "Brgy. Poblacion, Nagcarlan, Laguna 4002",
  addressNote: "Edit the exact street address in src/content.js",
  mapsQuery: "Nagcarlan, Laguna, Philippines",
  directionsUrl: "https://www.google.com/maps/search/?api=1&query=Nagcarlan%2C+Laguna%2C+Philippines",
  phone: "+63 912 345 6789",
  phoneHref: "tel:+639123456789",
  email: "hello@livingbyfaith.church",
  // Optional: paste a Formspree / Basin / other form endpoint here.
  // Leave empty to fall back to opening the visitor's email app.
  formEndpoint: "",
  service: "Sundays · 9:00 AM",
  serviceShort: "Sunday · 9 AM",
  languages: "Worship in English & Tagalog",
  socials: [
    { label: "Facebook", href: "https://facebook.com", icon: "facebook" },
    { label: "Instagram", href: "https://instagram.com", icon: "instagram" },
    { label: "YouTube", href: "https://youtube.com", icon: "youtube" },
  ],
};

export const SERVICE_TIMES = [
  {
    label: "Sunday Worship",
    time: "9:00 AM",
    note: "Worship, the Word, and fellowship. About 90 minutes, with kids church for ages 3–12.",
  },
  {
    label: "Prayer & Praise",
    time: "Wed · 7:00 PM",
    note: "A quiet midweek hour to pray together and sing. All are welcome.",
  },
  {
    label: "Youth Night",
    time: "Fri · 6:30 PM",
    note: "Games, honest conversation, and faith for students in high school and college.",
  },
];

export const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Events", to: "/events" },
  { label: "Contact", to: "/contact" },
];

export const MARQUEE = [
  "Worship",
  "The Word",
  "Community",
  "Prayer",
  "Service",
  "Grace",
  "Nagcarlan",
  "Come as you are",
];

// Home hero carousel — drop your 5 images in public/ and update these paths.
// Auto-rotates every few seconds (set in src/pages/Home.jsx).
export const HERO_IMAGES = [
  "/hero1.jpg",
  "/hero2.jpg",
  "/hero3.jpg",
  "/hero4.jpg",
  "/hero5.jpg",
];

export const EXPECT = [
  {
    title: "Come as you are",
    body: "No dress code, no performance, no perfect story required. Walk in and you belong.",
    icon: "heart",
    tone: "orange",
  },
  {
    title: "Worship that breathes",
    body: "A blend of hymns and modern songs, in English and Tagalog, with room for silence.",
    icon: "sun",
    tone: "yellow",
  },
  {
    title: "Kids are welcome",
    body: "Safe, joyful kids church for ages 3–12, plus a nursery for the littlest ones.",
    icon: "child",
    tone: "green",
  },
  {
    title: "Coffee after service",
    body: "Stay a while. There is always pandesal and a seat at the table for you.",
    icon: "coffee",
    tone: "blue",
  },
];

export const STATS = [
  { value: "2020", label: "Planted in Nagcarlan" },
  { value: "180+", label: "Members & friends" },
  { value: "12", label: "Ministries serving" },
  { value: "9AM", label: "Every Sunday" },
];

export const VALUES = [
  {
    title: "Word-centered",
    body: "Scripture shapes how we worship, decide, and love. We open the Bible every time we gather.",
    tone: "orange",
    icon: "book",
  },
  {
    title: "Grace-shaped",
    body: "We are not a museum of good people. We are a hospital for the honest and the tired.",
    tone: "green",
    icon: "heart",
  },
  {
    title: "Neighbor-loving",
    body: "Faith is measured in ordinary kindness — at home, at work, and down the street.",
    tone: "blue",
    icon: "users",
  },
  {
    title: "Spirit-led",
    body: "We pray before we plan, and we leave room for God to interrupt our agenda.",
    tone: "purple",
    icon: "spark",
  },
];

export const BELIEFS = [
  {
    title: "The Scriptures",
    body: "We believe the Bible is God's inspired, trustworthy Word — our true north for faith and life. It is read publicly, taught plainly, and applied together.",
  },
  {
    title: "God, Father, Son & Spirit",
    body: "One God in three persons: the Father who creates and holds, the Son who saves, and the Spirit who comforts and guides. We worship one God, not three.",
  },
  {
    title: "Grace alone",
    body: "We are made right with God not by being good enough, but by grace through faith in Jesus Christ. That good news changes everything about how we treat one another.",
  },
  {
    title: "The Church",
    body: "The church is not a building but a family — diverse people joined by grace, gathered for worship and scattered for service. Every member matters.",
  },
  {
    title: "Baptism & Communion",
    body: "We practise believer's baptism and celebrate the Lord's Supper regularly as visible signs of an invisible grace. Both are open to the whole family of faith.",
  },
  {
    title: "The Hope to Come",
    body: "We wait with joy for the return of Christ and the renewal of all things. Until then, we keep loving Nagcarlan and caring for creation.",
  },
];

// Ministries shown on the About page.
//   image: path to an image in public/  (e.g. "/ministries/youth.jpg")
//   video: a local file in public/      (e.g. "/ministries/youth.mp4")
//          or a YouTube / Vimeo URL. Leave empty to hide the player.
export const MINISTRIES = [
  {
    title: "Youth ministry",
    body: "High school and college students meet to grow in faith, ask honest questions, and serve together.",
    image: "/ministries/Youth1.jpg",
    video: "",
  },
  {
    title: "Kids ministry",
    body: "A safe, joyful space for children to learn Scripture, sing, and know they are loved.",
    image: "/ministries/kids1.jpg",
    video: "",
  },
  {
    title: "Bible study",
    body: "Small groups and classes that open God's Word together and apply it to everyday life.",
    image: "",
    video: "",
  },
  {
    title: "Music ministry",
    body: "Singers and musicians lead worship and help the church meet God through song.",
    image: "",
    video: "",
  },
  {
    title: "Media ministry",
    body: "Volunteers share what God is doing through photos, video, livestreaming, and online updates.",
    image: "",
    video: "",
  },
  {
    title: "Prison ministry",
    body: "We share hope, prayer, and care with people in prison and support their families.",
    image: "",
    video: "",
  },
];

export const LEADERSHIP = [
  {
    name: "Joel Santos",
    role: "Lead Pastor",
    bio: "Joel has shepherded this church for over twenty years. He loves slow mornings, strong coffee, and the book of Luke.",
    tone: "orange",
  },
  {
    name: "Mara Reyes",
    role: "Worship & Discipleship",
    bio: "Mara leads our worship teams and small groups. She believes a good question is a form of hospitality.",
    tone: "purple",
  },
  {
    name: "Daniel Cruz",
    role: "Youth & Families",
    bio: "Daniel spends his week with students and his weekends making sure nobody eats lunch alone.",
    tone: "green",
  },
  {
    name: "Ruth Mendoza",
    role: "Community Care",
    bio: "Ruth coordinates our care teams and outreach. If there is a need in the barangay, she probably knows about it.",
    tone: "blue",
  },
];

export const EVENTS = [
  {
    id: "advent-hope",
    title: "Advent of Hope · Week Two",
    date: "2026-12-06",
    time: "9:00 AM",
    endTime: "10:30 AM",
    location: "Main Chapel",
    tag: "Worship",
    tone: "orange",
    description:
      "A candle, a psalm, and a promise. Week two of Advent as we make room for hope in a hurried season.",
    featured: true,
  },
  {
    id: "christmas-lunch",
    title: "Community Christmas Lunch",
    date: "2026-12-13",
    time: "11:30 AM",
    endTime: "2:00 PM",
    location: "Fellowship Hall",
    tag: "Community",
    tone: "green",
    description:
      "Bring a dish, bring a friend, bring your appetite. One long table for the whole church family and our neighbors.",
  },
  {
    id: "lessons-carols",
    title: "Lessons & Carols",
    date: "2026-12-20",
    time: "6:00 PM",
    endTime: "7:30 PM",
    location: "Main Chapel",
    tag: "Worship",
    tone: "purple",
    description:
      "Nine readings, familiar carols, and a candlelit room. A gentle evening for the whole family.",
  },
  {
    id: "christmas-eve",
    title: "Christmas Eve Candlelight",
    date: "2026-12-24",
    time: "8:00 PM",
    endTime: "9:00 PM",
    location: "Main Chapel",
    tag: "Worship",
    tone: "yellow",
    description:
      "We end the year where the story begins: a stable, a child, a light that will not go out.",
  },
  {
    id: "new-year-prayer",
    title: "New Year Prayer & Fasting",
    date: "2027-01-10",
    time: "9:00 AM",
    endTime: "11:00 AM",
    location: "Prayer Room",
    tag: "Prayer",
    tone: "blue",
    description:
      "A quiet morning to look back with gratitude and ask God for the year ahead. Come and go as you need.",
  },
  {
    id: "serve-day",
    title: "Serve Day: Nagcarlan",
    date: "2027-01-24",
    time: "7:00 AM",
    endTime: "12:00 PM",
    location: "Meet at the chapel",
    tag: "Outreach",
    tone: "red",
    description:
      "We close our doors on Sunday morning to open them to the barangay. Clean-ups, repairs, and a shared lunch.",
  },
];

export const WEEKLY_RHYTHM = SERVICE_TIMES;

export const CONTACT_TOPICS = [
  "Planning a visit",
  "Prayer request",
  "Kids & youth",
  "Volunteering",
  "Giving",
  "Something else",
];

export const FAQS = [
  {
    q: "What should I wear?",
    a: "Whatever you already own. You will see everything from barong to basketball shorts — come comfortable.",
  },
  {
    q: "Where do I park?",
    a: "There is street parking along the chapel and a small lot behind the fellowship hall. Volunteers in orange lanyards will point you the way.",
  },
  {
    q: "How long is the service?",
    a: "About 90 minutes: singing, a Scripture reading, a 30–35 minute message, and a short time of prayer. Coffee follows.",
  },
  {
    q: "Is there something for my kids?",
    a: "Yes. Kids church runs during the service for ages 3–12, and a staffed nursery is available for little ones under 3.",
  },
];

export const OFFICE_HOURS = [
  ["Monday – Thursday", "9:00 AM – 4:00 PM"],
  ["Friday", "9:00 AM – 12:00 PM"],
  ["Sunday", "8:00 AM – 12:00 PM"],
];
