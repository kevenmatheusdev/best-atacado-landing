import { Package, Plus, ShoppingCart, Tag, Truck } from "lucide-react";
import styles from "./faq.module.css";

const questions = [
  { icon: Package, question: "Qual é o pedido mínimo?", answer: "O pedido mínimo é de 3 peças variadas. Consulte no grupo os modelos e tamanhos disponíveis para montar seu pedido." },
  { icon: Tag, question: "Como vejo os modelos e preços?", answer: "Entre no grupo oficial da Best Atacado no WhatsApp para consultar a disponibilidade e as condições de atacado com a equipe." },
  { icon: Truck, question: "Os produtos estão no Brasil?", answer: "Sim, trabalhamos com pronta entrega no Brasil. Confirme o estoque, o frete e o prazo para sua região antes de fechar o pedido." },
  { icon: ShoppingCart, question: "Como faço meu primeiro pedido?", answer: "Acesse o grupo pelo botão desta página e confira as orientações da equipe para escolher suas peças e combinar pagamento e entrega." },
];

export default function FAQ() {
  return (
    <section id="duvidas" className={styles.section} aria-labelledby="faq-title">
      <div className={styles.layout}>
        <header className={styles.intro}>
          <p className={styles.label}>Antes de começar</p>
          <h2 id="faq-title" className={styles.title}>Ficou alguma<br /><span>dúvida?</span></h2>
          <p className={styles.description}>
            Confira as perguntas mais frequentes <strong>e tire suas dúvidas rapidamente.</strong>
          </p>
        </header>
        <div className={styles.questions}>
          {questions.map(({ icon: Icon, question, answer }) => (
            <details key={question} className={styles.item}>
              <summary>
                <Icon className={styles.icon} aria-hidden="true" />
                <span>{question}</span>
                <span className={styles.toggle} aria-hidden="true"><Plus /></span>
              </summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
