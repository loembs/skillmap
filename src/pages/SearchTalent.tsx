import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import Header from "@/components/landing/Header";
import Footer from "@/components/landing/Footer";
import { MapPin, Search, Briefcase, Clock, Users, ArrowRight, CheckCircle } from "lucide-react";

const categories = [
  "Design & Créatif",
  "Développement Web & Mobile",
  "Marketing & Communication",
  "Vidéo & Audio",
  "Rédaction & Traduction",
  "Conseil & Stratégie",
  "Finance & Juridique",
  "Autre",
];

const SearchTalent = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-cream via-cream-dark to-cream opacity-50" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-gold/5 via-transparent to-transparent" />
        
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto mb-12"
          >
            <div className="inline-flex items-center gap-2 bg-gold/10 border border-gold/20 rounded-full px-4 py-2 mb-6">
              <Search className="w-4 h-4 text-gold" />
              <span className="text-sm font-medium text-foreground">
                Trouvez le talent parfait
              </span>
            </div>
            
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Décrivez votre <span className="text-gradient-gold">besoin</span>,
              <br />nous trouvons le <span className="text-primary">talent</span>
            </h1>
            
            <p className="text-lg text-muted-foreground">
              En quelques clics, accédez aux meilleurs prestataires qualifiés et disponibles près de vous.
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
              { icon: Users, title: "3-5 profils sélectionnés", desc: "Pas de bruit, que de la qualité" },
              { icon: Clock, title: "Réponse en 24h", desc: "Des talents disponibles immédiatement" },
              { icon: CheckCircle, title: "100% vérifiés", desc: "Profils validés et recommandés" },
            ].map((benefit, index) => (
              <div key={index} className="flex items-start gap-4 bg-card rounded-xl p-4 border border-border">
                <div className="w-10 h-10 rounded-lg bg-gold/10 flex items-center justify-center flex-shrink-0">
                  <benefit.icon className="w-5 h-5 text-gold" />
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
              <h2 className="text-2xl font-bold mb-6 text-foreground">Décrivez votre besoin</h2>
              
              <form className="space-y-6">
                {/* Company Info */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="company">Nom de l'entreprise</Label>
                    <Input id="company" placeholder="Votre entreprise" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email professionnel</Label>
                    <Input id="email" type="email" placeholder="vous@entreprise.com" />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="phone">Téléphone</Label>
                    <Input id="phone" type="tel" placeholder="+221 77 000 00 00" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="location">Localisation</Label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input id="location" className="pl-10" placeholder="Dakar, Sénégal" />
                    </div>
                  </div>
                </div>

                {/* Project Info */}
                <div className="space-y-2">
                  <Label>Catégorie de besoin</Label>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                    {categories.map((category) => (
                      <label
                        key={category}
                        className="flex items-center gap-2 p-3 rounded-lg border border-border bg-background hover:border-gold/50 cursor-pointer transition-colors text-sm"
                      >
                        <input type="radio" name="category" className="accent-gold" />
                        <span className="text-foreground">{category}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="title">Titre du projet</Label>
                  <Input id="title" placeholder="Ex: Création d'une identité visuelle complète" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Description détaillée</Label>
                  <Textarea 
                    id="description" 
                    placeholder="Décrivez votre projet, vos attentes, le contexte..."
                    className="min-h-[120px]"
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="budget">Budget estimé</Label>
                    <Input id="budget" placeholder="Ex: 500 000 - 1 000 000 FCFA" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="deadline">Délai souhaité</Label>
                    <Input id="deadline" placeholder="Ex: 2 semaines" />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Niveau de prestataire recherché</Label>
                  <div className="flex flex-wrap gap-3">
                    {[
                      { level: "Verified", desc: "Profils vérifiés" },
                      { level: "Expert", desc: "Expérience confirmée" },
                      { level: "Elite", desc: "Top performers" },
                    ].map((item) => (
                      <label
                        key={item.level}
                        className="flex items-center gap-2 p-3 rounded-lg border border-border bg-background hover:border-gold/50 cursor-pointer transition-colors"
                      >
                        <input type="checkbox" className="accent-gold" />
                        <div>
                          <span className="font-medium text-foreground">{item.level}</span>
                          <p className="text-xs text-muted-foreground">{item.desc}</p>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

                <Button variant="hero" size="lg" className="w-full group">
                  Trouver des talents
                  <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                </Button>

                <p className="text-xs text-center text-muted-foreground">
                  En soumettant ce formulaire, vous acceptez nos conditions d'utilisation et notre politique de confidentialité.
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

export default SearchTalent;
