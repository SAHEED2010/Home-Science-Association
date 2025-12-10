"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Plus, Users, BookOpen } from "lucide-react";
import api from "@/lib/api";

export default function ClassesPage() {
    const [classes, setClasses] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchClasses = async () => {
            try {
                const { data } = await api.get("/classes");
                setClasses(data);
            } catch (error) {
                console.error("Failed to fetch classes:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchClasses();
    }, []);

    if (loading) {
        return <div className="flex items-center justify-center h-screen">Loading...</div>;
    }

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Classes</h1>
                    <p className="text-muted-foreground">Manage classes and course assignments.</p>
                </div>
                <Button>
                    <Plus className="mr-2 h-4 w-4" />
                    Add New Class
                </Button>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {classes.map((classItem: any) => (
                    <Card key={classItem._id} className="hover:shadow-lg transition-shadow">
                        <CardHeader>
                            <div className="flex items-center justify-between">
                                <CardTitle className="text-xl">{classItem.name}</CardTitle>
                                <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                                    <BookOpen className="h-5 w-5 text-primary" />
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                <Users className="h-4 w-4" />
                                <span>Grade Level: {classItem.gradeLevel}</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm">
                                <span className="font-medium">Subjects:</span>
                                <span className="text-muted-foreground">
                                    {classItem.subjects?.length || 0} subjects
                                </span>
                            </div>
                            <div className="pt-2 border-t">
                                <Button variant="outline" className="w-full">
                                    View Details
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                ))}
                {classes.length === 0 && (
                    <Card className="col-span-full">
                        <CardContent className="p-8 text-center text-muted-foreground">
                            No classes found. Add your first class to get started.
                        </CardContent>
                    </Card>
                )}
            </div>
        </div>
    );
}
