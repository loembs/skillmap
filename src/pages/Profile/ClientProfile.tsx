
import { ProfileHeader } from "@/components/profile/ProfileHeader";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Bell, Heart, History, MessageSquare } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const ClientProfile = () => {
    // Mock Data
    const clientData = {
        name: "Sophie Ndiaye",
        location: "Dakar, Mermoz",
        avatarUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80",
        stats: {
            activeRequests: 2,
            messages: 5,
            favorites: 12
        }
    };

    return (
        <div className="min-h-screen bg-background pb-20">
            <div className="container mx-auto px-4 pt-6">
                <ProfileHeader
                    type="client"
                    name={clientData.name}
                    location={clientData.location}
                    avatarUrl={clientData.avatarUrl}
                />

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 -mt-16 mb-10 relative z-10">
                    <Card className="bg-card/95 border shadow-sm">
                        <CardContent className="p-6 flex items-center gap-4">
                            <div className="p-3 bg-primary/10 rounded-full text-primary">
                                <History className="w-6 h-6" />
                            </div>
                            <div>
                                <h3 className="font-bold text-2xl">{clientData.stats.activeRequests}</h3>
                                <p className="text-sm text-muted-foreground">Demandes en cours</p>
                            </div>
                        </CardContent>
                    </Card>
                    <Card className="bg-card/95 border shadow-sm">
                        <CardContent className="p-6 flex items-center gap-4">
                            <div className="p-3 bg-gold/10 rounded-full text-gold-dark">
                                <MessageSquare className="w-6 h-6" />
                            </div>
                            <div>
                                <h3 className="font-bold text-2xl">{clientData.stats.messages}</h3>
                                <p className="text-sm text-muted-foreground">Nouveaux messages</p>
                            </div>
                        </CardContent>
                    </Card>
                    <Card className="bg-card/95 border shadow-sm">
                        <CardContent className="p-6 flex items-center gap-4">
                            <div className="p-3 bg-destructive/10 rounded-full text-destructive">
                                <Heart className="w-6 h-6" />
                            </div>
                            <div>
                                <h3 className="font-bold text-2xl">{clientData.stats.favorites}</h3>
                                <p className="text-sm text-muted-foreground">Talents favoris</p>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                <div className="space-y-6">
                    <div className="flex justify-between items-center">
                        <h2 className="text-2xl font-bold">Mon Tableau de Bord</h2>
                        <Button variant="outline" size="sm" className="gap-2">
                            <Bell className="w-4 h-4" />
                            Notifications
                        </Button>
                    </div>

                    <Tabs defaultValue="requests" className="w-full">
                        <TabsList className="w-full justify-start gap-8 bg-transparent border-b rounded-none h-auto p-0 mb-6">
                            <TabsTrigger
                                value="requests"
                                className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none pb-2 text-base px-0"
                            >
                                Mes Demandes
                            </TabsTrigger>
                            <TabsTrigger
                                value="favorites"
                                className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none pb-2 text-base px-0"
                            >
                                Favoris
                            </TabsTrigger>
                            <TabsTrigger
                                value="history"
                                className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none pb-2 text-base px-0"
                            >
                                Historique
                            </TabsTrigger>
                        </TabsList>

                        <TabsContent value="requests" className="space-y-4">
                            <Card>
                                <CardContent className="p-6">
                                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
                                        <div>
                                            <h3 className="font-bold text-lg">Recherche: Photographe Mariage</h3>
                                            <p className="text-sm text-muted-foreground mt-1">Posté le 12 Fév. • Dakar</p>
                                        </div>
                                        <Badge className="bg-green-100 text-green-700 hover:bg-green-200 border-none">En cours</Badge>
                                    </div>

                                    <div className="flex items-center gap-4 pt-4 border-t">
                                        <div className="flex -space-x-2">
                                            {[1, 2, 3].map((i) => (
                                                <div key={i} className="w-8 h-8 rounded-full bg-secondary border-2 border-background flex items-center justify-center text-xs font-bold">
                                                    {i}
                                                </div>
                                            ))}
                                        </div>
                                        <span className="text-sm text-muted-foreground">3 propositions reçues</span>
                                        <Button size="sm" className="ml-auto" variant="secondary">
                                            Voir les offres
                                        </Button>
                                    </div>
                                </CardContent>
                            </Card>
                        </TabsContent>

                        <TabsContent value="favorites">
                            <Card className="border-dashed">
                                <CardContent className="p-10 text-center text-muted-foreground">
                                    <Heart className="w-10 h-10 mx-auto mb-4 opacity-20" />
                                    <p>Vos favoris s'afficheront ici.</p>
                                </CardContent>
                            </Card>
                        </TabsContent>

                        <TabsContent value="history">
                            <Card className="border-dashed">
                                <CardContent className="p-10 text-center text-muted-foreground">
                                    <History className="w-10 h-10 mx-auto mb-4 opacity-20" />
                                    <p>Votre historique de collaboration est vide pour le moment.</p>
                                </CardContent>
                            </Card>
                        </TabsContent>
                    </Tabs>
                </div>
            </div>
        </div>
    );
};

export default ClientProfile;
