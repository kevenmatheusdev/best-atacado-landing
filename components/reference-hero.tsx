"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Package, Truck } from "lucide-react";
import { site } from "@/config/site";
import HeroMedia from "./hero-media";
import WhatsApp from "./whatsapp-icon";
import MobileNavigation from "./mobile-navigation";
import styles from "./reference-hero.module.css";

function Crown() {
  return (
    <svg viewBox="0 0 70 60" fill="none" aria-hidden="true">
      <path d="m5 15 17 12L35 4l13 23 17-12-5 37H10L5 15Z" stroke="currentColor" strokeWidth="3.5" strokeLinejoin="round" />
      <path d="M9 43h52" stroke="currentColor" strokeWidth="3.5" />
      <circle cx="20" cy="35" r="3.5" fill="currentColor" /><circle cx="50" cy="35" r="3.5" fill="currentColor" />
    </svg>
  );
}

function Brazil() {
  return <svg viewBox="0 0 32 34" fill="none" aria-hidden="true"><path d="m7 2 4 3 5-2 2 4 7 1 4 5-3 4-4 2-1 5-4 2-2 6-3-3-1-7-4-3-1-5-4-2 2-5Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" /></svg>;
}

const navigation = [
  { label: "Por que a Best?", href: "#vantagens" },
  { label: "Como funciona", href: "#como-comprar" },
  { label: "Diferenciais", href: "#diferenciais" },
  { label: "Depoimentos", href: "#depoimentos" },
];

function Announcement() {
  const notices = (
    <>
      <p><Truck aria-hidden="true" /><span>Atacado para <strong>Revendedores</strong></span></p>
      <p><Package aria-hidden="true" /><span>Pedido mínimo: <strong>3 peças variadas</strong></span></p>
      <p><Brazil /><span>Envio para <strong>todo o Brasil</strong></span></p>
    </>
  );

  return (
    <div className={styles.announcement}>
      <div className={styles.ticker}>
        <div className={styles.notices}>{notices}</div>
        <div className={styles.notices} aria-hidden="true">{notices}</div>
        <div className={styles.notices} aria-hidden="true">{notices}</div>
      </div>
    </div>
  );
}

export default function ReferenceHero() {
  const reducedMotion = useReducedMotion();

  return (
    <section id="inicio" className={styles.opening} aria-labelledby="hero-title">
      <Announcement />
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <a href="#inicio" className={styles.logo} aria-label="Best Atacado — Atacado Esportivo">
            <Crown /><span><strong>BEST</strong><b>ATACADO</b><small>ATACADO ESPORTIVO</small></span>
          </a>
          <nav className={styles.navigation} aria-label="Navegação principal">
            {navigation.map(({ label, href }) => <a key={href} href={href}>{label}</a>)}
          </nav>
          <a href={site.whatsappGroup} target="_blank" rel="noopener noreferrer" className={styles.headerCta}>
            <WhatsApp /> Entrar no grupo
          </a>
          <MobileNavigation items={navigation} />
        </div>
      </header>
      <div className={styles.hero}>
        <div className={styles.content}>
          <div className={styles.copy}>
            <p className={styles.badge}>SEJA UM REVENDEDOR</p>
            <h1 id="hero-title" className={styles.title}>
              <span>Transforme a</span>{" "}
              <span>paixão pelo futebol</span>{" "}
              <span className={styles.orange}>em um grande</span>{" "}
              <span className={styles.orange}>negócio.</span>
            </h1>
            <p className={styles.description}>
              Entre no grupo de atacado da Best Atacado e tenha<br className={styles.desktopBreak} /> acesso a modelos, <strong>condições especiais</strong> e <strong>novidades</strong><br className={styles.desktopBreak} /> exclusivas para revendedores.
            </p>
            <motion.a href={site.whatsappGroup} target="_blank" rel="noopener noreferrer" className={styles.mainCta} whileHover={reducedMotion ? undefined : { y: -3 }} transition={{ duration: .2 }}>
              <WhatsApp /><span>Entrar no Grupo de Atacado</span><ArrowRight aria-hidden="true" />
            </motion.a>
            <div className={styles.socialProof}>
              <div className={styles.avatars} aria-hidden="true">
                <span /><span /><span /><span />
              </div>
              <p>+ de <strong>10 mil revendedores</strong><br />já compram com a Best Atacado.</p>
            </div>
          </div>
          <HeroMedia />
        </div>
      </div>
    </section>
  );
}
