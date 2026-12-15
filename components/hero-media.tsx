"use client";

import { useState } from "react";
import { site } from "@/config/site";
import styles from "./reference-hero.module.css";

export default function HeroMedia() {
  const [loadFailed, setLoadFailed] = useState(false);

  return (
    <div className={styles.mediaColumn}>
      <div className={styles.mediaPerspective}>
        <div className={styles.media}>
          {loadFailed ? (
            <p className={styles.videoUnavailable} role="status">
              Não foi possível carregar o vídeo.
              <button type="button" onClick={() => setLoadFailed(false)}>Tentar novamente</button>
            </p>
          ) : (
            <video
              className={styles.video}
              aria-label="Apresentação da Best Atacado"
              src={site.video.src}
              poster={site.video.poster}
              autoPlay
              muted
              loop
              playsInline
              controls
              onError={() => setLoadFailed(true)}
            />
          )}
        </div>
      </div>
      <div className={styles.handwritten}>
        <p>Conheça nossa<br />estrutura e saiba<br />como <strong>revender</strong></p>
        <svg viewBox="0 0 145 130" fill="none" aria-hidden="true"><path d="M8 118C58 145 106 72 124 12m-17 12 20-17 9 24" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </div>
    </div>
  );
}
