import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import heroImage from "@/assets/hero-mountain.jpg";

const Hero = () => {
  const { t } = useTranslation();
  
  return <section className="w-full py-16 md:py-24 relative">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h1 className="text-base md:text-3xl lg:text-5xl leading-tight font-extrabold text-blue-950 text-left">
              {t('hero.title')}
            </h1>
            <p className="text-lg text-muted-foreground max-w-xl">
              {t('hero.description')}
            </p>
            <div className="flex gap-2 max-w-lg">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input placeholder={t('hero.searchPlaceholder')} className="pl-10 animate-pulse" />
              </div>
              <Button className="bg-primary hover:bg-primary-hover text-primary-foreground">
                {t('hero.searchButton')}
              </Button>
            </div>
          </div>
          
          <div className="relative">
            <img src={heroImage} alt="Mountain sunset with hikers" className="w-full h-[400px] md:h-[500px] object-cover rounded-2xl shadow-lg" />
          </div>
        </div>
      </div>
    </section>;
};
export default Hero;