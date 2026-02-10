
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { CheckCircle, MapPin, Star, Building2, User } from "lucide-react";

interface ProfileHeaderProps {
    type: "provider" | "business" | "client";
    name: string;
    tagline?: string;
    location: string;
    avatarUrl?: string;
    coverUrl?: string;
    badges?: string[];
    rating?: number;
    reviewsCount?: number;
    available?: boolean;
}

export const ProfileHeader = ({
    type,
    name,
    tagline,
    location,
    avatarUrl,
    coverUrl,
    badges,
    rating,
    reviewsCount,
    available,
}: ProfileHeaderProps) => {
    return (
        <div className="relative mb-20">
            {/* Cover Image */}
            <div className="h-48 md:h-64 w-full rounded-xl overflow-hidden relative">
                <img
                    src={coverUrl || "https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=1200&q=80"}
                    alt="Cover"
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            </div>

            {/* Profile Info Card - Overlapping */}
            <div className="absolute -bottom-16 left-4 right-4 md:left-8 md:right-8">
                <Card className="p-6 bg-card/95 backdrop-blur shadow-lg border-white/10 flex flex-col md:flex-row items-start md:items-end gap-6">

                    {/* Avatar */}
                    <div className="relative -mt-12 md:-mt-16">
                        <Avatar className="w-24 h-24 md:w-32 md:h-32 border-4 border-card shadow-xl">
                            <AvatarImage src={avatarUrl} alt={name} />
                            <AvatarFallback className="text-2xl font-bold bg-primary/10 text-primary">
                                {name.charAt(0)}
                            </AvatarFallback>
                        </Avatar>
                        {available && (
                            <span className="absolute bottom-2 right-2 w-5 h-5 bg-green-500 border-4 border-card rounded-full animate-pulse" />
                        )}
                    </div>

                    {/* Details */}
                    <div className="flex-1 space-y-2">
                        <div className="flex flex-col md:flex-row md:items-center gap-2">
                            <h1 className="text-2xl md:text-3xl font-bold text-foreground">{name}</h1>
                            {badges?.map((badge) => (
                                <Badge key={badge} variant="secondary" className="w-fit bg-gold/10 text-gold-dark border-gold/20">
                                    {badge}
                                </Badge>
                            ))}
                        </div>

                        {tagline && <p className="text-muted-foreground text-lg">{tagline}</p>}

                        <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                            <div className="flex items-center gap-1">
                                <MapPin className="w-4 h-4" />
                                {location}
                            </div>
                            {type === "provider" && rating && (
                                <div className="flex items-center gap-1 text-gold">
                                    <Star className="w-4 h-4 fill-current" />
                                    <span className="font-semibold">{rating}</span>
                                    <span className="text-muted-foreground">({reviewsCount} avis)</span>
                                </div>
                            )}
                            <div className="flex items-center gap-1">
                                {type === "business" ? <Building2 className="w-4 h-4" /> : <User className="w-4 h-4" />}
                                <span className="capitalize">{type === "client" ? "Membre" : type}</span>
                            </div>
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-3 w-full md:w-auto mt-4 md:mt-0">
                        {type === "provider" ? (
                            <>
                                <Button className="flex-1 md:flex-none bg-navy hover:bg-navy-light text-white">Contacter</Button>
                                <Button variant="outline" className="flex-1 md:flex-none border-navy text-navy hover:bg-navy/5">
                                    Engager
                                </Button>
                            </>
                        ) : (
                            <Button className="flex-1 md:flex-none bg-primary text-primary-foreground">
                                Message
                            </Button>
                        )}
                    </div>
                </Card>
            </div>
        </div>
    );
};
