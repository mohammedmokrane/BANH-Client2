import { useEffect, useRef, useState } from "react";

interface GalleryProps {
  galleryImages: string[];
}

const Gallery = ({ galleryImages }: GalleryProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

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

  // Double the images for seamless infinite scroll
  const marqueeImages = [...galleryImages, ...galleryImages];

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className="py-24 md:py-32 bg-secondary/30 overflow-hidden"
    >
      <div className="container mx-auto px-6 mb-12">
        <div className={`text-center ${isVisible ? "animate-fade-up" : "opacity-0"}`}>
          <span className="text-primary text-sm tracking-[0.3em] uppercase font-medium">
            Notre Univers
          </span>
          <h2 className="text-3xl md:text-5xl font-serif font-bold mt-4">
            L'<span className="gold-text-gradient">Atmosphère</span>
          </h2>
        </div>
      </div>

      {/* Marquee */}
      <div className={`relative ${isVisible ? "animate-fade-in" : "opacity-0"}`}>
        {/* Gradient Overlays */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-secondary/30 to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-secondary/30 to-transparent z-10" />

        {/* Scrolling Container */}
        <div className="flex animate-marquee">
          {marqueeImages.map((image, index) => (
            <div
              key={index}
              className="flex-shrink-0 w-72 md:w-96 h-56 md:h-72 mx-3 rounded-lg overflow-hidden gold-border border"
            >
              <img
                src={image}
                alt={`Atmosphere ${index + 1}`}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
