"use client"

import { Star, User, Quote, Award } from "lucide-react"
import { Badge } from "~/components/ui/badge"

export function SocialProof() {
    return (
        <section id="experiences" className="py-24 bg-background relative overflow-hidden">
            {/* Decorative Blobs */}
            {/* Decorative Blobs - subtle in both modes */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-secondary/30 rounded-full blur-3xl -z-10 translate-x-1/3 -translate-y-1/3" />
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-muted/30 rounded-full blur-3xl -z-10 -translate-x-1/3 translate-y-1/3" />

            <div className="container mx-auto px-4">
                {/* Header */}
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <Badge className="mb-4 bg-primary/10 text-primary hover:bg-primary/20 border-none px-4 py-1">Real Stories</Badge>
                    <h2 className="text-3xl md:text-5xl font-heading font-bold mb-6 text-foreground">
                        Learning That Children Enjoy. <br className="hidden md:block" /> Growth Parents Value.
                    </h2>
                    <p className="text-lg text-muted-foreground">
                        Visual highlights from past events and sessions capture moments of focus, excitement, and achievement.
                    </p>
                </div>

                {/* Highlights Grid */}
                <div className="grid md:grid-cols-2 gap-8 mb-24 items-center">
                    <div className="relative aspect-video rounded-3xl overflow-hidden bg-muted border border-border group shadow-lg">
                        {/* Placeholder Pattern */}
                        {/* Placeholder Pattern */}
                        <div className="absolute inset-0 bg-background/50 opacity-100" style={{ backgroundImage: 'radial-gradient(currentColor 1px, transparent 1px)', backgroundSize: '20px 20px', color: 'var(--muted-foreground)' }}></div>
                        <div className="absolute inset-0 flex items-center justify-center">
                            <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-white shadow-lg mr-6">

                            </div>
                        </div>

                        <div className="absolute bottom-4 left-4 right-4 p-5 bg-card/90 backdrop-blur-sm rounded-2xl border border-border/50 shadow-sm">
                            <p className="text-primary font-bold">National Memory Championship 2024</p>
                            <div className="flex gap-1 mt-2">
                                {[1, 2, 3, 4, 5].map(i => <Star key={i} className="w-4 h-4 text-foreground fill-foreground" />)}
                            </div>
                        </div>
                    </div>
                    <div className="space-y-6">
                        <div className="p-8 rounded-3xl bg-secondary/10 border-2 border-secondary/20 relative">
                            <Quote className="w-10 h-10 text-muted-foreground/20 mb-4 absolute top-6 right-8" />
                            <p className="text-xl font-medium italic mb-6 text-foreground/80">
                                "Seeing my child so focused and happy during the memory games was a revelation. It's not just learning; it's confidence building."
                            </p>
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold shadow-md">P</div>
                                <div>
                                    <p className="font-bold text-lg">Priya Sharma</p>
                                    <p className="text-sm text-muted-foreground">Parent of 10-year old participant</p>
                                </div>
                            </div>
                        </div>
                        <div className="p-6 rounded-2xl border-2 border-dashed border-border hidden md:block">
                            <h4 className="font-bold mb-3 text-primary flex items-center gap-2">
                                <Award className="w-5 h-5" /> Key Highlights
                            </h4>
                            <ul className="space-y-3 text-sm text-muted-foreground font-medium">
                                <li className="flex items-center gap-3"><span className="w-2 h-2 rounded-full bg-foreground" /> Participation across all age groups (5-15 years)</li>
                                <li className="flex items-center gap-3"><span className="w-2 h-2 rounded-full bg-muted-foreground" /> Diverse thinking and memory activities</li>
                                <li className="flex items-center gap-3"><span className="w-2 h-2 rounded-full bg-primary" /> Learning environments balancing enjoyment with structure</li>
                            </ul>
                        </div>
                    </div>
                </div>


            </div>
        </section>
    )
}
