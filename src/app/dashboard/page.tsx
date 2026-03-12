"use client";

import { useEffect, useState } from "react";
import { User } from "@/lib/types";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { 
  Users, 
  GraduationCap, 
  Clock, 
  Calendar, 
  TrendingUp, 
  Award, 
  FileText,
  AlertCircle
} from "lucide-react";
import { MOCK_STUDENTS, MOCK_FACULTY } from "@/lib/mock-data";

const data = [
  { name: 'Mon', attendance: 85, performance: 78 },
  { name: 'Tue', attendance: 88, performance: 82 },
  { name: 'Wed', attendance: 92, performance: 85 },
  { name: 'Thu', attendance: 84, performance: 80 },
  { name: 'Fri', attendance: 89, performance: 84 },
];

export default function DashboardPage() {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) setUser(JSON.parse(savedUser));
  }, []);

  if (!user) return null;

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Welcome back, {user.name}</h1>
        <p className="text-muted-foreground">Here is what's happening in UniNexus today.</p>
      </div>

      {/* Role specific highlights */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="dashboard-card border-none shadow-md bg-white">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Students</CardTitle>
            <Users className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{MOCK_STUDENTS.length * 100}+</div>
            <p className="text-xs text-muted-foreground">+2.5% from last semester</p>
          </CardContent>
        </Card>
        <Card className="dashboard-card border-none shadow-md bg-white">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Faculty Members</CardTitle>
            <GraduationCap className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{MOCK_FACULTY.length * 20}+</div>
            <p className="text-xs text-muted-foreground">All departments active</p>
          </CardContent>
        </Card>
        <Card className="dashboard-card border-none shadow-md bg-white">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Courses</CardTitle>
            <FileText className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">42</div>
            <p className="text-xs text-muted-foreground">Across 12 departments</p>
          </CardContent>
        </Card>
        <Card className="dashboard-card border-none shadow-md bg-white">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Current Attendance</CardTitle>
            <TrendingUp className="h-4 w-4 text-secondary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">92.4%</div>
            <p className="text-xs text-muted-foreground">+1.2% this week</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4 border-none shadow-md bg-white">
          <CardHeader>
            <CardTitle>Institutional Performance</CardTitle>
            <CardDescription>Academic and attendance trends across the week</CardDescription>
          </CardHeader>
          <CardContent className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorAttendance" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorPerformance" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--secondary))" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="hsl(var(--secondary))" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Area type="monotone" dataKey="attendance" stroke="hsl(var(--primary))" fillOpacity={1} fill="url(#colorAttendance)" />
                <Area type="monotone" dataKey="performance" stroke="hsl(var(--secondary))" fillOpacity={1} fill="url(#colorPerformance)" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
        <Card className="col-span-3 border-none shadow-md bg-white">
          <CardHeader>
            <CardTitle>Upcoming Events</CardTitle>
            <CardDescription>Scheduled institutional activities</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-start gap-4 p-3 rounded-lg border border-primary/5 hover:bg-primary/5 transition-colors cursor-pointer">
                <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <Award className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold">Semester Exam Prep Meeting</h4>
                  <p className="text-xs text-muted-foreground">Today at 2:00 PM • Conference Room A</p>
                </div>
              </div>
              <div className="flex items-start gap-4 p-3 rounded-lg border border-primary/5 hover:bg-primary/5 transition-colors cursor-pointer">
                <div className="h-10 w-10 rounded-full bg-secondary/10 flex items-center justify-center shrink-0">
                  <Calendar className="h-5 w-5 text-secondary" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold">Department Review</h4>
                  <p className="text-xs text-muted-foreground">Tomorrow at 10:00 AM • Online</p>
                </div>
              </div>
              <div className="flex items-start gap-4 p-3 rounded-lg border border-primary/5 hover:bg-primary/5 transition-colors cursor-pointer">
                <div className="h-10 w-10 rounded-full bg-destructive/10 flex items-center justify-center shrink-0">
                  <AlertCircle className="h-5 w-5 text-destructive" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold">Security Update Window</h4>
                  <p className="text-xs text-muted-foreground">Friday at 11:59 PM • System Wide</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}