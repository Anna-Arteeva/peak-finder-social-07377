import { Button } from "@/components/ui/button";

interface EventDetailsProps {
  event?: {
    date: string;
    time: string;
    title: string;
    activity: string;
    difficulty: string;
    departureLocation: string;
    transport: string;
    description: string;
    meetingLocation: string;
    meetingTime: string;
    transportDetails: string;
    ticketPrice: string;
    equipment: {
      required: string[];
      optional: string[];
    };
    routeDetails: {
      distance: string;
      ascent: string;
      descent: string;
      highestPoint: string;
      duration: string;
      rating: string;
    };
    organizer: {
      name: string;
      badge: string;
      avatar: string;
    };
    participants: {
      current: number;
      max: number;
      avatars: string[];
    };
    gallery: string[];
    comments: Array<{
      author: string;
      avatar: string;
      text: string;
      timestamp: string;
      replies?: number;
    }>;
  };
}

export default function EventDetails({ event }: EventDetailsProps) {
  // Default event data for demo purposes
  const defaultEvent = {
    date: "May 10, Sunday",
    time: "06:40 AM - 17:00 PM",
    title: "Pottenstein ring: A land of caves and castles, rivers and rocks",
    activity: "Hiking",
    difficulty: "T3 Moderate",
    departureLocation: "Munich",
    transport: "Train, bus",
    description:
      "Many poets and painters walked through the countryside of Franconian Switzerland hundreds years ago and catched it in word and on paintings. Franconian Switzerland is one of the largest nature parks in Germany and a real hidden gem. The area is very well known for its impressive caves, rock formations and green scenery. Also, there are many medieval castles and ruins..",
    meetingLocation: "Munich HBF, Platform 29",
    meetingTime: "6:40 AM",
    transportDetails: "Train, bus 145 to Lindau",
    ticketPrice: "€16 per person",
    equipment: {
      required: ["Hiking boots", "food and drinks", "Cash for the ticket", "Headlamp (just in case)"],
      optional: ["Helmet", "Poles", "Headlamp"],
    },
    routeDetails: {
      distance: "29km",
      ascent: "500",
      descent: "400",
      highestPoint: "1560",
      duration: "2:29",
      rating: "650",
    },
    organizer: {
      name: "John Doe",
      badge: "Bedge",
      avatar: "/placeholder.svg",
    },
    participants: {
      current: 12,
      max: 20,
      avatars: Array(7).fill("/placeholder.svg"),
    },
    gallery: [
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
    ],
    comments: [
      {
        author: "Victor",
        avatar: "/placeholder.svg",
        text: "Do you think winter hiking boots or lighter trail running shoes would be better for this trek? If there's no snow and it's not too cold, I'm leaning towards the trail running shoes being best.",
        timestamp: "1d ago",
      },
      {
        author: "Anna",
        avatar: "/placeholder.svg",
        text: "I only carry some clothes and necessary stuff, in total less than 4 kilos. I'm staying in houses",
        timestamp: "1d ago",
        replies: 3,
      },
    ],
  };

  const eventData = event || defaultEvent;

  return (
    <div className="bg-background relative w-full h-full overflow-y-auto">
      <div className="container mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-[379px_1fr_400px] gap-6">
          {/* Gallery Section */}
          <div className="flex flex-col gap-2.5">
            <div className="grid grid-cols-2 gap-2.5">
              <img
                src={eventData.gallery[0]}
                alt="Event"
                className="col-span-2 h-[381px] w-full rounded-md object-cover"
              />
              <img
                src={eventData.gallery[1]}
                alt="Event"
                className="col-span-2 h-[211px] w-full rounded-md object-cover"
              />
              <div className="flex flex-col gap-2">
                <img
                  src={eventData.gallery[2]}
                  alt="Event"
                  className="h-[102px] w-full rounded-md object-cover"
                />
                <img
                  src={eventData.gallery[3]}
                  alt="Event"
                  className="h-[102px] w-full rounded-md object-cover"
                />
              </div>
              <div className="flex flex-col gap-2">
                <img
                  src={eventData.gallery[4]}
                  alt="Event"
                  className="h-[120px] w-full rounded-md object-cover"
                />
                <img
                  src={eventData.gallery[5]}
                  alt="Event"
                  className="h-[120px] w-full rounded-md object-cover"
                />
              </div>
            </div>
            <button className="text-primary text-base font-normal hover:underline text-left">
              Add route photos
            </button>
          </div>

          {/* Event Details Section */}
          <div className="flex flex-col gap-10 py-6">
            {/* Header */}
            <div className="flex flex-col gap-[52px]">
              <div className="flex flex-col gap-1.5">
                <p className="text-foreground text-lg font-bold">{eventData.date}</p>
                <p className="text-muted-foreground text-sm font-bold">{eventData.time}</p>
              </div>
              <h1 className="text-foreground text-2xl font-bold leading-normal">
                {eventData.title}
              </h1>
              <div className="grid grid-cols-4 gap-6">
                <div className="flex flex-col gap-2">
                  <p className="text-muted-foreground text-sm font-bold">Activity</p>
                  <p className="text-foreground text-base">{eventData.activity}</p>
                </div>
                <div className="flex flex-col gap-2">
                  <p className="text-muted-foreground text-sm font-bold">Difficulty</p>
                  <p className="text-foreground text-base">{eventData.difficulty}</p>
                </div>
                <div className="flex flex-col gap-2">
                  <p className="text-muted-foreground text-sm font-bold">Departs from</p>
                  <p className="text-foreground text-base">{eventData.departureLocation}</p>
                </div>
                <div className="flex flex-col gap-2">
                  <p className="text-muted-foreground text-sm font-bold">Transport</p>
                  <p className="text-foreground text-base">{eventData.transport}</p>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex gap-3">
                  <button className="bg-secondary w-10 h-10 rounded-[13px]"></button>
                  <button className="bg-secondary w-10 h-10 rounded-[13px]"></button>
                </div>
                <Button className="bg-primary hover:bg-primary/90 text-primary-foreground px-6 h-10 rounded-lg">
                  Join event
                </Button>
              </div>
            </div>

            <div className="h-0.5 bg-border"></div>

            {/* Description */}
            <div className="flex flex-col gap-2">
              <h2 className="text-foreground text-xl font-bold">Description</h2>
              <p className="text-foreground text-base leading-[26px]">
                {eventData.description}
              </p>
              <button className="text-primary text-base hover:underline text-left">
                Show more
              </button>
            </div>

            <div className="h-0.5 bg-border"></div>

            {/* Meeting and Transport */}
            <div className="flex flex-col gap-4">
              <h2 className="text-foreground text-xl font-bold">Meeting and transport</h2>
              <p className="text-foreground text-base leading-[26px]">
                We meet on platform and buy a group ticket all together.
              </p>
              <div className="grid grid-cols-2 gap-6 pt-6">
                <div className="flex flex-col gap-2">
                  <p className="text-muted-foreground text-sm font-bold">Meeting location</p>
                  <p className="text-foreground text-base leading-[26px]">
                    {eventData.meetingLocation}
                  </p>
                </div>
                <div className="flex flex-col gap-2">
                  <p className="text-muted-foreground text-sm font-bold">Meeting time</p>
                  <p className="text-foreground text-base leading-[26px]">
                    {eventData.meetingTime}
                  </p>
                </div>
                <div className="flex flex-col gap-2">
                  <p className="text-muted-foreground text-sm font-bold">Transport</p>
                  <p className="text-foreground text-base leading-[26px]">
                    {eventData.transportDetails}
                  </p>
                </div>
                <div className="flex flex-col gap-2">
                  <p className="text-muted-foreground text-sm font-bold">Ticket price</p>
                  <p className="text-foreground text-base leading-[26px]">
                    {eventData.ticketPrice}
                  </p>
                </div>
              </div>
            </div>

            <div className="h-0.5 bg-border"></div>

            {/* Equipment */}
            <div className="flex flex-col gap-4">
              <h2 className="text-foreground text-xl font-bold">Equipment</h2>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-foreground text-lg leading-[30px]">
                  {eventData.equipment.required.map((item, index) => (
                    <p key={index}>{item}</p>
                  ))}
                </div>
                <div className="text-foreground text-lg leading-[30px]">
                  {eventData.equipment.optional.map((item, index) => (
                    <p key={index}>{item}</p>
                  ))}
                </div>
              </div>
            </div>

            <div className="h-0.5 bg-border"></div>

            {/* Route Details */}
            <div className="flex flex-col gap-4">
              <h2 className="text-foreground text-xl font-bold">Route details</h2>
              <div className="grid grid-cols-3 md:grid-cols-4 gap-2.5">
                <RouteDetailCard
                  icon="📍"
                  label="Distance"
                  value={eventData.routeDetails.distance}
                />
                <RouteDetailCard
                  icon="⬆️"
                  label="Ascent"
                  value={eventData.routeDetails.ascent}
                />
                <RouteDetailCard
                  icon="⬇️"
                  label="Descent"
                  value={eventData.routeDetails.descent}
                />
                <RouteDetailCard
                  icon="⛰️"
                  label="Highest point"
                  value={eventData.routeDetails.highestPoint}
                />
                <RouteDetailCard
                  icon="⏱️"
                  label="Duration"
                  value={eventData.routeDetails.duration}
                />
                <RouteDetailCard
                  icon="⭐"
                  label="Rating"
                  value={eventData.routeDetails.rating}
                />
              </div>
            </div>
          </div>

          {/* People and Comments Section */}
          <div className="bg-secondary rounded-[13px] p-6 h-fit">
            {/* Organizer */}
            <div className="pb-6 border-b border-border">
              <h3 className="text-foreground text-xl font-bold mb-4">Organizer</h3>
              <div className="flex items-center gap-4">
                <img
                  src={eventData.organizer.avatar}
                  alt={eventData.organizer.name}
                  className="w-[50px] h-[50px] rounded-[19px] border-[3px] border-background"
                />
                <div className="flex-1">
                  <p className="text-foreground text-base font-bold">
                    {eventData.organizer.name}
                  </p>
                  <p className="text-foreground text-sm">{eventData.organizer.badge}</p>
                </div>
                <Button
                  variant="secondary"
                  className="bg-muted text-muted-foreground hover:bg-muted/90"
                >
                  Send a message
                </Button>
              </div>
            </div>

            {/* Participants */}
            <div className="py-6 border-b border-border">
              <h3 className="text-foreground text-xl font-bold mb-2">Participants</h3>
              <p className="text-foreground text-sm mb-4">
                {eventData.participants.current} out of {eventData.participants.max} /{" "}
                <span className="font-bold">
                  {eventData.participants.max - eventData.participants.current} spots left
                </span>
              </p>
              <div className="flex items-center gap-1">
                {eventData.participants.avatars.map((avatar, index) => (
                  <img
                    key={index}
                    src={avatar}
                    alt="Participant"
                    className="w-8 h-8 rounded-[13px] border-[3px] border-background -ml-2 first:ml-0"
                  />
                ))}
                <div className="w-8 h-8 rounded-[13px] border-2 border-dashed border-muted bg-secondary -ml-2"></div>
                <div className="w-8 h-8 rounded-[13px] border-2 border-dashed border-muted bg-secondary -ml-2"></div>
                <div className="w-8 h-8 rounded-[13px] border-2 border-dashed border-muted bg-secondary -ml-2"></div>
                <div className="w-8 h-8 rounded-[13px] bg-primary flex items-center justify-center text-primary-foreground font-bold text-lg -ml-2">
                  +
                </div>
              </div>
            </div>

            {/* Discussion */}
            <div className="pt-6">
              <h3 className="text-foreground text-xl font-bold mb-4">Discussion</h3>
              <div className="space-y-6">
                {eventData.comments.map((comment, index) => (
                  <div key={index} className="flex gap-3">
                    <img
                      src={comment.avatar}
                      alt={comment.author}
                      className="w-8 h-8 rounded-[13px] border-[3px] border-background flex-shrink-0"
                    />
                    <div className="flex-1">
                      <p className="text-sm leading-[22px]">
                        <span className="text-primary font-bold">{comment.author}</span>
                        <span className="text-foreground"> {comment.text}</span>
                      </p>
                      <div className="flex items-center gap-2 mt-1 text-xs">
                        <button className="text-primary hover:underline">Like</button>
                        <span className="text-muted-foreground">-</span>
                        <button className="text-primary hover:underline">Reply</button>
                        <span className="text-muted-foreground">- {comment.timestamp}</span>
                      </div>
                      {comment.replies && (
                        <button className="text-primary text-xs mt-2 hover:underline">
                          + {comment.replies} comments
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function RouteDetailCard({
  icon,
  label,
  value,
}: {
  icon: string;
  label: string;
  value: string;
}) {
  return (
    <div className="border border-border rounded-md p-3 text-center">
      <div className="text-muted-foreground text-base mb-1">{icon}</div>
      <p className="text-muted-foreground text-sm font-bold mb-1">{label}</p>
      <p className="text-foreground text-lg">{value}</p>
    </div>
  );
}
