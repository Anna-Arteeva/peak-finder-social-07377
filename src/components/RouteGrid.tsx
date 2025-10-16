import * as React from "react";
import RouteCard from "./RouteCard";
import bavariaImg from "@/assets/route-bavaria.jpg";
import dolomitesImg from "@/assets/route-dolomites.jpg";
import swissImg from "@/assets/route-swiss.jpg";
import lakeDistrictImg from "@/assets/route-lake-district.jpg";
import pyreneesImg from "@/assets/route-pyrenees.jpg";
import tyrolImg from "@/assets/route-tyrol.jpg";

const routeData = [
  {
    image: bavariaImg,
    altText: "Bavaria, Germany hiking route",
    title: "Bavaria, Germany",
    routeCount: "823 routes"
  },
  {
    image: dolomitesImg,
    altText: "Dolomites, Italy hiking route",
    title: "Dolomites, Italy",
    routeCount: "342 routes"
  },
  {
    image: swissImg,
    altText: "Swiss Alps hiking route",
    title: "Swiss Alps",
    routeCount: "912 routes"
  },
  {
    image: lakeDistrictImg,
    altText: "Lake District, England hiking route",
    title: "Lake District, England",
    routeCount: "567 routes"
  },
  {
    image: pyreneesImg,
    altText: "Pyrenees, France hiking route",
    title: "Pyrenees, France",
    routeCount: "234 routes"
  },
  {
    image: tyrolImg,
    altText: "Tyrol, Austria hiking route",
    title: "Tyrol, Austria",
    routeCount: "445 routes"
  }
];

function RouteGrid() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 w-full">
      {routeData.map((route, index) => (
        <RouteCard
          key={index}
          image={route.image}
          altText={route.altText}
          title={route.title}
          routeCount={route.routeCount}
        />
      ))}
    </div>
  );
}

export default RouteGrid;
