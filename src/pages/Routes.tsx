import { useState } from "react";
import {
  Mountain,
  Filter,
  SlidersHorizontal,
  MapPin,
  Clock,
  TrendingUp,
  Triangle,
  Navigation as NavigationIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useNavigate } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { RoutesList } from "@/components/RoutesList";
import { routes, difficultyLevels, Route, getDifficultyColor } from "@/data/routes";
const countries = ["All countries", "Germany", "Switzerland", "Austria", "France", "Italy"];
const sortOptions = [
  { value: "newest", label: "Newest", icon: "🆕" },
  { value: "gain", label: "Gain", icon: "📈" },
  { value: "distance", label: "Distance", icon: "📏" },
  { value: "duration", label: "Duration", icon: "⏱️" },
  { value: "rating", label: "Rating", icon: "⭐" },
  { value: "popularity", label: "Popularity", icon: "👥" },
];

export default function Routes() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredRoutes, setFilteredRoutes] = useState<Route[]>(routes);
  const [selectedCountry, setSelectedCountry] = useState("All countries");
  const [selectedDifficulties, setSelectedDifficulties] = useState<string[]>([]);
  const [distanceRange, setDistanceRange] = useState([0, 200]);
  const [elevationRange, setElevationRange] = useState([0, 10000]);
  const [heightRange, setHeightRange] = useState([0, 10000]);
  const [durationRange, setDurationRange] = useState([0, 50]);
  const [sortBy, setSortBy] = useState("newest");

  const applyFilters = (
    query: string,
    country: string,
    difficulties: string[],
    distance: number[],
    elevation: number[],
    height: number[],
    duration: number[],
    sort: string
  ) => {
    const filtered = [...routes].filter((route) => {
      const matchesSearch =
        query.trim() === "" ||
        route.title.toLowerCase().includes(query.toLowerCase()) ||
        route.location.toLowerCase().includes(query.toLowerCase()) ||
        route.author.name.toLowerCase().includes(query.toLowerCase());

      const matchesCountry = country === "All countries" || route.location.includes(country);

      const matchesDifficulty = difficulties.length === 0 || difficulties.includes(route.difficulty);

      const routeDistance = Number.parseFloat(route.distance.replace("km", ""));
      const matchesDistance = routeDistance >= distance[0] && routeDistance <= distance[1];

      const routeElevation = Number.parseInt(route.elevation.replace("m", ""));
      const matchesElevation = routeElevation >= elevation[0] && routeElevation <= elevation[1];

      const routeDuration = Number.parseFloat(route.duration.replace(":", "."));
      const matchesDuration = routeDuration >= duration[0] && routeDuration <= duration[1];

      return (
        matchesSearch && matchesCountry && matchesDifficulty && matchesDistance && matchesElevation && matchesDuration
      );
    });

    // Apply sorting
    filtered.sort((a, b) => {
      switch (sort) {
        case "gain":
          return Number.parseInt(b.elevation.replace("m", "")) - Number.parseInt(a.elevation.replace("m", ""));
        case "distance":
          return Number.parseFloat(b.distance.replace("km", "")) - Number.parseFloat(a.distance.replace("km", ""));
        case "duration":
          return Number.parseFloat(b.duration.replace(":", ".")) - Number.parseFloat(a.duration.replace(":", "."));
        case "rating":
          return b.rating - a.rating;
        case "popularity":
          return b.completions - a.completions;
        default:
          return b.id - a.id;
      }
    });

    setFilteredRoutes(filtered);
  };

  const toggleDifficulty = (difficulty: string) => {
    const newDifficulties = selectedDifficulties.includes(difficulty)
      ? selectedDifficulties.filter((d) => d !== difficulty)
      : [...selectedDifficulties, difficulty];
    setSelectedDifficulties(newDifficulties);
    applyFilters(
      searchQuery,
      selectedCountry,
      newDifficulties,
      distanceRange,
      elevationRange,
      heightRange,
      durationRange,
      sortBy
    );
  };

  const handleSortChange = (newSort: string) => {
    setSortBy(newSort);
    applyFilters(
      searchQuery,
      selectedCountry,
      selectedDifficulties,
      distanceRange,
      elevationRange,
      heightRange,
      durationRange,
      newSort
    );
  };

  const handleClearFilters = () => {
    setSelectedCountry("All countries");
    setSelectedDifficulties([]);
    setDistanceRange([0, 200]);
    setElevationRange([0, 10000]);
    setHeightRange([0, 10000]);
    setDurationRange([0, 50]);
    applyFilters("", "All countries", [], [0, 200], [0, 10000], [0, 10000], [0, 50], sortBy);
  };

  const handleRouteSelect = (route: Route) => {
    navigate(`/routes/${route.id}`);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main className="flex-1 container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-4xl font-bold text-foreground mb-8">Routes</h1>

        {/* Filters Section */}
        <Card className="mb-6 border-border shadow-sm">
          <CardContent className="p-4">
            <div className="flex items-center gap-3 mb-4">
              <Filter className="h-4 w-4 text-muted-foreground" />
              <h2 className="text-base font-semibold text-foreground">Filters</h2>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleClearFilters}
                className="text-xs text-muted-foreground hover:text-foreground ml-auto"
              >
                Clear all
              </Button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
              {/* Location & Difficulty */}
              <div className="space-y-3">
                <div>
                  <div className="flex items-center gap-1 mb-2">
                    <MapPin className="h-3 w-3 text-muted-foreground" />
                    <label className="text-xs font-medium text-foreground">Location</label>
                  </div>
                  <Select value={selectedCountry} onValueChange={(value) => {
                    setSelectedCountry(value);
                    applyFilters(searchQuery, value, selectedDifficulties, distanceRange, elevationRange, heightRange, durationRange, sortBy);
                  }}>
                    <SelectTrigger className="h-8 text-xs border-border">
                      <SelectValue placeholder="Select country" />
                    </SelectTrigger>
                    <SelectContent>
                      {countries.map((country) => (
                        <SelectItem key={country} value={country}>
                          {country}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <div className="flex items-center gap-1 mb-2">
                    <TrendingUp className="h-3 w-3 text-muted-foreground" />
                    <label className="text-xs font-medium text-foreground">Difficulty</label>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {difficultyLevels.map((difficulty) => (
                      <Button
                        key={difficulty}
                        variant={selectedDifficulties.includes(difficulty) ? "default" : "outline"}
                        size="sm"
                        onClick={() => toggleDifficulty(difficulty)}
                        className={`h-6 px-2 text-xs font-medium ${
                          selectedDifficulties.includes(difficulty)
                            ? getDifficultyColor(difficulty)
                            : "border-border hover:border-muted-foreground"
                        }`}
                      >
                        {difficulty}
                      </Button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Distance */}
              <div>
                <div className="flex items-center gap-1 mb-2">
                  <NavigationIcon className="h-3 w-3 text-muted-foreground" />
                  <label className="text-xs font-medium text-foreground">Distance</label>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-xs text-muted-foreground">{distanceRange[0]} km</span>
                    <span className="text-xs text-muted-foreground">{distanceRange[1]} km</span>
                  </div>
                  <Slider
                    value={distanceRange}
                    onValueChange={(value) => {
                      setDistanceRange(value);
                      applyFilters(searchQuery, selectedCountry, selectedDifficulties, value, elevationRange, heightRange, durationRange, sortBy);
                    }}
                    max={200}
                    step={1}
                    className="w-full"
                  />
                </div>

                <div className="mt-3">
                  <div className="flex items-center gap-1 mb-2">
                    <Clock className="h-3 w-3 text-muted-foreground" />
                    <label className="text-xs font-medium text-foreground">Duration</label>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-xs text-muted-foreground">{durationRange[0]} hrs</span>
                      <span className="text-xs text-muted-foreground">{durationRange[1]} hrs</span>
                    </div>
                    <Slider
                      value={durationRange}
                      onValueChange={(value) => {
                        setDurationRange(value);
                        applyFilters(searchQuery, selectedCountry, selectedDifficulties, distanceRange, elevationRange, heightRange, value, sortBy);
                      }}
                      max={50}
                      step={1}
                      className="w-full"
                    />
                  </div>
                </div>
              </div>

              {/* Elevation Gain */}
              <div>
                <div className="flex items-center gap-1 mb-2">
                  <Mountain className="h-3 w-3 text-muted-foreground" />
                  <label className="text-xs font-medium text-foreground">Elevation Gain</label>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-xs text-muted-foreground">{elevationRange[0]} m</span>
                    <span className="text-xs text-muted-foreground">{elevationRange[1]} m</span>
                  </div>
                  <Slider
                    value={elevationRange}
                    onValueChange={(value) => {
                      setElevationRange(value);
                      applyFilters(searchQuery, selectedCountry, selectedDifficulties, distanceRange, value, heightRange, durationRange, sortBy);
                    }}
                    max={10000}
                    step={100}
                    className="w-full"
                  />
                </div>
              </div>

              {/* Max Height */}
              <div>
                <div className="flex items-center gap-1 mb-2">
                  <Triangle className="h-3 w-3 text-muted-foreground" />
                  <label className="text-xs font-medium text-foreground">Max Height</label>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-xs text-muted-foreground">{heightRange[0]} m</span>
                    <span className="text-xs text-muted-foreground">{heightRange[1]} m</span>
                  </div>
                  <Slider
                    value={heightRange}
                    onValueChange={(value) => {
                      setHeightRange(value);
                      applyFilters(searchQuery, selectedCountry, selectedDifficulties, distanceRange, elevationRange, value, durationRange, sortBy);
                    }}
                    max={10000}
                    step={100}
                    className="w-full"
                  />
                </div>
              </div>
            </div>

            <div className="flex justify-between items-center mt-4 pt-3 border-t border-border">
              <div className="text-xs text-muted-foreground">{filteredRoutes.length} routes found</div>
            </div>
          </CardContent>
        </Card>

        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <SlidersHorizontal className="h-4 w-4" />
              <span>Sort by:</span>
            </div>
            <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20">
              {filteredRoutes.length} routes found
            </Badge>
          </div>
        </div>

        {/* Sort Buttons */}
        <div className="flex items-center gap-1 mb-8 bg-muted rounded-lg p-1">
          {sortOptions.map((option) => (
            <Button
              key={option.value}
              variant={sortBy === option.value ? "secondary" : "ghost"}
              size="sm"
              onClick={() => handleSortChange(option.value)}
              className={`flex items-center gap-2 ${
                sortBy === option.value ? "bg-background text-foreground shadow-sm" : "text-muted-foreground hover:bg-background/50"
              }`}
            >
              <span>{option.icon}</span>
              {option.label}
            </Button>
          ))}
        </div>

        {/* Routes Grid */}
        <RoutesList routes={filteredRoutes} onRouteSelect={handleRouteSelect} />
      </main>
      <Footer />
    </div>
  );
}
