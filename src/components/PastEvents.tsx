import { useTranslation } from "react-i18next";
import { Card, CardContent } from "@/components/ui/card";
import { Calendar, MapPin } from "lucide-react";
import hikingImg from "@/assets/activity-hiking.jpg";
import climbingImg from "@/assets/activity-climbing.jpg";
import cyclingImg from "@/assets/activity-cycling.jpg";

const PastEvents = () => {
  const { t } = useTranslation();
  
  const events = [
    { 
      title: "Alpine Summit Trek", 
      location: "Swiss Alps", 
      date: "Mar 15, 2025",
      image: hikingImg 
    },
    { 
      title: "Rock Climbing Weekend", 
      location: "Dolomites, Italy", 
      date: "Feb 28, 2025",
      image: climbingImg 
    },
    { 
      title: "Mountain Bike Adventure", 
      location: "Bavaria, Germany", 
      date: "Mar 8, 2025",
      image: cyclingImg 
    },
  ];
  
  return (
    <section className="w-full py-16 md:py-20 bg-background">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-10">
          {t('pastEvents.title')}
        </h2>
        
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map((event) => (
            <Card key={event.title} className="overflow-hidden hover-lift cursor-pointer group">
              <div className="relative h-[200px]">
                <img 
                  src={event.image} 
                  alt={event.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
              </div>
              <CardContent className="p-5">
                <h3 className="font-bold text-xl mb-3">{event.title}</h3>
                <div className="space-y-2 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4" />
                    <span>{event.location}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    <span>{event.date}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PastEvents;
