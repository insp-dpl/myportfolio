import { useEffect, useRef, useState } from "react";

// Large screenshot + thumbnails; the large image opens a lightbox (<dialog>).
export default function Gallery({ images }) {
  const [current, setCurrent] = useState(0);
  const [boxIndex, setBoxIndex] = useState(0);
  const dialogRef = useRef(null);
  const openerRef = useRef(null);

  useEffect(() => setCurrent(0), [images]);

  if (!images.length) return null;
  const n = images.length;

  const openBox = () => {
    setBoxIndex(current);
    dialogRef.current.showModal();
  };
  const step = (d) => setBoxIndex((i) => (i + d + n) % n);

  return (
    <section className="gallery" aria-labelledby="gallery-heading">
      <h2 className="visually-hidden" id="gallery-heading">Screenshots</h2>

      <button
        type="button"
        className="gallery-main"
        ref={openerRef}
        aria-label={`View image ${current + 1} of ${n} full size`}
        onClick={openBox}
      >
        <img src={images[current].src} alt={images[current].alt} width="1200" height="750" />
      </button>

      <ul className="thumbs">
        {images.map((img, i) => (
          <li key={img.src}>
            <button
              type="button"
              className="thumb"
              aria-label={`Show image ${i + 1}: ${img.alt}`}
              aria-current={i === current}
              onClick={() => setCurrent(i)}
            >
              <img src={img.src} alt="" width="1200" height="750" loading="lazy" />
            </button>
          </li>
        ))}
      </ul>
      <p className="gallery-hint">Select the large image to view it full size.</p>

      <dialog
        className="lightbox"
        ref={dialogRef}
        aria-labelledby="lightbox-caption"
        onClose={() => openerRef.current?.focus()}
        onClick={(e) => e.target === dialogRef.current && dialogRef.current.close()}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") step(-1);
          if (e.key === "ArrowRight") step(1);
        }}
      >
        <div className="lightbox-bar">
          <p id="lightbox-caption">
            Image {boxIndex + 1} of {n}: {images[boxIndex].alt}
          </p>
          <button type="button" className="icon-btn" onClick={() => dialogRef.current.close()}>
            Close <span aria-hidden="true">&times;</span>
          </button>
        </div>
        <img src={images[boxIndex].src} alt={images[boxIndex].alt} />
        <div className="lightbox-nav">
          <button type="button" className="icon-btn" onClick={() => step(-1)}>
            <span aria-hidden="true">&larr;</span> Previous
          </button>
          <button type="button" className="icon-btn" onClick={() => step(1)}>
            Next <span aria-hidden="true">&rarr;</span>
          </button>
        </div>
      </dialog>
    </section>
  );
}