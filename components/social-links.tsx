import { ArrowRight } from "lucide-react";
import { site } from "@/config/site";
import WhatsApp from "./whatsapp-icon";
import styles from "./social-links.module.css";

function Instagram() {
  return (
    <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2.6" aria-hidden="true">
      <rect x="3.5" y="3.5" width="25" height="25" rx="7" />
      <circle cx="16" cy="16" r="6.1" />
      <circle cx="23.3" cy="8.8" r="1.7" fill="currentColor" stroke="none" />
    </svg>
  );
}

export default function SocialLinks() {
  return (
    <section id="redes-sociais" className={styles.section} aria-labelledby="social-title">
      <div className={styles.layout}>
        <header className={styles.intro}>
          <p className={styles.label}>Acompanhe a Best Atacado</p>
          <h2 className={styles.title} id="social-title">
            Conecte-se<br />com a gente<br /><span>nas redes sociais</span>
          </h2>
          <p className={styles.description}>
            Fique por dentro das novidades, lançamentos, modelos, condições especiais e ofertas exclusivas para revendedores.
          </p>
        </header>
        <div className={styles.cards}>
          <a className={`${styles.card} ${styles.instagram}`} href={site.instagram} target="_blank" rel="noopener noreferrer">
            <span className={styles.logo}><Instagram /></span>
            <h3>Siga nosso<br /><strong>Instagram</strong></h3>
            <p>Veja lançamentos,<br />modelos e promoções.</p>
            <span className={styles.action}><Instagram />Seguir no Instagram<ArrowRight aria-hidden="true" /></span>
          </a>
          <a className={`${styles.card} ${styles.whatsapp}`} href={site.whatsappGroup} target="_blank" rel="noopener noreferrer">
            <span className={styles.logo}><WhatsApp /></span>
            <h3>Entre no nosso<br />grupo de<br /><strong>WhatsApp</strong></h3>
            <p>Receba ofertas exclusivas,<br />condições especiais e<br />novidades em primeira mão.</p>
            <span className={styles.action}><WhatsApp />Entrar no Grupo<ArrowRight aria-hidden="true" /></span>
          </a>
        </div>
      </div>
    </section>
  );
}
