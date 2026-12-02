import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import {
  CHURCH,
  DAILY_VERSES,
  EXPECT,
  HERO_IMAGES,
  MARQUEE,
  SERVICE_TIMES,
  STATS,
} from "../content";
import Icon from "../components/Icon";
import Reveal from "../components/Reveal";
import { SectionHead } from "../components/PageTop";

export default function Home() {
  return (
    <div className="home-page">
      <Hero />
      <Marquee />
      <Expect />
      <Visit />
      <Upcoming />
    </div>
  );
}

function Hero() {
  const verse = wordForToday();
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="eyebrow bf">A church family in Nagcarlan</p>
            <h1 className="bf" style={{ "--d": "70ms" }}>
              Rooted in Faith.
              <br />
              <span className="accent">Alive</span> in Grace.
            </h1>
            <p className="hero-lead bf" style={{ "--d": "140ms" }}>
              We are ordinary people in Nagcarlan learning that God&apos;s grace is enough
              for every season. <b>Come as you are</b> — there is a seat for you this Sunday.
            </p>
            <div className="hero-meta bf" style={{ "--d": "280ms" }}>
              <span className="meta-item">
                <Icon name="clock" size={15} />
                {CHURCH.service}
              </span>
              <span className="meta-item">
                <Icon name="pin" size={15} />
                {CHURCH.locality}
              </span>
              <span className="meta-item">
                <Icon name="users" size={15} />
                {CHURCH.languages}
              </span>
            </div>
          </div>

          <div className="hero-visual bf" style={{ "--d": "160ms" }}>
            <div className="arch" aria-hidden="true">
              <ArchCarousel images={HERO_IMAGES} />
              <div className="arch-light" />
              <div className="arch-beam" />
              <div className="arch-rim" />
            </div>

            <div className="hero-side">
              <div className="v-card v-stat">
                <span className="v-eyebrow">Our family</span>
                <span className="v-big">180+</span>
                <span className="v-cap">friends and neighbors, and growing</span>
              </div>

              <div className="v-card v-time-card">
                <span className="v-eyebrow">This Sunday</span>
                <span className="v-time">9:00 AM</span>
              </div>

              <div className="v-card v-verse">
                <span className="v-eyebrow">A word for today</span>
                <q>{verse.text}</q>
                <span className="v-ref">{verse.ref}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="hero-strip bf" style={{ "--d": "340ms" }}>
          {STATS.map((stat) => (
            <div className="hero-stat" key={stat.label}>
              <b>{stat.value}</b>
              <span>{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Pick one verse for "A word for today" based on the current date. Stable
// within a day; changes every day. `DAILY_VERSES` cycles in order.
function wordForToday(date = new Date(), list = DAILY_VERSES) {
  if (!list || list.length === 0) return { text: "", ref: "" };
  const startOfYear = new Date(date.getFullYear(), 0, 0);
  const dayOfYear = Math.floor((date - startOfYear) / 86400000); // 1..366
  const index = ((dayOfYear % list.length) + list.length) % list.length;
  return list[index];
}

// Auto-rotating image carousel inside the hero arch. Cycles through `images`
// every `interval` ms (default 4000ms = every 4s, within your 3–5s window),
// crossfading between slides. Shows nothing extra if no images are provided.
function ArchCarousel({ images = [], interval = 4000 }) {
  const slides = images.filter(Boolean);
  const count = slides.length;
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (count < 2) return;
    const id = window.setInterval(() => {
      setIndex((current) => (current + 1) % count);
    }, interval);
    return () => window.clearInterval(id);
  }, [count, interval]);

  if (slides.length === 0) return null;

  return (
    <div className="arch-carousel">
      {slides.map((src, i) => (
        <img
          key={src}
          src={src}
          alt=""
          className={`arch-photo ${i === index ? "active" : ""}`.trim()}
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

function Marquee() {
  const items = [...MARQUEE, ...MARQUEE];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {items.map((item, index) => (
          <span className="marquee-item" key={`${item}-${index}`}>
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

function Expect() {
  return (
    <section className="section">
      <div className="container">
        <h2 className="section-hero">Living by Faith Community Church Family</h2>
        <CelebrationStrip />
        <SectionHead
          eyebrow="New here?"
          title="What to expect on a Sunday"
          text="No pressure, no performance, no dress code. Just a room full of people who need grace as much as you do."
          link="/about"
          linkLabel="Our story"
        />

        <div className="bento">
          <Reveal className="bento-main">
            <div>
              <p className="eyebrow">You are welcome here</p>
              <h3 style={{ marginTop: 12 }}>You don&apos;t have to have it all together.</h3>
              <p>
                Most of us don&apos;t. We gather each Sunday to sing, open Scripture, pray,
                and remember that we belong to God and to one another. If it&apos;s your
                first time, say hello at the welcome desk — we&apos;ll save you a seat.
                After the service, join a cell group to reflect on the message and pray
                together.
              </p>
            </div>
            <div className="bento-foot">
              <span className="chip">Casual dress</span>
              <span className="chip">120 minutes</span>
              <span className="chip">Kids church</span>
              <span className="chip">Cell group</span>
            </div>
          </Reveal>

          <div className="bento-side">
            {EXPECT.map((item, index) => (
              <Reveal
                className={`feature tone-${item.tone}`}
                key={item.title}
                delay={80 + index * 60}
              >
                <div className="feature-head">
                  <span className="icon-tile">
                    <Icon name={item.icon} size={20} />
                  </span>
                  <span className="num">0{index + 1}</span>
                </div>
                <h4>{item.title}</h4>
                <p>{item.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Visit() {
  return (
    <section className="section tight" id="visit">
      <div className="container">
        <Reveal className="visit-inner">
          <div className="visit-copy">
            <h2>Sunday mornings in Nagcarlan</h2>
            <p>
              We meet in the chapel along the main road. Come a few minutes early for
              coffee, stay after for pandesal, and let us know you&apos;re coming so we can
              look out for you.
            </p>
            <div className="visit-times">
              {SERVICE_TIMES.map((service) => (
                <div className="visit-time" key={service.label}>
                  <span className="vl">
                    <b>{service.label}</b>
                    <small>{service.note}</small>
                  </span>
                  <span>{service.time}</span>
                </div>
              ))}
            </div>
            <div className="visit-address">
              <Icon name="pin" size={16} />
              <span>
                {CHURCH.address}
              </span>
            </div>
            <div className="visit-actions">
              <a
                className="key orange"
                href={CHURCH.directionsUrl}
                target="_blank"
                rel="noreferrer"
              >
                Get directions
                <Icon name="arrowUpRight" size={15} className="arrow" />
              </a>
              <Link className="key ghost-dark" to="/contact">
                Tell us you&apos;re coming
              </Link>
            </div>
          </div>

          <div className="map-card">
            <iframe
              title={`Map of ${CHURCH.name}`}
              src={`https://www.google.com/maps?q=${encodeURIComponent(
                CHURCH.mapsQuery
              )}&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="map-foot">
              <span>{CHURCH.locality}</span>
              <a href={CHURCH.directionsUrl} target="_blank" rel="noreferrer">
                Open in Maps <Icon name="external" size={11} />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Upcoming() {
  return (
    <section className="section">
      <div className="container">
        <SectionHead
          eyebrow="Upcoming"
          title="Life together, this season"
          text="From Sunday worship to shared meals and serving our neighbors — you are invited."
          link="/events"
          linkLabel="All events"
        />
        <Reveal className="upcoming-empty">
          <h3>No upcoming events available right now.</h3>
          <p>
            We are praying and planning what comes next. Please check back soon
            for new gatherings and ways to serve.
          </p>
        </Reveal>
      </div>
    </section>
  );
}


// Images from public/celebration. A straight row of image boxes (no curves).
const CELEBRATION_IMAGES = [
  "/celebration/celebration1.jpg",
  "/celebration/celebration2.jpg",
  "/celebration/celebration3.jpg",
  "/celebration/celebration4.jpg",
  "/celebration/celebration5.jpg",
  "/celebration/celebration6.jpg",
];

function CelebrationStrip({ images = CELEBRATION_IMAGES }) {
  const slides = images.filter(Boolean);
  if (slides.length === 0) return null;
  // Duplicate the list so the marquee loops seamlessly.
  const items = [...slides, ...slides];

  return (
    <div
      className="celebration-marquee"
      aria-label="Celebrating God's faithfulness"
    >
      <div className="celebration-track">
        {items.map((src, i) => (
          <div className="celebration-frame" key={`${src}-${i}`}>
            <img src={src} alt="" loading="lazy" aria-hidden="true" />
          </div>
        ))}
      </div>
    </div>
  );
}
