
import { Card, CardContent } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";

interface StatCardProps {
    label: string;
    value: string | number;
    icon: LucideIcon;
    subtext?: string;
    trend?: "up" | "down" | "neutral";
}

export const StatsCards = ({ stats }: { stats: StatCardProps[] }) => {
    return (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {stats.map((stat, index) => (
                <Card key={index} className="border-none shadow-sm hover:shadow-md transition-shadow bg-accent/5">
                    <CardContent className="p-6 flex flex-col items-center text-center space-y-2">
                        <div className="p-3 rounded-full bg-background shadow-sm text-primary">
                            <stat.icon className="w-6 h-6" />
                        </div>
                        <div className="text-2xl font-bold text-foreground">{stat.value}</div>
                        <div className="text-sm font-medium text-muted-foreground">{stat.label}</div>
                        {stat.subtext && (
                            <div className="text-xs text-muted-foreground/80">{stat.subtext}</div>
                        )}
                    </CardContent>
                </Card>
            ))}
        </div>
    );
};
