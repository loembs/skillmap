import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import Header from "@/components/landing/Header";
import Footer from "@/components/landing/Footer";
import { MapPin, Star, Briefcase, TrendingUp, Users, ArrowRight, Upload, Link as LinkIcon } from "lucide-react";

const skills = [
  "UI/UX Design",
  "Développement Web",
  "Développement Mobile",
  "Marketing Digital",
  "Community Management",
  "Réalisation Vidéo",
  "Photographie",
  "Rédaction",
  "Traduction",
  "Graphisme",
  "Motion Design",
  "SEO/SEA",
  "Conseil Stratégique",
  "Comptabilité",
  "Juridique",
  "Autre",
];

const BecomeProvider = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-cream via-cream-dark to-cream opacity-50" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent" />
        
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto mb-12"
          >
            <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-2 mb-6">
              <Star className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-foreground">
                Rejoignez l'élite
              </span>
            </div>
            
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Devenez un <span className="text-gradient-gold">talent</span>
              <br />reconnu sur <span className="text-primary">SkillMap</span>
            </h1>
            
            <p className="text-lg text-muted-foreground">
              Créez votre dossier, soyez découvert par les meilleures entreprises et développez votre activité.
            </p>
          </motion.div>

          {/* Benefits */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-16"
          >
            {[
              { icon: Briefcase, title: "Missions qualifiées", desc: "Des projets sérieux, pas de spam" },
              { icon: TrendingUp, title: "Visibilité accrue", desc: "Soyez trouvé par les entreprises" },
              { icon: Users, title: "Réseau de confiance", desc: "Recommandations et badges" },
            ].map((benefit, index) => (
              <div key={index} className="flex items-start gap-4 bg-card rounded-xl p-4 border border-border">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <benefit.icon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-foreground">{benefit.title}</p>
                  <p className="text-sm text-muted-foreground">{benefit.desc}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="max-w-2xl mx-auto"
          >
            <div className="bg-card rounded-2xl shadow-medium p-8 border border-border">
              <h2 className="text-2xl font-bold mb-6 text-foreground">Créez votre dossier</h2>
              
              <form className="space-y-6">
                {/* Profile Photo */}
                <div className="flex flex-col items-center gap-4 pb-6 border-b border-border">
                  <div className="w-24 h-24 rounded-full bg-muted flex items-center justify-center border-2 border-dashed border-border">
                    <Upload className="w-8 h-8 text-muted-foreground" />
                  </div>
                  <Button variant="outline" size="sm">
                    Ajouter une photo
                  </Button>
                </div>

                {/* Personal Info */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">Prénom</Label>
                    <Input id="firstName" placeholder="Votre prénom" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName">Nom</Label>
                    <Input id="lastName" placeholder="Votre nom" />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" placeholder="vous@email.com" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Téléphone</Label>
                    <Input id="phone" type="tel" placeholder="+221 77 000 00 00" />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="location">Localisation</Label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input id="location" className="pl-10" placeholder="Dakar, Sénégal" />
                  </div>
                </div>

                {/* Professional Info */}
                <div className="space-y-2">
                  <Label htmlFor="title">Titre professionnel</Label>
                  <Input id="title" placeholder="Ex: UI/UX Designer Senior" />
                </div>

                <div className="space-y-2">
                  <Label>Compétences principales (max 5)</Label>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                    {skills.map((skill) => (
                      <label
                        key={skill}
                        className="flex items-center gap-2 p-2 rounded-lg border border-border bg-background hover:border-primary/50 cursor-pointer transition-colors text-sm"
                      >
                        <input type="checkbox" className="accent-primary" />
                        <span className="text-foreground text-xs">{skill}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="bio">Bio / Présentation</Label>
                  <Textarea 
                    id="bio" 
                    placeholder="Parlez de vous, de votre expérience, de ce qui vous rend unique..."
                    className="min-h-[120px]"
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="experience">Années d'expérience</Label>
                    <Input id="experience" type="number" placeholder="Ex: 5" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="rate">Tarif journalier (FCFA)</Label>
                    <Input id="rate" placeholder="Ex: 150 000" />
                  </div>
                </div>

                {/* Links */}
                <div className="space-y-4">
                  <Label>Liens professionnels</Label>
                  <div className="space-y-3">
                    <div className="relative">
                      <LinkIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input className="pl-10" placeholder="Portfolio (URL)" />
                    </div>
                    <div className="relative">
                      <LinkIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input className="pl-10" placeholder="LinkedIn (URL)" />
                    </div>
                    <div className="relative">
                      <LinkIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input className="pl-10" placeholder="Autre lien (Behance, Dribbble, GitHub...)" />
                    </div>
                  </div>
                </div>

                {/* Availability */}
                <div className="space-y-2">
                  <Label>Disponibilité</Label>
                  <div className="flex flex-wrap gap-3">
                    {[
                      { value: "immediate", label: "Immédiate", desc: "Disponible maintenant" },
                      { value: "partial", label: "Partielle", desc: "Quelques jours/semaine" },
                      { value: "project", label: "Sur projet", desc: "Selon les missions" },
                    ].map((item) => (
                      <label
                        key={item.value}
                        className="flex items-center gap-2 p-3 rounded-lg border border-border bg-background hover:border-primary/50 cursor-pointer transition-colors"
                      >
                        <input type="radio" name="availability" className="accent-primary" />
                        <div>
                          <span className="font-medium text-foreground">{item.label}</span>
                          <p className="text-xs text-muted-foreground">{item.desc}</p>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

                <Button variant="hero" size="lg" className="w-full group">
                  Créer mon dossier
                  <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                </Button>

                <p className="text-xs text-center text-muted-foreground">
                  En créant votre dossier, vous acceptez nos conditions d'utilisation et notre politique de confidentialité.
                </p>
              </form>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default BecomeProvider;
