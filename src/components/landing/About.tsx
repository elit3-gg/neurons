"use client"

import { BookOpen, Trophy, Users, FileText, BrainCircuit, PenTool, LayoutGrid, Award, Star } from "lucide-react"

import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "~/components/ui/card"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "~/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "~/components/ui/tabs"
import { Button } from "~/components/ui/button"
import { Badge } from "~/components/ui/badge"

export function About() {
    return (
        <section id="about" className="py-24 bg-background relative">
            {/* Decor */}
            <div className="absolute top-0 right-0 p-10 opacity-5">
                <Award className="w-96 h-96" />
            </div>

            <div className="container mx-auto px-4 relative z-10">
                {/* Header */}
                <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
                    <Badge variant="outline" className="text-primary border-primary bg-primary/5">Championship Levels</Badge>
                    <h2 className="text-3xl md:text-5xl font-heading font-bold text-foreground">
                        From District to World Championships
                    </h2>
                    <p className="text-lg text-muted-foreground leading-relaxed">
                        We prepare students for exact WMSC (World Memory Sports Council) standards across 10+ official disciplines.
                    </p>
                </div>

                {/* Cards Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

                    {/* Card 1: Categories */}
                    <Card className="border-2 border-border bg-card hover:border-purple-500 hover:shadow-xl hover:shadow-purple-500/10 transition-all duration-300 group">
                        <CardHeader>
                            <div className="w-12 h-12 rounded-xl bg-purple-100 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                                <Users className="w-6 h-6 text-purple-600" />
                            </div>
                            <CardTitle className="text-xl">Age Categories</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                <div className="p-3 bg-purple-500/10 rounded-lg border border-purple-500/20">
                                    <h4 className="font-bold text-purple-700 flex items-center gap-2"><Star className="w-4 h-4 fill-purple-700" /> Memory Masters</h4>
                                    <p className="text-sm text-muted-foreground mt-1">Ages 8-11 Years</p>
                                </div>
                                <div className="p-3 bg-blue-500/10 rounded-lg border border-blue-500/20">
                                    <h4 className="font-bold text-foreground flex items-center gap-2"><Trophy className="w-4 h-4 text-blue-500" /> Brain Legends</h4>
                                    <p className="text-sm text-muted-foreground mt-1">Ages 12-16 Years</p>
                                </div>
                            </div>
                        </CardContent>
                        <CardFooter>
                            <Button variant="ghost" className="w-full text-purple-600 font-bold" disabled>Eligibility Criteria</Button>
                        </CardFooter>
                    </Card>

                    {/* Card 2: Disciplines */}
                    <Card className="border-2 border-border bg-card hover:border-secondary hover:shadow-xl hover:shadow-secondary/10 transition-all duration-300 group">
                        <CardHeader>
                            <div className="w-12 h-12 rounded-xl bg-orange-100 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                                <BrainCircuit className="w-6 h-6 text-secondary" />
                            </div>
                            <CardTitle className="text-xl">Core Disciplines</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <ul className="space-y-3 text-sm text-muted-foreground">
                                <li className="flex items-center gap-3">
                                    <span className="w-6 h-6 rounded bg-secondary/10 text-secondary flex items-center justify-center font-bold text-xs">1</span>
                                    Speed Numbers & Binary
                                </li>
                                <li className="flex items-center gap-3">
                                    <span className="w-6 h-6 rounded bg-secondary/10 text-secondary flex items-center justify-center font-bold text-xs">2</span>
                                    Random Words & Names
                                </li>
                                <li className="flex items-center gap-3">
                                    <span className="w-6 h-6 rounded bg-secondary/10 text-secondary flex items-center justify-center font-bold text-xs">3</span>
                                    Abstract Images & Dates
                                </li>
                                <li className="flex items-center gap-3">
                                    <span className="w-6 h-6 rounded bg-secondary/10 text-secondary flex items-center justify-center font-bold text-xs">4</span>
                                    Speed Cards
                                </li>
                            </ul>
                        </CardContent>
                        <CardFooter>
                            <Dialog>
                                <DialogTrigger asChild>
                                    <Button variant="outline" className="w-full border-orange-500/50 text-orange-600 hover:bg-orange-500/10 hover:text-orange-700 dark:text-orange-400 dark:border-orange-400/50 dark:hover:text-orange-300">View Syllabus</Button>
                                </DialogTrigger>
                                <DialogContent className="max-w-3xl">
                                    <DialogHeader>
                                        <DialogTitle>Olympiad Syllabus</DialogTitle>
                                        <DialogDescription>
                                            Standardized training modules for National Competitions.
                                        </DialogDescription>
                                    </DialogHeader>
                                    <div className="grid md:grid-cols-2 gap-4 mt-4">
                                        <div className="border rounded-xl p-4 bg-orange-50/50">
                                            <h4 className="font-bold text-secondary mb-2">Mental Athletes (Level 1)</h4>
                                            <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                                                <li>Number Shape System</li>
                                                <li>Rhyme Method</li>
                                                <li>Journey Method (Beginner)</li>
                                            </ul>
                                        </div>
                                        <div className="border rounded-xl p-4 bg-blue-50/50">
                                            <h4 className="font-bold text-blue-600 mb-2">Grandmasters (Level 2)</h4>
                                            <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                                                <li>Major System (00-99)</li>
                                                <li>PAO System</li>
                                                <li>Binary Digits Decoding</li>
                                            </ul>
                                        </div>
                                    </div>
                                </DialogContent>
                            </Dialog>
                        </CardFooter>
                    </Card>

                    {/* Card 3: Sample Papers */}
                    <Card className="border-2 border-border bg-card hover:border-green-500 hover:shadow-xl hover:shadow-green-500/10 transition-all duration-300 group">
                        <CardHeader>
                            <div className="w-12 h-12 rounded-xl bg-green-500/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                                <FileText className="w-6 h-6 text-green-600 dark:text-green-400" />
                            </div>
                            <CardTitle className="text-xl">Practice Papers</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm text-muted-foreground">
                                Download official past papers from District, State, and National championships to gauge the standard.
                            </p>
                        </CardContent>
                        <CardFooter>
                            <Dialog>
                                <DialogTrigger asChild>
                                    <Button variant="outline" className="w-full border-green-600/50 text-green-600 hover:bg-green-500/10 dark:text-green-400 dark:border-green-400/50">Preview Papers</Button>
                                </DialogTrigger>
                                <DialogContent className="max-w-2xl">
                                    <DialogHeader>
                                        <DialogTitle>Official Question Papers</DialogTitle>
                                    </DialogHeader>
                                    <Tabs defaultValue="national" className="w-full mt-4">
                                        <TabsList className="grid w-full grid-cols-3">
                                            <TabsTrigger value="district">District</TabsTrigger>
                                            <TabsTrigger value="state">State</TabsTrigger>
                                            <TabsTrigger value="national">National</TabsTrigger>
                                        </TabsList>
                                        <TabsContent value="national" className="mt-4 space-y-4">
                                            <div className="p-4 border rounded-xl flex items-center justify-between">
                                                <div>
                                                    <h4 className="font-bold">National Memory Championship 2024</h4>
                                                    <p className="text-xs text-muted-foreground">Category: Kids (8-12)</p>
                                                </div>
                                                <Button size="sm">Download</Button>
                                            </div>
                                            <div className="p-4 border rounded-xl flex items-center justify-between">
                                                <div>
                                                    <h4 className="font-bold">Indian Open 2023</h4>
                                                    <p className="text-xs text-muted-foreground">Category: Juniors (13-17)</p>
                                                </div>
                                                <Button size="sm">Download</Button>
                                            </div>
                                        </TabsContent>
                                        {/* Other tabs would have content similarly */}
                                    </Tabs>
                                </DialogContent>
                            </Dialog>
                        </CardFooter>
                    </Card>
                </div>
            </div>
        </section>
    )
}
