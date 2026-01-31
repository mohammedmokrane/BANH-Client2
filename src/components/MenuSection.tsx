import { useEffect, useRef, useState } from "react";

interface MenuItem {
  title: string;
  description: string;
  price: string;
  image: string;
}

interface MenuSectionProps {
  menuImages?: string[]; // Optionnel maintenant car les images sont directement dans menuItems
}

const MenuSection = ({ menuImages }: MenuSectionProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  // 4 Best-Sellers asiatiques
  const menuItems: MenuItem[] = [
    {
      title: "Pad Thaï Royal",
      price: "13.50€",
      description: "Le plat emblématique : nouilles de riz sautées, crevettes, cacahuètes et citron vert.",
      image: "https://images.unsplash.com/photo-1559314809-0d155014e29e?auto=format&fit=crop&q=80&w=800",
    },
    {
      title: "Nems Croustillants",
      price: "8.50€",
      description: "Rouleaux frits faits maison, servis avec salade, menthe et sauce nuoc-mâm.",
      image: "https://images.unsplash.com/photo-1679310290259-78d9eaa32700?w=600",
    },
    {
      title: "Curry Vert Coco",
      price: "14.00€",
      description: "Poulet mijoté dans un lait de coco au curry vert, bambou et basilic thaï.",
      image: "https://images.unsplash.com/photo-1594756202469-9ff9799b2e4e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Z3JlZW4lMjBjdXJyeXxlbnwwfHwwfHx8MA%3D%3D",
    },
    {
      title: "Salade Papaye (Som Tam)",
      price: "10.50€",
      description: "Salade fraîche et épicée de papaye verte, tomates et haricots longs.",
      image: "https://images.unsplash.com/photo-1648421331147-9fcfab29536e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8U2FsYWRlJTIwUGFwYXllfGVufDB8fDB8fHww",
    },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="menu" ref={sectionRef} className="py-24 md:py-32">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className={`text-center mb-16 ${isVisible ? "animate-fade-up" : "opacity-0"}`}>
          <span className="text-primary text-sm tracking-[0.3em] uppercase font-medium">
            Nos Spécialités
          </span>
          <h2 className="text-3xl md:text-5xl font-serif font-bold mt-4 mb-6">
            Le <span className="gold-text-gradient">Menu</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Découvrez nos créations inspirées de la cuisine Lao & Thaï traditionnelle
          </p>
        </div>

        {/* Menu Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {menuItems.map((item, index) => (
            <div
              key={item.title}
              className={`group relative overflow-hidden rounded-lg bg-card border border-border/50 hover:border-primary/30 transition-all duration-500 hover:gold-glow ${
                isVisible ? "animate-fade-up" : "opacity-0"
              }`}
              style={{ animationDelay: `${(index + 1) * 0.15}s` }}
            >
              {/* Image */}
              <div className="aspect-square overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </div>

              {/* Content */}
              <div className="p-5">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h3 className="text-lg font-serif font-semibold leading-tight">
                    {item.title}
                  </h3>
                  <span className="text-primary font-bold whitespace-nowrap">
                    {item.price}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </div>

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MenuSection;
