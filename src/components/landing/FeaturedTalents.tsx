import { motion } from "framer-motion";
import { Star, MapPin, CheckCircle, Award, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Talent {
  id: number;
  name: string;
  role: string;
  location: string;
  level: "Elite" | "Expert" | "Verified";
  rating: number;
  reviews: number;
  skills: string[];
  available: boolean;
  avatar: string;
}

const talents: Talent[] = [
  {
    id: 1,
    name: "Aminata Diallo",
    role: "UI/UX Designer",
    location: "Dakar, Sénégal",
    level: "Elite",
    rating: 4.9,
    reviews: 47,
    skills: ["Figma", "Webflow", "Branding"],
    available: true,
    avatar: "AD",
  },
  {
    id: 2,
    name: "Moussa Konaté",
    role: "Développeur Full Stack",
    location: "Abidjan, Côte d'Ivoire",
    level: "Expert",
    rating: 4.8,
    reviews: 32,
    skills: ["React", "Node.js", "PostgreSQL"],
    available: true,
    avatar: "MK",
  },
  {
    id: 3,
    name: "Fatou Sow",
    role: "Community Manager",
    location: "Dakar, Sénégal",
    level: "Elite",
    rating: 5.0,
    reviews: 28,
    skills: ["Social Media", "Content", "Analytics"],
    available: false,
    avatar: "FS",
  },
  {
    id: 4,
    name: "Ibrahim Touré",
    role: "Réalisateur Vidéo",
    location: "Bamako, Mali",
    level: "Expert",
    rating: 4.7,
    reviews: 19,
    skills: ["Montage", "Motion Design", "Drone"],
    available: true,
    avatar: "IT",
  },
];

const levelConfig = {
  Elite: {
    bg: "bg-gradient-gold",
    text: "text-foreground",
    icon: Award,
    border: "border-gold",
  },
  Expert: {
    bg: "bg-primary",
    text: "text-primary-foreground",
    icon: Sparkles,
    border: "border-primary",
  },
  Verified: {
    bg: "bg-muted",
    text: "text-foreground",
    icon: CheckCircle,
    border: "border-muted-foreground",
  },
};

const FeaturedTalents = () => {
  return (
    <section id="talents" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 bg-primary/10 text-primary font-medium rounded-full text-sm mb-4">
            Top talents du mois
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Dossiers en vedette
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Découvrez les prestataires les mieux notés et les plus recommandés de notre communauté.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {talents.map((talent, index) => (
            <TalentCard key={talent.id} talent={talent} index={index} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center mt-12"
        >
          <Button variant="outline" size="lg">
            Voir tous les talents
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

const TalentCard = ({ talent, index }: { talent: Talent; index: number }) => {
  const config = levelConfig[talent.level];
  const LevelIcon = config.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group"
    >
      <div className={`bg-card rounded-2xl p-6 shadow-soft border-2 ${config.border} hover:shadow-medium transition-all duration-300 hover:-translate-y-1`}>
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="relative">
            {/* Avatar */}
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-gold-light to-gold flex items-center justify-center text-foreground text-xl font-bold">
              {talent.avatar}
            </div>
            {/* Availability Indicator */}
            {talent.available && (
              <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-accent border-2 border-card" />
            )}
          </div>

          {/* Level Badge */}
          <div className={`flex items-center gap-1 px-2.5 py-1 rounded-full ${config.bg} ${config.text}`}>
            <LevelIcon className="w-3.5 h-3.5" />
            <span className="text-xs font-semibold">{talent.level}</span>
          </div>
        </div>

        {/* Info */}
        <h3 className="text-lg font-semibold text-foreground mb-1">
          {talent.name}
        </h3>
        <p className="text-muted-foreground text-sm mb-2">{talent.role}</p>

        <div className="flex items-center gap-1.5 text-muted-foreground text-sm mb-4">
          <MapPin className="w-3.5 h-3.5" />
          <span>{talent.location}</span>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-2 mb-4">
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 text-gold fill-gold" />
            <span className="font-semibold text-foreground">{talent.rating}</span>
          </div>
          <span className="text-muted-foreground text-sm">
            ({talent.reviews} avis)
          </span>
        </div>

        {/* Skills */}
        <div className="flex flex-wrap gap-2 mb-5">
          {talent.skills.map((skill) => (
            <span
              key={skill}
              className="px-2.5 py-1 bg-muted rounded-lg text-xs font-medium text-muted-foreground"
            >
              {skill}
            </span>
          ))}
        </div>

        {/* CTA */}
        <Button
          variant={talent.available ? "hero" : "outline"}
          size="sm"
          className="w-full"
          disabled={!talent.available}
        >
          {talent.available ? "Voir le dossier" : "Indisponible"}
        </Button>
      </div>
    </motion.div>
  );
};

export default FeaturedTalents;
