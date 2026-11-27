"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { useRef, useState } from "react";
import { imageSource, wedding } from "@/content/wedding";

const { photos } = wedding.gallery;

export function Gallery() {
  const [active, setActive] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const nextButton = useRef<HTMLButtonElement>(null);
  const reducedMotion = useReducedMotion();
  const selected = active === null ? null : photos[active];

  function step(direction: number) {
    setActive((current) => current === null ? null : (current + direction + photos.length) % photos.length);
  }

  return (
    <>
      <ul className="gallery-grid">
        {photos.map((photo, index) => (
          <li className={`gallery-item gallery-${photo.shape}`} key={photo.file}>
            <button
              className="gallery-trigger"
              type="button"
              aria-label={`View photograph: ${photo.caption}`}
              aria-haspopup="dialog"
              onClick={(event) => {
                opener.current = event.currentTarget;
                setActive(index);
                dialog.current?.showModal();
              }}
            >
              <span className="gallery-image photo-frame">
                <Image
                  src={imageSource(photo.file)}
                  alt={photo.alt}
                  fill
                  sizes={photo.shape === "wide"
                    ? "(max-width: 639px) 90vw, 55vw"
                    : "(max-width: 639px) 45vw, 38vw"}
                  style={{ objectPosition: "position" in photo ? photo.position : undefined }}
                />
                <span className="gallery-plus" aria-hidden="true">+</span>
              </span>
              <span className="photo-caption">{photo.caption}</span>
            </button>
          </li>
        ))}
      </ul>
      <dialog
        className="lightbox"
        ref={dialog}
        aria-label="Wedding photographs"
        onClose={() => {
          if (dialog.current?.open) return;
          setActive(null);
          opener.current?.focus({ preventScroll: true });
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
        onKeyDown={(event) => {
          if (event.key === "Tab") {
            const start = event.shiftKey && event.target === closeButton.current;
            const end = !event.shiftKey && event.target === nextButton.current;
            if (start || end) {
              event.preventDefault();
              (start ? nextButton : closeButton).current?.focus();
            }
          }
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            step(event.key === "ArrowLeft" ? -1 : 1);
          }
        }}
      >
        <div className="lightbox-controls">
          <button ref={closeButton} className="lightbox-button" type="button" aria-label="Close gallery" onClick={() => dialog.current?.close()}>
            <span aria-hidden="true">×</span>
          </button>
        </div>
        {selected && active !== null && (
          <figure className="lightbox-figure">
            <motion.div
              key={selected.file}
              className="lightbox-photo"
              initial={reducedMotion ? false : { opacity: 0.4 }}
              animate={{ opacity: 1 }}
              transition={{ duration: reducedMotion ? 0 : 0.22 }}
            >
              <Image src={imageSource(selected.file)} alt={selected.alt} fill sizes="(max-width: 700px) 94vw, 82vw" />
            </motion.div>
            <figcaption className="lightbox-caption">
              <button className="lightbox-button" type="button" aria-label="Previous photograph" onClick={() => step(-1)}>
                <span className="chevron previous" aria-hidden="true" />
              </button>
              <p aria-live="polite" aria-atomic="true">
                <span>{selected.caption}</span>
                <span className="lightbox-count">{active + 1} / {photos.length}</span>
              </p>
              <button ref={nextButton} className="lightbox-button" type="button" aria-label="Next photograph" onClick={() => step(1)}>
                <span className="chevron" aria-hidden="true" />
              </button>
            </figcaption>
          </figure>
        )}
      </dialog>
    </>
  );
}
