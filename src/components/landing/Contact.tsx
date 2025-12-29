"use client"

import { Mail, Phone, Calendar, School, User } from "lucide-react"

import { Button } from "~/components/ui/button"
import { Input } from "~/components/ui/input"
import { Textarea } from "~/components/ui/textarea"
import { Label } from "~/components/ui/label"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "~/components/ui/card"

export function Contact() {
    return (
        <section id="contact" className="py-24 relative bg-background">
            <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] bg-[size:14px_24px] opacity-10"></div>

            <div className="container mx-auto px-4 relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-5xl font-heading font-bold mb-6 text-foreground">Get in Touch With Us</h2>
                    <p className="text-lg text-muted-foreground">
                        Whether you are interested in participating in an upcoming event or exploring learning programs, we are here to guide you.
                    </p>
                </div>

                <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
                    {/* Option 1: Event Participation */}
                    <Card className="border-border shadow-xl bg-card rounded-3xl overflow-hidden">
                        <div className="h-2 bg-pink-500 w-full" />
                        <CardHeader>
                            <div className="w-12 h-12 rounded-xl bg-pink-500/10 flex items-center justify-center mb-4 text-pink-500">
                                <Calendar className="w-6 h-6" />
                            </div>
                            <CardTitle className="text-2xl text-foreground">Event Participation</CardTitle>
                            <CardDescription className="text-muted-foreground">Register for upcoming memory championships.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="space-y-2 bg-pink-500/10 p-4 rounded-xl">
                                <h4 className="text-sm font-bold text-foreground">Who this is for:</h4>
                                <ul className="text-sm text-muted-foreground space-y-1">
                                    <li className="flex items-center gap-2"><User className="w-4 h-4 text-pink-500" /> Individual students</li>
                                    <li className="flex items-center gap-2"><User className="w-4 h-4 text-pink-500" /> Parents registering their child</li>
                                    <li className="flex items-center gap-2"><School className="w-4 h-4 text-pink-500" /> Schools registering groups</li>
                                </ul>
                            </div>

                            <div className="space-y-4 pt-4 border-t border-border">
                                <div className="space-y-2">
                                    <Label htmlFor="event-name">Participant/School Name</Label>
                                    <Input id="event-name" className="bg-input/50 border-input text-foreground font-medium" placeholder="Enter name" />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="event-email">Email Address</Label>
                                    <Input id="event-email" className="bg-input/50 border-input text-foreground font-medium" type="email" placeholder="hello@example.com" />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="event-phone">Phone Number</Label>
                                    <Input id="event-phone" className="bg-input/50 border-input text-foreground font-medium" placeholder="+91 XXXXX XXXXX" />
                                </div>
                            </div>
                        </CardContent>
                        <CardFooter>
                            <Button className="w-full bg-pink-600 hover:bg-pink-700 h-11 text-base font-bold">Register for Event</Button>
                        </CardFooter>
                    </Card>

                    {/* Option 2: Training & Programs */}
                    <Card className="border-border shadow-xl bg-card rounded-3xl overflow-hidden">
                        <div className="h-2 bg-blue-500 w-full" />
                        <CardHeader>
                            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 text-primary">
                                <School className="w-6 h-6" />
                            </div>
                            <CardTitle className="text-2xl">Training Programs</CardTitle>
                            <CardDescription>Customised solutions for schools and individuals.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="space-y-2 bg-primary/10 p-4 rounded-xl">
                                <h4 className="text-sm font-bold text-foreground">Who this is for:</h4>
                                <ul className="text-sm text-muted-foreground space-y-1">
                                    <li className="flex items-center gap-2"><User className="w-4 h-4 text-primary" /> Parents looking for 1:1 sessions</li>
                                    <li className="flex items-center gap-2"><School className="w-4 h-4 text-primary" /> Schools looking for brain programs</li>
                                    <li className="flex items-center gap-2"><School className="w-4 h-4 text-primary" /> Institutions exploring workshops</li>
                                </ul>
                            </div>

                            <div className="space-y-4 pt-4 border-t border-slate-100">
                                <div className="space-y-2">
                                    <Label htmlFor="train-name">Name/Organization</Label>
                                    <Input id="train-name" className="bg-input/50 border-input text-foreground font-medium" placeholder="Your name" />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="train-inquiry">Inquiry Details</Label>
                                    <Textarea id="train-inquiry" className="bg-input/50 border-input text-foreground font-medium" placeholder="Tell us what programs you are looking for..." />
                                </div>
                            </div>
                        </CardContent>
                        <CardFooter>
                            <Button className="w-full bg-blue-600 hover:bg-blue-700 h-11 text-base font-bold">Request Information</Button>
                        </CardFooter>
                    </Card>
                </div>

                {/* Contact Info Footer */}
                <div className="mt-24 text-center space-y-8 border-t border-border pt-12">
                    <h3 className="text-2xl font-bold">Need immediate assistance?</h3>
                    <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16">
                        <a href="mailto:contact@neuronsmindsports.com" className="flex items-center gap-3 text-lg font-medium text-muted-foreground hover:text-foreground transition-colors bg-card px-6 py-3 rounded-full shadow-sm border border-border">
                            <Mail className="w-5 h-5" /> contact@neuronsmindsports.com
                        </a>
                        <a href="tel:+919876543210" className="flex items-center gap-3 text-lg font-medium text-muted-foreground hover:text-foreground transition-colors bg-card px-6 py-3 rounded-full shadow-sm border border-border">
                            <Phone className="w-5 h-5" /> +91-98765 43210
                        </a>
                    </div>

                </div>
            </div>
        </section>
    )
}
