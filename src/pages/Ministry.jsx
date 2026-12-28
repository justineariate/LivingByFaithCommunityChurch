import { useCallback, useEffect, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { MINISTRIES } from "../content";
import { galleryFor } from "../gallery";
import Icon from "../components/Icon";
import { PageTop } from "../components/PageTop";

export default function Ministry() {
  const { slug } = useParams();
  const ministry = MINISTRIES.find((item) => item.slug === slug);

  if (!ministry) return <Navigate to="/about" replace />;

  const images = [
    ...new Set([...(ministry.gallery || []), ...galleryFor(ministry.slug)]),
  ];

  return (
    <>
      <PageTop
        crumb="Ministries"
        title={ministry.title}
        lead={ministry.body}
      >
        <Link className="key" to="/about#ministries">
          Back to ministries
          <Icon name="arrow" size={15} />
        </Link>
      </PageTop>

      <section className="section tight">
        <div className="container">
          <div className="ministry-gallery-head">
            <p className="eyebrow">Gallery</p>
            <h2>Moments from {ministry.title.toLowerCase()}</h2>
          </div>

          {images.length > 0 ? (
            <Gallery images={images} title={ministry.title} />
          ) : (
            <div className="ministry-gallery-empty">
              <p>No photos yet.</p>
              <p>
                Drop images into{" "}
                <code>src/assets/ministries/{ministry.slug}/</code> and they will
                appear here automatically.
              </p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}

const PHOTOS_PER_PAGE = 20;

function Gallery({ images, title }) {
  const [active, setActive] = useState(null);
  const [visibleCount, setVisibleCount] = useState(PHOTOS_PER_PAGE);
  const visibleImages = images.slice(0, visibleCount);
  const hasMorePhotos = visibleImages.length < images.length;

  const close = useCallback(() => setActive(null), []);
  const prev = useCallback(
    () => setActive((i) => (i === null ? i : (i - 1 + images.length) % images.length)),
    [images.length]
  );
  const next = useCallback(
    () => setActive((i) => (i === null ? i : (i + 1) % images.length)),
    [images.length]
  );

  useEffect(() => {
    if (active === null) return;
    const onKey = (event) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowLeft") prev();
      if (event.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [active, close, prev, next]);

  return (
    <>
      <div className="ministry-gallery">
        {visibleImages.map((src, index) => (
          <button
            key={`${src}-${index}`}
            type="button"
            className="gallery-item"
            onClick={() => setActive(index)}
            aria-label={`Open photo ${index + 1} of ${images.length}`}
          >
            <img src={src} alt={`${title} photo ${index + 1}`} loading="lazy" />
            <span className="gallery-view">
              <Icon name="plus" size={16} />
              View
            </span>
          </button>
        ))}
      </div>

      {hasMorePhotos && (
        <div className="gallery-more">
          <button
            type="button"
            className="events-toggle"
            onClick={() =>
              setVisibleCount((count) =>
                Math.min(count + PHOTOS_PER_PAGE, images.length)
              )
            }
          >
            View more
            <Icon name="chevron" size={16} />
          </button>
        </div>
      )}

      {active !== null && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${title} photo ${active + 1} of ${images.length}`}
          onClick={close}
        >
          <button
            type="button"
            className="lightbox-close"
            onClick={close}
            aria-label="Close"
          >
            <Icon name="close" size={22} />
          </button>

          {images.length > 1 && (
            <button
              type="button"
              className="lightbox-nav prev"
              onClick={(event) => {
                event.stopPropagation();
                prev();
              }}
              aria-label="Previous photo"
            >
              <Icon name="chevron" size={26} />
            </button>
          )}

          <img
            className="lightbox-img"
            src={images[active]}
            alt={`${title} photo ${active + 1}`}
            onClick={(event) => event.stopPropagation()}
          />

          {images.length > 1 && (
            <button
              type="button"
              className="lightbox-nav next"
              onClick={(event) => {
                event.stopPropagation();
                next();
              }}
              aria-label="Next photo"
            >
              <Icon name="chevron" size={26} />
            </button>
          )}
        </div>
      )}
    </>
  );
}
