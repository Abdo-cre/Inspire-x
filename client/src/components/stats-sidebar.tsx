import { Link } from "wouter";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarFooter,
} from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Target, Settings, Plus, Flame, Trophy } from "lucide-react";

interface StatsUser {
  id: string;
  name: string;
  avatar?: string;
  studyHours: string;
  streak: number;
  rank?: number;
}

const weeklyGrinders: StatsUser[] = [
  { id: "1", name: "You", studyHours: "43h", streak: 5, rank: 1 },
  { id: "2", name: "OUSSAAMA", studyHours: "2h", streak: 1 },
  { id: "3", name: "OUSSAAMA", studyHours: "2h", streak: 1 },
  { id: "4", name: "OUSSAAMA", studyHours: "2h", streak: 1 },
  { id: "5", name: "OUSSAAMA", studyHours: "2h", streak: 1 },
  { id: "6", name: "OUSSAAMA", studyHours: "2h", streak: 1 },
];

interface StatsSidebarProps {
  activeSegment: "services" | "stats";
  onSegmentChange: (segment: "services" | "stats") => void;
}

export function StatsSidebar({ activeSegment, onSegmentChange }: StatsSidebarProps) {
  return (
    <Sidebar className="border-r border-sidebar-border">
      <SidebarHeader className="p-4">
        <Link href="/home">
          <div className="flex items-center gap-2 cursor-pointer" data-testid="link-logo-stats">
            <span className="text-2xl font-bold text-foreground">Inspir</span>
            <span className="text-2xl font-bold text-primary">X</span>
          </div>
        </Link>
        
        <div className="flex mt-6 bg-muted rounded-lg p-1">
          <Button
            variant={activeSegment === "services" ? "default" : "ghost"}
            size="sm"
            className="flex-1 gap-1"
            onClick={() => onSegmentChange("services")}
            data-testid="button-services-tab-stats"
          >
            <Target className="h-4 w-4" />
            Services
          </Button>
          <Button
            variant={activeSegment === "stats" ? "default" : "ghost"}
            size="sm"
            className="flex-1 gap-1"
            onClick={() => onSegmentChange("stats")}
            data-testid="button-stats-tab-stats"
          >
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 3v18h18" />
              <path d="M18 17V9" />
              <path d="M13 17V5" />
              <path d="M8 17v-3" />
            </svg>
            Stats
          </Button>
        </div>
      </SidebarHeader>

      <SidebarContent className="px-4">
        <SidebarGroup>
          <SidebarGroupLabel className="text-lg font-semibold text-foreground px-0">
            This Week Grinders
          </SidebarGroupLabel>
          <SidebarGroupContent className="space-y-2 mt-2">
            {weeklyGrinders.map((user, index) => (
              <div
                key={user.id}
                className={`flex items-center gap-3 p-2 rounded-lg ${
                  user.rank === 1 ? "bg-primary/10" : "hover-elevate"
                }`}
                data-testid={`grinder-${user.id}`}
              >
                {user.rank === 1 && (
                  <Trophy className="h-5 w-5 text-yellow-500" />
                )}
                <Avatar className="h-8 w-8">
                  <AvatarImage src={user.avatar} />
                  <AvatarFallback className={user.rank === 1 ? "bg-primary text-primary-foreground" : ""}>
                    {user.name.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{user.name}</p>
                </div>
                <div className="flex items-center gap-1">
                  <Flame className="h-4 w-4 text-orange-500" />
                  <span className="text-xs text-muted-foreground">{user.streak}</span>
                </div>
                <span className="text-sm text-muted-foreground">{user.studyHours}</span>
              </div>
            ))}
          </SidebarGroupContent>
        </SidebarGroup>

        <Button variant="outline" className="w-full mt-4 gap-2" data-testid="button-add-friend">
          <Plus className="h-4 w-4" />
          Add Friend
        </Button>
      </SidebarContent>

      <SidebarFooter className="p-4">
        <Button 
          variant="outline" 
          className="w-full gap-2"
          data-testid="button-settings-stats"
        >
          <Settings className="h-4 w-4" />
          Settings
        </Button>
      </SidebarFooter>
    </Sidebar>
  );
}
