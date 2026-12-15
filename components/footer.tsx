import { CodeXml, MapPin } from "lucide-react";
import { site } from "@/config/site";
import styles from "./footer.module.css";

export default function Footer() {
  return (
    <footer id="rodape" className={styles.footer}>
      <div className={styles.inner}>
        <a className={styles.brand} href="#inicio" aria-label={`${site.name} — Voltar ao topo`}>
          <svg viewBox="0 0 70 56" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="4.5" strokeLinejoin="round">
            <path d="M5 12 24 29 35 6 46 29 65 12 63 46 56 51H14L7 46Z" />
            <path d="M13 38H57" />
            <circle cx="5" cy="12" r="2" />
            <circle cx="35" cy="6" r="2.5" />
            <circle cx="65" cy="12" r="2" />
          </svg>
          <span>BEST<br /><strong>ATACADO</strong></span>
        </a>
        <p className={styles.copyright}>
          © 2026 {site.name} — Loja de Artigo Esportivo. <span>Todos os direitos reservados.</span>
        </p>
        <p className={styles.location}><MapPin aria-hidden="true" />Brasília — DF</p>
        <p className={styles.credit}>
          <CodeXml aria-hidden="true" />
          <span>
            Desenvolvido por{" "}
            <a
              className={styles.portfolio}
              href="https://portfoliokevenmatheus.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Keven Matheus — abrir portfólio em nova aba"
            >
              Keven Matheus
            </a>
          </span>
        </p>
      </div>
    </footer>
  );
}
