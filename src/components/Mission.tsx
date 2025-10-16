import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import missionImg from "@/assets/mission-community.jpg";

const Mission = () => {
  const { t } = useTranslation();
  
  return (
    <section className="w-full py-16 md:py-20">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1">
            <img 
              src={missionImg} 
              alt="Hiker exploring scenic trail" 
              className="w-full h-[400px] md:h-[500px] object-cover rounded-2xl shadow-lg"
            />
          </div>
          
          <div className="space-y-6 order-1 md:order-2">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              {t('mission.title')}
            </h2>
            <p className="text-lg text-muted-foreground">
              {t('mission.description')}
            </p>
            <Button variant="link" className="text-primary p-0 h-auto font-semibold">
              {t('mission.learnMore')}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Mission;
