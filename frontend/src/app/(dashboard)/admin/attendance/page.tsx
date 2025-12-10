"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ATTENDANCE, CLASSES } from "@/lib/data";
import { CalendarCheck, CheckCircle2, XCircle, Clock, ChevronRight } from "lucide-react";
import Link from "next/link";

export default function AttendancePage() {
    // Mock calculations for today's stats
    const totalPresent = ATTENDANCE.filter(a => a.status === "Present").length;
    const totalAbsent = ATTENDANCE.filter(a => a.status === "Absent").length;
    const totalLate = ATTENDANCE.filter(a => a.status === "Late").length;

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Attendance</h1>
                    <p className="text-muted-foreground">Track daily student attendance.</p>
                </div>
                <Button>
                    <CalendarCheck className="mr-2 h-4 w-4" />
                    Mark Attendance
                </Button>
            </div>

            {/* Daily Stats */}
            <div className="grid gap-4 md:grid-cols-3">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Present Today</CardTitle>
                        <CheckCircle2 className="h-4 w-4 text-green-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{totalPresent}</div>
                        <p className="text-xs text-muted-foreground">Students on campus</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Absent Today</CardTitle>
                        <XCircle className="h-4 w-4 text-red-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{totalAbsent}</div>
                        <p className="text-xs text-muted-foreground">Reported absences</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Late Arrival</CardTitle>
                        <Clock className="h-4 w-4 text-yellow-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{totalLate}</div>
                        <p className="text-xs text-muted-foreground">Checked in after 8:00 AM</p>
                    </CardContent>
                </Card>
            </div>

            {/* Class Attendance Status */}
            <Card>
                <CardHeader>
                    <CardTitle>Class Attendance Status</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        {CLASSES.map((cls) => (
                            <div key={cls.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                                <div className="flex items-center gap-4">
                                    <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                                        {cls.name.substring(0, 2)}
                                    </div>
                                    <div>
                                        <h3 className="font-semibold">{cls.name}</h3>
                                        <p className="text-sm text-muted-foreground">{cls.teacher}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4">
                                    <div className="text-right hidden md:block">
                                        <p className="text-sm font-medium">95% Present</p>
                                        <p className="text-xs text-muted-foreground">Last updated: 8:30 AM</p>
                                    </div>
                                    <Button variant="ghost" size="icon">
                                        <ChevronRight className="h-4 w-4" />
                                    </Button>
                                </div>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
