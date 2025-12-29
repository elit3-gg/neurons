"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { Timer, Zap, AlertTriangle, RefreshCcw, ArrowDown } from "lucide-react"
import { Button } from "~/components/ui/button"
import { Badge } from "~/components/ui/badge"

const COLORS = [
    { name: "RED", value: "text-red-500", bg: "bg-red-500" },
    { name: "BLUE", value: "text-blue-500", bg: "bg-blue-500" },
    { name: "GREEN", value: "text-green-500", bg: "bg-green-500" },
    { name: "YELLOW", value: "text-yellow-500", bg: "bg-yellow-500" },
    { name: "PURPLE", value: "text-purple-500", bg: "bg-purple-500" },
]

export function FocusGame() {
    const [gameState, setGameState] = React.useState<"menu" | "playing" | "gameover">("menu")
    const [score, setScore] = React.useState(0)
    const [currentChallenge, setCurrentChallenge] = React.useState({ text: "", color: "", colorName: "" })
    const [timeLeft, setTimeLeft] = React.useState(15)

    React.useEffect(() => {
        let timer: NodeJS.Timeout
        if (gameState === "playing") {
            if (timeLeft > 0) {
                timer = setTimeout(() => setTimeLeft(prev => prev - 1), 1000)
            } else {
                setGameState("gameover")
            }
        }
        return () => clearTimeout(timer)
    }, [gameState, timeLeft])

    const generateChallenge = () => {
        const textIdx = Math.floor(Math.random() * COLORS.length)
        let colorIdx = Math.floor(Math.random() * COLORS.length)
        // Ensure color is often different from text for difficulty
        while (Math.random() > 0.3 && colorIdx === textIdx) {
            colorIdx = Math.floor(Math.random() * COLORS.length)
        }

        setCurrentChallenge({
            text: COLORS[textIdx]?.name || "BLUE",
            color: COLORS[colorIdx]?.value || "text-blue-500",
            colorName: COLORS[colorIdx]?.name || "BLUE"
        })
    }

    const startGame = () => {
        setScore(0)
        setTimeLeft(20)
        generateChallenge()
        setGameState("playing")
    }

    const handleInput = (selectedColorName: string) => {
        if (selectedColorName === currentChallenge.colorName) {
            setScore(prev => prev + 10)
            setTimeLeft(prev => Math.min(prev + 1, 30)) // Bonus time
            generateChallenge()
        } else {
            // Penalty
            setTimeLeft(prev => Math.max(0, prev - 2))
            // Shake effect (simulated by just changing question for now)
            generateChallenge()
        }
    }

    return (
        <section id="focus-test" className="py-24 bg-white relative overflow-hidden">
            {/* Background patterns */}
            <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] opacity-50"></div>

            <div className="container mx-auto px-4 text-center mb-10 relative z-10">
                <div className="inline-flex items-center justify-center p-2 rounded-full bg-purple-100 text-purple-700 font-bold text-sm mb-4 px-4">
                    <Zap className="w-4 h-4 mr-2" /> Level 3: Focus
                </div>
                <h2 className="text-3xl md:text-5xl font-heading font-bold mb-4 text-foreground">The Color Trap</h2>
                <p className="text-lg text-muted-foreground w-full max-w-xl mx-auto">
                    Don't read the word! Select the <strong>COLOR of the text</strong>.
                </p>
            </div>

            <div className="max-w-xl mx-auto bg-white rounded-3xl shadow-2xl border-4 border-slate-100 overflow-hidden relative z-10">
                <div className="bg-slate-900 p-4 flex items-center justify-between text-white">
                    <div className="font-mono text-xl">SCORE: <span className="text-green-400">{score}</span></div>
                    <div className="font-mono text-xl flex items-center gap-2">
                        <Timer className="w-5 h-5" /> {timeLeft}
                    </div>
                </div>

                <div className="p-8 md:p-12 min-h-[400px] flex flex-col items-center justify-center bg-slate-50">
                    {gameState === "menu" && (
                        <div className="text-center space-y-8">
                            <div className="flex justify-center gap-4 text-4xl font-black">
                                <span className="text-red-500">B</span>
                                <span className="text-blue-500">L</span>
                                <span className="text-green-500">U</span>
                                <span className="text-yellow-500">E</span>
                            </div>
                            <h3 className="text-2xl font-bold text-slate-800">Test Your Inhibition</h3>
                            <Button size="lg" onClick={startGame} className="w-48 h-12 text-lg font-bold rounded-full bg-purple-600 hover:bg-purple-700 shadow-lg shadow-purple-200">
                                Start Level 3
                            </Button>
                        </div>
                    )}

                    {gameState === "playing" && (
                        <div className="w-full space-y-12">
                            <div className="text-center">
                                <motion.h2
                                    key={currentChallenge.text + score} // Force re-render
                                    initial={{ scale: 0.5, opacity: 0 }}
                                    animate={{ scale: 1, opacity: 1 }}
                                    className={`text-6xl md:text-8xl font-black ${currentChallenge.color}`}
                                >
                                    {currentChallenge.text}
                                </motion.h2>
                                <p className="text-sm text-muted-foreground mt-2 uppercase tracking-widest font-bold">Select the Ink Color</p>
                            </div>

                            <div className="grid grid-cols-5 gap-3">
                                {COLORS.map((c) => (
                                    <button
                                        key={c.name}
                                        onClick={() => handleInput(c.name)}
                                        className={`aspect-square rounded-full ${c.bg} shadow-md hover:scale-110 hover:shadow-xl transition-all border-4 border-white ring-2 ring-slate-100`}
                                        aria-label={c.name}
                                    />
                                ))}
                            </div>
                        </div>
                    )}

                    {gameState === "gameover" && (
                        <div className="text-center space-y-6">
                            <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mx-auto text-purple-600">
                                <AlertTriangle className="w-10 h-10" />
                            </div>
                            <div>
                                <h3 className="text-3xl font-bold text-slate-800">Circuit Complete!</h3>
                                <p className="text-xl text-muted-foreground mt-2">Final Focus Score: <span className="font-bold text-foreground">{score}</span></p>
                            </div>

                            <div className="p-4 bg-green-50 rounded-xl border border-green-200">
                                <p className="text-green-800 font-medium mb-2">You have completed the Mind Sports trial.</p>
                                <Button asChild size="lg" className="w-full font-bold bg-green-600 hover:bg-green-700">
                                    <a href="#contact">Register for Full Training</a>
                                </Button>
                            </div>

                            <Button variant="ghost" onClick={startGame} className="gap-2">
                                <RefreshCcw className="w-4 h-4" /> Retry Level 3
                            </Button>
                        </div>
                    )}
                </div>
            </div>
        </section>
    )
}
