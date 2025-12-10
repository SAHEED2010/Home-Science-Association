"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { USERS } from "@/lib/data";
import { User, GraduationCap, CreditCard, AlertCircle } from "lucide-react";

export default function ParentDashboard() {
    const parent = USERS.parent;

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Welcome, {parent.name}</h1>
                    <p className="text-muted-foreground">Monitor your children's progress.</p>
                </div>
                <Button variant="outline">Contact School</Button>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
                {/* Child Profile Card */}
                <Card className="md:col-span-2 lg:col-span-1">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <User className="h-5 w-5 text-primary" />
                            Student Profile
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="flex items-start gap-4">
                        <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center text-2xl font-bold text-primary">
                            C
                        </div>
                        <div className="space-y-1">
                            <h3 className="font-semibold text-lg">Chinedu Okafor</h3>
                            <p className="text-sm text-muted-foreground">Class: SS2 Science</p>
                            <p className="text-sm text-muted-foreground">Admission No: HSA/2023/042</p>
                            <div className="flex gap-2 mt-2">
                                <Button size="sm" variant="outline">View Report Card</Button>
                                <Button size="sm" variant="outline">Attendance</Button>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Fees Status */}
                <Card className="md:col-span-2 lg:col-span-1">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <CreditCard className="h-5 w-5 text-green-600" />
                            Fee Status
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            <div className="flex justify-between items-center p-3 bg-green-50 text-green-700 rounded-lg border border-green-100">
                                <span className="font-medium">2nd Term Fees</span>
                                <span className="font-bold">Paid</span>
                            </div>
                            <div className="flex justify-between items-center p-3 bg-yellow-50 text-yellow-700 rounded-lg border border-yellow-100">
                                <span className="font-medium">Lesson Fees</span>
                                <span className="font-bold">₦15,000 Pending</span>
                            </div>
                            <Button className="w-full">Pay Now</Button>
                        </div>
                    </CardContent>
                </Card>

                {/* Recent Performance */}
                <Card className="md:col-span-2">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <GraduationCap className="h-5 w-5 text-secondary" />
                            Recent Performance
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            <div className="grid grid-cols-4 gap-4 text-sm font-medium text-muted-foreground border-b pb-2">
                                <span>Subject</span>
                                <span>Type</span>
                                <span>Score</span>
                                <span>Grade</span>
                            </div>
                            {[
                                { subject: "Mathematics", type: "Test", score: "18/20", grade: "A" },
                                { subject: "Physics", type: "Assignment", score: "8/10", grade: "B+" },
                                { subject: "English", type: "Mid-Term", score: "72/100", grade: "B" },
                            ].map((item, i) => (
                                <div key={i} className="grid grid-cols-4 gap-4 text-sm items-center">
                                    <span className="font-medium">{item.subject}</span>
                                    <span>{item.type}</span>
                                    <span>{item.score}</span>
                                    <span className={`font-bold ${item.grade.startsWith('A') ? 'text-green-600' : 'text-blue-600'}`}>
                                        {item.grade}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
