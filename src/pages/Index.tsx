import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import ActivityTags from "@/components/ActivityTags";
import Mission from "@/components/Mission";
import PopularRoutes from "@/components/PopularRoutes";
import HomeRoutes from "@/components/HomeRoutes";
import Communities from "@/components/Communities";
import PastEvents from "@/components/PastEvents";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main className="flex-1">
        <Mission />
        <ActivityTags />
        <PopularRoutes />
        <HomeRoutes />
        <Communities />
        <PastEvents />

        <Hero />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
