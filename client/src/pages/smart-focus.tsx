import { useState, useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Calendar } from "@/components/ui/calendar";
import { Skeleton } from "@/components/ui/skeleton";
import { 
  Play, 
  Clock, 
  Plus,
  CheckCircle,
  Circle,
  X
} from "lucide-react";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { Task } from "@shared/schema";

const timerOptions = [
  { label: "Start Timer", icon: Play, color: "text-primary" },
  { label: "pomodoro timer", icon: Clock, color: "text-orange-500" },
  { label: "study with me", icon: Play, color: "text-primary" },
];

export default function SmartFocusPage() {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [newTask, setNewTask] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("ANALYSE 3");
  const { toast } = useToast();

  const { data: tasks, isLoading } = useQuery<Task[]>({
    queryKey: ["/api/tasks"],
  });

  const createTaskMutation = useMutation({
    mutationFn: async (data: { title: string; category: string }) => {
      return apiRequest("POST", "/api/tasks", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/tasks"] });
      setNewTask("");
      toast({ title: "Task added!" });
    },
    onError: () => {
      toast({ title: "Failed to add task", variant: "destructive" });
    },
  });

  const toggleTaskMutation = useMutation({
    mutationFn: async ({ taskId, isCompleted }: { taskId: string; isCompleted: boolean }) => {
      return apiRequest("PATCH", `/api/tasks/${taskId}`, { isCompleted });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/tasks"] });
    },
  });

  const deleteTaskMutation = useMutation({
    mutationFn: async (taskId: string) => {
      return apiRequest("DELETE", `/api/tasks/${taskId}`, {});
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/tasks"] });
      toast({ title: "Task removed" });
    },
  });

  const handleAddTask = () => {
    if (!newTask.trim()) return;
    createTaskMutation.mutate({ title: newTask, category: selectedCategory });
  };

  const pendingTasks = tasks?.filter((t) => !t.isCompleted) || [];
  const completedTasks = tasks?.filter((t) => t.isCompleted) || [];

  const groupedTasks = pendingTasks.reduce((acc, task) => {
    const cat = task.category || "Personal";
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(task);
    return acc;
  }, {} as Record<string, Task[]>);

  const statsData = {
    completedTasks: completedTasks.length,
    upcomingTasks: pendingTasks.length,
    upcomingEvents: 5,
    upcomingExams: 12,
  };

  return (
    <div className="p-6 space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl font-bold">Today</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {isLoading ? (
              <div className="space-y-3">
                {Array.from({ length: 4 }).map((_, i) => (
                  <Skeleton key={i} className="h-10 w-full" />
                ))}
              </div>
            ) : (
              <AnimatePresence>
                {Object.entries(groupedTasks).map(([category, categoryTasks]) => (
                  <div key={category} className="space-y-2">
                    <h4 className="text-sm font-semibold text-primary uppercase tracking-wide">
                      {category}
                    </h4>
                    {categoryTasks.map((task) => (
                      <motion.div
                        key={task.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 20 }}
                        className="flex items-center gap-3 group"
                      >
                        <Checkbox
                          checked={task.isCompleted}
                          onCheckedChange={(checked) =>
                            toggleTaskMutation.mutate({ taskId: task.id, isCompleted: !!checked })
                          }
                          data-testid={`checkbox-task-${task.id}`}
                        />
                        <span className="flex-1 text-foreground" data-testid={`text-task-${task.id}`}>
                          {task.title}
                        </span>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="opacity-0 group-hover:opacity-100 transition-opacity"
                          onClick={() => deleteTaskMutation.mutate(task.id)}
                          data-testid={`button-delete-task-${task.id}`}
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </motion.div>
                    ))}
                  </div>
                ))}

                {pendingTasks.length === 0 && (
                  <p className="text-muted-foreground text-center py-4">
                    No tasks for today. Add one below!
                  </p>
                )}
              </AnimatePresence>
            )}

            {completedTasks.length > 0 && (
              <div className="space-y-2">
                <h4 className="text-xl font-bold">Finished To Today</h4>
                {completedTasks.slice(0, 3).map((task) => (
                  <motion.div
                    key={task.id}
                    className="flex items-center gap-3"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    <CheckCircle className="h-5 w-5 text-primary" />
                    <span className="text-muted-foreground line-through">
                      {task.title}
                    </span>
                  </motion.div>
                ))}
              </div>
            )}

            <div className="flex gap-2 mt-6">
              <Input
                placeholder="Write a task..."
                value={newTask}
                onChange={(e) => setNewTask(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleAddTask()}
                className="flex-1"
                data-testid="input-new-task"
              />
              <Button 
                onClick={handleAddTask} 
                disabled={createTaskMutation.isPending}
                data-testid="button-add-task"
              >
                Add
              </Button>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <div className="flex gap-3">
            {timerOptions.map((option) => (
              <Button
                key={option.label}
                variant="outline"
                className="flex-1 gap-2"
                data-testid={`button-${option.label.toLowerCase().replace(/\s+/g, '-')}`}
              >
                <option.icon className={`h-4 w-4 ${option.color}`} />
                <span className="text-sm">{option.label}</span>
              </Button>
            ))}
          </div>

          <Card>
            <CardContent className="p-4">
              <Calendar
                mode="single"
                selected={date}
                onSelect={setDate}
                className="w-full"
                data-testid="calendar"
              />
            </CardContent>
          </Card>

          <div className="grid grid-cols-2 gap-3">
            <Card>
              <CardContent className="p-4 flex items-center gap-3">
                <span className="text-2xl font-bold text-green-500">{statsData.completedTasks}</span>
                <span className="text-sm text-muted-foreground">Completed Tasks</span>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 flex items-center gap-3">
                <span className="text-2xl font-bold text-orange-500">{statsData.upcomingTasks}</span>
                <span className="text-sm text-muted-foreground">Upcoming tasks</span>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 flex items-center gap-3">
                <span className="text-2xl font-bold text-green-500">{statsData.upcomingEvents}</span>
                <span className="text-sm text-muted-foreground">Upcoming events</span>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 flex items-center gap-3">
                <span className="text-2xl font-bold text-primary">{statsData.upcomingExams}</span>
                <span className="text-sm text-muted-foreground">Upcoming Exam</span>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
