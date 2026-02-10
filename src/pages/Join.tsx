
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Header from "@/components/landing/Header";
import Footer from "@/components/landing/Footer";
import { ArrowRight, Briefcase, User, Building2 } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const Join = () => {
    return (
        <div className="min-h-screen bg-background flex flex-col">
            <Header />

            <main className="flex-1 container mx-auto px-4 py-32 flex flex-col items-center justify-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center max-w-2xl mx-auto mb-16"
                >
                    <h1 className="text-4xl md:text-5xl font-bold mb-6">
                        Rejoignez <span className="text-primary">SkillMap</span>
                    </h1>
                    <p className="text-xl text-muted-foreground">
                        Choisissez comment vous souhaitez utiliser la plateforme.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-3 gap-8 max-w-5xl w-full">
                    {/* Client Card */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                    >
                        <Link to="/profile/client/1"> {/* Linking to profile as a demo interaction */}
                            <Card className="h-full hover:shadow-xl transition-all hover:-translate-y-2 cursor-pointer group border-2 hover:border-primary/50">
                                <CardContent className="p-8 flex flex-col items-center text-center">
                                    <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mb-6 text-primary group-hover:scale-110 transition-transform">
                                        <User className="w-10 h-10" />
                                    </div>
                                    <h2 className="text-2xl font-bold mb-4">Je cherche un Talent</h2>
                                    <p className="text-muted-foreground mb-8 flex-1">
                                        Pour les particuliers et recruteurs qui ont besoin de prestataires qualifiés rapidement.
                                    </p>
                                    <Button className="w-full group-hover:bg-primary group-hover:text-primary-foreground">
                                        Créer un compte Client
                                        <ArrowRight className="ml-2 w-4 h-4" />
                                    </Button>
                                </CardContent>
                            </Card>
                        </Link>
                    </motion.div>

                    {/* Provider Card */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                    >
                        <Link to="/devenir-prestataire">
                            <Card className="h-full hover:shadow-xl transition-all hover:-translate-y-2 cursor-pointer group border-2 hover:border-gold/50 relative overflow-hidden">
                                <div className="absolute top-0 right-0 bg-gold text-navy text-xs font-bold px-3 py-1 rounded-bl-lg">
                                    Populaire
                                </div>
                                <CardContent className="p-8 flex flex-col items-center text-center">
                                    <div className="w-20 h-20 rounded-full bg-gold/10 flex items-center justify-center mb-6 text-gold-dark group-hover:scale-110 transition-transform">
                                        <Briefcase className="w-10 h-10" />
                                    </div>
                                    <h2 className="text-2xl font-bold mb-4">Je suis un Talent</h2>
                                    <p className="text-muted-foreground mb-8 flex-1">
                                        Pour les freelances, experts et créatifs qui veulent valoriser leur expertise et trouver des missions.
                                    </p>
                                    <Button className="w-full bg-navy text-white hover:bg-navy-light">
                                        Créer mon Dossier
                                        <ArrowRight className="ml-2 w-4 h-4" />
                                    </Button>
                                </CardContent>
                            </Card>
                        </Link>
                    </motion.div>

                    {/* Business Card */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                    >
                        <Link to="/profile/business/1"> {/* Linking to profile as demo */}
                            <Card className="h-full hover:shadow-xl transition-all hover:-translate-y-2 cursor-pointer group border-2 hover:border-navy/50">
                                <CardContent className="p-8 flex flex-col items-center text-center">
                                    <div className="w-20 h-20 rounded-full bg-navy/10 flex items-center justify-center mb-6 text-navy group-hover:scale-110 transition-transform">
                                        <Building2 className="w-10 h-10" />
                                    </div>
                                    <h2 className="text-2xl font-bold mb-4">Je suis une Entreprise</h2>
                                    <p className="text-muted-foreground mb-8 flex-1">
                                        Pour les sociétés qui veulent recruter, gérer leur marque employeur et leurs équipes.
                                    </p>
                                    <Button variant="outline" className="w-full border-navy text-navy hover:bg-navy hover:text-white">
                                        Compte Entreprise
                                        <ArrowRight className="ml-2 w-4 h-4" />
                                    </Button>
                                </CardContent>
                            </Card>
                        </Link>
                    </motion.div>
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default Join;
