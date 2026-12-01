import { useState } from "react";
import { CHURCH, CONTACT_TOPICS, FAQS, OFFICE_HOURS, SERVICE_TIMES } from "../content";
import Icon from "../components/Icon";
import Reveal from "../components/Reveal";
import { PageTop, SectionHead } from "../components/PageTop";

const emptyForm = {
  name: "",
  email: "",
  phone: "",
  topic: CONTACT_TOPICS[0],
  message: "",
};

export default function Contact() {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  function update(field, value) {
    setForm((current) => ({ ...current, [field]: value }));
    if (errors[field]) {
      setErrors((current) => ({ ...current, [field]: undefined }));
    }
  }

  function onSubmit(event) {
    event.preventDefault();
    const next = {};
    if (!form.name.trim()) next.name = "Please tell us your name.";
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim()))
      next.email = "A valid email helps us reply.";
    if (form.message.trim().length < 8)
      next.message = "A sentence or two is plenty.";

    setErrors(next);
    if (Object.keys(next).length > 0) return;

    const subject = `[Website] ${form.topic} — ${form.name}`;
    const body = [
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      `Phone: ${form.phone || "—"}`,
      `Topic: ${form.topic}`,
      "",
      form.message,
    ].join("\n");

    if (CHURCH.formEndpoint) {
      fetch(CHURCH.formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...form, subject }),
      }).catch(() => {});
    } else if (typeof window !== "undefined") {
      window.location.href = `mailto:${CHURCH.email}?subject=${encodeURIComponent(
        subject
      )}&body=${encodeURIComponent(body)}`;
    }

    setSent(true);
  }

  return (
    <>
      <PageTop
        crumb="Contact"
        title="Say hello. We'd love to meet you."
        lead="Whether you are planning a first visit, carrying something heavy, or just curious — send us a note. A real person reads every message, usually within a day or two."
      >
        <a className="key" href={CHURCH.phoneHref}>
          <Icon name="phone" size={15} />
          Call the church
        </a>
        <a className="key light" href={`mailto:${CHURCH.email}`}>
          <Icon name="mail" size={15} />
          {CHURCH.email}
        </a>
      </PageTop>

      <section className="section">
        <div className="container">
          <div className="contact-layout">
            <Reveal className="contact-card">
              {sent ? (
                <div className="form-success">
                  <span className="success-badge">
                    <Icon name="check" size={26} />
                  </span>
                  <h3>Thank you, {form.name.split(" ")[0] || "friend"}.</h3>
                  <p>
                    {CHURCH.formEndpoint
                      ? "Your message is on its way. We will get back to you as soon as we can."
                      : `Your email app should open with your message ready to send to ${CHURCH.email}. If it didn't open, you can write to us directly at that address — or call ${CHURCH.phone}.`}
                  </p>
                  <button
                    className="key light"
                    onClick={() => {
                      setSent(false);
                      setForm(emptyForm);
                    }}
                  >
                    Send another note
                    <Icon name="arrow" size={14} />
                  </button>
                </div>
              ) : (
                <>
                  <h3>Send us a note</h3>
                  <p className="form-intro">
                    No question is too small. We will never share your details.
                  </p>
                  <form onSubmit={onSubmit} noValidate>
                    <div className="form-grid">
                      <div className="field">
                        <label htmlFor="name">Your name</label>
                        <input
                          id="name"
                          value={form.name}
                          onChange={(event) => update("name", event.target.value)}
                          placeholder="Juan dela Cruz"
                          autoComplete="name"
                        />
                        {errors.name && <span className="err">{errors.name}</span>}
                      </div>
                      <div className="field">
                        <label htmlFor="email">Email</label>
                        <input
                          id="email"
                          type="email"
                          value={form.email}
                          onChange={(event) => update("email", event.target.value)}
                          placeholder="you@email.com"
                          autoComplete="email"
                        />
                        {errors.email && <span className="err">{errors.email}</span>}
                      </div>
                      <div className="field">
                        <label htmlFor="phone">Phone (optional)</label>
                        <input
                          id="phone"
                          value={form.phone}
                          onChange={(event) => update("phone", event.target.value)}
                          placeholder="+63"
                          autoComplete="tel"
                        />
                      </div>
                      <div className="field">
                        <label htmlFor="topic">What is this about?</label>
                        <select
                          id="topic"
                          value={form.topic}
                          onChange={(event) => update("topic", event.target.value)}
                        >
                          {CONTACT_TOPICS.map((topic) => (
                            <option key={topic} value={topic}>
                              {topic}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                    <div className="field">
                      <label htmlFor="message">Your message</label>
                      <textarea
                        id="message"
                        value={form.message}
                        onChange={(event) => update("message", event.target.value)}
                        placeholder="Tell us a little about how we can help…"
                      />
                      {errors.message && <span className="err">{errors.message}</span>}
                    </div>
                    <button className="key orange block" type="submit">
                      Send message
                      <Icon name="arrow" size={15} className="arrow" />
                    </button>
                    <p className="give-note">
                      <Icon name="shield" size={13} />
                      Your details stay with the church office. Prefer to write directly?{" "}
                      {CHURCH.email}
                    </p>
                  </form>
                </>
              )}
            </Reveal>

            <div className="contact-side">
              <Reveal className="info-card" delay={60}>
                <span className="icon-tile">
                  <Icon name="pin" size={18} />
                </span>
                <div>
                  <h4>Find us</h4>
                  <p>
                    {CHURCH.address}
                    <br />
                    {CHURCH.locality}
                  </p>
                  <p style={{ marginTop: 5 }}>
                    <a href={CHURCH.directionsUrl} target="_blank" rel="noreferrer">
                      Get directions ↗
                    </a>
                  </p>
                </div>
              </Reveal>

              <Reveal className="info-card" delay={120}>
                <span className="icon-tile">
                  <Icon name="clock" size={18} />
                </span>
                <div>
                  <h4>When we gather</h4>
                  {SERVICE_TIMES.map((service) => (
                    <p key={service.label}>
                      {service.label} · <b>{service.time}</b>
                    </p>
                  ))}
                </div>
              </Reveal>

              <Reveal className="info-card" delay={180}>
                <span className="icon-tile">
                  <Icon name="phone" size={18} />
                </span>
                <div>
                  <h4>Church office</h4>
                  <p>
                    <a href={CHURCH.phoneHref}>{CHURCH.phone}</a>
                    <br />
                    <a href={`mailto:${CHURCH.email}`}>{CHURCH.email}</a>
                  </p>
                  <p style={{ marginTop: 5 }}>
                    {OFFICE_HOURS.map(([day, hours]) => (
                      <span key={day} style={{ display: "block" }}>
                        {day} · {hours}
                      </span>
                    ))}
                  </p>
                </div>
              </Reveal>

              <Reveal className="map-frame" delay={240}>
                <iframe
                  title={`Map of ${CHURCH.name}`}
                  src={`https://www.google.com/maps?q=${encodeURIComponent(
                    CHURCH.mapsQuery
                  )}&output=embed`}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="section tight">
        <div className="container">
          <SectionHead
            eyebrow="First time?"
            title="The questions everyone asks"
            text="If yours is not here, just message us — we are happy to answer anything at all."
          />
          <div className="faq-grid">
            {FAQS.map((faq, index) => (
              <Reveal className="faq" key={faq.q} delay={index * 50}>
                <h4>{faq.q}</h4>
                <p>{faq.a}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
