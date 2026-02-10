import { motion } from "framer-motion";
import { Search, Users, MessageSquare, CheckCircle2 } from "lucide-react";

const steps = [
  {
    icon: Search,
    title: "Décrivez votre besoin",
    description: "En 2 minutes, expliquez ce que vous recherchez. Notre algorithme comprend votre demande.",
  },
  {
    icon: Users,
    title: "Recevez 3-5 profils",
    description: "Pas de scroll infini. Nous vous proposons uniquement les talents les plus pertinents.",
  },
  {
    icon: MessageSquare,
    title: "Contactez directement",
    description: "Discutez avec les prestataires, négociez et démarrez votre collaboration.",
  },
  {
    icon: CheckCircle2,
    title: "Mission accomplie",
    description: "Notez votre expérience et contribuez à la communauté de confiance.",
  },
];

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 bg-gold/10 text-gold font-medium rounded-full text-sm mb-4">
            Simple et efficace
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Comment ça marche ?
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Trouvez le talent idéal en 4 étapes simples. 
            Fini les heures de recherche, place à l'action.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative"
            >
              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-12 left-[60%] w-[80%] h-0.5 bg-gradient-to-r from-gold/40 to-gold/10" />
              )}

              <div className="bg-card rounded-2xl p-6 shadow-soft border border-border hover:shadow-medium transition-shadow relative z-10">
                {/* Step Number */}
                <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-gradient-gold flex items-center justify-center text-foreground font-bold text-sm shadow-gold">
                  {index + 1}
                </div>

                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-5">
                  <step.icon className="w-7 h-7 text-primary" />
                </div>

                <h3 className="text-xl font-semibold text-foreground mb-3">
                  {step.title}
                </h3>
                <p className="text-muted-foreground">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
