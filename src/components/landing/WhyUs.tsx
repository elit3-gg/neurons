"use client"

import { CheckCircle, Heart, Zap, ShieldCheck, Smile, Brain } from "lucide-react"

import { CraftGrid } from "~/components/visuals/CraftGrid"

export function WhyUs() {
    const benefits = [
        {
            icon: <Zap className="w-6 h-6 text-white" />,
            bg: "bg-yellow-400",
            title: "Improves Concentration",
            desc: "Sharpen focus and attention span through targeted mental exercises."
        },
        {
            icon: <Brain className="w-6 h-6 text-white" />,
            bg: "bg-purple-500",
            title: "Strengthens Memory",
            desc: "Experiential learning that builds robust recall abilities."
        },
        {
            icon: <Heart className="w-6 h-6 text-white" />,
            bg: "bg-pink-500",
            title: "Builds Confidence",
            desc: "Encourages participation over performance, reducing anxiety."
        },
        {
            icon: <ShieldCheck className="w-6 h-6 text-white" />,
            bg: "bg-blue-500",
            title: "Beyond Academics",
            desc: "Thinking skills that apply to everyday life and problem solving."
        },
        {
            icon: <Smile className="w-6 h-6 text-white" />,
            bg: "bg-green-500",
            title: "Engaging & Fun",
            desc: "Interactive formats that keep children excited to learn."
        }
    ]

    return (
        <section id="why-us" className="py-24 relative overflow-hidden bg-background">
            {/* Background decoration - Craft Grid */}
            <CraftGrid />

            <div className="container mx-auto px-4 relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-5xl font-heading font-bold mb-6 text-foreground">Why Parents Trust This Experience</h2>
                    <p className="text-lg text-muted-foreground">
                        Parents choose this platform because it supports their child’s overall mental growth in a
                        balanced and enjoyable way.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {benefits.map((benefit, index) => (
                        <div
                            key={index}
                            className="group p-8 rounded-3xl bg-card border border-border shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                        >
                            <div className={`w-14 h-14 rounded-2xl ${benefit.bg} flex items-center justify-center mb-6 shadow-md group-hover:scale-110 transition-transform rotate-3 group-hover:rotate-0`}>
                                {benefit.icon}
                            </div>
                            <h3 className="text-xl font-bold mb-3 text-foreground group-hover:text-primary transition-colors">{benefit.title}</h3>
                            <p className="text-muted-foreground">{benefit.desc}</p>
                        </div>
                    ))}

                    {/* Trust Statement Card */}
                    <div className="p-8 rounded-3xl bg-primary text-primary-foreground flex flex-col justify-center items-center text-center shadow-xl shadow-primary/20">
                        <div className="w-14 h-14 rounded-full bg-primary-foreground/20 flex items-center justify-center mb-6">
                            <CheckCircle className="w-8 h-8 text-primary-foreground" />
                        </div>
                        <p className="font-medium text-lg italic opacity-90">
                            "A thoughtfully designed space where children learn through fun, guided experiences."
                        </p>
                    </div>
                </div>
            </div>
        </section>
    )
}
