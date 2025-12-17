import { useState } from "react";
import { Switch, Route, useLocation, Redirect } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";
import { StatsSidebar } from "@/components/stats-sidebar";
import { Header } from "@/components/header";
import { useAuth } from "@/hooks/use-auth";

import NotFound from "@/pages/not-found";
import LandingPage from "@/pages/landing";
import HomePage from "@/pages/home";
import QAPage from "@/pages/qa";
import SmartFocusPage from "@/pages/smart-focus";
import AIAssistantPage from "@/pages/ai-assistant";
import ExamBankPage from "@/pages/exam-bank";
import StatisticsPage from "@/pages/statistics";
import StudyRoomsPage from "@/pages/study-rooms";
import EventsPage from "@/pages/events";
import DetoxPage from "@/pages/detox";

const pageTitles: Record<string, string> = {
  "/home": "Home Community",
  "/qa": "Student Q&A",
  "/smart-focus": "Smart Focus",
  "/ai-assistant": "Ai Assistante",
  "/exam-bank": "Exam Bank",
  "/statistics": "Statistics",
  "/study-rooms": "Live Study Rooms",
  "/events": "Students Event",
  "/detox": "Student Detox",
};

function AuthenticatedLayout() {
  const [location] = useLocation();
  const [activeSegment, setActiveSegment] = useState<"services" | "stats">(
    location === "/statistics" ? "stats" : "services"
  );

  const handleSegmentChange = (segment: "services" | "stats") => {
    setActiveSegment(segment);
    if (segment === "stats") {
      window.location.href = "/statistics";
    } else if (location === "/statistics") {
      window.location.href = "/home";
    }
  };

  const pageTitle = pageTitles[location] || "InspirX";
  const isStatsPage = location === "/statistics";

  const style = {
    "--sidebar-width": "16rem",
    "--sidebar-width-icon": "3rem",
  };

  return (
    <SidebarProvider style={style as React.CSSProperties}>
      <div className="flex h-screen w-full bg-background">
        {isStatsPage ? (
          <StatsSidebar activeSegment={activeSegment} onSegmentChange={handleSegmentChange} />
        ) : (
          <AppSidebar activeSegment={activeSegment} onSegmentChange={handleSegmentChange} />
        )}
        <div className="flex flex-col flex-1 overflow-hidden">
          <Header title={pageTitle} />
          <main className="flex-1 overflow-auto">
            <Switch>
              <Route path="/home" component={HomePage} />
              <Route path="/qa" component={QAPage} />
              <Route path="/smart-focus" component={SmartFocusPage} />
              <Route path="/ai-assistant" component={AIAssistantPage} />
              <Route path="/exam-bank" component={ExamBankPage} />
              <Route path="/statistics" component={StatisticsPage} />
              <Route path="/study-rooms" component={StudyRoomsPage} />
              <Route path="/events" component={EventsPage} />
              <Route path="/detox" component={DetoxPage} />
              <Route component={NotFound} />
            </Switch>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}

function Router() {
  const { user, isLoading, isAuthenticated } = useAuth();
  const [location] = useLocation();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <LandingPage />;
  }

  if (location === "/") {
    return <Redirect to="/home" />;
  }

  return <AuthenticatedLayout />;
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
