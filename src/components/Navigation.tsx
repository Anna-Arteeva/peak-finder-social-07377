import { useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { CreateEventModal } from "./CreateEventModal";
import LanguageSelector from "./LanguageSelector";
import logo from "@/assets/hiking-buddies-logo.svg";

const Navigation = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { t } = useTranslation();

  const handleCreateEventClick = () => {
    // Increment the CreateEventClicks counter in localStorage
    const currentCount = parseInt(localStorage.getItem('CreateEventClicks') || '0', 10);
    localStorage.setItem('CreateEventClicks', (currentCount + 1).toString());
    
    setIsModalOpen(true);
  };

  return (
    <>
      <nav className="w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center hover:opacity-80 transition-opacity">
            <img src={logo} alt="Hiking Buddies" className="h-8" />
          </Link>
          
          <div className="flex items-center gap-2 sm:gap-6">
            <Link to="/events" className="text-foreground hover:text-primary transition-colors font-medium">
              {t('nav.events')}
            </Link>
            <Link to="/routes" className="text-foreground hover:text-primary transition-colors font-medium">
              {t('nav.routes')}
            </Link>
            <LanguageSelector />
            <Button 
              size="sm" 
              className="bg-primary hover:bg-primary-hover text-primary-foreground"
              onClick={handleCreateEventClick}
            >
              {t('nav.createEvent')}
            </Button>
          </div>
        </div>
      </nav>
      
      <CreateEventModal open={isModalOpen} onOpenChange={setIsModalOpen} />
    </>
  );
};

export default Navigation;
