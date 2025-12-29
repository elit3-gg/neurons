"use client"

import { Badge } from "~/components/ui/badge"
import { CraftGrid } from "~/components/visuals/CraftGrid"

export function Trainer() {
    return (
        <section id="trainer" className="py-24 bg-background relative overflow-hidden">
            <CraftGrid />
            <div className="container mx-auto px-4 max-w-5xl relative z-10">
                <div className="grid md:grid-cols-12 gap-8 items-center bg-card/80 backdrop-blur-sm rounded-[2rem] p-6 md:p-10 shadow-xl border border-border">
                    {/* Trainer Image - Compact */}
                    <div className="md:col-span-5 relative group">
                        <div className="absolute inset-0 bg-primary/20 rounded-3xl rotate-3 opacity-20 group-hover:rotate-1 transition-transform duration-500 scale-95"></div>
                        <div className="relative rounded-2xl overflow-hidden shadow-lg border-2 border-white aspect-[3/4] max-w-sm mx-auto">
                            <img
                                src="/avatar.jpg"
                                alt="Madhavi Choudhary"
                                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                            />
                        </div>
                    </div>

                    {/* Trainer Info */}
                    <div className="md:col-span-7 space-y-6">
                        <div>
                            <Badge variant="outline" className="mb-4 border-primary/20 text-primary px-3 py-1 text-sm bg-primary/5">Global Expert</Badge>
                            <h2 className="text-4xl md:text-5xl font-heading font-bold text-foreground leading-tight">
                                Madhavi Choudhary
                            </h2>
                            <p className="text-xl text-primary font-medium mt-2">
                                Brain Gym Coach & Memory Sports Expert
                            </p>
                        </div>

                        <div className="space-y-6 text-muted-foreground text-lg leading-relaxed">
                            <p>
                                As the <strong className="text-foreground">Secretary & Chief of Ethics</strong> for the Indian Memory Sports Council, Madhavi bridges the gap between competitive excellence and holistic mental wellness.
                            </p>
                            <p>
                                A certified <strong className="text-foreground">Brain Gym & Yoga Wellness Therapist</strong>, she specializes in unlocking potential in children through scientific yet fun methodologies. Her approach transforms memory training from a chore into a superpower.
                            </p>
                            <blockquote className="border-l-4 border-primary pl-6 py-2 italic text-foreground bg-secondary/50 rounded-r-lg">
                                "My mission is to help every child discover their own 'Memory Master' within, ensuring they feel capable, curious, and confident in every aspect of life."
                            </blockquote>
                        </div>

                        <div className="flex flex-wrap gap-2 text-xs md:text-sm">
                            <Badge className="bg-primary/10 text-primary hover:bg-primary/20 px-3 py-1">Multiple World Records</Badge>
                            <Badge className="bg-secondary text-secondary-foreground hover:bg-secondary/80 px-3 py-1">IMS Council Secretary</Badge>
                            <Badge className="bg-muted text-muted-foreground hover:bg-muted/80 px-3 py-1">Wellness Therapist</Badge>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
