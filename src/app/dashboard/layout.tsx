"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { 
  SidebarProvider, 
  Sidebar, 
  SidebarContent, 
  SidebarHeader, 
  SidebarMenu, 
  SidebarMenuItem, 
  SidebarMenuButton, 
  SidebarTrigger, 
  SidebarInset,
  SidebarFooter
} from "@/components/ui/sidebar";
import { 
  LayoutDashboard, 
  Users, 
  Calendar, 
  BookOpen, 
  ClipboardList, 
  Settings, 
  LogOut, 
  ShieldCheck,
  BarChart3,
  UserCircle,
  Clock,
  GraduationCap
} from "lucide-react";
import { User } from "@/lib/types";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (!savedUser) {
      router.push("/login");
    } else {
      setUser(JSON.parse(savedUser));
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem("user");
    router.push("/login");
  };

  if (!user) return null;

  const navigationItems = [
    { title: "Dashboard", icon: LayoutDashboard, href: "/dashboard", roles: ["PRINCIPAL", "VICE_PRINCIPAL", "ADMIN", "FACULTY", "STUDENT", "HOD"] },
    { title: "Institutional Analytics", icon: BarChart3, href: "/dashboard/principal", roles: ["PRINCIPAL", "VICE_PRINCIPAL"] },
    { title: "User Management", icon: Users, href: "/dashboard/admin/users", roles: ["ADMIN"] },
    { title: "Timetable Management", icon: Calendar, href: "/dashboard/admin/timetable", roles: ["ADMIN", "HOD"] },
    { title: "Course Materials", icon: BookOpen, href: "/dashboard/faculty/courses", roles: ["FACULTY", "STUDENT"] },
    { title: "Marks & Assessments", icon: ClipboardList, href: "/dashboard/faculty/marks", roles: ["FACULTY", "HOD", "COE"] },
    { title: "My Grades", icon: GraduationCap, href: "/dashboard/student/marks", roles: ["STUDENT"] },
    { title: "Attendance", icon: Clock, href: "/dashboard/attendance", roles: ["FACULTY", "STUDENT"] },
    { title: "Settings", icon: Settings, href: "/dashboard/settings", roles: ["PRINCIPAL", "ADMIN", "FACULTY", "STUDENT"] },
  ].filter(item => item.roles.includes(user.role));

  return (
    <SidebarProvider>
      <div className="flex min-h-screen bg-background w-full">
        <Sidebar className="border-r border-border/40 shadow-xl">
          <SidebarHeader className="h-16 flex items-center px-6 border-b border-border/40">
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center text-primary-foreground">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <span className="font-bold text-lg tracking-tight text-primary">UniNexus</span>
            </div>
          </SidebarHeader>
          <SidebarContent className="p-4">
            <SidebarMenu>
              {navigationItems.map((item) => (
                <SidebarMenuItem key={item.href}>
                  <SidebarMenuButton 
                    asChild 
                    isActive={pathname === item.href}
                    tooltip={item.title}
                    className="h-11 rounded-lg transition-colors hover:bg-primary/10 data-[active=true]:bg-primary data-[active=true]:text-primary-foreground"
                  >
                    <a href={item.href} className="flex items-center gap-3 w-full">
                      <item.icon className="h-5 w-5" />
                      <span className="font-medium">{item.title}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarContent>
          <SidebarFooter className="p-4 border-t border-border/40">
            <div className="flex items-center gap-3 px-2 py-3 mb-2">
              <Avatar className="h-10 w-10 border-2 border-primary/20">
                <AvatarImage src={user.avatarUrl} />
                <AvatarFallback className="bg-primary/10 text-primary">{user.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div className="flex flex-col overflow-hidden">
                <span className="text-sm font-semibold truncate">{user.name}</span>
                <span className="text-[10px] uppercase tracking-wider text-muted-foreground font-bold">{user.role.replace('_', ' ')}</span>
              </div>
            </div>
            <Button variant="ghost" className="w-full justify-start gap-3 h-10 text-destructive hover:bg-destructive/10 hover:text-destructive" onClick={handleLogout}>
              <LogOut className="h-4 w-4" />
              <span className="text-sm font-medium">Log Out</span>
            </Button>
          </SidebarFooter>
        </Sidebar>
        <SidebarInset className="flex-1 overflow-auto">
          <header className="h-16 flex items-center justify-between px-8 bg-white/50 backdrop-blur-sm border-b border-border/40 sticky top-0 z-30">
            <div className="flex items-center gap-4">
              <SidebarTrigger />
              <div className="h-4 w-[1px] bg-border mx-2" />
              <h2 className="font-semibold text-lg text-foreground capitalize">
                {pathname.split("/").pop() === "dashboard" ? "Overview" : pathname.split("/").pop()?.replace("-", " ")}
              </h2>
            </div>
            <div className="flex items-center gap-4">
              <Button variant="outline" size="sm" className="hidden sm:flex rounded-full px-4 border-primary/20 text-primary hover:bg-primary/5">
                Institutional ID: 2024-IMS
              </Button>
            </div>
          </header>
          <main className="p-8 max-w-7xl mx-auto w-full">
            {children}
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}