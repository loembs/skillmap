
import { Card, CardContent } from "@/components/ui/card";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Badge } from "@/components/ui/badge";
import { ExternalLink } from "lucide-react";

interface Project {
    id: string;
    title: string;
    category: string;
    imageUrl: string;
    link?: string;
}

export const PortfolioGrid = ({ projects }: { projects: Project[] }) => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
                <div key={project.id} className="group relative overflow-hidden rounded-xl bg-card border shadow-sm hover:shadow-lg transition-all duration-300">
                    <AspectRatio ratio={16 / 9} className="bg-muted">
                        <img
                            src={project.imageUrl}
                            alt={project.title}
                            className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-500"
                        />
                    </AspectRatio>

                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 text-white">
                        <Badge className="w-fit mb-2 bg-white/20 hover:bg-white/30 text-white border-none backdrop-blur-sm">
                            {project.category}
                        </Badge>
                        <h3 className="text-lg font-bold truncate">{project.title}</h3>
                        {project.link && (
                            <a href={project.link} target="_blank" rel="noopener noreferrer" className="mt-2 flex items-center text-sm hover:underline text-gold-light">
                                Voir le projet <ExternalLink className="ml-1 w-3 h-3" />
                            </a>
                        )}
                    </div>
                </div>
            ))}
        </div>
    );
};
