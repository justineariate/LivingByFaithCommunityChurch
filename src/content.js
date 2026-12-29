/* =========================================================================
   EDIT THIS FILE FIRST
   Everything you see on the site comes from here. Swap names, times, links,
   and events without touching the layout.
   ========================================================================= */

import youthPhoto from "./assets/ministries/youth/y1.jpg";
import kidsPhoto from "./assets/ministries/kids/kids1.jpg";
import schoolPhoto from "./assets/ministries/school/school1.jpg";
import prisonPhoto from "./assets/ministries/prison/prison1.jpg";
import musicPhoto from "./assets/ministries/music/m1.jpg";
import mediaPhoto from "./assets/ministries/media/e324b016-33c8-4272-8dd9-0876def2a481.jpg";

export const CHURCH = {
  name: "Living by Faith Community Church",
  shortName: "Living by Faith",
  initials: "LBF",
  tagline: "Rooted in Faith. Alive in Grace.",
  locality: "Nagcarlan, Laguna",
  address: "Purok 5, Brgy. Manaol, Nagcarlan, Laguna",
  addressNote: "",
  mapsQuery: "14.1820945,121.3611768",
  // Pinned to JCOHFC Brgy. Manaol, Nagcarlan, Laguna.
  mapLocation: "14.1820945,121.3611768",
  directionsUrl: "https://www.google.com/maps/place/JCOHFC+Brgy.+Manaol+Nagcarlan+Laguna/@14.1822213,121.3613245,26a,75y,200.22h,78.1t/data=!3m7!1e1!3m5!1sF5wyllq956pjnTXV5UxFPA!2e0!6shttps:%2F%2Fstreetviewpixels-pa.clients6.google.com%2Fv1%2Fthumbnail%3Fcb_client%3Dmaps_sv.tactile%26w%3D900%26h%3D600%26pitch%3D11.900929478184295%26panoid%3DF5wyllq956pjnTXV5UxFPA%26yaw%3D200.21924730790062!7i16384!8i8192!4m10!1m2!2m1!1sPurok+5+Brgy.+Manaol,+Nagcarlan,+Laguna,+Philippines!3m6!1s0x33bd59005621efc7:0xf8401e833a7c896f!8m2!3d14.1820945!4d121.3611768!15sCjRQdXJvayA1IEJyZ3kuIE1hbmFvbCwgTmFnY2FybGFuLCBMYWd1bmEsIFBoaWxpcHBpbmVzkgEGY2h1cmNo4AEA!16s%2Fg%2F11yx7ry1wy?hl=en-US&entry=ttu&g_ep=EgoyMDI2MTEyMy4wIKXMDSoASAFQAw%3D%3D",
  phone: "+63 912 345 6789",
  phoneHref: "tel:+639123456789",
  email: "livingbyfaithcc@gmail.com",
  // Optional: paste a Formspree / Basin / other form endpoint here.
  // Leave empty to fall back to opening the visitor's email app.
  formEndpoint: "",
  service: "Sundays · 9:00 AM",
  serviceShort: "Sunday · 9 AM",
  languages: "Worship in English & Tagalog",
  socials: [
    { label: "Facebook", href: "https://www.facebook.com/profile.php?id=100084749504626", icon: "facebook" },
    { label: "Instagram", href: "https://instagram.com", icon: "instagram" },
    { label: "YouTube", href: "https://youtube.com", icon: "youtube" },
  ],
};

export const SERVICE_TIMES = [
  { label: "Monday Dawn Watch", time: "5:00 AM", note: "" },
  { label: "Friday Prayer Meeting", time: "4:00 PM", note: "" },
  { label: "Sunday Service", time: "9:00 AM", note: "" },
  { label: "Sunday Youth Fellowship", time: "4:00 PM", note: "" },
];

export const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Events", to: "/events" },
  { label: "Moments", to: "/moments" },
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
  "Faith",
  "Love",
  "Hope",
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

// "A word for today" on the home hero. One verse per day, chosen by the
// current date in src/pages/Home.jsx (changes every day; stable within a day).
export const DAILY_VERSES = [
  { text: "Come to me, all who are weary and burdened, and I will give you rest.", ref: "Matthew 11:28" },
  { text: "The Lord is my shepherd; I shall not want.", ref: "Psalm 23:1" },
  { text: "I can do all things through him who strengthens me.", ref: "Philippians 4:13" },
  { text: "Your word is a lamp to my feet and a light to my path.", ref: "Psalm 119:105" },
  { text: "Be still, and know that I am God.", ref: "Psalm 46:10" },
  { text: "Love your neighbor as yourself.", ref: "Matthew 22:39" },
  { text: "And we know that for those who love God all things work together for good.", ref: "Romans 8:28" },
  { text: "The steadfast love of the Lord never ceases; his mercies never come to an end.", ref: "Lamentations 3:22-23" },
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
    title: "Cell group",
    body: "Reflect on the message together after the service a small group to share, pray, and grow through the week.",
    icon: "users",
    tone: "blue",
  },
];

