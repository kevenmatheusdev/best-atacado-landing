"use client";

import { useRef, useState, type PointerEvent } from "react";
import { ChevronLeft, ChevronRight, Play } from "lucide-react";
import Image from "next/image";
import { site } from "@/config/site";
import styles from "./testimonials.module.css";

const screenshots = [
  {
    src: site.images.aboutA,
    title: "Revendedor mostra as peças que separou para um cliente.",
  },
  {
    src: site.images.aboutB,
    title: "Cliente elogia a qualidade da camisa de Portugal.",
  },
  {
    src: site.images.aboutC,
    title: "Cliente mostra a camisa do São Paulo e elogia a compra.",
  },
];

const hasVideos = site.testimonialVideos.length > 0;
const items = hasVideos ? site.testimonialVideos : screenshots;
const count = items.length;

export default function Testimonials() {
  const [current, setCurrent] = useState(hasVideos ? 0 : 1);
  const player = useRef<HTMLVideoElement>(null);
  const start = useRef<{ x: number; y: number } | null>(null);
  const swiped = useRef(false);

  function select(index: number) {
    const next = (index + count) % count;
    if (next === current) return;
    player.current?.pause();
    setCurrent(next);
  }

  function startDrag(event: PointerEvent<HTMLDivElement>) {
    swiped.current = false;
    if (!event.isPrimary || event.button !== 0) return;
    const target = event.target as HTMLElement;
    if (target instanceof HTMLVideoElement && event.clientY > target.getBoundingClientRect().bottom - 54) return;
    start.current = { x: event.clientX, y: event.clientY };
    target.setPointerCapture(event.pointerId);
  }

  function endDrag(event: PointerEvent<HTMLDivElement>) {
    if (!start.current || !event.isPrimary) return;
    const dx = event.clientX - start.current.x;
    const dy = event.clientY - start.current.y;
    start.current = null;
    if (Math.abs(dx) < 36 || Math.abs(dx) < Math.abs(dy)) return;
    swiped.current = true;
    select(current + (dx < 0 ? 1 : -1));
  }

  return (
    <section
      id="depoimentos"
      className={styles.section}
      aria-labelledby="testimonials-title"
      aria-roledescription="carrossel"
      onKeyDown={(event) => {
        if (event.target instanceof HTMLVideoElement || event.altKey || event.metaKey || event.ctrlKey) return;
        if (event.key === "ArrowLeft") select(current - 1);
        if (event.key === "ArrowRight") select(current + 1);
      }}
    >
      <h2 id="testimonials-title" className={styles.title}>Depoimentos</h2>
      <div className={styles.stage}>
        <svg className={styles.crown} viewBox="0 0 180 70" aria-hidden="true">
          <path d="M1 67 10 9 85 53 164 2 179 67H155L153 34 100 67H71L26 39 24 67Z" />
        </svg>
        <div
          className={styles.gallery}
          onPointerDown={startDrag}
          onPointerUp={endDrag}
          onPointerCancel={() => { start.current = null; }}
          onClickCapture={(event) => {
            if (swiped.current && event.detail > 0) {
              event.preventDefault();
              event.stopPropagation();
            }
          }}
        >
          {items.map(({ src, title }, index) => {
            const distance = (index - current + count) % count;
            const active = distance === 0;
            const position = active ? "center" : distance === 1 ? "right" : "left";
            if (distance > 1 && distance !== count - 1) return null;
            const poster = site.testimonialVideos[index]?.poster;
            return (
              <div key={src} className={styles.phone} data-position={position}>
                <div className={styles.screen}>
                  {hasVideos ? (
                    <video
                      ref={active ? player : undefined}
                      src={src}
                      poster={poster}
                      aria-label={title}
                      controls={active}
                      playsInline
                      preload={poster ? "none" : "metadata"}
                    />
                  ) : (
                    <Image src={src} alt={title} fill draggable={false} sizes="(max-width: 760px) 76vw, (max-width: 1672px) 24vw, 400px" />
                  )}
                  {!active ? (
                    <button
                      className={styles.overlay}
                      type="button"
                      onClick={() => select(index)}
                      aria-label={`Mostrar depoimento ${index + 1}`}
                    >
                      {hasVideos && <Play aria-hidden="true" />}
                    </button>
                  ) : !hasVideos && (
                    <a className={styles.overlay} href={src} target="_blank" rel="noopener noreferrer" draggable={false} aria-label={`Ampliar depoimento ${index + 1}`} />
                  )}
                </div>
              </div>
            );
          })}
        </div>
        {count > 1 && (
          <>
            <button type="button" className={styles.previous} onClick={() => select(current - 1)} aria-label="Depoimento anterior">
              <ChevronLeft aria-hidden="true" />
            </button>
            <button type="button" className={styles.next} onClick={() => select(current + 1)} aria-label="Próximo depoimento">
              <ChevronRight aria-hidden="true" />
            </button>
          </>
        )}
        <svg className={styles.orbit} viewBox="0 0 1672 660" aria-hidden="true">
          <defs>
            <linearGradient id="trail" x1="0" x2="0" y1="0" y2="1">
              <stop stopColor="#ff6500" stopOpacity="0" />
              <stop offset=".15" stopColor="#ffbd45" />
              <stop offset=".4" stopColor="#ff6200" />
              <stop offset=".62" stopColor="#fffaad" />
              <stop offset=".74" stopColor="#ff8200" />
              <stop offset="1" stopColor="#ff5a00" stopOpacity="0" />
            </linearGradient>
          </defs>
          <g fill="none" stroke="url(#trail)" strokeWidth="1.6">
            <path d="M275 221 Q-30 305 316 445" />
            <path d="M1420 278 Q1720 332 1338 466" />
            <path d="M268 226 Q-7 310 293 435 M1416 284 Q1743 322 1363 453" opacity=".45" />
          </g>
        </svg>
        <div className={styles.reflection} aria-hidden="true" />
      </div>
      {count > 1 && (
        <div className={styles.pagination}>
          {items.map(({ src }, index) => (
            <button
              type="button"
              key={src}
              aria-label={`Ir para depoimento ${index + 1}`}
              aria-current={index === current ? "true" : undefined}
              onClick={() => select(index)}
            />
          ))}
          <span className="sr-only" aria-live="polite">Depoimento {current + 1} de {count}</span>
        </div>
      )}
    </section>
  );
}
