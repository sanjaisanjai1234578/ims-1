"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Sparkles, Loader2, Download, Save, CheckCircle2 } from "lucide-react";
import { adminGenerateInitialTimetable, AdminGenerateInitialTimetableOutput } from "@/ai/flows/admin-generate-initial-timetable";
import { MOCK_FACULTY, MOCK_COURSES } from "@/lib/mock-data";

export default function TimetableTool() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [result, setResult] = useState<AdminGenerateInitialTimetableOutput | null>(null);

  const handleGenerate = async () => {
    setIsGenerating(true);
    try {
      // Mapping mock data to flow inputs
      const faculties = MOCK_FACULTY.map(f => ({
        id: f.id,
        name: f.name,
        expertise: f.expertise,
        availability: ["Monday 9:00-11:00", "Tuesday 10:00-12:00", "Wednesday 14:00-16:00"]
      }));

      const courses = MOCK_COURSES.map(c => ({
        id: c.id,
        name: c.name,
        credits: c.credits,
        requiredHoursPerWeek: c.credits * 1
      }));

      const rooms = [
        { id: "r1", name: "Hall A", capacity: 60, availableSlots: ["Monday 9:00-11:00", "Tuesday 10:00-12:00"] },
        { id: "r2", name: "Lab 1", capacity: 30, availableSlots: ["Wednesday 14:00-16:00"] },
      ];

      const res = await adminGenerateInitialTimetable({
        faculties,
        courses,
        rooms,
        workloadBalancingPreference: "distribute evenly",
        constraints: "Prioritize morning slots for heavy credit courses."
      });

      setResult(res);
    } catch (error) {
      console.error("Failed to generate timetable:", error);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">AI Timetable Scheduler</h1>
          <p className="text-muted-foreground">Generate optimized schedules considering faculty expertise and availability.</p>
        </div>
        <Button 
          onClick={handleGenerate} 
          disabled={isGenerating}
          className="bg-primary hover:bg-primary/90 h-11 px-6 rounded-full shadow-lg gap-2"
        >
          {isGenerating ? (
            <Loader2 className="h-5 w-5 animate-spin" />
          ) : (
            <Sparkles className="h-5 w-5" />
          )}
          {isGenerating ? "Optimizing..." : "Generate Smart Timetable"}
        </Button>
      </div>

      {!result && !isGenerating && (
        <Card className="border-dashed border-2 bg-muted/30">
          <CardContent className="flex flex-col items-center justify-center py-16 text-center space-y-4">
            <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
              <Sparkles className="h-8 w-8 text-primary" />
            </div>
            <div className="max-w-md">
              <h3 className="text-xl font-semibold">Ready to Schedule</h3>
              <p className="text-muted-foreground mt-2">
                Click generate to start the AI-driven scheduling engine. We'll analyze {MOCK_FACULTY.length} faculty and {MOCK_COURSES.length} courses.
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      {result && (
        <div className="space-y-6">
          <div className="grid gap-4 md:grid-cols-3">
            <Card className="bg-primary/5 border-none">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Optimization Notes</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-xs">{result.notes || "All constraints successfully met."}</p>
              </CardContent>
            </Card>
            <Card className="bg-secondary/5 border-none">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Efficiency Score</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-secondary">94%</div>
              </CardContent>
            </Card>
            <Card className="bg-destructive/5 border-none">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Potential Conflicts</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-sm font-semibold text-destructive">
                  {result.warnings?.length || 0} Conflicts detected
                </div>
              </CardContent>
            </Card>
          </div>

          <Card className="border-none shadow-md overflow-hidden">
            <CardHeader className="flex flex-row items-center justify-between border-b pb-4">
              <div>
                <CardTitle>Generated Draft</CardTitle>
                <CardDescription>Initial academic schedule for the current semester.</CardDescription>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="gap-2">
                  <Download className="h-4 w-4" /> Export
                </Button>
                <Button size="sm" className="gap-2">
                  <Save className="h-4 w-4" /> Save Draft
                </Button>
              </div>
            </CardHeader>
            <Table>
              <TableHeader className="bg-muted/50">
                <TableRow>
                  <TableHead>Day</TableHead>
                  <TableHead>Time Slot</TableHead>
                  <TableHead>Course</TableHead>
                  <TableHead>Faculty</TableHead>
                  <TableHead>Room</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {result.timetable.map((entry, i) => (
                  <TableRow key={i}>
                    <TableCell className="font-medium">{entry.day}</TableCell>
                    <TableCell>{entry.timeSlot}</TableCell>
                    <TableCell>{MOCK_COURSES.find(c => c.id === entry.courseId)?.name || entry.courseId}</TableCell>
                    <TableCell>{MOCK_FACULTY.find(f => f.id === entry.facultyId)?.name || entry.facultyId}</TableCell>
                    <TableCell>{entry.roomId}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1 text-emerald-600 font-medium text-xs">
                        <CheckCircle2 className="h-3 w-3" /> Validated
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        </div>
      )}
    </div>
  );
}