export const STATS = [
  { value: "2020", label: "Planted in Nagcarlan" },
  { value: "180+", label: "Members & friends" },
  { value: "10", label: "Ministries serving" },
  { value: "9AM", label: "Every Sunday" },
];

export const VALUES = [
  {
    title: "Word-centered",
    body: "Scripture shapes how we worship, decide, and love. We open the Bible every time we gather.",
    tone: "orange",
    icon: "book",
    image: "/whatshapeus/word_centered.jpg",
  },
  {
    title: "Grace-shaped",
    body: "We are not a museum of good people. We are a hospital for the honest and the tired.",
    tone: "green",
    icon: "heart",
    image: "/whatshapeus/grace_shaped.jpg",
  },
  {
    title: "Neighbor-loving",
    body: "Faith is measured in ordinary kindness at home, at work, and down the street.",
    tone: "blue",
    icon: "users",
    image: "/whatshapeus/neighbor-loving.jpg",
  },
  {
    title: "Spirit-led",
    body: "We pray before we plan, and we leave room for God to interrupt our agenda.",
    tone: "purple",
    icon: "spark",
    image: "/whatshapeus/spirit_led.jpg",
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
//   All ministry photos live in src/assets/ministries/<slug>/ and are picked up
//   automatically by src/gallery.js. Drop new files in the matching folder.
export const MINISTRIES = [
  {
    slug: "youth",
    title: "Youth Ministry",
    body: "High school and college students meet to grow in faith, ask honest questions, and serve together.",
    image: youthPhoto,
    gallery: [],
    video: "",
  },
  {
    slug: "kids",
    title: "Kids Ministry",
    body: "A safe, joyful space for children to learn Scripture, sing, and know they are loved.",
    image: kidsPhoto,
    gallery: [],
    video: "",
  },
  {
    slug: "school",
    title: "School Ministry",
    body: "Small groups and classes that open God's Word together and apply it to everyday life.",
    image: schoolPhoto,
    gallery: [],
    video: "",
  },
  {
    slug: "music",
    title: "Music Ministry",
    body: "Singers and musicians lead worship and help the church meet God through song.",
    image: musicPhoto,
    gallery: [],
    video: "",
  },
  {
    slug: "media",
    title: "Media Ministry",
    body: "Volunteers share what God is doing through photos, video, livestreaming, and online updates.",
    image: mediaPhoto,
    gallery: [],
    video: "",
  },
  {
    slug: "prison",
    title: "Prison Ministry",
    body: "We share hope, prayer, and care with people in prison and support their families.",
    image: prisonPhoto,
    gallery: [],
    video: "",
  },
];

export const LEADERSHIP = [
  {
    name: "Rev.Ptr.Kirt James T. Afable",
    role: "Head Pastor",
    bio: "Head Pastor of our church, providing spiritual leadership, faithful teaching, and pastoral care for the whole congregation.",
    tone: "orange",
    image: "/leaders/leader1.png",
  },
  {
    name: "Ptr.Mj Lasara",
    role: "Pastor",
    bio: "Pastor serving our church with prayer, Scripture, and gentle shepherding of God's people.",
    tone: "purple",
    image: "/leaders/leader2.png",
  },
  {
    name: "Ptr.Romeo Orio",
    role: "Pastor",
    bio: "Pastor walking alongside our church in worship, teaching, and care for families and newcomers.",
    tone: "green",
    image: "/leaders/leader3.png",
  },
  {
    name: "Ms.Jhudelyne Fortuna",
    role: "Youth Leader",
    bio: "Youth Leader guiding our young people in faith, community, and discipleship.",
    tone: "blue",
    image: "/leaders/leader5.jpg",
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

export const MOMENTS_GATHERINGS = [
  {
    id: "youth-gathering",
    title: "Youth Gathering",
    eyebrow: "Young people",
    description: "Photos from our youth gatherings, fellowships, and shared moments together.",
  },
  {
    id: "church-gathering",
    title: "Church Gathering",
    eyebrow: "Church family",
    description: "Photos from our church-wide gatherings and celebrations.",
  },
];

export const WEEKLY_RHYTHM = [
  { label: "Monday - Dawn Watch", time: "5:00am", note: "" },
  { label: "Tuesday, Wednesday, Thursday - Bible study", time: "4:00pm", note: "" },
  { label: "Friday - Prayer Meeting", time: "4:00pm", note: "" },
  { label: "Saturday - Church Cleaning", time: "",  },
  { label: "Sunday - Worship Service", time: "9:00am", note: "" },
];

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
    a: "Church wear.",
  },
  {
    q: "Where do I park?",
    a: "There is street parking along the church and a small lot behind the fellowship hall.",
  },
  {
    q: "How long is the service?",
    a: "About 120 minutes: singing, a Scripture reading, a 40-50 minute message, and a short time of prayer. Reflection follows.",
  },
  {
    q: "Is there something for my kids?",
    a: "Yes. Kids church runs during the service for ages 3–12, and a staffed nursery is available for little ones under 3.",
  },
];

