import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Event } from "@/components/EventCard";

export const useEvents = () => {
  return useQuery({
    queryKey: ["events"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("events")
        .select("*")
        .order("event_date", { ascending: true });

      if (error) throw error;

      // Transform database format to Event interface format
      return data.map((event): Event => ({
        id: event.id,
        time: event.time,
        daysUntil: event.days_until,
        title: event.title,
        image: event.image,
        organizer: {
          name: event.organizer_name,
          avatar: event.organizer_avatar || undefined,
        },
        departure: {
          location: event.departure_location,
          transport: event.departure_transport as Event["departure"]["transport"],
        },
        activity: {
          type: event.activity_type as Event["activity"]["type"],
          difficulty: event.activity_difficulty as Event["activity"]["difficulty"],
        },
        stats: {
          distance: event.stats_distance,
          elevation: event.stats_elevation,
          totalHeight: event.stats_total_height,
          descent: event.stats_descent || undefined,
        },
        participants: {
          coming: event.participants_coming,
          available: event.participants_available,
          waitlist: event.participants_waitlist || undefined,
          avatars: [],
        },
      }));
    },
  });
};
