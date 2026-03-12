"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Progress } from "@/components/ui/progress";
import { GraduationCap, Award, BookOpen, AlertCircle } from "lucide-react";
import { MOCK_MARKS, MOCK_COURSES, MOCK_STUDENTS } from "@/lib/mock-data";

export default function StudentMarks() {
  const [cgpa, setCgpa] = useState(3.8);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Academic Performance</h1>
          <p className="text-muted-foreground">Overview of your grades and subject performance.</p>
        </div>
        <div className="flex gap-4">
          <Card className="flex items-center gap-4 px-6 py-3 border-primary/20 bg-primary/5">
            <GraduationCap className="h-8 w-8 text-primary" />
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-primary/70">Current CGPA</p>
              <h3 className="text-2xl font-bold text-primary">{cgpa.toFixed(2)}</h3>
            </div>
          </Card>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <Card className="border-none shadow-md bg-white">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Semester Progress</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="flex justify-between text-xs font-bold">
              <span>Semester 4</span>
              <span>75% Complete</span>
            </div>
            <Progress value={75} className="h-2 bg-primary/10" />
          </CardContent>
        </Card>
        <Card className="border-none shadow-md bg-white">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Credits</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">78 / 160</div>
            <p className="text-xs text-muted-foreground">On track for 2026 graduation</p>
          </CardContent>
        </Card>
        <Card className="border-none shadow-md bg-white">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Academic Standing</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2 text-emerald-600 font-bold">
              <Award className="h-5 w-5" />
              <span>Excellent (Top 5%)</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="border-none shadow-md overflow-hidden">
        <CardHeader className="bg-white">
          <CardTitle>Current Semester Grades</CardTitle>
          <CardDescription>Official marks for Semester 4 (Jan - Jun 2024)</CardDescription>
        </CardHeader>
        <Table>
          <TableHeader className="bg-muted/30">
            <TableRow>
              <TableHead>Course Code</TableHead>
              <TableHead>Course Name</TableHead>
              <TableHead>Credits</TableHead>
              <TableHead>Marks Obtained</TableHead>
              <TableHead>Grade</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {MOCK_MARKS.map(record => {
              const course = MOCK_COURSES.find(c => c.id === record.courseId);
              const percentage = (record.marks / record.maxMarks) * 100;
              let grade = "F";
              if (percentage >= 90) grade = "A+";
              else if (percentage >= 80) grade = "A";
              else if (percentage >= 70) grade = "B";

              return (
                <TableRow key={record.id}>
                  <TableCell className="font-mono text-xs font-bold">{course?.code}</TableCell>
                  <TableCell className="font-medium">{course?.name}</TableCell>
                  <TableCell>{course?.credits}</TableCell>
                  <TableCell>
                    <span className="font-bold">{record.marks}</span> / {record.maxMarks}
                  </TableCell>
                  <TableCell>
                    <span className={`px-2 py-1 rounded text-xs font-bold ${percentage >= 80 ? "bg-emerald-100 text-emerald-700" : "bg-blue-100 text-blue-700"}`}>
                      {grade}
                    </span>
                  </TableCell>
                  <TableCell>
                    <span className="text-xs text-muted-foreground flex items-center gap-1">
                      <BookOpen className="h-3 w-3" /> Verified
                    </span>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
        <div className="p-6 bg-muted/20 border-t flex items-center gap-3 text-sm text-muted-foreground">
          <AlertCircle className="h-4 w-4 text-primary" />
          Marks shown are inclusive of Internal Assessments only. External Exam results are pending.
        </div>
      </Card>
    </div>
  );
}