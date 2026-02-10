import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    quote: "En 24h, j'avais trouvé le designer parfait pour notre refonte. La qualité des profils est impressionnante.",
    author: "Cheikh Mbaye",
    role: "CEO, TechStart Dakar",
    rating: 5,
    avatar: "CM",
  },
  {
    quote: "Fini les heures de recherche sur LinkedIn. SkillMap m'a proposé 3 devs, tous excellents. J'ai embauché deux d'entre eux.",
    author: "Aïssatou Ndiaye",
    role: "CTO, FinApp",
    rating: 5,
    avatar: "AN",
  },
  {
    quote: "Le système de recommandations crée une vraie confiance. Je sais que les talents sont validés par la communauté.",
    author: "Oumar Diallo",
    role: "Fondateur, Studio Créatif",
    rating: 5,
    avatar: "OD",
  },
];

const Testimonials = () => {
  return (
    <section className="py-24 bg-primary relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="dots" width="30" height="30" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1.5" fill="currentColor" className="text-primary-foreground"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#dots)" />
        </svg>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 bg-gold/20 text-gold font-medium rounded-full text-sm mb-4">
            Ce qu'ils disent
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
            La confiance de nos clients
          </h2>
          <p className="text-primary-foreground/70 text-lg max-w-2xl mx-auto">
            Des centaines d'entreprises nous font confiance pour trouver leurs talents.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="bg-card rounded-2xl p-6 shadow-medium h-full flex flex-col">
                <Quote className="w-10 h-10 text-gold mb-4" />

                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-gold fill-gold" />
                  ))}
                </div>

                <p className="text-foreground flex-1 mb-6 leading-relaxed">
                  "{testimonial.quote}"
                </p>

                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-gold-light to-gold flex items-center justify-center text-foreground font-bold">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">{testimonial.author}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
