import { useState } from "react";
import { Link } from "react-router-dom";
import { EVENTS, WEEKLY_RHYTHM } from "../content";
import Icon from "../components/Icon";
import Modal from "../components/Modal";
import Reveal from "../components/Reveal";
import { PageTop, SectionHead } from "../components/PageTop";

export default function Events() {
  const [selected, setSelected] = useState(null);
  const [showEvents, setShowEvents] = useState(true);
  const featured = EVENTS.find((event) => event.featured) || EVENTS[0];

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

      <section className="section tight">
        <div className="container">
          <SectionHead
            eyebrow="Weekly rhythm"
            title="A gentle rhythm to belong to"
            text="Beyond Sunday, there are a few regular spaces to pray, grow, and be known. No sign-up needed for most of them. Just come and attend the weekly activity."
          />
          <div className="weekly-grid">
            {WEEKLY_RHYTHM.map((service, index) => (
              <Reveal className="weekly-card" key={service.label} delay={index * 60}>
                {service.time ? <p className="eyebrow">{service.time}</p> : null}
                <b>{service.label}</b>
                {service.note ? <p>{service.note}</p> : null}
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

          <button
            type="button"
            className="events-toggle"
            onClick={() => setShowEvents((value) => !value)}
            aria-expanded={showEvents}
          >
            {showEvents ? "Hide events" : "Show all events"}
            <Icon name="chevron" size={16} />
          </button>

          <div id="all-events" hidden={!showEvents} />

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
        {selected && <p className="modal-blurb">Not available</p>}
      </Modal>
    </>
  );
}
