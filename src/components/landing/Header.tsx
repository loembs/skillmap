import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { MapPin, Menu, X } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border"
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}

          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-gold flex items-center justify-center shadow-gold">
              <MapPin className="w-5 h-5 text-foreground" />
            </div>
            <span className="text-xl font-bold text-foreground">
              Skill<span className="text-gold">Map</span>
            </span>
          </Link>

          {/* Desktop Navigation */}

          <nav className="hidden md:flex items-center gap-8">
            <Link to="/#how-it-works" className="text-muted-foreground hover:text-foreground transition-colors font-medium">
              Comment ça marche
            </Link>
            <Link to="/rechercher-talent" className="text-muted-foreground hover:text-foreground transition-colors font-medium">
              Talents
            </Link>
            <Link to="/#categories" className="text-muted-foreground hover:text-foreground transition-colors font-medium">
              Catégories
            </Link>
            <Link to="/tarifs" className="text-muted-foreground hover:text-foreground transition-colors font-medium">
              Tarifs
            </Link>
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-4">
            <Link to="/connexion">
              <Button variant="ghost">Connexion</Button>
            </Link>
            <Link to="/rejoindre">
              <Button variant="hero" size="default">
                Rejoindre SkillMap
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <X className="w-6 h-6 text-foreground" />
            ) : (
              <Menu className="w-6 h-6 text-foreground" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden py-4 border-t border-border"
          >
            <nav className="flex flex-col gap-4">
              <Link to="/#how-it-works" className="text-muted-foreground hover:text-foreground transition-colors font-medium py-2">
                Comment ça marche
              </Link>
              <Link to="/rechercher-talent" className="text-muted-foreground hover:text-foreground transition-colors font-medium py-2">
                Talents
              </Link>
              <Link to="/#categories" className="text-muted-foreground hover:text-foreground transition-colors font-medium py-2">
                Catégories
              </Link>
              <Link to="/tarifs" className="text-muted-foreground hover:text-foreground transition-colors font-medium py-2">
                Tarifs
              </Link>
              <div className="flex flex-col gap-2 pt-4">
                <Link to="/connexion">
                  <Button variant="outline" className="w-full">Connexion</Button>
                </Link>
                <Link to="/rejoindre">
                  <Button variant="hero" className="w-full">Rejoindre SkillMap</Button>
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </div>
    </motion.header>
  );
};

export default Header;
