import { Link } from "react-router-dom";
import { MOMENTS_GATHERINGS } from "../content";
import { momentPhotosFor } from "../moments";
import Icon from "../components/Icon";
import MomentGallery from "../components/MomentGallery";
import Reveal from "../components/Reveal";
import { PageTop, SectionHead } from "../components/PageTop";

export default function Moments() {
  const albums = MOMENTS_GATHERINGS.map((gathering) => ({
    ...gathering,
    photos: momentPhotosFor(gathering.id),
  })).filter((gathering) => gathering.photos.length > 0);

  return (
    <>
      <PageTop
        crumb="Moments"
        title="Moments worth keeping."
        lead="A look back at our Youth Gatherings and Church Gatherings. Each gathering has its own gallery of shared moments."
      >
        <Link className="key light" to="/events">
          See upcoming events
          <Icon name="arrow" size={15} />
        </Link>
      </PageTop>

      <section className="section">
        <div className="container">
          {albums.length > 0 ? (
            <>
              <SectionHead
                eyebrow="Our gatherings"
                title="Moments from our gatherings"
                text="Newly added photos appear first in each gallery, with earlier moments following below."
              />

              <div className="moments-list">
                {albums.map((album, index) => (
                  <Reveal
                    as="article"
                    className="moment-album"
                    key={album.id}
                    delay={Math.min(index, 3) * 60}
                  >
                    <header className="moment-album-head">
                      <div className="moment-album-copy">
                        <p className="eyebrow">{album.eyebrow}</p>
                        <h2>{album.title}</h2>
                        {album.description ? <p>{album.description}</p> : null}
                      </div>
                      <div className="moment-album-meta">
                        <span className="moment-count">
                          {album.photos.length}{" "}
                          {album.photos.length === 1 ? "photo" : "photos"}
                        </span>
                      </div>
                    </header>

                    <MomentGallery photos={album.photos} title={album.title} />
                  </Reveal>
                ))}
              </div>
            </>
          ) : (
            <Reveal className="moments-empty">
              <p className="eyebrow">Our gatherings</p>
              <h2>Gathering moments will appear here.</h2>
              <p>
                Drop photos into one of the gathering folders below and they
                will appear automatically. Newly inserted photos are shown
                first, with earlier photos below them.
              </p>
              <ul className="moments-empty-list">
                {MOMENTS_GATHERINGS.map((gathering) => (
                  <li key={gathering.id}>
                    <span>{gathering.title}</span>
                    <code>src/assets/moments/{gathering.id}/</code>
                  </li>
                ))}
              </ul>
            </Reveal>
          )}
        </div>
      </section>
    </>
  );
}
