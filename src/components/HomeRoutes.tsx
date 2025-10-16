import * as React from "react";
import { useTranslation } from "react-i18next";
import RouteGrid from "./RouteGrid";

function HomeRoutes() {
  const { t } = useTranslation();
  
  return (
    <section className="w-full py-16 md:py-20 bg-background">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-10">
          {t('homeRoutes.title')}
        </h2>
        <RouteGrid />
      </div>
    </section>
  );
}

export default HomeRoutes;
