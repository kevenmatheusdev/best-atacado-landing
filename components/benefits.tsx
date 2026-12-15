import { Package, Shirt, Truck } from "lucide-react";
import styles from "./benefits.module.css";

const benefits = [
  {
    icon: Shirt,
    title: "Atacado de verdade",
    text: <>Camisas de time <strong>tailandesas 1.1</strong> e condições especiais para lojistas e&nbsp;revendedores.</>,
  },
  {
    icon: Package,
    title: "Comece com 3 peças",
    text: <>Monte seu pedido com peças variadas. Um jeito simples de <strong>começar ou renovar</strong> seu estoque.</>,
  },
  {
    icon: Truck,
    title: "Pronta entrega no Brasil",
    text: <>Consulte os modelos disponíveis e&nbsp;combine os detalhes do seu pedido com a <strong>nossa equipe</strong>.</>,
  },
];

export default function Benefits() {
  return (
    <section id="vantagens" className={styles.section} aria-labelledby="benefits-title">
      <div className={styles.inner}>
        <header className={styles.header}>
          <p className={styles.label}>Parceria que veste seu negócio</p>
          <h2 id="benefits-title" className={styles.title}>
            Seu estoque começa<br />com uma <strong>boa<br />escolha.</strong>
          </h2>
          <p className={styles.description}>
            Para quem está começando a revender ou já tem uma loja e quer novas possibilidades.
          </p>
        </header>
        <div id="diferenciais" className={styles.cards}>
          {benefits.map(({ icon: Icon, title, text }, index) => (
            <article key={title} className={styles.card}>
              <span className={styles.number} aria-hidden="true">0{index + 1}</span>
              <div className={styles.icon}><Icon aria-hidden="true" /></div>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
