import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, MapPin, Clock, Users } from "lucide-react";

const events = [
  {
    id: "1",
    title: "Computer Science Workshop",
    date: "Dec 20, 2025",
    time: "2:00 PM - 5:00 PM",
    location: "University Hall A",
    attendees: 45,
    type: "Workshop",
  },
  {
    id: "2",
    title: "Mathematics Competition",
    date: "Dec 22, 2025",
    time: "9:00 AM - 12:00 PM",
    location: "Main Auditorium",
    attendees: 120,
    type: "Competition",
  },
  {
    id: "3",
    title: "AI & Machine Learning Seminar",
    date: "Dec 25, 2025",
    time: "10:00 AM - 1:00 PM",
    location: "Tech Center Room 101",
    attendees: 80,
    type: "Seminar",
  },
  {
    id: "4",
    title: "Study Group Meetup",
    date: "Dec 28, 2025",
    time: "3:00 PM - 6:00 PM",
    location: "Library Study Room",
    attendees: 15,
    type: "Meetup",
  },
];

const typeColors: Record<string, string> = {
  Workshop: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
  Competition: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
  Seminar: "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400",
  Meetup: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
};

export default function EventsPage() {
  return (
    <div className="p-6 space-y-6 max-w-4xl mx-auto">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold" data-testid="text-events-title">Students Event</h2>
          <p className="text-muted-foreground">Discover and join upcoming academic events</p>
        </div>
        <Button className="gap-2" data-testid="button-create-event">
          <Calendar className="h-4 w-4" />
          Create Event
        </Button>
      </div>

      <div className="space-y-4">
        {events.map((event, index) => (
          <motion.div
            key={event.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className="hover-elevate" data-testid={`card-event-${event.id}`}>
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <h3 className="text-xl font-semibold">{event.title}</h3>
                      <Badge className={typeColors[event.type]}>{event.type}</Badge>
                    </div>
                    
                    <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        <span>{event.date}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        <span>{event.time}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin className="h-4 w-4" />
                        <span>{event.location}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="h-4 w-4" />
                        <span>{event.attendees} attending</span>
                      </div>
                    </div>
                  </div>

                  <Button>Register</Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {events.length === 0 && (
        <Card>
          <CardContent className="p-12 text-center">
            <Calendar className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
            <h3 className="font-semibold mb-2">No upcoming events</h3>
            <p className="text-muted-foreground mb-4">
              Check back later for new academic events and workshops.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
