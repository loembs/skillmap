
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Star } from "lucide-react";

interface Review {
    id: string;
    author: string;
    avatar?: string;
    rating: number;
    date: string;
    content: string;
    role?: string;
}

export const ReviewList = ({ reviews }: { reviews: Review[] }) => {
    return (
        <div className="space-y-6">
            {reviews.map((review) => (
                <div key={review.id} className="flex gap-4 p-4 border rounded-lg bg-card/50 hover:bg-card transition-colors">
                    <Avatar className="w-10 h-10 border shadow-sm">
                        <AvatarImage src={review.avatar} />
                        <AvatarFallback>{review.author.charAt(0)}</AvatarFallback>
                    </Avatar>

                    <div className="flex-1 space-y-1">
                        <div className="flex justify-between items-start">
                            <div>
                                <h4 className="font-semibold text-sm text-foreground">{review.author}</h4>
                                <p className="text-xs text-muted-foreground">{review.role || "Client"}</p>
                            </div>
                            <span className="text-xs text-muted-foreground">{review.date}</span>
                        </div>

                        <div className="flex items-center gap-1 mb-1">
                            {Array.from({ length: 5 }).map((_, i) => (
                                <Star
                                    key={i}
                                    className={`w-3 h-3 ${i < review.rating ? "fill-gold text-gold" : "text-muted-foreground/30"}`}
                                />
                            ))}
                        </div>

                        <p className="text-sm text-muted-foreground leading-relaxed">
                            "{review.content}"
                        </p>
                    </div>
                </div>
            ))}
        </div>
    );
};
