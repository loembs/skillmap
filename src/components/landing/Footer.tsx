import { MapPin, Twitter, Linkedin, Instagram, Facebook } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-foreground text-background py-16">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <a href="/" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-gold flex items-center justify-center">
                <MapPin className="w-5 h-5 text-foreground" />
              </div>
              <span className="text-xl font-bold text-background">
                Skill<span className="text-gold">Map</span>
              </span>
            </a>
            <p className="text-muted-foreground mb-6 max-w-sm">
              Le réseau intelligent qui connecte les entreprises aux meilleurs 
              prestataires, à la demande.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-gold transition-colors group">
                <Twitter className="w-4 h-4 text-background group-hover:text-foreground" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-gold transition-colors group">
                <Linkedin className="w-4 h-4 text-background group-hover:text-foreground" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-gold transition-colors group">
                <Instagram className="w-4 h-4 text-background group-hover:text-foreground" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-gold transition-colors group">
                <Facebook className="w-4 h-4 text-background group-hover:text-foreground" />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold text-background mb-4">Plateforme</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-muted-foreground hover:text-gold transition-colors">Comment ça marche</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-gold transition-colors">Explorer les talents</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-gold transition-colors">Pour les entreprises</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-gold transition-colors">Pour les prestataires</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-background mb-4">Entreprise</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-muted-foreground hover:text-gold transition-colors">À propos</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-gold transition-colors">Blog</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-gold transition-colors">Carrières</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-gold transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-background mb-4">Support</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-muted-foreground hover:text-gold transition-colors">Centre d'aide</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-gold transition-colors">FAQ</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-gold transition-colors">Conditions d'utilisation</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-gold transition-colors">Confidentialité</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-background/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-muted-foreground text-sm">
            © 2026 SkillMap. Tous droits réservés.
          </p>
          <p className="text-muted-foreground text-sm">
            Fait avec ❤️ à Dakar
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
