
import { ProfileHeader } from "@/components/profile/ProfileHeader";
import { StatsCards } from "@/components/profile/StatsCards";
import { PortfolioGrid } from "@/components/profile/PortfolioGrid";
import { ReviewList } from "@/components/profile/ReviewList";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { CheckCircle2, Clock, MapPin, Share2, ShieldCheck, Trophy } from "lucide-react";

const ProviderProfile = () => {
    // Mock data - In a real app, this would come from an API based on the ID
    const providerData = {
        name: "Amadou Diallo",
        tagline: "Directeur Artistique & Motion Designer Senior",
        location: "Dakar, Sénégal",
        avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
        coverUrl: "https://images.unsplash.com/photo-1558655146-d09347e0c766?w=1200&q=80",
        badges: ["Expert", "Vérifié", "Top 1%"],
        rating: 4.9,
        reviewsCount: 124,
        available: true,
        bio: "Passionné par la création visuelle depuis 10 ans. J'aide les marques africaines et internationales à raconter leur histoire à travers des designs percutants et des animations fluides. Spécialisé en rebranding et motion design.",
        skills: ["Motion Design", "Branding", "UI/UX", "After Effects", "Figma", "Illustration"],
        stats: [
            { label: "Missions", value: "150+", icon: CheckCircle2, subtext: "100% de réussite" },
            { label: "Années d'exp.", value: "8", icon: Clock },
            { label: "Récompenses", value: "12", icon: Trophy, subtext: "Locales & Internationales" },
            { label: "Fiabilité", value: "100%", icon: ShieldCheck, subtext: "Délais respectés" },
        ],
        portfolio: [
            { id: "1", title: "Refonte Identité Orange", category: "Branding", imageUrl: "https://images.unsplash.com/photo-1626785774573-4b799314346d?w=800&q=80" },
            { id: "2", title: "Campagne Nike Dakar", category: "Motion", imageUrl: "https://images.unsplash.com/photo-1552346154-21d32810aba3?w=800&q=80" },
            { id: "3", title: "App Sama Banking", category: "UI/UX", imageUrl: "https://images.unsplash.com/photo-1616469829581-73993eb86b02?w=800&q=80" },
        ],
        reviews: [
            { id: "1", author: "Sarah K.", role: "CEO, TechAfrik", date: "Il y a 2 jours", rating: 5, content: "Amadou est exceptionnel. Il a compris notre vision immédiatement et a livré bien avant la deadline. Un vrai pro." },
            { id: "2", author: "Jean-Marc D.", role: "Directeur Market, Orange", date: "Il y a 1 semaine", rating: 5, content: "Toujours un plaisir de travailler avec lui. Créatif, réactif et fiable." },
        ]
    };

    return (
        <div className="min-h-screen bg-background pb-20">
            <div className="container mx-auto px-4 pt-6">
                <ProfileHeader
                    type="provider"
                    name={providerData.name}
                    tagline={providerData.tagline}
                    location={providerData.location}
                    avatarUrl={providerData.avatarUrl}
                    coverUrl={providerData.coverUrl}
                    badges={providerData.badges}
                    rating={providerData.rating}
                    reviewsCount={providerData.reviewsCount}
                    available={providerData.available}
                />

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Main Content (Left/Center) */}
                    <div className="lg:col-span-2 space-y-10">
                        {/* Bio */}
                        <section>
                            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                                À propos
                                <div className="h-1 flex-1 bg-border ml-4 rounded-full" />
                            </h2>
                            <p className="text-muted-foreground leading-relaxed text-lg">
                                {providerData.bio}
                            </p>
                        </section>

                        {/* Stats */}
                        <StatsCards stats={providerData.stats} />

                        {/* Portfolio */}
                        <section>
                            <div className="flex justify-between items-center mb-6">
                                <h2 className="text-xl font-bold">Portfolio Sélectionné</h2>
                                <Button variant="link" className="text-primary p-0">Voir tout</Button>
                            </div>
                            <PortfolioGrid projects={providerData.portfolio} />
                        </section>

                        {/* Reviews */}
                        <section>
                            <h2 className="text-xl font-bold mb-6">Avis Clients ({providerData.reviewsCount})</h2>
                            <ReviewList reviews={providerData.reviews} />
                        </section>
                    </div>

                    {/* Sidebar (Right) */}
                    <div className="space-y-6">
                        {/* Quick Actions Card (Sticky on Desktop) */}
                        <div className="lg:sticky lg:top-24 space-y-6">
                            <Card>
                                <CardHeader>
                                    <CardTitle className="text-lg">Compétences</CardTitle>
                                </CardHeader>
                                <CardContent className="flex flex-wrap gap-2">
                                    {providerData.skills.map(skill => (
                                        <Badge key={skill} variant="secondary" className="px-3 py-1 bg-accent/10 hover:bg-accent/20 transition-colors cursor-default">
                                            {skill}
                                        </Badge>
                                    ))}
                                </CardContent>
                            </Card>

                            <Card className="bg-navy text-white border-none">
                                <CardContent className="p-6 space-y-4">
                                    <div className="flex items-center justify-between">
                                        <span className="font-medium opacity-90">Tarif journalier</span>
                                        <span className="text-xl font-bold">250.000 FCFA</span>
                                    </div>
                                    <Separator className="bg-white/10" />
                                    <div className="space-y-2 text-sm opacity-80">
                                        <div className="flex items-center gap-2">
                                            <Clock className="w-4 h-4" />
                                            <span>Réponse sous 2h</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <MapPin className="w-4 h-4" />
                                            <span>Disponible sur place</span>
                                        </div>
                                    </div>
                                    <Button className="w-full bg-gold hover:bg-gold-light text-navy font-bold mt-2">
                                        Demander un devis
                                    </Button>
                                </CardContent>
                            </Card>

                            <Button variant="outline" className="w-full gap-2">
                                <Share2 className="w-4 h-4" />
                                Partager ce profil
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProviderProfile;
