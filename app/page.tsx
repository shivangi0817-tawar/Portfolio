import BackgroundField from "@/components/BackgroundField";
import ThemePicker from "@/components/ThemePicker";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Work from "@/components/Work";
import Prototypes from "@/components/Prototypes";
import Expertise from "@/components/Expertise";
import Journey from "@/components/Journey";
import Research from "@/components/Research";
import Certifications from "@/components/Certifications";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="site-shell" id="top">
      {/* Living background: blue washes that dissolve as you scroll */}
      <BackgroundField />
      <div className="site-grid" aria-hidden="true">
        {Array.from({ length: 13 }).map((_, i) => (
          <i key={i} />
        ))}
      </div>
      <a className="skip-link" href="#contenu">
        Skip to content
      </a>
      <Header />
      <main id="contenu">
        <Hero />
        <About />
        <Work />
        <Prototypes />
        <Expertise />
        <Journey />
        <Research />
        <Certifications />
      </main>
      <Footer />
      <ThemePicker />
    </div>
  );
}