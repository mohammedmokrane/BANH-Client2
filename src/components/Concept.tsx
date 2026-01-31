import { useEffect, useRef, useState } from "react";
import { Flame, Leaf, ChefHat } from "lucide-react";

const concepts = [
  {
    icon: Flame,
    title: "Épices Authentiques",
    description: "Sélectionnées avec soin selon des recettes ancestrales Lao & Thaï pour des saveurs incomparables.",
  },
  {
    icon: ChefHat,
    title: "Savoir-faire Artisanal",
    description: "Chaque plat est préparé avec passion par nos chefs, héritiers d'une tradition culinaire millénaire.",
  },
  {
    icon: Leaf,
    title: "Produits Frais",
    description: "Uniquement des ingrédients frais et de qualité, sélectionnés quotidiennement pour votre plaisir.",
  },
];

const Concept = () => {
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
    <section
      id="concept"
      ref={sectionRef}
      className="py-24 md:py-32 bg-secondary/30"
    >
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className={`text-center mb-16 ${isVisible ? "animate-fade-up" : "opacity-0"}`}>
          <span className="text-primary text-sm tracking-[0.3em] uppercase font-medium">
            Notre Philosophie
          </span>
          <h2 className="text-3xl md:text-5xl font-serif font-bold mt-4 mb-6">
            L'Excellence à Chaque
            <span className="gold-text-gradient"> Bouchée</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Chez Banh Khamkhoun, nous perpétuons l'art culinaire Lao & Thaï avec des techniques traditionnelles et des produits d'exception.
          </p>
        </div>

        {/* Concept Cards */}
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {concepts.map((concept, index) => (
            <div
              key={concept.title}
              className={`group p-8 rounded-lg bg-card border border-border/50 hover:border-primary/30 transition-all duration-500 hover:gold-glow ${
                isVisible ? "animate-fade-up" : "opacity-0"
              }`}
              style={{ animationDelay: `${(index + 1) * 0.2}s` }}
            >
              <div className="w-14 h-14 rounded-full gold-gradient flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <concept.icon className="w-7 h-7 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-serif font-semibold mb-3">
                {concept.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {concept.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Concept;
