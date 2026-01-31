import { useEffect, useRef, useState } from "react";
import { MapPin, Clock, Phone } from "lucide-react";

const Location = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="contact" ref={sectionRef} className="py-24 md:py-32">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <div className={`text-center mb-16 ${isVisible ? "animate-fade-up" : "opacity-0"}`}>
            <span className="text-primary text-sm tracking-[0.3em] uppercase font-medium">
              Nous Trouver
            </span>
            <h2 className="text-3xl md:text-5xl font-serif font-bold mt-4 mb-6">
              <span className="gold-text-gradient">Contact</span> & Localisation
            </h2>
          </div>

          {/* Coming Soon Banner */}
          <div
            className={`mb-12 p-6 rounded-lg gold-gradient text-center ${
              isVisible ? "animate-fade-up animation-delay-200" : "opacity-0"
            }`}
          >
            <span className="text-primary-foreground text-xl md:text-2xl font-serif font-bold tracking-wide">
              ✦ OUVERT DU MARDI AU SAMEDI ✦
            </span>
          </div>

          {/* Info Cards */}
          <div className="grid md:grid-cols-3 gap-6">
            {/* Address */}
            <div
              className={`p-8 rounded-lg bg-card border border-border/50 text-center group hover:border-primary/30 transition-all duration-500 hover:gold-glow ${
                isVisible ? "animate-fade-up animation-delay-200" : "opacity-0"
              }`}
            >
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-5 group-hover:bg-primary/20 transition-colors">
                <MapPin className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-lg font-serif font-semibold mb-3">Adresse</h3>
              <p className="text-muted-foreground leading-relaxed">
                14, rue de la rotisserie
                <br />
                37000 Tours, France
              </p>
            </div>

            {/* Hours */}
            <div
              className={`p-8 rounded-lg bg-card border border-border/50 text-center group hover:border-primary/30 transition-all duration-500 hover:gold-glow ${
                isVisible ? "animate-fade-up animation-delay-400" : "opacity-0"
              }`}
            >
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-5 group-hover:bg-primary/20 transition-colors">
                <Clock className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-lg font-serif font-semibold mb-3">Horaires</h3>
              <p className="text-muted-foreground leading-relaxed">
                Mardi au Samedi
                <br />
                Midi & Soir
              </p>
            </div>

            {/* Contact */}
            <div
              className={`p-8 rounded-lg bg-card border border-border/50 text-center group hover:border-primary/30 transition-all duration-500 hover:gold-glow ${
                isVisible ? "animate-fade-up animation-delay-600" : "opacity-0"
              }`}
            >
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-5 group-hover:bg-primary/20 transition-colors">
                <Phone className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-lg font-serif font-semibold mb-3">Contact</h3>
              <p className="text-muted-foreground leading-relaxed">
                Suivez-nous sur
                <br />
                nos réseaux sociaux
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Location;
