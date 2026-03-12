"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Lock, Save, FileCheck, Search } from "lucide-react";
import { MOCK_STUDENTS, MOCK_COURSES } from "@/lib/mock-data";

export default function MarksSubmission() {
  const [selectedCourse, setSelectedCourse] = useState("");
  const [marks, setMarks] = useState<Record<string, number>>({});
  const [isLocked, setIsLocked] = useState(false);

  const handleMarkChange = (studentId: string, value: string) => {
    const num = parseInt(value);
    if (!isNaN(num) && num >= 0 && num <= 100) {
      setMarks(prev => ({ ...prev, [studentId]: num }));
    }
  };

  const handleLockSubmission = () => {
    if (confirm("Once locked, marks cannot be modified without Controller of Examination approval. Proceed?")) {
      setIsLocked(true);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Marks Submission</h1>
          <p className="text-muted-foreground">Subject-level assessments and mark management.</p>
        </div>
        {isLocked && (
          <div className="bg-destructive/10 text-destructive px-4 py-2 rounded-full flex items-center gap-2 text-sm font-bold border border-destructive/20">
            <Lock className="h-4 w-4" /> Marks Locked
          </div>
        )}
      </div>

      <div className="flex gap-4 items-end">
        <div className="space-y-2 flex-1 max-w-xs">
          <label className="text-sm font-medium">Select Subject</label>
          <Select onValueChange={setSelectedCourse} disabled={isLocked}>
            <SelectTrigger className="h-11">
              <SelectValue placeholder="Choose a course" />
            </SelectTrigger>
            <SelectContent>
              {MOCK_COURSES.map(course => (
                <SelectItem key={course.id} value={course.id}>{course.name} ({course.code})</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-3.5 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search students by name or ID..." className="pl-10 h-11" />
        </div>
      </div>

      <Card className="border-none shadow-md">
        <CardHeader>
          <CardTitle>Internal Assessment Entry</CardTitle>
          <CardDescription>Enter marks for the current assessment period. Max marks: 100.</CardDescription>
        </CardHeader>
        <Table>
          <TableHeader className="bg-muted/30">
            <TableRow>
              <TableHead>Student ID</TableHead>
              <TableHead>Student Name</TableHead>
              <TableHead>Current Attendance</TableHead>
              <TableHead className="w-[150px]">Internal Marks</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {MOCK_STUDENTS.map(student => (
              <TableRow key={student.id}>
                <TableCell className="font-mono text-xs">{student.studentId}</TableCell>
                <TableCell className="font-medium">{student.name}</TableCell>
                <TableCell>
                  <span className={student.attendancePercentage < 75 ? "text-destructive font-bold" : ""}>
                    {student.attendancePercentage}%
                  </span>
                </TableCell>
                <TableCell>
                  <Input 
                    type="number" 
                    min="0" 
                    max="100" 
                    placeholder="0-100"
                    className="h-9"
                    value={marks[student.id] || ""}
                    onChange={(e) => handleMarkChange(student.id, e.target.value)}
                    disabled={isLocked || !selectedCourse}
                  />
                </TableCell>
                <TableCell>
                  {marks[student.id] !== undefined ? (
                    <span className="text-emerald-600 text-xs font-bold flex items-center gap-1">
                      <FileCheck className="h-3 w-3" /> Ready
                    </span>
                  ) : (
                    <span className="text-muted-foreground text-xs">Pending</span>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        {!isLocked && (
          <div className="p-6 border-t flex justify-end gap-3">
            <Button variant="outline" className="gap-2" disabled={!selectedCourse}>
              <Save className="h-4 w-4" /> Save Draft
            </Button>
            <Button className="gap-2 bg-primary hover:bg-primary/90" onClick={handleLockSubmission} disabled={!selectedCourse}>
              <Lock className="h-4 w-4" /> Lock & Submit
            </Button>
          </div>
        )}
      </Card>
    </div>
  );
}