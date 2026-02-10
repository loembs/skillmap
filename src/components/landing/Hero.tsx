import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { MapPin, Star, CheckCircle, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-cream via-cream-dark to-cream opacity-50" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-gold/5 via-transparent to-transparent" />

      {/* Floating Elements 
      <motion.div
        animate={{ y: [0, -15, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 right-[15%] hidden lg:block"
      >
        <div className="w-16 h-16 rounded-2xl bg-card shadow-medium flex items-center justify-center">
          <Star className="w-8 h-8 text-gold fill-gold" />
        </div>
      </motion.div>*/}

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        className="absolute bottom-1/3 left-[10%] hidden lg:block"
      >
        <div className="w-14 h-14 rounded-2xl bg-primary shadow-medium flex items-center justify-center">
          <CheckCircle className="w-7 h-7 text-primary-foreground" />
        </div>
      </motion.div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="inline-flex items-center gap-2 bg-gold/10 border border-gold/20 rounded-full px-4 py-2 mb-6">
              <MapPin className="w-4 h-4 text-gold" />
              <span className="text-sm font-medium text-foreground">
                Trouvez des talents près de vous
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Les{" "}
              <span className="text-gradient-gold">meilleurs talents</span>
              <br />
              recommandés et disponibles,{" "}
              <span className="text-primary">près de vous</span>
            </h1>
            {/* Left Content 
            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-lg">
              SkillMap connecte les entreprises aux prestataires d'élite. 
              Moins de profils, plus de qualité. Trouvez le bon talent en quelques clics.
            </p>*/}

            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <Button variant="hero" size="lg" className="group" asChild>
                <Link to="/rechercher-talent">
                  Je cherche un talent
                  <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link to="/devenir-prestataire">
                  Je suis un prestataire
                </Link>
              </Button>
            </div>

            {/* Stats 
            <div className="flex flex-wrap gap-8">
              <div>
                <p className="text-3xl font-bold text-foreground">2,500+</p>
                <p className="text-sm text-muted-foreground">Talents vérifiés</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-foreground">98%</p>
                <p className="text-sm text-muted-foreground">Satisfaction client</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-foreground">24h</p>
                <p className="text-sm text-muted-foreground">Temps de réponse</p>
              </div>
            </div>*/}
          </motion.div>

          {/* Right - Map Preview */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative"
          >
            <div className="relative bg-card rounded-3xl shadow-medium p-4 border border-border overflow-hidden">
              {/* Map Background */}
              <div className="relative h-[400px] md:h-[500px] rounded-2xl bg-gradient-to-br from-muted via-cream to-muted overflow-hidden">
                {/* Fake Map Grid */}
                <div className="absolute inset-0 opacity-30">
                  <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                      <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                        <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-muted-foreground" />
                      </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#grid)" />
                  </svg>
                </div>

                {/* Map Pins */}
                <TalentPin
                  name="Aminata D."
                  skill="UI/UX Designer"
                  level="Elite"
                  top="20%"
                  left="30%"
                />
                <TalentPin
                  name="Moussa K."
                  skill="Développeur Web"
                  level="Expert"
                  top="45%"
                  left="60%"
                />
                <TalentPin
                  name="Fatou S."
                  skill="Community Manager"
                  level="Verified"
                  top="65%"
                  left="25%"
                />
                <TalentPin
                  name="Ibrahim T."
                  skill="Réalisateur Vidéo"
                  level="Elite"
                  top="35%"
                  left="75%"
                />

                {/* Search Location Pulse */}
                <motion.div
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                  initial={{ scale: 0.8 }}
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                      <div className="w-6 h-6 rounded-full bg-primary" />
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Search Bar Overlay */}
              <div className="absolute top-8 left-8 right-8">
                <div className="bg-card/95 backdrop-blur rounded-xl shadow-medium p-3 flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-gold flex-shrink-0" />
                  <input
                    type="text"
                    placeholder="Rechercher un talent à Dakar..."
                    className="flex-1 bg-transparent text-foreground placeholder:text-muted-foreground outline-none text-sm"
                    readOnly
                  />
                  <Button variant="hero" size="sm">Rechercher</Button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

interface TalentPinProps {
  name: string;
  skill: string;
  level: "Elite" | "Expert" | "Verified";
  top: string;
  left: string;
}

const TalentPin = ({ name, skill, level, top, left }: TalentPinProps) => {
  const levelColors = {
    Elite: "bg-gold text-foreground",
    Expert: "bg-primary text-primary-foreground",
    Verified: "bg-muted text-foreground",
  };

  return (
    <motion.div
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: Math.random() * 0.5 + 0.5, duration: 0.4 }}
      className="absolute group cursor-pointer"
      style={{ top, left }}
    >
      <div className="relative">
        {/* Pin */}
        <div className="w-10 h-10 rounded-full bg-card shadow-medium border-2 border-gold flex items-center justify-center overflow-hidden">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-gold-light to-gold flex items-center justify-center text-foreground font-bold text-sm">
            {name.charAt(0)}
          </div>
        </div>

        {/* Tooltip */}
        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
          <div className="bg-card rounded-lg shadow-medium p-3 min-w-[160px] border border-border">
            <p className="font-semibold text-foreground text-sm">{name}</p>
            <p className="text-xs text-muted-foreground">{skill}</p>
            <span className={`inline-block mt-2 px-2 py-0.5 rounded-full text-xs font-medium ${levelColors[level]}`}>
              {level}
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Hero;
