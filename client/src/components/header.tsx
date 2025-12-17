import { Bell } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { useAuth } from "@/hooks/use-auth";

interface HeaderProps {
  title: string;
}

export function Header({ title }: HeaderProps) {
  const { user, isLoading } = useAuth();

  return (
    <header className="sticky top-0 z-50 flex items-center justify-between gap-4 px-6 py-4 bg-background border-b border-border">
      <div className="flex items-center gap-4">
        <SidebarTrigger data-testid="button-sidebar-toggle" />
        <h1 className="text-2xl font-bold text-foreground" data-testid="text-page-title">{title}</h1>
      </div>

      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" className="relative" data-testid="button-notifications">
          <Bell className="h-5 w-5" />
          <span className="absolute top-1 right-1 h-2 w-2 bg-primary rounded-full" />
        </Button>

        <div className="flex items-center gap-3">
          <Avatar className="h-10 w-10" data-testid="img-user-avatar">
            <AvatarImage src={user?.profileImageUrl || undefined} />
            <AvatarFallback>
              {user?.firstName?.charAt(0) || user?.email?.charAt(0) || "U"}
            </AvatarFallback>
          </Avatar>
          <div className="hidden md:block">
            <p className="text-sm font-medium" data-testid="text-username">
              {isLoading ? "..." : user?.firstName || user?.email?.split("@")[0] || "User"}
            </p>
            <p className="text-xs text-muted-foreground" data-testid="text-user-id">
              #{user?.id?.slice(-4) || "0000"}
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
