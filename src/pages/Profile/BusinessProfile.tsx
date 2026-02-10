
import { ProfileHeader } from "@/components/profile/ProfileHeader";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Briefcase, Building, Globe, MapPin, Users } from "lucide-react";

const BusinessProfile = () => {
    const businessData = {
        name: "TechAfrik Innovations",
        tagline: "Leader de la transformation digitale en Afrique de l'Ouest",
        location: "Dakar, Plateau",
        avatarUrl: "https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=400&q=80",
        coverUrl: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&q=80",
        badges: ["Grand Compte", "Vérifié"],
        available: true,
        description: "TechAfrik accompagne les entreprises dans leur transition numérique depuis 2015. Nous recrutons régulièrement les meilleurs talents pour des projets ambitieux dans la Fintech et l'AgriTech.",
        website: "www.techafrik.sn",
        size: "50-200 employés",
        founded: "2015",
        openRoles: [
            { id: 1, title: "Senior React Developer", type: "Freelance", duration: "6 mois", budget: "1.5M - 2M FCFA / mois" },
            { id: 2, title: "UX Designer Expert", type: "Projet", duration: "3 mois", budget: "800k FCFA (Forfait)" },
            { id: 3, title: "DevOps Engineer", type: "CDI", duration: "Permanent", budget: "Compétitif" },
        ]
    };

    return (
        <div className="min-h-screen bg-background pb-20">
            <div className="container mx-auto px-4 pt-6">
                <ProfileHeader
                    type="business"
                    name={businessData.name}
                    tagline={businessData.tagline}
                    location={businessData.location}
                    avatarUrl={businessData.avatarUrl}
                    coverUrl={businessData.coverUrl}
                    badges={businessData.badges}
                    available={businessData.available}
                />

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Sidebar (Left on business profile for variation) */}
                    <div className="space-y-6">
                        <Card>
                            <CardHeader>
                                <CardTitle className="text-lg">Informations</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="flex items-center gap-3 text-muted-foreground">
                                    <Globe className="w-5 h-5 text-primary" />
                                    <a href={`https://${businessData.website}`} className="hover:underline text-foreground">{businessData.website}</a>
                                </div>
                                <div className="flex items-center gap-3 text-muted-foreground">
                                    <Users className="w-5 h-5 text-primary" />
                                    <span className="text-foreground">{businessData.size}</span>
                                </div>
                                <div className="flex items-center gap-3 text-muted-foreground">
                                    <Building className="w-5 h-5 text-primary" />
                                    <span className="text-foreground">Fondé en {businessData.founded}</span>
                                </div>
                                <div className="flex items-center gap-3 text-muted-foreground">
                                    <MapPin className="w-5 h-5 text-primary" />
                                    <span className="text-foreground">{businessData.location}</span>
                                </div>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Main Content */}
                    <div className="lg:col-span-2 space-y-8">
                        <section>
                            <h2 className="text-2xl font-bold mb-4">À propos de l'entreprise</h2>
                            <p className="text-muted-foreground leading-relaxed">
                                {businessData.description}
                            </p>
                        </section>

                        <Separator />

                        <section>
                            <div className="flex justify-between items-center mb-6">
                                <h2 className="text-2xl font-bold flex items-center gap-2">
                                    <Briefcase className="w-6 h-6 text-primary" />
                                    Missions Ouvertes
                                </h2>
                                <Button variant="outline">Voir tout</Button>
                            </div>

                            <div className="space-y-4">
                                {businessData.openRoles.map((role) => (
                                    <Card key={role.id} className="hover:shadow-md transition-shadow cursor-pointer border-l-4 border-l-primary">
                                        <CardContent className="p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                                            <div>
                                                <h3 className="font-bold text-lg text-foreground">{role.title}</h3>
                                                <div className="flex gap-2 mt-2">
                                                    <Badge variant="secondary">{role.type}</Badge>
                                                    <Badge variant="outline">{role.duration}</Badge>
                                                </div>
                                            </div>
                                            <div className="text-right">
                                                <div className="font-bold text-primary">{role.budget}</div>
                                                <Button size="sm" className="mt-2 bg-navy text-white hover:bg-navy-light">Postuler</Button>
                                            </div>
                                        </CardContent>
                                    </Card>
                                ))}
                            </div>
                        </section>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BusinessProfile;
