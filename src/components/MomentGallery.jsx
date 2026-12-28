import { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Icon from "./Icon";

const INITIAL_PHOTO_LIMIT = 12;

export default function MomentGallery({ photos, title }) {
  const [active, setActive] = useState(null);
  const [showAll, setShowAll] = useState(false);
  const hasMorePhotos = photos.length > INITIAL_PHOTO_LIMIT;
  const visiblePhotos = showAll ? photos : photos.slice(0, INITIAL_PHOTO_LIMIT);

  const close = useCallback(() => setActive(null), []);
  const prev = useCallback(
    () =>
      setActive((index) =>
        index === null ? index : (index - 1 + photos.length) % photos.length
      ),
    [photos.length]
  );
  const next = useCallback(
    () =>
      setActive((index) =>
        index === null ? index : (index + 1) % photos.length
      ),
    [photos.length]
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
      <div className="moment-gallery">
        {visiblePhotos.map((photo, index) => (
          <button
            key={`${photo.src}-${index}`}
            type="button"
            className="moment-item"
            onClick={() => setActive(index)}
            aria-label={`Open ${title} moment ${index + 1} of ${photos.length}`}
          >
            <img
              src={photo.src}
              alt={`${title} moment ${index + 1}`}
              loading="lazy"
            />
            <span className="moment-view">
              <Icon name="plus" size={16} />
              View
            </span>
          </button>
        ))}
      </div>

      {hasMorePhotos && (
        <div className="moments-more">
          <button
            type="button"
            className="events-toggle"
            onClick={() => setShowAll((value) => !value)}
            aria-expanded={showAll}
          >
            {showAll ? "Show fewer photos" : "View all photos"}
            <Icon name="chevron" size={16} />
          </button>
        </div>
      )}

      {active !== null &&
        createPortal(
          <div
            className="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={`${title} moment ${active + 1} of ${photos.length}`}
            onClick={close}
          >
            <button
              type="button"
              className="lightbox-close"
              onClick={(event) => {
                event.stopPropagation();
                close();
              }}
              aria-label="Close"
            >
              <Icon name="close" size={22} />
            </button>

            {photos.length > 1 && (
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
              src={photos[active].src}
              alt={`${title} moment ${active + 1}`}
              onClick={(event) => event.stopPropagation()}
            />

            {photos.length > 1 && (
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
          </div>,
          document.body
        )}
    </>
  );
}
