-- Create events table
CREATE TABLE public.events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  time TEXT NOT NULL,
  days_until TEXT NOT NULL,
  title TEXT NOT NULL,
  image TEXT NOT NULL,
  organizer_name TEXT NOT NULL,
  organizer_avatar TEXT,
  departure_location TEXT NOT NULL,
  departure_transport TEXT NOT NULL CHECK (departure_transport IN ('train', 'car', 'bus', 'none')),
  activity_type TEXT NOT NULL CHECK (activity_type IN ('Hiking', 'Cycling', 'Ski Touring', 'Bouldering', 'Social')),
  activity_difficulty TEXT NOT NULL CHECK (activity_difficulty IN ('E', 'M', 'H')),
  stats_distance TEXT NOT NULL,
  stats_elevation TEXT NOT NULL,
  stats_total_height TEXT NOT NULL,
  stats_descent TEXT,
  participants_coming INTEGER NOT NULL DEFAULT 0,
  participants_available INTEGER NOT NULL DEFAULT 0,
  participants_waitlist INTEGER,
  event_date DATE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE public.events ENABLE ROW LEVEL SECURITY;

-- Create policy to allow everyone to read events (public events)
CREATE POLICY "Events are viewable by everyone"
  ON public.events
  FOR SELECT
  USING (true);

-- Create policy to allow authenticated users to insert events
CREATE POLICY "Authenticated users can create events"
  ON public.events
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- Create policy to allow authenticated users to update events
CREATE POLICY "Authenticated users can update events"
  ON public.events
  FOR UPDATE
  TO authenticated
  USING (true);

-- Create policy to allow authenticated users to delete events
CREATE POLICY "Authenticated users can delete events"
  ON public.events
  FOR DELETE
  TO authenticated
  USING (true);

-- Create function to update timestamps (if it doesn't exist)
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger for updated_at
CREATE TRIGGER update_events_updated_at
  BEFORE UPDATE ON public.events
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();