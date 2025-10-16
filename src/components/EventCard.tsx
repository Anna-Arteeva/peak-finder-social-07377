import { useState } from "react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { 
  faMapMarkerAlt,
  faMountain,
  faTrain,
  faCar,
  faBus,
  faBicycle,
} from "@fortawesome/free-solid-svg-icons";
import EventDetails from "./EventDetails";
import { X } from "lucide-react";

export interface Event {
  id: string;
  time: string;
  daysUntil: string;
  title: string;
  image: string;
  organizer: {
    name: string;
    avatar?: string;
  };
  departure: {
    location: string;
    transport: "train" | "car" | "bus" | "none";
  };
  activity: {
    type: "Hiking" | "Cycling" | "Ski Touring" | "Bouldering" | "Social";
    difficulty: "E" | "M" | "H";
  };
  stats: {
    distance: string;
    elevation: string;
    totalHeight: string;
    descent?: string;
  };
  participants: {
    coming: number;
    available: number;
    waitlist?: number;
    avatars: string[];
  };
}

const TransportIcon = ({ transport }: { transport: Event["departure"]["transport"] }) => {
  const iconClass = "text-muted-foreground";
  switch (transport) {
    case "train": return <FontAwesomeIcon icon={faTrain} className={iconClass} />;
    case "car": return <FontAwesomeIcon icon={faCar} className={iconClass} />;
    case "bus": return <FontAwesomeIcon icon={faBus} className={iconClass} />;
    default: return null;
  }
};

const ActivityBadge = ({ activity }: { activity: Event["activity"] }) => {
  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "E": return "bg-primary/10 text-primary border-primary/20";
      case "M": return "bg-orange-500/10 text-orange-500 border-orange-500/20";
      case "H": return "bg-red-500/10 text-red-500 border-red-500/20";
      default: return "";
    }
  };

  return (
    <div className="flex items-center gap-2 flex-wrap">
      <FontAwesomeIcon 
        icon={activity.type === "Cycling" ? faBicycle : faMountain} 
        className="text-sm" 
      />
      <span className="text-sm">{activity.type}</span>
      <Badge variant="outline" className={`${getDifficultyColor(activity.difficulty)}`}>
        {activity.difficulty}
      </Badge>
    </div>
  );
};

