import { Link, useLocation } from "wouter";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
} from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { 
  Home, 
  Video, 
  Calendar, 
  Target, 
  Heart, 
  MessageCircleQuestion, 
  FileText, 
  Sparkles,
  Settings 
} from "lucide-react";

const serviceItems = [
  { title: "Home", url: "/home", icon: Home },
  { title: "Live Study Rooms", url: "/study-rooms", icon: Video },
  { title: "Students Event", url: "/events", icon: Calendar },
  { title: "Smart Focus", url: "/smart-focus", icon: Target },
  { title: "Student Detox", url: "/detox", icon: Heart },
  { title: "Student Q&A", url: "/qa", icon: MessageCircleQuestion },
  { title: "Exam Bank", url: "/exam-bank", icon: FileText },
];

interface AppSidebarProps {
  activeSegment: "services" | "stats";
  onSegmentChange: (segment: "services" | "stats") => void;
}

export function AppSidebar({ activeSegment, onSegmentChange }: AppSidebarProps) {
  const [location] = useLocation();

  return (
    <Sidebar className="border-r border-sidebar-border">
      <SidebarHeader className="p-4">
        <Link href="/home">
          <div className="flex items-center gap-2 cursor-pointer" data-testid="link-logo">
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
            data-testid="button-services-tab"
          >
            <Target className="h-4 w-4" />
            Services
          </Button>
          <Button
            variant={activeSegment === "stats" ? "default" : "ghost"}
            size="sm"
            className="flex-1 gap-1"
            onClick={() => onSegmentChange("stats")}
            data-testid="button-stats-tab"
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

      <SidebarContent className="px-2">
        {activeSegment === "services" ? (
          <SidebarGroup>
            <SidebarGroupContent>
              <SidebarMenu>
                {serviceItems.map((item) => {
                  const isActive = location === item.url;
                  return (
                    <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton 
                        asChild 
                        className={isActive ? "bg-primary/10 text-primary" : ""}
                      >
                        <Link href={item.url} data-testid={`link-${item.title.toLowerCase().replace(/\s+/g, '-')}`}>
                          <item.icon className={`h-5 w-5 ${isActive ? "text-primary" : ""}`} />
                          <span className="font-medium">{item.title}</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  );
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ) : null}
      </SidebarContent>

      <SidebarFooter className="p-4 space-y-2">
        <Link href="/ai-assistant">
          <Button 
            className="w-full gap-2 bg-primary text-primary-foreground" 
            data-testid="button-ai-assistant"
          >
            <Sparkles className="h-4 w-4" />
            AI Assistante
          </Button>
        </Link>
        
        <Button 
          variant="outline" 
          className="w-full gap-2"
          data-testid="button-settings"
        >
          <Settings className="h-4 w-4" />
          Settings
        </Button>
      </SidebarFooter>
    </Sidebar>
  );
}
