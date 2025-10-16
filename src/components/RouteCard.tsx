import * as React from "react";

interface RouteCardProps {
  image: string;
  altText: string;
  title: string;
  routeCount: string;
}

function RouteCard({ image, altText, title, routeCount }: RouteCardProps) {
  return (
    <article className="flex flex-col">
      <img
        src={image}
        alt={altText}
        className="w-full h-[240px] object-cover rounded-lg"
      />
      <h3 className="text-lg font-bold text-foreground mt-4">
        {title}
      </h3>
      <p className="text-sm text-muted-foreground mt-1">
        {routeCount}
      </p>
    </article>
  );
}

export default RouteCard;
