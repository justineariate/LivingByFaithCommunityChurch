import { useState } from "react";
import { Link } from "react-router-dom";
import { CHURCH, EVENTS, SERVICE_TIMES } from "../content";
import EventRow from "../components/EventRow";
import Icon from "../components/Icon";
import Modal from "../components/Modal";
import Reveal from "../components/Reveal";
import { PageTop, SectionHead } from "../components/PageTop";
import { dateParts, downloadICS } from "../utils/date";

export default function Events() {
  const [selected, setSelected] = useState(null);
  const featured = EVENTS.find((event) => event.featured) || EVENTS[0];
  const featuredDate = dateParts(featured.date);

  return (
    <>
      <PageTop
        crumb="Events"
        title="You belong in the room."
        lead="Worship, shared meals, candlelight, and serving days. Here is what is coming up at Living by Faith — come for one thing or all of it."
      >
        <button className="key" onClick={() => setSelected(featured)}>
          Next event details
          <Icon name="arrowUpRight" size={15} />
        </button>
        <Link className="key light" to="/contact">
          Ask a question
        </Link>
      </PageTop>

      <section className="section">
        <div className="container">
          <Reveal className={`featured-event tone-${featured.tone}`}>
            <div className="fe-date">
              <span className="m">{featuredDate.month}</span>
              <span className="d">{featuredDate.day}</span>
              <span className="w">{featuredDate.weekday}</span>
            </div>
            <div>
              <span className={`chip tone ${featured.tone}`}>{featured.tag}</span>
              <h2 style={{ marginTop: 10 }}>{featured.title}</h2>
              <div className="fe-meta">
                <span>
                  <Icon name="clock" size={13} /> {featured.time} – {featured.endTime}
                </span>
                <span>
                  <Icon name="pin" size={13} /> {featured.location}
                </span>
                <span>
                  <Icon name="calendar" size={13} /> {featuredDate.long}
                </span>
              </div>
              <p className="desc">{featured.description}</p>
            </div>
            <div className="fe-actions">
              <button className="key" onClick={() => setSelected(featured)}>
                Event details
                <Icon name="arrow" size={15} />
              </button>
              <button className="mini-key inv" onClick={() => downloadICS(featured, CHURCH)}>
                <Icon name="calendar" size={13} />
                Add to calendar
              </button>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section tight">
        <div className="container">
          <SectionHead
            eyebrow="Weekly rhythm"
            title="A gentle rhythm to belong to"
            text="Beyond Sunday, there are a few regular spaces to pray, grow, and be known. No sign-up needed for most of them."
          />
          <div className="weekly-grid">
            {SERVICE_TIMES.map((service, index) => (
              <Reveal className="weekly-card" key={service.label} delay={index * 60}>
                <p className="eyebrow">{service.time}</p>
                <b>{service.label}</b>
                <p>{service.note}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead
            eyebrow="Save the date"
            title="Everything coming up"
            text="Tap any event for the details, or add it straight to your calendar."
          />
          <Reveal className="event-list">
            {EVENTS.map((event) => (
              <EventRow key={event.id} event={event} onSelect={setSelected} />
            ))}
          </Reveal>

          <div
            className="subscribe"
            style={{ marginTop: 32, background: "var(--night)", color: "var(--cream)" }}
          >
            <div>
              <p className="eyebrow" style={{ color: "rgba(255,255,255,.5)" }}>
                Don&apos;t do life alone
              </p>
              <h3 style={{ marginTop: 8, color: "#fff" }}>Want to get more involved?</h3>
              <p style={{ color: "rgba(255,255,255,.6)" }}>
                Tell us what you&apos;re interested in — serving, small groups, kids, or
                simply learning more — and we&apos;ll connect you with the right person.
              </p>
            </div>
            <Link className="key orange" to="/contact">
              Get connected
              <Icon name="arrowUpRight" size={15} />
            </Link>
          </div>
        </div>
      </section>

      <Modal open={Boolean(selected)} onClose={() => setSelected(null)} label="Event details">
        {selected && (
          <>
            <p className="modal-series">
              {dateParts(selected.date).long} · {selected.tag}
            </p>
            <h3>{selected.title}</h3>
            <div className="modal-meta">
              <span>
                <Icon name="clock" size={13} /> {selected.time} – {selected.endTime}
              </span>
              <span>
                <Icon name="pin" size={13} /> {selected.location}
              </span>
            </div>
            <p className="modal-blurb">{selected.description}</p>
            <div className="scripture-box">
              <b>Good to know</b>
              Children are welcome at every event. If you have questions about
              accessibility, parking, or what to bring, message us — we will help.
            </div>
            <div className="modal-actions">
              <button className="key orange" onClick={() => downloadICS(selected, CHURCH)}>
                <Icon name="calendar" size={15} />
                Add to calendar
              </button>
              <a
                className="key light"
                href={CHURCH.directionsUrl}
                target="_blank"
                rel="noreferrer"
              >
                Get directions
                <Icon name="external" size={14} />
              </a>
            </div>
          </>
        )}
      </Modal>
    </>
  );
}
