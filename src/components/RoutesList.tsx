import { Route } from "@/data/routes";
import { RouteListCard } from "./RouteListCard";

interface RoutesListProps {
  routes: Route[];
  onRouteSelect?: (route: Route) => void;
  selectedRouteId?: number;
  maxItems?: number;
}

export function RoutesList({ routes, onRouteSelect, selectedRouteId, maxItems }: RoutesListProps) {
  const displayRoutes = maxItems ? routes.slice(0, maxItems) : routes;

  if (routes.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">No routes found matching your criteria</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {displayRoutes.map((route) => (
        <RouteListCard
          key={route.id}
          route={route}
          onClick={onRouteSelect ? () => onRouteSelect(route) : undefined}
          isSelected={selectedRouteId === route.id}
        />
      ))}
    </div>
  );
}