export const EventCard = ({ event }: { event: Event }) => {
  const [isOpen, setIsOpen] = useState(false);

  // Transform event data to match EventDetails expected format
  const transformedEvent = {
    date: event.daysUntil,
    time: event.time,
    title: event.title,
    activity: event.activity.type,
    difficulty: event.activity.difficulty === "E" ? "Easy" : event.activity.difficulty === "M" ? "Moderate" : "Hard",
    departureLocation: event.departure.location,
    transport: event.departure.transport.charAt(0).toUpperCase() + event.departure.transport.slice(1),
    description: "Join us for this exciting outdoor adventure! More details will be shared as the event approaches.",
    meetingLocation: `${event.departure.location} Main Station`,
    meetingTime: event.time,
    transportDetails: `By ${event.departure.transport}`,
    ticketPrice: "To be confirmed",
    equipment: {
      required: ["Appropriate footwear", "Water and snacks", "Weather-appropriate clothing"],
      optional: ["Trekking poles", "Camera", "Sun protection"],
    },
    routeDetails: {
      distance: event.stats.distance,
      ascent: event.stats.elevation,
      descent: event.stats.descent || event.stats.elevation,
      highestPoint: event.stats.totalHeight,
      duration: "To be confirmed",
      rating: "To be confirmed",
    },
    organizer: {
      name: event.organizer.name,
      badge: "Community Member",
      avatar: event.organizer.avatar || "/placeholder.svg",
    },
    participants: {
      current: event.participants.coming,
      max: event.participants.available,
      avatars: Array(Math.min(event.participants.coming, 7)).fill("/placeholder.svg"),
    },
    gallery: [
      event.image,
      event.image,
      event.image,
      event.image,
      event.image,
      event.image,
      event.image,
    ],
    comments: [],
  };

  return (
    <>
      <Card 
        className="p-4 hover:shadow-md transition-shadow cursor-pointer"
        onClick={() => setIsOpen(true)}
      >
        {/* Mobile/Tablet Layout */}
        <div className="lg:hidden space-y-4">
        <div className="flex gap-3">
          <div className="flex flex-col items-center min-w-[60px]">
            <span className="text-2xl font-semibold">{event.time}</span>
            <span className="text-xs text-muted-foreground">{event.daysUntil}</span>
          </div>
          <img 
            src={event.image} 
            alt={event.title}
            className="w-24 h-24 object-cover rounded-md flex-shrink-0"
          />
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-base mb-2 line-clamp-2">{event.title}</h3>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Avatar className="h-6 w-6">
                <AvatarFallback className="text-xs">{event.organizer.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <span className="text-xs">by {event.organizer.name}</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          <div>
            <div className="text-xs text-muted-foreground mb-1">Departing from</div>
            <div className="flex items-center gap-2">
              <FontAwesomeIcon icon={faMapMarkerAlt} className="text-muted-foreground text-xs" />
              <span className="font-medium text-sm">{event.departure.location}</span>
            </div>
            <div className="flex items-center gap-2 mt-1">
              <TransportIcon transport={event.departure.transport} />
              <span className="text-xs text-muted-foreground">
                by {event.departure.transport === "none" ? "No transport" : event.departure.transport}
              </span>
            </div>
          </div>

          <div>
            <div className="text-xs text-muted-foreground mb-1">Activity</div>
            <ActivityBadge activity={event.activity} />
            <div className="text-xs text-muted-foreground mt-2">
              {event.stats.distance} • {event.stats.elevation}m • {event.stats.totalHeight}m
            </div>
          </div>
        </div>

        <div>
          <div className="text-xs text-muted-foreground mb-2">Participants</div>
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div className="flex items-center gap-2">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <Avatar key={i} className="h-8 w-8 border-2 border-background">
                    <AvatarFallback className="text-xs">U{i}</AvatarFallback>
                  </Avatar>
                ))}
              </div>
              <span className="text-sm">
                {event.participants.coming} coming / 
                <span className="text-primary"> {event.participants.available} available</span>
              </span>
            </div>
            {event.participants.waitlist && (
              <div className="text-xs text-muted-foreground">
                {event.participants.waitlist} in waitlist
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Desktop Layout */}
      <div className="hidden lg:flex gap-4">
        <div className="flex flex-col items-center min-w-[60px]">
          <span className="text-2xl font-semibold">{event.time}</span>
          <span className="text-xs text-muted-foreground whitespace-nowrap">{event.daysUntil}</span>
        </div>

        <img 
          src={event.image} 
          alt={event.title}
          className="w-24 h-24 object-cover rounded-md flex-shrink-0"
        />

        <div className="flex-1 min-w-0 max-w-[250px]">
          <h3 className="font-semibold text-lg mb-1 line-clamp-2">{event.title}</h3>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Avatar className="h-6 w-6">
              <AvatarFallback className="text-xs">{event.organizer.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <span className="text-xs">by {event.organizer.name}</span>
          </div>
        </div>

        <div className="flex flex-col gap-1 min-w-[180px]">
          <div className="text-xs text-muted-foreground mb-1">Departing from</div>
          <div className="flex items-center gap-2">
            <FontAwesomeIcon icon={faMapMarkerAlt} className="text-muted-foreground text-xs" />
            <span className="font-medium text-sm">{event.departure.location}</span>
          </div>
          <div className="flex items-center gap-2 mt-1">
            <TransportIcon transport={event.departure.transport} />
            <span className="text-xs text-muted-foreground">
              by {event.departure.transport === "none" ? "No transport" : event.departure.transport}
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-1 min-w-[160px]">
          <div className="text-xs text-muted-foreground mb-1">Activity</div>
          <ActivityBadge activity={event.activity} />
          <div className="text-xs text-muted-foreground mt-1">
            {event.stats.distance} • {event.stats.elevation}m • {event.stats.totalHeight}m
            {event.stats.descent && ` • ${event.stats.descent}m`}
          </div>
        </div>

        <div className="flex flex-col gap-1 min-w-[160px]">
          <div className="text-xs text-muted-foreground mb-1">Participants</div>
          <div className="flex items-center gap-2 mb-1">
            <div className="flex -space-x-2">
              {[1, 2, 3, 4].map((i) => (
                <Avatar key={i} className="h-8 w-8 border-2 border-background">
                  <AvatarFallback className="text-xs">U{i}</AvatarFallback>
                </Avatar>
              ))}
            </div>
          </div>
          <div className="text-sm">
            {event.participants.coming} coming / 
            <span className="text-primary"> {event.participants.available} available</span>
          </div>
          {event.participants.waitlist && (
            <div className="text-xs text-muted-foreground">
              {event.participants.waitlist} in waitlist
            </div>
          )}
        </div>
      </div>
      </Card>

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="max-w-full w-screen h-screen p-0 gap-0">
          <button
            onClick={() => setIsOpen(false)}
            className="absolute right-6 top-6 z-50 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 bg-background p-2 shadow-md"
          >
            <X className="h-6 w-6" />
            <span className="sr-only">Close</span>
          </button>
          <EventDetails event={transformedEvent} />
        </DialogContent>
      </Dialog>
    </>
  );
};
