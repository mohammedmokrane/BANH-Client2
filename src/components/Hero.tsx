import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";

interface HeroProps {
  heroImage: string;
}

const Hero = ({ heroImage }: HeroProps) => {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 text-center">
        <div className="max-w-4xl mx-auto">
          {/* Decorative Element */}
          <div className="flex items-center justify-center gap-4 mb-8 animate-fade-up">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-primary" />
            <span className="text-primary text-sm tracking-[0.3em] uppercase font-medium">
              Restaurant Lao & Thaï
            </span>
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-primary" />
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold leading-tight mb-6 animate-fade-up animation-delay-200">
            <span className="gold-text-gradient">BANH KHAMKHOUN</span>
            <br />
            Cuisine Lao & Thaï
            <br />
            Authentique à Tours
          </h1>

          {/* Subheadline */}
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 animate-fade-up animation-delay-400 font-light tracking-wide">
            Cuisine Lao & Thaï Authentique à Tours
          </p>

          {/* CTA Button */}
          <div className="animate-fade-up animation-delay-600">
            <Button variant="gold" size="xl" asChild>
              <a href="#menu">Voir le Menu</a>
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <a href="#concept" className="text-primary/70 hover:text-primary transition-colors">
          <ChevronDown size={32} />
        </a>
      </div>

      {/* Decorative Corner Elements */}
      <div className="absolute top-32 left-8 w-20 h-20 border-l-2 border-t-2 border-primary/20 hidden lg:block" />
      <div className="absolute bottom-32 right-8 w-20 h-20 border-r-2 border-b-2 border-primary/20 hidden lg:block" />
    </section>
  );
};

export default Hero;
