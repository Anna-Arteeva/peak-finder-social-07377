import { useTranslation } from "react-i18next";
import { Card } from "@/components/ui/card";
import { useAutoAnimate } from "@formkit/auto-animate/react";
import hikingImg from "@/assets/activity-hiking.jpg";
import climbingImg from "@/assets/activity-climbing.jpg";
import cyclingImg from "@/assets/activity-cycling.jpg";
import waterImg from "@/assets/activity-water.jpg";
import allImg from "@/assets/activity-all.jpg";

const ActivityTags = () => {
  const { t } = useTranslation();
  const [parent] = useAutoAnimate();
  
  const activities = [
    { nameKey: "activities.hiking", image: hikingImg },
    { nameKey: "activities.climbing", image: climbingImg },
    { nameKey: "activities.cycling", image: cyclingImg },
    { nameKey: "activities.waterSports", image: waterImg },
    { nameKey: "activities.allActivities", image: allImg },
  ];
  
  return (
    <section className="w-full py-12 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div ref={parent} className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
          {activities.map((activity) => (
            <Card 
              key={activity.nameKey}
              className="flex-shrink-0 w-[200px] overflow-hidden hover-lift cursor-pointer group"
            >
              <div className="relative h-[140px]">
                <img 
                  src={activity.image} 
                  alt={t(activity.nameKey)}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <h3 className="absolute bottom-3 left-3 text-white font-semibold text-lg">
                  {t(activity.nameKey)}
                </h3>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ActivityTags;
