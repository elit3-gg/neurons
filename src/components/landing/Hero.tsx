"use client"

import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ArrowDown, Brain, Play, RefreshCw, CheckCircle2, Zap } from "lucide-react"

import { Button } from "~/components/ui/button"
import { cn } from "~/lib/utils"
import { Badge } from "~/components/ui/badge"
import { MindGymArena } from "~/components/game/MindGymArena"
import { BrainParticles } from "~/components/visuals/BrainParticles"

import { UnicornBackground } from "~/components/visuals/UnicornBackground"
import { CraftGrid } from "~/components/visuals/CraftGrid"

export function Hero() {
    const [gameState, setGameState] = React.useState<"idle" | "playing" | "memorize" | "input" | "result">("idle")
    const [sequence, setSequence] = React.useState<number[]>([])
    const [userSequence, setUserSequence] = React.useState<number[]>([])
    const [score, setScore] = React.useState(0)

    const startGame = () => {
        const newSequence = Array.from({ length: 4 }, () => Math.floor(Math.random() * 9) + 1)
        setSequence(newSequence)
        setGameState("memorize")
        setUserSequence([])

        setTimeout(() => {
            setGameState("input")
        }, 3000)
    }

    const handleInput = (num: number) => {
        if (gameState !== "input") return
        const newSequence = [...userSequence, num]
        setUserSequence(newSequence)

        if (newSequence.length === sequence.length) {
            const isCorrect = newSequence.every((val, index) => val === sequence[index])
            setScore(isCorrect ? 100 : 0)
            setGameState("result")
        }
    }

    return (
        <section className="relative min-h-[90vh] flex flex-col justify-center overflow-hidden bg-background">
            {/* Brain Particles Background (Reverted) */}
            <BrainParticles />

            <div className="container mx-auto px-4 lg:px-8 relative z-10 py-12 md:py-20 lg:py-0">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                    {/* Left Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        className="space-y-6 text-center lg:text-left lg:pl-4"
                    >
                        <Badge className="bg-orange-100 text-orange-600 hover:bg-orange-200 border-none px-4 py-1.5 mb-2 text-sm font-bold uppercase tracking-wider backdrop-blur-sm">
                            <Zap className="w-4 h-4 mr-1 fill-current" /> National Memory Olympiad
                        </Badge>

                        <h1 className="text-5xl md:text-7xl font-heading font-extrabold tracking-tight text-foreground leading-[1.1]">
                            India's First <br className="hidden lg:block" />
                            <span className="text-primary italic">Mind Sports Arena</span>
                        </h1>

                        <p className="text-xl text-muted-foreground max-w-2xl mx-auto lg:mx-0 font-medium leading-relaxed">
                            Join the "Memory Masters" league. Unlock your brain's hidden superpowers through fun, scientific games!
                        </p>
                        <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start pt-4">
                            <Button
                                size="lg"
                                className="rounded-full h-16 px-10 text-xl font-bold shadow-xl bg-primary text-primary-foreground hover:scale-105 transition-all duration-300 border-4 border-primary/10"
                                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                            >
                                <Play className="mr-3 w-6 h-6 fill-current" />
                                Enter Arena
                            </Button>
                        </div>
                    </motion.div>

                    {/* Right Content */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, type: "spring", delay: 0.2 }}
                        className="flex-1 w-full max-w-2xl mx-auto"
                    >
                        <MindGymArena />
                    </motion.div>
                </div>
            </div>
            {/* The previous closing </div> was incorrect here. It should be part of the main section. */}

            {/* Scroll Cue */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 1 }}
                className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
            >
                <span className="text-xs uppercase tracking-widest text-muted-foreground font-bold">Scroll to Explore</span>
                <motion.div
                    animate={{ y: [0, 8, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity, repeatType: "reverse" }}
                >
                    <ArrowDown className="w-6 h-6 text-muted-foreground" />
                </motion.div>
            </motion.div>
        </section>
    )
}
