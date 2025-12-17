import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { 
  Heart, 
  Sun, 
  Moon, 
  Leaf, 
  Music, 
  Wind,
  Coffee,
  BookOpen
} from "lucide-react";

const wellnessActivities = [
  { id: "1", title: "Breathing Exercise", icon: Wind, duration: "5 min", color: "text-blue-500" },
  { id: "2", title: "Meditation Session", icon: Leaf, duration: "10 min", color: "text-green-500" },
  { id: "3", title: "Relaxing Music", icon: Music, duration: "15 min", color: "text-purple-500" },
  { id: "4", title: "Morning Routine", icon: Sun, duration: "20 min", color: "text-yellow-500" },
  { id: "5", title: "Evening Wind Down", icon: Moon, duration: "15 min", color: "text-indigo-500" },
  { id: "6", title: "Coffee Break", icon: Coffee, duration: "10 min", color: "text-amber-600" },
];

const dailyGoals = [
  { id: "1", title: "Screen-free hours", current: 4, target: 6 },
  { id: "2", title: "Water intake (glasses)", current: 5, target: 8 },
  { id: "3", title: "Stretching breaks", current: 2, target: 4 },
  { id: "4", title: "Outdoor time (min)", current: 20, target: 30 },
];

export default function DetoxPage() {
  return (
    <div className="p-6 space-y-6 max-w-4xl mx-auto">
      <div>
        <h2 className="text-2xl font-bold" data-testid="text-detox-title">Student Detox</h2>
        <p className="text-muted-foreground">Take a break and focus on your wellbeing</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Heart className="h-5 w-5 text-primary" />
              Daily Wellness Goals
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {dailyGoals.map((goal, index) => (
              <motion.div
                key={goal.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="space-y-2"
              >
                <div className="flex justify-between text-sm">
                  <span className="font-medium">{goal.title}</span>
                  <span className="text-muted-foreground">
                    {goal.current}/{goal.target}
                  </span>
                </div>
                <Progress 
                  value={(goal.current / goal.target) * 100} 
                  className="h-2"
                />
              </motion.div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-primary" />
              Wellness Tips
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-4 bg-primary/5 rounded-lg">
              <p className="text-sm font-medium mb-2">Tip of the Day</p>
              <p className="text-muted-foreground text-sm">
                Take a 5-minute break every 25 minutes of studying. 
                This helps maintain focus and prevents mental fatigue.
              </p>
            </div>
            <div className="p-4 bg-muted rounded-lg">
              <p className="text-sm font-medium mb-2">Did you know?</p>
              <p className="text-muted-foreground text-sm">
                Regular breaks can improve productivity by up to 30% 
                and reduce stress levels significantly.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      <div>
        <h3 className="text-xl font-semibold mb-4">Wellness Activities</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {wellnessActivities.map((activity, index) => (
            <motion.div
              key={activity.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card 
                className="hover-elevate cursor-pointer" 
                data-testid={`card-activity-${activity.id}`}
              >
                <CardContent className="p-6 flex items-center gap-4">
                  <div className={`p-3 rounded-lg bg-muted ${activity.color}`}>
                    <activity.icon className="h-6 w-6" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium">{activity.title}</h4>
                    <p className="text-sm text-muted-foreground">{activity.duration}</p>
                  </div>
                  <Button size="sm" variant="outline">Start</Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>

      <Card className="bg-gradient-to-r from-primary/10 to-primary/5">
        <CardContent className="p-8 text-center">
          <Heart className="h-12 w-12 mx-auto mb-4 text-primary" />
          <h3 className="text-xl font-semibold mb-2">Remember to take care of yourself</h3>
          <p className="text-muted-foreground mb-4 max-w-md mx-auto">
            Your mental health is just as important as your academic success. 
            Take breaks when needed and practice self-care regularly.
          </p>
          <Button>Start Relaxation Session</Button>
        </CardContent>
      </Card>
    </div>
  );
}
