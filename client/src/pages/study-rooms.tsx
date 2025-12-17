import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Video, Users, Clock, Plus } from "lucide-react";

const studyRooms = [
  { id: "1", name: "Math Study Group", participants: 5, duration: "2h 30m", isLive: true },
  { id: "2", name: "Physics Problem Solving", participants: 3, duration: "1h 15m", isLive: true },
  { id: "3", name: "Computer Science Basics", participants: 8, duration: "45m", isLive: false },
  { id: "4", name: "Biology Review Session", participants: 4, duration: "3h", isLive: true },
];

export default function StudyRoomsPage() {
  return (
    <div className="p-6 space-y-6 max-w-4xl mx-auto">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold" data-testid="text-study-rooms-title">Live Study Rooms</h2>
          <p className="text-muted-foreground">Join or create a study room to learn together</p>
        </div>
        <Button className="gap-2" data-testid="button-create-room">
          <Plus className="h-4 w-4" />
          Create Room
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {studyRooms.map((room, index) => (
          <motion.div
            key={room.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className="hover-elevate cursor-pointer" data-testid={`card-room-${room.id}`}>
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Video className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold">{room.name}</h3>
                      {room.isLive && (
                        <span className="inline-flex items-center gap-1 text-xs text-green-600">
                          <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                          Live now
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Users className="h-4 w-4" />
                    <span>{room.participants} participants</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    <span>{room.duration}</span>
                  </div>
                </div>

                <Button className="w-full mt-4" variant={room.isLive ? "default" : "outline"}>
                  {room.isLive ? "Join Room" : "View Details"}
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {studyRooms.length === 0 && (
        <Card>
          <CardContent className="p-12 text-center">
            <Video className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
            <h3 className="font-semibold mb-2">No active study rooms</h3>
            <p className="text-muted-foreground mb-4">
              Be the first to create a study room and invite others to join!
            </p>
            <Button>Create Study Room</Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
