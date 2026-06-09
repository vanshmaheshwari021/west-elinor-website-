import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Trust from "@/components/Trust";
import About from "@/components/About";
import Solutions from "@/components/Solutions";
import Services from "@/components/Services";
import Showcase from "@/components/Showcase";
import Stats from "@/components/Stats";
import Testimonials from "@/components/Testimonials";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Trust />
        <About />
        <Solutions />
        <Services />
        <Showcase />
        <Stats />
        <Testimonials />
        <ContactForm />
      </main>
      <Footer />
    </>
  );
}
