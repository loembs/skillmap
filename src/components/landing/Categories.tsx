import { motion } from "framer-motion";
import { 
  Palette, 
  Code, 
  Video, 
  Megaphone, 
  PenTool, 
  BarChart3, 
  Camera,
  Briefcase 
} from "lucide-react";

const categories = [
  { icon: Palette, name: "Design & UI/UX", count: 324, color: "from-pink-500 to-rose-500" },
  { icon: Code, name: "Développement", count: 512, color: "from-blue-500 to-cyan-500" },
  { icon: Video, name: "Vidéo & Motion", count: 189, color: "from-purple-500 to-violet-500" },
  { icon: Megaphone, name: "Marketing Digital", count: 276, color: "from-orange-500 to-amber-500" },
  { icon: PenTool, name: "Rédaction & Content", count: 198, color: "from-green-500 to-emerald-500" },
  { icon: BarChart3, name: "Data & Analytics", count: 87, color: "from-indigo-500 to-blue-500" },
  { icon: Camera, name: "Photographie", count: 143, color: "from-red-500 to-pink-500" },
  { icon: Briefcase, name: "Consulting", count: 112, color: "from-teal-500 to-cyan-500" },
];

const Categories = () => {
  return (
    <section id="categories" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 bg-gold/10 text-gold font-medium rounded-full text-sm mb-4">
            Explorez par métier
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Toutes les compétences dont vous avez besoin
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Des designers aux développeurs, des vidéastes aux consultants : 
            trouvez l'expert qu'il vous faut.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {categories.map((category, index) => (
            <motion.a
              key={index}
              href="#"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              whileHover={{ scale: 1.03 }}
              className="group"
            >
              <div className="bg-card rounded-2xl p-5 md:p-6 shadow-soft border border-border hover:shadow-medium transition-all duration-300">
                <div className={`w-12 h-12 md:w-14 md:h-14 rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <category.icon className="w-6 h-6 md:w-7 md:h-7 text-white" />
                </div>
                <h3 className="font-semibold text-foreground mb-1 group-hover:text-primary transition-colors">
                  {category.name}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {category.count} talents
                </p>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;
