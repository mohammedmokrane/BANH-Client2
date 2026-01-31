import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Concept from "@/components/Concept";
import MenuSection from "@/components/MenuSection";
import Gallery from "@/components/Gallery";
import Location from "@/components/Location";
import Footer from "@/components/Footer";

// Images Unsplash pour le restaurant Lao & Thaï - Version authentique et réaliste
// Hero : Cuisine Asiatique Authentique et Sombre
const heroBg = "https://images.unsplash.com/photo-1559314809-0d155014e29e?auto=format&fit=crop&q=80&w=2000";

// Menu : Images spécifiques et authentiques pour chaque plat
const menuImages = [
  // Nems Mangsavilat - Spring rolls
  "https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?w=800&h=800&fit=crop&q=80&auto=format",
  // Tom Kha Kai - Soupe coco blanche (tom kha gai)
  "https://images.unsplash.com/photo-1505252585461-04c69a4e65ac?w=800&h=800&fit=crop&q=80&auto=format",
  // Laab Kai - Salade thai hachée (larb)
  "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&h=800&fit=crop&q=80&auto=format",
  // Banh Cuon - Raviolis vapeur (dumplings)
  "https://images.unsplash.com/photo-1559847844-5315695dadae?w=800&h=800&fit=crop&q=80&auto=format",
];

// Galerie : Ambiance cuisine Lao/Thaï (3 images)
const galleryImages = [
  // Image 1 (Wok/Cuisine)
  "https://media.istockphoto.com/id/2004635695/fr/photo/pr%C3%A9parer-un-repas-au-restaurant-de-cuisine-de-chef.webp?a=1&b=1&s=612x612&w=0&k=20&c=T3KCDLkENWIYvBm4waALZvaXQ52TgBZjqKXfO7FjaKs=",
  // Image 2 (Table/Plats)
  "https://images.unsplash.com/photo-1555126634-323283e090fa?auto=format&fit=crop&q=80&w=800",
  // Image 3 (Déco sombre)
  "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=800",
];

const Index = () => {

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <Hero heroImage={heroBg} />
      <Concept />
      <MenuSection menuImages={menuImages} />
      <Gallery galleryImages={galleryImages} />
      <Location />
      <Footer />
    </div>
  );
};

export default Index;
