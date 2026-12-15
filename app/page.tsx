import ReferenceHero from "@/components/reference-hero";
import Benefits from "@/components/benefits";
import HowToOrder from "@/components/how-to-order";
import Testimonials from "@/components/testimonials";
import SocialLinks from "@/components/social-links";
import FAQ from "@/components/faq";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <div className="landing">
      <a href="#conteudo" className="skip-link">Pular para o conteúdo</a>
      <main id="conteudo">
        <ReferenceHero />
        <Benefits />
        <HowToOrder />
        <Testimonials />
        <SocialLinks />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}
