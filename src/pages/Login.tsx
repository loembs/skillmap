
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Header from "@/components/landing/Header";
import Footer from "@/components/landing/Footer";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Lock, Mail } from "lucide-react";

const Login = () => {
    const navigate = useNavigate();

    const handleDemoLogin = (role: string) => {
        // In a real app, this would handle actual authentication
        // Here we just redirect to the appropriate profile for demonstration
        if (role === 'provider') navigate('/profile/provider/1');
        if (role === 'business') navigate('/profile/business/1');
        if (role === 'client') navigate('/profile/client/1');
    };

    return (
        <div className="min-h-screen bg-background flex flex-col">
            <Header />

            <main className="flex-1 flex items-center justify-center p-4 py-20">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="w-full max-w-md"
                >
                    <Card className="border-none shadow-2xl">
                        <CardHeader className="space-y-1 text-center">
                            <CardTitle className="text-3xl font-bold">Connexion</CardTitle>
                            <CardDescription>
                                Entrez vos identifiants pour accéder à votre espace
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="email">Email</Label>
                                <div className="relative">
                                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                    <Input id="email" type="email" placeholder="exemple@email.com" className="pl-10" />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <div className="flex items-center justify-between">
                                    <Label htmlFor="password">Mot de passe</Label>
                                    <Link to="#" className="text-xs text-primary hover:underline">Mot de passe oublié ?</Link>
                                </div>
                                <div className="relative">
                                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                    <Input id="password" type="password" placeholder="••••••••" className="pl-10" />
                                </div>
                            </div>
                            <Button className="w-full bg-primary" onClick={() => handleDemoLogin('client')}>
                                Se connecter
                            </Button>

                            <div className="relative my-4">
                                <div className="absolute inset-0 flex items-center">
                                    <span className="w-full border-t" />
                                </div>
                                <div className="relative flex justify-center text-xs uppercase">
                                    <span className="bg-card px-2 text-muted-foreground">Ou accès rapide (Démo)</span>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 gap-2">
                                <Button variant="outline" className="w-full border-gold/50 text-gold-dark hover:bg-gold/10" onClick={() => handleDemoLogin('provider')}>
                                    Accès Talent (Prestataire)
                                </Button>
                                <Button variant="outline" className="w-full border-navy/50 text-navy hover:bg-navy/10" onClick={() => handleDemoLogin('business')}>
                                    Accès Entreprise
                                </Button>
                            </div>

                        </CardContent>
                        <CardFooter className="flex flex-col space-y-2 text-center text-sm text-muted-foreground">
                            <div>
                                Pas encore de compte ?{" "}
                                <Link to="/rejoindre" className="text-primary hover:underline font-medium">
                                    S'inscrire
                                </Link>
                            </div>
                        </CardFooter>
                    </Card>
                </motion.div>
            </main>

            <Footer />
        </div>
    );
};

export default Login;
