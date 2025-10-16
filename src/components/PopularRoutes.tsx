import { useTranslation } from "react-i18next";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import bavariaImg from "@/assets/route-bavaria.jpg";
import dolomitesImg from "@/assets/route-dolomites.jpg";
import swissImg from "@/assets/route-swiss.jpg";
import lakeDistrictImg from "@/assets/route-lake-district.jpg";
import pyreneesImg from "@/assets/route-pyrenees.jpg";
import tyrolImg from "@/assets/route-tyrol.jpg";

const PopularRoutes = () => {
  const { t } = useTranslation();
  
  const routes = [
    { nameKey: "popularRoutes.bavaria", count: 823, image: bavariaImg },
    { nameKey: "popularRoutes.dolomites", count: 342, image: dolomitesImg },
    { nameKey: "popularRoutes.swissAlps", count: 912, image: swissImg },
    { nameKey: "popularRoutes.lakeDistrict", count: 456, image: lakeDistrictImg },
    { nameKey: "popularRoutes.pyrenees", count: 567, image: pyreneesImg },
    { nameKey: "popularRoutes.tyrol", count: 634, image: tyrolImg },
  ];
  
  return (
    <section className="w-full py-16 md:py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            {t('popularRoutes.title')}
          </h2>
        </div>
        
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {routes.map((route) => (
            <Card key={route.nameKey} className="overflow-hidden hover-lift cursor-pointer group">
              <div className="relative h-[240px]">
                <img 
                  src={route.image} 
                  alt={t(route.nameKey)}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
              </div>
              <CardContent className="p-5">
                <h3 className="font-bold text-xl mb-1">{t(route.nameKey)}</h3>
                <p className="text-muted-foreground">{t('popularRoutes.routesCount', { count: route.count })}</p>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="flex justify-center mt-10">
          <Button variant="outline" size="lg" className="text-primary border-primary hover:bg-accent">
            {t('popularRoutes.exploreMore')}
          </Button>
        </div>
      </div>
    </section>
  );
};

export default PopularRoutes;
