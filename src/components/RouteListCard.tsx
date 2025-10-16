import { Clock, TrendingUp, Star, Users, Navigation as NavigationIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import { Route, getDifficultyColor } from "@/data/routes";

interface RouteListCardProps {
  route: Route;
  onClick?: () => void;
  isSelected?: boolean;
}

export function RouteListCard({ route, onClick, isSelected }: RouteListCardProps) {
  return (
    <Card 
      className={`overflow-hidden hover:shadow-md transition-all border-border cursor-pointer ${
        isSelected ? "ring-2 ring-primary" : ""
      }`}
      onClick={onClick}
    >
      <CardContent className="p-0">
        <div className="aspect-[4/3] relative">
          <img src={route.image} alt={route.title} className="w-full h-full object-cover" />
        </div>
        <div className="p-4">
          <h3 className="font-semibold text-lg mb-2 line-clamp-2 text-foreground">{route.title}</h3>
          <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-3">
            <div className="flex items-center">
              <Clock className="h-4 w-4 mr-1" />
              {route.duration}
            </div>
            <div className="flex items-center">
              <NavigationIcon className="h-4 w-4 mr-1" />
              {route.distance}
            </div>
            <div className="flex items-center">
              <TrendingUp className="h-4 w-4 mr-1" />
              {route.elevation}
            </div>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="flex items-center">
                <Star className="h-4 w-4 text-yellow-400 mr-1" />
                <span className="text-sm font-medium text-foreground">{route.rating}</span>
                <span className="text-sm text-muted-foreground ml-1">({route.reviews})</span>
              </div>
              <Badge variant="outline" className={getDifficultyColor(route.difficulty)}>{route.difficulty}</Badge>
            </div>
            <div className="flex items-center text-sm text-muted-foreground">
              <Users className="h-4 w-4 mr-1" />
              {route.completions}
            </div>
          </div>
          <div className="flex items-center justify-between mt-3">
            <div className="flex items-center space-x-2">
              <Avatar className="h-6 w-6">
                <AvatarImage src={route.author.avatar} alt={route.author.name} />
                <AvatarFallback>{route.author.name[0]}</AvatarFallback>
              </Avatar>
              <span className="text-sm text-muted-foreground">By {route.author.name}</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
