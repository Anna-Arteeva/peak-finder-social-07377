import { useState, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faHiking,
  faBicycle,
  faMountain,
  faSkiing,
  faHandRock,
  faUsers,
} from "@fortawesome/free-solid-svg-icons";
import { format, differenceInDays } from "date-fns";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { useQueryClient } from "@tanstack/react-query";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { X, ChevronLeft, CalendarIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { RoutesList } from "@/components/RoutesList";
import { routes, Route } from "@/data/routes";

type ActivityType = "Hiking" | "Cycling" | "Climbing" | "Skiing" | "Bouldering" | "Social";

interface FormData {
  activity?: ActivityType;
  route?: Route;
  date?: Date;
  time?: string;
  eventName?: string;
  participants?: string;
  description?: string;
  addDisclaimer?: boolean;
  transportation?: "public" | "car" | "none";
  // Public transport fields
  meetingPoint?: string;
  ticketCost?: string;
  transportInstructions?: string;
  // Car fields
  pickupLocation?: string;
  fuelCost?: string;
  carDescription?: string;
}

interface CreateEventModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const STORAGE_KEY = "create-event-form-data";

const activities: { type: ActivityType; icon: any }[] = [
  { type: "Hiking", icon: faHiking },
  { type: "Cycling", icon: faBicycle },
  { type: "Climbing", icon: faMountain },
  { type: "Skiing", icon: faSkiing },
  { type: "Bouldering", icon: faHandRock },
  { type: "Social", icon: faUsers },
];

const routeRequiredActivities: ActivityType[] = ["Hiking", "Cycling", "Climbing"];

export const CreateEventModal = ({ open, onOpenChange }: CreateEventModalProps) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<FormData>({});
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [isPublishing, setIsPublishing] = useState(false);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Load from localStorage on mount
  useEffect(() => {
    if (open) {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        try {
          setFormData(JSON.parse(saved));
        } catch (e) {
          // Ignore parse errors
        }
      }
    }
  }, [open]);

  // Save to localStorage whenever formData changes
  useEffect(() => {
    if (Object.keys(formData).length > 0) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(formData));
    }
  }, [formData]);

  const hasUnsavedChanges = Object.keys(formData).length > 0;

  // Calculate total steps based on activity and transport selection
  const getMaxSteps = () => {
    let steps = formData.activity && routeRequiredActivities.includes(formData.activity) ? 6 : 5;
    // Add transport details step if public or car selected
    if (formData.transportation && formData.transportation !== "none") {
      steps += 1;
    }
    // Add preview step
    steps += 1;
    return steps;
  };

  const totalSteps = getMaxSteps();
  const progressPercentage = (step / totalSteps) * 100;

  const handleClose = () => {
    if (hasUnsavedChanges) {
      setShowConfirmDialog(true);
    } else {
      onOpenChange(false);
      resetForm();
    }
  };

  const handleDiscard = () => {
    localStorage.removeItem(STORAGE_KEY);
    setFormData({});
    setStep(1);
    setShowConfirmDialog(false);
    onOpenChange(false);
  };

  const handleContinueEditing = () => {
    setShowConfirmDialog(false);
  };

  const resetForm = () => {
    setFormData({});
    setStep(1);
  };

  const handlePublishEvent = async () => {
    if (!formData.eventName || !formData.date || !formData.time || !formData.participants || !formData.activity) {
      toast({
        title: "Missing information",
        description: "Please fill in all required fields",
        variant: "destructive",
      });
      return;
    }

    setIsPublishing(true);

    try {
      // Calculate days until event
      const daysUntil = differenceInDays(formData.date, new Date());
      const daysUntilText = daysUntil === 0 ? "Today" : daysUntil === 1 ? "Tomorrow" : `in ${daysUntil} days`;

      // Determine departure location based on transportation
      let departureLocation = "To be confirmed";
      if (formData.transportation === "public" && formData.meetingPoint) {
        departureLocation = formData.meetingPoint;
      } else if (formData.transportation === "car" && formData.pickupLocation) {
        departureLocation = formData.pickupLocation;
      }

      // Use route image if available, otherwise a default activity image
      const activityImages: Record<ActivityType, string> = {
        Hiking: "/src/assets/activity-hiking.jpg",
        Cycling: "/src/assets/activity-cycling.jpg",
        Climbing: "/src/assets/activity-climbing.jpg",
        Skiing: "/src/assets/event-snow-peak.jpg",
        Bouldering: "/src/assets/activity-climbing.jpg",
        Social: "/src/assets/mission-community.jpg",
      };

      const eventData = {
        title: formData.eventName,
        event_date: format(formData.date, "yyyy-MM-dd"),
        time: formData.time,
        days_until: daysUntilText,
        image: formData.route?.image || activityImages[formData.activity] || "/src/assets/hero-mountain.jpg",
        organizer_name: "You",
        organizer_avatar: null,
        departure_location: departureLocation,
        departure_transport: formData.transportation || "none",
        activity_type: formData.activity,
        activity_difficulty: formData.route?.difficulty || "M",
        stats_distance: formData.route?.distance || "To be confirmed",
        stats_elevation: formData.route?.elevation || "To be confirmed",
        stats_total_height: formData.route?.elevation || "To be confirmed",
        stats_descent: formData.route?.elevation || null,
        participants_coming: 0,
        participants_available: parseInt(formData.participants),
        participants_waitlist: null,
      };

      const { error } = await supabase.from("events").insert(eventData);

      if (error) throw error;

      toast({
        title: "Event created!",
        description: "Your event has been published successfully",
      });

      // Invalidate events query to refresh the list
      queryClient.invalidateQueries({ queryKey: ["events"] });

      // Clean up and close
      localStorage.removeItem(STORAGE_KEY);
      setFormData({});
      setStep(1);
      onOpenChange(false);
    } catch (error) {
      console.error("Error creating event:", error);
      toast({
        title: "Error",
        description: "Failed to create event. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsPublishing(false);
    }
  };

  const handleActivitySelect = (activity: ActivityType) => {
    setFormData({ ...formData, activity });
    
    // Determine next step based on activity
    if (routeRequiredActivities.includes(activity)) {
      setStep(2);
    } else {
      setStep(3); // Skip route selection
    }
  };

  const handleBack = () => {
    if (step > 1) {
      // Handle skipped route step
      if (step === 3 && formData.activity && !routeRequiredActivities.includes(formData.activity)) {
        setStep(1);
      } 
      // Handle back from preview when transport details was skipped
      else if (step === 8 && formData.transportation === "none") {
        setStep(6);
      }
      else {
        setStep(step - 1);
      }
    }
  };

  const handleNext = () => {
    // Handle conditional navigation after transportation selection
    if (step === 6 && formData.transportation === "none") {
      // Skip transport details, go directly to preview
      setStep(step + 2);
    } else {
      setStep(step + 1);
    }
  };

  const renderStepContent = () => {
    if (step === 1) {
      return (
        <div className="space-y-4">
          <p className="text-muted-foreground text-center">
            What adventure are you planning? Pick your activity and let's get the group together!
          </p>
          <div className="grid grid-cols-2 gap-4">
            {activities.map(({ type, icon }) => (
              <button
                key={type}
                onClick={() => handleActivitySelect(type)}
                className={`flex flex-col items-center justify-center gap-3 p-6 rounded-lg border-2 transition-all hover:border-primary hover:bg-accent ${
                  formData.activity === type ? "border-primary bg-accent" : "border-border"
                }`}
              >
                <FontAwesomeIcon icon={icon} className="text-4xl text-primary" />
                <span className="font-medium">{type}</span>
              </button>
            ))}
          </div>
        </div>
      );
    }

    if (step === 2) {
      return (
        <div className="space-y-6">
          <p className="text-muted-foreground text-center">
            Pick a route for your group
          </p>
          <div className="overflow-y-auto max-h-[60vh]">
            <RoutesList 
              routes={routes} 
              onRouteSelect={(route) => {
                setFormData({ ...formData, route });
                handleNext();
              }}
              selectedRouteId={formData.route?.id}
            />
          </div>
        </div>
      );
    }

    if (step === 3) {
      return (
        <div className="space-y-6">
          <p className="text-muted-foreground text-center">
            When are you heading out? Choose a date and time that works for everyone!
          </p>
          
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="date">Date</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn(
                      "w-full justify-start text-left font-normal",
                      !formData.date && "text-muted-foreground"
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {formData.date ? format(formData.date, "PPP") : "Pick a date"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={formData.date}
                    onSelect={(date) => setFormData({ ...formData, date })}
                    disabled={(date) => date < new Date()}
                    initialFocus
                    className="pointer-events-auto"
                  />
                </PopoverContent>
              </Popover>
            </div>

            <div className="space-y-2">
              <Label htmlFor="time">Time</Label>
              <Input
                id="time"
                type="time"
                value={formData.time || ""}
                onChange={(e) => setFormData({ ...formData, time: e.target.value })}
              />
            </div>

            <Button onClick={handleNext} className="w-full" disabled={!formData.date || !formData.time}>
              Continue
            </Button>
          </div>
        </div>
      );
    }

    if (step === 4) {
      return (
        <div className="space-y-6">
          <p className="text-muted-foreground text-center">
            Tell us about your event! Give it a catchy name and let people know how many can join.
          </p>
          
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="eventName">Event name</Label>
              <Input
                id="eventName"
                placeholder="e.g. Sunrise Summit Hike"
                value={formData.eventName || ""}
                onChange={(e) => setFormData({ ...formData, eventName: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="participants">Number of participants</Label>
              <Input
                id="participants"
                type="number"
                min="1"
                placeholder="e.g. 10"
                value={formData.participants || ""}
                onChange={(e) => setFormData({ ...formData, participants: e.target.value })}
              />
            </div>

            <Button onClick={handleNext} className="w-full" disabled={!formData.eventName || !formData.participants}>
              Continue
            </Button>
          </div>
        </div>
      );
    }

    if (step === 5) {
      return (
        <div className="space-y-6">
          <p className="text-muted-foreground text-center">
            Share the details! What should people know about this adventure?
          </p>
          
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="description">Event description</Label>
              <Textarea
                id="description"
                placeholder="Tell people what to expect, what to bring, difficulty level..."
                rows={6}
                value={formData.description || ""}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              />
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="disclaimer"
                checked={formData.addDisclaimer || false}
                onCheckedChange={(checked) => setFormData({ ...formData, addDisclaimer: checked as boolean })}
              />
              <Label htmlFor="disclaimer" className="text-sm font-normal cursor-pointer">
                Add disclaimer (participants join at their own risk)
              </Label>
            </div>

            <Button onClick={handleNext} className="w-full" disabled={!formData.description}>
              Continue
            </Button>
          </div>
        </div>
      );
    }

    if (step === 6) {
      return (
        <div className="space-y-6">
          <p className="text-muted-foreground text-center">
            How will people get there? Let them know what transport options work best!
          </p>
          
          <div className="space-y-4">
            <Label>Transportation options</Label>
            <div className="grid grid-cols-1 gap-3">
              <Button
                type="button"
                variant={formData.transportation === "public" ? "default" : "outline"}
                className="h-auto py-4 justify-start"
                onClick={() => setFormData({ ...formData, transportation: "public" })}
              >
                Public transport
              </Button>
              <Button
                type="button"
                variant={formData.transportation === "car" ? "default" : "outline"}
                className="h-auto py-4 justify-start"
                onClick={() => setFormData({ ...formData, transportation: "car" })}
              >
                By car
              </Button>
              <Button
                type="button"
                variant={formData.transportation === "none" ? "default" : "outline"}
                className="h-auto py-4 justify-start"
                onClick={() => setFormData({ ...formData, transportation: "none" })}
              >
                No transport needed
              </Button>
            </div>

            <Button onClick={handleNext} className="w-full" disabled={!formData.transportation}>
              Continue
            </Button>
          </div>
        </div>
      );
    }

    if (step === 7) {
      // Transport details step (conditional)
      if (formData.transportation === "public") {
        return (
          <div className="space-y-6">
            <p className="text-muted-foreground text-center">
              Great! Let's sort out the public transport details.
            </p>
            
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="meetingPoint">Meeting point</Label>
                <Input
                  id="meetingPoint"
                  placeholder="e.g. Main Station, Platform 3"
                  value={formData.meetingPoint || ""}
                  onChange={(e) => setFormData({ ...formData, meetingPoint: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="ticketCost">Ticket cost (optional)</Label>
                <Input
                  id="ticketCost"
                  type="number"
                  placeholder="e.g. 15"
                  value={formData.ticketCost || ""}
                  onChange={(e) => setFormData({ ...formData, ticketCost: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="transportInstructions">Instructions (optional)</Label>
                <Textarea
                  id="transportInstructions"
                  placeholder="Any additional transport details..."
                  rows={4}
                  value={formData.transportInstructions || ""}
                  onChange={(e) => setFormData({ ...formData, transportInstructions: e.target.value })}
                />
              </div>

              <Button onClick={handleNext} className="w-full" disabled={!formData.meetingPoint}>
                Continue
              </Button>
            </div>
          </div>
        );
      } else if (formData.transportation === "car") {
        return (
          <div className="space-y-6">
            <p className="text-muted-foreground text-center">
              Perfect! Share the details about carpooling.
            </p>
            
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="pickupLocation">Pick up location</Label>
                <Input
                  id="pickupLocation"
                  placeholder="e.g. City Center Parking"
                  value={formData.pickupLocation || ""}
                  onChange={(e) => setFormData({ ...formData, pickupLocation: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="fuelCost">Fuel cost per person (optional)</Label>
                <Input
                  id="fuelCost"
                  type="number"
                  placeholder="e.g. 10"
                  value={formData.fuelCost || ""}
                  onChange={(e) => setFormData({ ...formData, fuelCost: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="carDescription">Car description (optional)</Label>
                <Textarea
                  id="carDescription"
                  placeholder="Car model, color, available seats..."
                  rows={4}
                  value={formData.carDescription || ""}
                  onChange={(e) => setFormData({ ...formData, carDescription: e.target.value })}
                />
              </div>

              <Button onClick={handleNext} className="w-full" disabled={!formData.pickupLocation}>
                Continue
              </Button>
            </div>
          </div>
        );
      }
    }

    if (step === 8) {
      // Event preview step
      return (
        <div className="space-y-6">
          <p className="text-muted-foreground text-center">
            Here's how your event looks! Ready to share it with the world?
          </p>
          
          <div className="space-y-4 p-6 border rounded-lg bg-accent/50">
            <div>
              <h3 className="font-semibold text-lg">{formData.eventName}</h3>
              <p className="text-sm text-muted-foreground">{formData.activity}</p>
            </div>

            {formData.route && (
              <div>
                <span className="font-medium text-sm">Route:</span>
                <p className="text-sm text-muted-foreground mt-1">{formData.route.title}</p>
              </div>
            )}

            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="font-medium">Date:</span> {formData.date ? format(formData.date, "PPP") : ""}
              </div>
              <div>
                <span className="font-medium">Time:</span> {formData.time}
              </div>
              <div>
                <span className="font-medium">Participants:</span> {formData.participants}
              </div>
              <div>
                <span className="font-medium">Transport:</span> {formData.transportation}
              </div>
            </div>

            {formData.description && (
              <div>
                <span className="font-medium text-sm">Description:</span>
                <p className="text-sm text-muted-foreground mt-1">{formData.description}</p>
              </div>
            )}

            {formData.transportation === "public" && formData.meetingPoint && (
              <div>
                <span className="font-medium text-sm">Meeting point:</span>
                <p className="text-sm text-muted-foreground mt-1">{formData.meetingPoint}</p>
              </div>
            )}

            {formData.transportation === "car" && formData.pickupLocation && (
              <div>
                <span className="font-medium text-sm">Pick up location:</span>
                <p className="text-sm text-muted-foreground mt-1">{formData.pickupLocation}</p>
              </div>
            )}
          </div>

          <div className="flex gap-3">
            <Button variant="outline" onClick={() => {
              localStorage.removeItem(STORAGE_KEY);
              setFormData({});
              setStep(1);
            }} className="flex-1" disabled={isPublishing}>
              Cancel all
            </Button>
            <Button onClick={handlePublishEvent} className="flex-1" disabled={isPublishing}>
              {isPublishing ? "Publishing..." : "Publish event"}
            </Button>
          </div>
        </div>
      );
    }
  };

  const getStepTitle = () => {
    if (step === 1) return "Choose your activity";
    if (step === 2) return "Pick a route for your group";
    if (step === 3) return "Event date and time";
    if (step === 4) return "Event details";
    if (step === 5) return "Event description";
    if (step === 6) return "Transportation options";
    if (step === 7) {
      if (formData.transportation === "public") return "Public transport details";
      if (formData.transportation === "car") return "Car details";
    }
    if (step === 8) return "Event preview";
    return "";
  };

  return (
    <>
      <Dialog open={open} onOpenChange={(newOpen) => {
        if (!newOpen) {
          handleClose();
        }
      }}>
        <DialogContent className="h-screen max-w-full w-full m-0 rounded-none flex flex-col" onPointerDownOutside={(e) => e.preventDefault()}>
          <button
            onClick={handleClose}
            className="absolute right-6 top-6 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 z-10"
          >
            <X className="h-5 w-5" />
            <span className="sr-only">Close</span>
          </button>

          <DialogHeader className="px-6 pt-6">
            <DialogTitle className="text-3xl">{getStepTitle()}</DialogTitle>
          </DialogHeader>

          <div className="flex-1 flex flex-col overflow-hidden">
            <div className="px-6 pb-4">
              {/* Progress indicator with back button */}
              <div className="space-y-2 max-w-3xl mx-auto">
                <div className="flex items-center gap-4">
                  {step > 1 && (
                    <Button
                      variant="ghost"
                      onClick={handleBack}
                      size="sm"
                      className="gap-2 shrink-0"
                    >
                      <ChevronLeft className="h-4 w-4" />
                      Back
                    </Button>
                  )}
                  <div className="flex-1 space-y-2">
                    <div className="flex justify-between text-sm text-muted-foreground">
                      <span>Step {step} of {totalSteps}</span>
                      <span>{Math.round(progressPercentage)}%</span>
                    </div>
                    <Progress value={progressPercentage} />
                  </div>
                </div>
              </div>
            </div>

            {/* Step content */}
            <div className="flex-1 overflow-y-auto px-6 pb-6">
              <div className="max-w-3xl mx-auto">
                {renderStepContent()}
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Confirmation dialog */}
      <AlertDialog open={showConfirmDialog} onOpenChange={setShowConfirmDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>You have unsaved changes</AlertDialogTitle>
            <AlertDialogDescription>
              What would you like to do?
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={handleContinueEditing}>
              Continue editing
            </AlertDialogCancel>
            <AlertDialogAction onClick={handleDiscard}>
              Discard
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
};
