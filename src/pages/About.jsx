import { useState } from 'react';
import { Link } from 'react-router-dom';
import { BELIEFS, CHURCH, LEADERSHIP, MINISTRIES, VALUES } from '../content';
import Icon from '../components/Icon';
import Reveal from '../components/Reveal';
import { PageTop, SectionHead } from '../components/PageTop';

export default function About() {
  const [openBelief, setOpenBelief] = useState(0);
  const [activePhoto, setActivePhoto] = useState(null);

  return (
    <>
      <PageTop
        crumb="About"
        title="A family, not an institution."
        lead="Living by Faith is a community of ordinary people in Nagcarlan who have found a extraordinary grace. We are far from perfect, but we are learning to follow Jesus together."
      >
        <Link className="key" to="/contact">
          Visit us Sunday
          <Icon name="arrowUpRight" size={15} />
        </Link>
      </PageTop>

      <section className="section tight">
        <div className="container">
          <SectionHead
            eyebrow="What shapes us"
            title="Four values we keep coming back to"
            text="These are not slogans on a wall. They are the things we practise, fail at, and try again together."
          />
          <div className="values-grid">
            {VALUES.map((value, index) => (
              <Reveal
                className={`value-card tone-${value.tone}`}
                key={value.title}
                delay={index * 60}
              >
                {value.image ? (
                  <button
                    type="button"
                    className="value-photo"
                    onClick={() => setActivePhoto({ image: value.image, name: value.title })}
                    aria-label={`View photo for ${value.title}`}
                  >
                    <img
                      className="value-image"
                      src={value.image}
                      alt={value.title}
                      loading="lazy"
                    />
                    <span className="value-photo-view" aria-hidden="true">
                      View
                    </span>
                  </button>
                ) : null}
                <div className="value-body">
                  <span className="icon-tile">
                    <Icon name={value.icon} size={20} />
                  </span>
                  <h3>{value.title}</h3>
                  <p>{value.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="ministries">
        <div className="container">
          <SectionHead
            eyebrow="Ministries"
            title="Serving together in our church"
            text="God is at work in many ways. Here are the ministries you can join — add your photos and videos to share what God is doing."
          />
          <div className="ministries-grid">
            {MINISTRIES.map((ministry, index) => (
              <MinistryCard key={ministry.title} ministry={ministry} index={index} />
            ))}
          </div>
        </div>
      </section>

      <section className="section tight">
        <div className="container">
          <SectionHead
            eyebrow="Leadership"
            title="People who carry the work with us"
            text="Our leadership team is made up of volunteers and staff who love this church and the people in it."
          />
          <div className="leadership-grid">
            {LEADERSHIP.map((leader, index) => {
              const initials = leader.name
                .split(' ')
                .map((part) => part[0])
                .join('');
              return (
                <Reveal
                  className={`leader tone-${leader.tone}`}
                  key={leader.name}
                  delay={index * 60}
                >
                  {leader.image ? (
                    <button
                      type="button"
                      className="leader-photo"
                      onClick={() => setActivePhoto(leader)}
                      aria-label={`View photo of ${leader.name}`}
                    >
                      <img
                        className="avatar-img"
                        src={leader.image}
                        alt={leader.name}
                        loading="lazy"
                      />
                      <span className="leader-photo-view" aria-hidden="true">
                        View
                      </span>
                    </button>
                  ) : (
                    <span className="avatar">{initials}</span>
                  )}
                  <div className="leader-info">
                    <h4>{leader.name}</h4>
                    <span className="role">{leader.role}</span>
                    <p>{leader.bio}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
          {activePhoto && (
            <div
              className="lightbox"
              role="dialog"
              aria-modal="true"
              aria-label={`Photo of ${activePhoto.name}`}
              onClick={() => setActivePhoto(null)}
            >
              <button
                type="button"
                className="lightbox-close"
                onClick={() => setActivePhoto(null)}
                aria-label="Close"
              >
                <Icon name="close" size={22} />
              </button>
              <img
                className="lightbox-img"
                src={activePhoto.image}
                alt={activePhoto.name}
                onClick={(event) => event.stopPropagation()}
              />
            </div>
          )}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead
            eyebrow="What we believe"
            title="The short version"
            text="We hold to the historic Christian faith, simply stated. If you want to go deeper, we would love to talk."
            link="/contact"
            linkLabel="Ask a question"
          />
          <div className="beliefs">
            {BELIEFS.map((belief, index) => {
              const open = openBelief === index;
              return (
                <div
                  className={`belief ${open ? 'open' : ''}`}
                  key={belief.title}
                >
                  <button
                    className="belief-btn"
                    onClick={() => setOpenBelief(open ? -1 : index)}
                    aria-expanded={open}
                    aria-controls={`belief-${index}`}
                  >
                    <span className="belief-num">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    {belief.title}
                    <span className="plus">
                      <Icon name="plus" size={14} />
                    </span>
                  </button>
                  <div className="belief-panel" id={`belief-${index}`}>
                    <div>
                      <p>{belief.body}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section tight">
        <div className="container">
          <Reveal className="subscribe">
            <div>
              <p className="eyebrow">The best way to know us</p>
              <h3 style={{ marginTop: 8 }}>Come and see.</h3>
              <p>
                You don&apos;t need to know anyone, bring anything, or have your
                life sorted. Just come. {CHURCH.service} in {CHURCH.locality}.
              </p>
            </div>
            <p>
              {CHURCH.service} in {CHURCH.locality}
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}

function MinistryCard({ ministry, index }) {
  return (
    <Reveal className="ministry-card" delay={index * 60}>
      <Link className="ministry-link" to={`/ministries/${ministry.slug}`}>
        <div className="ministry-media">
          {ministry.image ? (
            <img src={ministry.image} alt={ministry.title} loading="lazy" />
          ) : (
            <span className="ministry-placeholder">Add your image</span>
          )}
        </div>
        <div className="ministry-body">
          <h3>{ministry.title}</h3>
          <p>{ministry.body}</p>
          <span className="ministry-view">View gallery</span>
          {ministry.video ? (
            <VideoEmbed src={ministry.video} title={`${ministry.title} video`} />
          ) : (
            <span className="ministry-video-empty">Add your video</span>
          )}
        </div>
      </Link>
    </Reveal>
  );
}

function VideoEmbed({ src, title }) {
  const youtube = youtubeEmbedUrl(src);
  if (youtube) {
    return (
      <div className="ministry-video">
        <iframe
          src={youtube}
          title={title}
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    );
  }
  return (
    <div className="ministry-video">
      <video controls preload="metadata" src={src} />
    </div>
  );
}

function youtubeEmbedUrl(url) {
  try {
    const u = new URL(url);
    if (u.hostname.includes("youtu.be")) {
      const id = u.pathname.slice(1);
      return id ? `https://www.youtube.com/embed/${id}` : null;
    }
    if (u.hostname.includes("youtube.com")) {
      const id = u.searchParams.get("v");
      if (id) return `https://www.youtube.com/embed/${id}`;
      const match = u.pathname.match(/\/embed\/([^/?]+)/);
      if (match) return `https://www.youtube.com/embed/${match[1]}`;
    }
  } catch {
    /* not a YouTube URL */
  }
  return null;
}
