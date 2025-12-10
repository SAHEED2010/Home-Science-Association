"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { KPIS, RECENT_ACTIVITIES } from "@/lib/data";
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    LineChart,
    Line
} from "recharts";
import { ArrowUpRight, ArrowDownRight, MoreHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";

const data = [
    { name: "Jan", students: 400, attendance: 240 },
    { name: "Feb", students: 300, attendance: 139 },
    { name: "Mar", students: 200, attendance: 980 },
    { name: "Apr", students: 278, attendance: 390 },
    { name: "May", students: 189, attendance: 480 },
    { name: "Jun", students: 239, attendance: 380 },
    { name: "Jul", students: 349, attendance: 430 },
];

export default function AdminDashboard() {
    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold tracking-tight">Dashboard Overview</h1>
                <div className="flex items-center gap-2">
                    <Button variant="outline">Download Report</Button>
                    <Button>Create Announcement</Button>
                </div>
            </div>

            {/* KPI Grid */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {KPIS.map((kpi, i) => (
                    <Card key={i}>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">
                                {kpi.label}
                            </CardTitle>
                            {/* We would render the icon dynamically here if needed, keeping it simple for now */}
                            <div className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{kpi.value}</div>
                            <p className="text-xs text-muted-foreground flex items-center mt-1">
                                {kpi.change.startsWith("+") ? (
                                    <ArrowUpRight className="mr-1 h-4 w-4 text-green-500" />
                                ) : (
                                    <ArrowDownRight className="mr-1 h-4 w-4 text-red-500" />
                                )}
                                <span className={kpi.change.startsWith("+") ? "text-green-500" : "text-red-500"}>
                                    {kpi.change}
                                </span>
                                <span className="ml-1">from last month</span>
                            </p>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
                {/* Main Chart */}
                <Card className="col-span-4">
                    <CardHeader>
                        <CardTitle>Attendance & Enrollment Trends</CardTitle>
                    </CardHeader>
                    <CardContent className="pl-2">
                        <div className="h-[300px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={data}>
                                    <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                                    <XAxis dataKey="name" className="text-xs" />
                                    <YAxis className="text-xs" />
                                    <Tooltip
                                        contentStyle={{ backgroundColor: 'var(--background)', borderRadius: '8px', border: '1px solid var(--border)' }}
                                    />
                                    <Bar dataKey="students" fill="var(--primary)" radius={[4, 4, 0, 0]} />
                                    <Bar dataKey="attendance" fill="var(--secondary)" radius={[4, 4, 0, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </CardContent>
                </Card>

                {/* Recent Activity */}
                <Card className="col-span-3">
                    <CardHeader>
                        <CardTitle>Recent Activities</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-8">
                            {RECENT_ACTIVITIES.map((activity) => (
                                <div key={activity.id} className="flex items-center">
                                    <div className="h-9 w-9 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xs">
                                        {activity.user[0]}
                                    </div>
                                    <div className="ml-4 space-y-1">
                                        <p className="text-sm font-medium leading-none">
                                            {activity.user}
                                        </p>
                                        <p className="text-sm text-muted-foreground">
                                            {activity.action} <span className="text-primary">{activity.target}</span>
                                        </p>
                                    </div>
                                    <div className="ml-auto font-medium text-xs text-muted-foreground">
                                        {activity.time}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
