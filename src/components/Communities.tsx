import { useTranslation } from "react-i18next";
import { Card, CardContent } from "@/components/ui/card";
import { Users } from "lucide-react";

const Communities = () => {
  const { t } = useTranslation();
  
  const communities = [
    { nameKey: "communities.munich", countryKey: "communities.germany", members: "2,450" },
    { nameKey: "communities.zurich", countryKey: "communities.switzerland", members: "1,890" },
    { nameKey: "communities.geneva", countryKey: "communities.switzerland", members: "1,234" },
    { nameKey: "communities.virginia", countryKey: "communities.usa", members: "3,120" },
    { nameKey: "communities.milan", countryKey: "communities.italy", members: "2,876" },
    { nameKey: "communities.barcelona", countryKey: "communities.spain", members: "3,456" },
  ];
  
  return (
    <section className="w-full py-16 md:py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-10">
          {t('communities.title')}
        </h2>
        
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {communities.map((community) => (
            <Card key={community.nameKey} className="hover-lift cursor-pointer transition-all hover:shadow-lg">
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-bold text-xl mb-1">{t(community.nameKey)}</h3>
                    <p className="text-muted-foreground mb-3">{t(community.countryKey)}</p>
                    <div className="flex items-center gap-2 text-sm text-primary">
                      <Users className="h-4 w-4" />
                      <span className="font-medium">{community.members} {t('communities.membersLabel')}</span>
                    </div>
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

export default Communities;
