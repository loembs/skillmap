
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import Header from "@/components/landing/Header";
import Footer from "@/components/landing/Footer";
import { Check, X } from "lucide-react";
import { useState } from "react";
import { motion } from "framer-motion";

const Pricing = () => {
    const [isAnnual, setIsAnnual] = useState(false);

    // Pricing Data
    const plans = [
        {
            name: "Dossier Standard",
            price: "0",
            description: "Pour les talents qui débutent.",
            features: [
                "Profil consultable",
                "Réception de messages",
                "Jusqu'à 3 projets portfolio",
                "Badge 'Basic'",
            ],
            missing: ["Boost de visibilité", "Analyses avancées", "Support prioritaire"],
            cta: "Commencer gratuitement",
            popular: false,
        },
        {
            name: "Pro Elite",
            price: isAnnual ? "4.500" : "5.000",
            description: "Pour les experts qui veulent plus de clients.",
            features: [
                "Tout du Standard",
                "Visibilité x10 (Boost)",
                "Portfolio illimité",
                "Badge 'Vérifié' (après audit)",
                "Frais de service réduits (5%)",
            ],
            missing: [],
            cta: "Devenir un Pro",
            popular: true,
        },
        {
            name: "Entreprise",
            price: "Sur Devis",
            description: "Pour les sociétés recruteuses.",
            features: [
                "Accès illimité aux talents",
                "Outils de gestion d'équipe",
                "Facturation centralisée",
                "Manager dédié",
            ],
            missing: [],
            cta: "Contacter l'équipe",
            popular: false,
        },
    ];

    return (
        <div className="min-h-screen bg-background">
            <Header />

            <main className="pt-32 pb-20">
                <div className="container mx-auto px-4">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <h1 className="text-4xl font-bold mb-4">Des tarifs simples et transparents</h1>
                        <p className="text-xl text-muted-foreground mb-8">
                            Investissez dans votre carrière ou votre entreprise avec nos plans adaptés.
                        </p>

                        <div className="flex items-center justify-center gap-4">
                            <span className={`text-sm font-medium ${!isAnnual ? 'text-foreground' : 'text-muted-foreground'}`}>Mensuel</span>
                            <Switch checked={isAnnual} onCheckedChange={setIsAnnual} />
                            <span className={`text-sm font-medium ${isAnnual ? 'text-foreground' : 'text-muted-foreground'}`}>Annuel <span className="text-green-600 font-bold ml-1">-10%</span></span>
                        </div>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                        {plans.map((plan, index) => (
                            <motion.div
                                key={plan.name}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                className="h-full"
                            >
                                <Card className={`h-full flex flex-col relative ${plan.popular ? 'border-primary shadow-xl scale-105 z-10' : 'border-border'}`}>
                                    {plan.popular && (
                                        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-primary-foreground text-sm font-bold px-3 py-1 rounded-full">
                                            Recommandé
                                        </div>
                                    )}
                                    <CardHeader>
                                        <CardTitle className="text-2xl">{plan.name}</CardTitle>
                                        <CardDescription>{plan.description}</CardDescription>
                                    </CardHeader>
                                    <CardContent className="flex-1">
                                        <div className="mb-6">
                                            <span className="text-4xl font-bold">{plan.price}</span>
                                            {plan.price !== "Sur Devis" && <span className="text-muted-foreground"> FCFA/mois</span>}
                                        </div>

                                        <ul className="space-y-3">
                                            {plan.features.map((feature) => (
                                                <li key={feature} className="flex items-center gap-2 text-sm">
                                                    <Check className="w-4 h-4 text-green-500 flex-shrink-0" />
                                                    <span>{feature}</span>
                                                </li>
                                            ))}
                                            {plan.missing.map((feature) => (
                                                <li key={feature} className="flex items-center gap-2 text-sm text-muted-foreground opacity-50">
                                                    <X className="w-4 h-4 flex-shrink-0" />
                                                    <span>{feature}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </CardContent>
                                    <CardFooter>
                                        <Button
                                            className={`w-full ${plan.popular ? 'bg-primary' : ''}`}
                                            variant={plan.popular ? 'default' : 'outline'}
                                        >
                                            {plan.cta}
                                        </Button>
                                    </CardFooter>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default Pricing;
