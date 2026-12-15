import { ArrowRight, Package, Shirt } from "lucide-react";
import { site } from "@/config/site";
import WhatsApp from "./whatsapp-icon";
import styles from "./how-to-order.module.css";

const steps = [
  {
    icon: WhatsApp,
    title: "Acesse o WhatsApp",
    text: "Entre no grupo oficial da Best Atacado pelo link desta página.",
  },
  {
    icon: Shirt,
    title: "Escolha suas peças",
    text: "Consulte modelos, tamanhos e preços. Seu pedido começa com 3 peças variadas.",
  },
  {
    icon: Package,
    title: "Combine seu pedido",
    text: "Confirme disponibilidade, pagamento, frete e prazo com a equipe.",
  },
];

export default function HowToOrder() {
  return (
    <section id="como-comprar" className={styles.section} aria-labelledby="how-title">
      <div className={styles.layout}>
        <header className={styles.intro}>
          <p className={styles.label}>Do primeiro contato ao pedido</p>
          <h2 id="how-title" className={styles.title}>
            Entre no grupo.<br />
            Conheça as opções.<br />
            <span>Abasteça sua loja.</span>
          </h2>
          <a className={styles.cta} href={site.whatsappGroup} target="_blank" rel="noopener noreferrer">
            <WhatsApp />
            Conhecer o grupo
            <ArrowRight aria-hidden="true" />
          </a>
        </header>
        <ol className={styles.steps}>
          {steps.map(({ icon: Icon, title, text }, index) => (
            <li className={styles.step} key={title}>
              <span className={styles.number} aria-hidden="true">0{index + 1}</span>
              <span className={styles.icon} aria-hidden="true"><Icon /></span>
              <div className={styles.copy}>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
