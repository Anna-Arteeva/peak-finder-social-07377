import { useState } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { 
  faChartLine,
  faMountain,
  faBicycle,
  faBars
} from "@fortawesome/free-solid-svg-icons";
import { EventCard } from "@/components/EventCard";
import { useEvents } from "@/hooks/useEvents";
import eventMountainSunrise from "@/assets/event-mountain-sunrise.jpg";
import eventSnowPeak from "@/assets/event-snow-peak.jpg";
import eventAlpineLake from "@/assets/event-alpine-lake.jpg";
import eventRidgeSunset from "@/assets/event-ridge-sunset.jpg";


const SidePanel = () => {
  const upcomingEvents = [
    {
      date: "Jun 30",
      day: "Sat",
      title: "Full-carpool After Work hike to Kampenwand",
      time: "6:45",
      location: "Munich",
      transport: "Train",
      difficulty: "Medium",
      activity: "Cycling",
      distance: "18km",
      elevation: "560m",
      organizer: "Jean-Christian",
      participants: "+14",
      status: "full"
    },
    {
      date: "Jun 30",
      day: "Sat",
      title: "Full-carpool After Work hike to Kampenwand",
      time: "6:45",
      location: "Munich",
      transport: "Train",
      difficulty: "Medium",
      activity: "Cycling",
      distance: "18km",
      elevation: "560m",
      organizer: "Jean-Christian",
      participants: "+14",
      status: "full"
    }
  ];

  return (
    <div className="bg-[#EAECF2] rounded-[13px] p-6 space-y-8">
      <div>
        <div className="border-b border-[#E1E4EB] pb-4 mb-4">
          <h2 className="text-lg font-bold text-[#2F363B]">Your upcoming events</h2>
        </div>
        <div className="space-y-4">
          {upcomingEvents.map((event, i) => (
            <div key={i} className="flex gap-3.5">
              <div className="flex flex-col items-start min-w-[45px]">
                <div className="text-[13px] font-bold text-[#687178] leading-[19px]">
                  {event.date}
                </div>
                <div className="text-[13px] font-normal text-[#687178]">
                  {event.day}
                </div>
              </div>
              
              <div className="flex-1 border-b border-[#E1E4EB] pb-4">
                <h3 className="text-[15px] font-bold text-[#2F363B] mb-3">{event.title}</h3>
                
                <div className="flex items-end gap-3 text-xs mb-3">
                  <span className="text-[12px] font-bold text-[#2F363B]">at {event.time}</span>
                  <span className="text-[11px] text-[#546068]">
                    from <span className="font-bold">{event.location}</span>
                  </span>
                  <span className="text-[11px] text-[#546068]">
                    by <span className="font-bold">{event.transport}</span>
                  </span>
                </div>
                
                <div className="flex items-center justify-between mb-3">
                  <Badge className="bg-[#2F363B] text-white text-[11px] font-bold px-1 py-0.5 h-auto rounded-sm hover:bg-[#2F363B]">
                    {event.difficulty}
                  </Badge>
                  <div className="flex items-center gap-1 text-[#687178]">
                    <FontAwesomeIcon icon={faBicycle} className="text-[13px]" />
                    <span className="text-[12px] font-bold">{event.activity}</span>
                  </div>
                  <div className="flex items-center gap-1 text-[#687178]">
                    <FontAwesomeIcon icon={faChartLine} className="text-[13px]" />
                    <span className="text-[12px] font-bold">{event.distance}</span>
                  </div>
                  <div className="flex items-center gap-1 text-[#687178]">
                    <FontAwesomeIcon icon={faMountain} className="text-[13px]" />
                    <span className="text-[12px] font-bold">{event.elevation}</span>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="flex -space-x-2">
                      <Avatar className="h-[26px] w-[26px] border-[3px] border-white">
                        <AvatarFallback className="text-xs bg-[#EEE]"></AvatarFallback>
                      </Avatar>
                      <Avatar className="h-[26px] w-[26px] border-[3px] border-white">
                        <AvatarFallback className="text-xs bg-[#EEE]"></AvatarFallback>
                      </Avatar>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="bg-[#EAECF2] rounded-full px-2 py-0.5">
                        <span className="text-[9px] font-bold text-[#818790]">{event.participants}</span>
                      </div>
                      <span className="text-[11px] text-[#546068]">by {event.organizer}</span>
                    </div>
                  </div>
                  <span className="text-[11px] italic text-[#818790]">{event.status}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <div className="border-b border-[#E1E4EB] pb-4 mb-4">
          <h2 className="text-lg font-bold text-[#2F363B]">Your past events</h2>
        </div>
        <div className="flex gap-6">
          <div className="flex flex-col items-start min-w-[28px]">
            <div className="text-[13px] font-bold text-[#687178] leading-[19px]">
              Jun 30
            </div>
            <div className="text-[13px] font-normal text-[#687178]">
              Sat
            </div>
          </div>
          
          <div className="flex-1 border-b border-[#E1E4EB] pb-4">
            <h3 className="text-[15px] font-bold text-[#2F363B] mb-3">Full-carpool After Work hike to Kampenwand</h3>
            
            <div className="flex items-end gap-3 text-xs mb-3">
              <span className="text-[12px] font-bold text-[#2F363B]">at 6:45</span>
              <span className="text-[11px] text-[#546068]">
                from <span className="font-bold">Munich</span>
              </span>
              <span className="text-[11px] text-[#546068]">
                by <span className="font-bold">Train</span>
              </span>
            </div>
            
            <div className="flex items-center justify-between mb-3">
              <Badge className="bg-[#2F363B] text-white text-[11px] font-bold px-1 py-0.5 h-auto rounded-sm hover:bg-[#2F363B]">
                Medium
              </Badge>
              <div className="flex items-center gap-1 text-[#687178]">
                <FontAwesomeIcon icon={faBicycle} className="text-[13px]" />
                <span className="text-[12px] font-bold">Cycling</span>
              </div>
              <div className="flex items-center gap-1 text-[#687178]">
                <FontAwesomeIcon icon={faChartLine} className="text-[13px]" />
                <span className="text-[12px] font-bold">18km</span>
              </div>
              <div className="flex items-center gap-1 text-[#687178]">
                <FontAwesomeIcon icon={faMountain} className="text-[13px]" />
                <span className="text-[12px] font-bold">560m</span>
              </div>
            </div>
            
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <div className="flex -space-x-2">
                  <Avatar className="h-[26px] w-[26px] border-[3px] border-white">
                    <AvatarFallback className="text-xs bg-[#EEE]"></AvatarFallback>
                  </Avatar>
                  <Avatar className="h-[26px] w-[26px] border-[3px] border-white">
                    <AvatarFallback className="text-xs bg-[#EEE]"></AvatarFallback>
                  </Avatar>
                </div>
                <span className="text-[11px] text-[#546068]">by Jean-Christian</span>
              </div>
              <Button 
                variant="outline" 
                size="sm" 
                className="bg-[rgba(41,166,131,0.1)] text-[#546068] text-[10px] font-bold h-[18px] px-2 border-0 hover:bg-[rgba(41,166,131,0.2)]"
              >
                Write reviews
              </Button>
            </div>
            
            <div className="grid grid-cols-4 gap-1.5 h-[67px]">
              <div className="relative rounded-[5px] overflow-hidden">
                <img src={eventMountainSunrise} alt="Event" className="w-full h-full object-cover" />
              </div>
              <div className="relative rounded-[5px] overflow-hidden">
                <img src={eventSnowPeak} alt="Event" className="w-full h-full object-cover" />
              </div>
              <div className="relative rounded-[5px] overflow-hidden">
                <img src={eventAlpineLake} alt="Event" className="w-full h-full object-cover" />
              </div>
              <div className="relative rounded-[5px] overflow-hidden">
                <img src={eventRidgeSunset} alt="Event" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/70 flex items-center justify-center">
                  <span className="text-white text-[12px]">+12</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const Events = () => {
  const [location, setLocation] = useState("munich");
  const [activity, setActivity] = useState("all");
  const { data: events = [], isLoading } = useEvents();

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      
      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="flex gap-8">
          <div className="flex-1">
            <div className="flex items-center justify-between mb-8">
              <h1 className="text-4xl font-bold">Events</h1>
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="outline" size="icon" className="lg:hidden">
                    <FontAwesomeIcon icon={faBars} />
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-[90vw] sm:w-[400px] overflow-y-auto">
                  <SidePanel />
                </SheetContent>
              </Sheet>
            </div>

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-8">
              <Tabs defaultValue="upcoming" className="w-full sm:w-auto">
                <TabsList className="w-full sm:w-auto">
                  <TabsTrigger value="upcoming" className="flex-1 sm:flex-none">Upcoming events</TabsTrigger>
                </TabsList>
              </Tabs>

              <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
                <Select value={location} onValueChange={setLocation}>
                  <SelectTrigger className="w-full sm:w-[180px]">
                    <SelectValue placeholder="Location" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="munich">From Munich</SelectItem>
                    <SelectItem value="zurich">From Zurich</SelectItem>
                    <SelectItem value="all">All locations</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={activity} onValueChange={setActivity}>
                  <SelectTrigger className="w-full sm:w-[180px]">
                    <SelectValue placeholder="Activity" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All activities</SelectItem>
                    <SelectItem value="hiking">Hiking</SelectItem>
                    <SelectItem value="cycling">Cycling</SelectItem>
                    <SelectItem value="ski">Ski Touring</SelectItem>
                    <SelectItem value="boulder">Bouldering</SelectItem>
                    <SelectItem value="social">Social</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-8">
              {isLoading ? (
                <div className="text-center py-8">Loading events...</div>
              ) : events.length === 0 ? (
                <div className="text-center py-8">No events found.</div>
              ) : (
                <>
                  <div>
                    <h2 className="text-2xl font-semibold mb-4">Tomorrow, Saturday</h2>
                    <div className="space-y-4">
                      {events.slice(0, 3).map((event) => (
                        <EventCard key={event.id} event={event} />
                      ))}
                    </div>
                  </div>

                  {events.length > 3 && (
                    <div>
                      <h2 className="text-2xl font-semibold mb-4">Jun 23, Sunday</h2>
                      <div className="space-y-4">
                        {events.slice(3).map((event) => (
                          <EventCard key={event.id} event={event} />
                        ))}
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>

          <aside className="hidden lg:block w-[380px] sticky top-20 self-start">
            <SidePanel />
          </aside>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Events;
