"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { Timer, Trophy, XCircle, RotateCcw, ArrowDown } from "lucide-react"
import { Button } from "~/components/ui/button"
import { Badge } from "~/components/ui/badge"

export function PlayZone() {
    const [gameState, setGameState] = React.useState<"menu" | "playing" | "gameover">("menu")
    const [score, setScore] = React.useState(0)
    const [question, setQuestion] = React.useState({ text: "", answer: 0 })
    const [timeLeft, setTimeLeft] = React.useState(10)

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

    const generateQuestion = () => {
        const operators = ["+", "-"]
        const operator = operators[Math.floor(Math.random() * operators.length)]
        let a = Math.floor(Math.random() * 20) + 1
        let b = Math.floor(Math.random() * 10) + 1

        // Simplification for kids
        if (operator === "-" && a < b) [a, b] = [b, a]

        setQuestion({
            text: `${a} ${operator} ${b}`,
            answer: operator === "+" ? a + b : a - b
        })
    }

    const startGame = () => {
        setScore(0)
        setTimeLeft(15)
        generateQuestion()
        setGameState("playing")
    }

    const handleAnswer = (val: number) => {
        if (val === question.answer) {
            setScore(prev => prev + 10)
            setTimeLeft(prev => Math.min(prev + 2, 20)) // Bonus time
            generateQuestion()
        } else {
            setGameState("gameover")
        }
    }

    // Generate options (1 correct, 2 wrong)
    const options = React.useMemo(() => {
        if (gameState !== "playing") return []
        const correct = question.answer
        const wrong1 = correct + Math.floor(Math.random() * 5) + 1
        const wrong2 = correct - Math.floor(Math.random() * 5) - 1
        return [correct, wrong1, wrong2].sort(() => Math.random() - 0.5)
    }, [question, gameState])

    return (
        <section id="speed-math" className="py-20 bg-blue-50 relative overflow-hidden">
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>

            <div className="container mx-auto px-4 text-center mb-10">
                <div className="inline-flex items-center justify-center p-2 rounded-full bg-blue-100 text-blue-700 font-bold text-sm mb-4 px-4">
                    <Trophy className="w-4 h-4 mr-2" /> Level 2: Speed
                </div>
                <h2 className="text-3xl md:text-5xl font-heading font-bold mb-4 text-foreground">Fast Math Gym</h2>
                <p className="text-muted-foreground w-full max-w-xl mx-auto">
                    Train your brain's processing speed! score <span className="text-primary font-bold">50+</span> to unlock the final level.
                </p>
            </div>

            <div className="max-w-md mx-auto bg-white rounded-3xl shadow-xl border-b-8 border-slate-200 overflow-hidden relative">
                <div className="bg-slate-800 p-4 flex items-center justify-between text-white">
                    <div className="flex items-center gap-2">
                        <Trophy className="w-5 h-5 text-yellow-400" />
                        <span className="font-bold text-xl">{score}</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <Timer className="w-5 h-5 text-blue-400" />
                        <span className={`font-bold text-xl ${timeLeft < 5 ? 'text-red-400 animate-pulse' : ''}`}>{timeLeft}s</span>
                    </div>
                </div>

                <div className="p-8 min-h-[300px] flex flex-col items-center justify-center bg-slate-50 relative">
                    {gameState === "menu" && (
                        <div className="text-center space-y-6">
                            <div className="w-20 h-20 bg-secondary rounded-2xl rotate-12 mx-auto flex items-center justify-center shadow-lg">
                                <span className="text-4xl font-bold text-white">?</span>
                            </div>
                            <h3 className="text-2xl font-bold text-slate-800">Ready to Calculate?</h3>
                            <Button size="lg" onClick={startGame} className="w-40 font-bold text-lg rounded-full shadow-lg">Start</Button>
                        </div>
                    )}

                    {gameState === "playing" && (
                        <motion.div
                            key={question.text}
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            className="w-full space-y-8"
                        >
                            <div className="text-6xl font-bold text-center text-slate-800 font-mono tracking-wider">
                                {question.text}
                            </div>
                            <div className="grid grid-cols-3 gap-4">
                                {options.map((opt, i) => (
                                    <button
                                        key={i}
                                        onClick={() => handleAnswer(opt)}
                                        className="h-20 bg-white border-2 border-slate-200 rounded-xl hover:border-primary hover:bg-blue-50 text-2xl font-bold text-slate-700 transition-all shadow-[0_4px_0_0_rgba(203,213,225,1)] hover:translate-y-1 hover:shadow-[0_2px_0_0_rgba(203,213,225,1)] active:scale-95"
                                    >
                                        {opt}
                                    </button>
                                ))}
                            </div>
                        </motion.div>
                    )}

                    {gameState === "gameover" && (
                        <div className="text-center space-y-4">
                            {score >= 50 ? (
                                <>
                                    <Trophy className="w-16 h-16 text-yellow-400 mx-auto" />
                                    <h3 className="text-2xl font-bold text-slate-800">Excellent Speed!</h3>
                                    <p className="text-lg text-muted-foreground">Score: {score}</p>
                                    <Button
                                        size="lg"
                                        className="w-full font-bold bg-purple-600 hover:bg-purple-700 shadow-lg shadow-purple-200 mt-4 animate-bounce"
                                        onClick={() => document.getElementById('focus-test')?.scrollIntoView({ behavior: 'smooth' })}
                                    >
                                        Unlock Final Level <ArrowDown className="ml-2 w-4 h-4" />
                                    </Button>
                                </>
                            ) : (
                                <>
                                    <XCircle className="w-16 h-16 text-slate-300 mx-auto" />
                                    <h3 className="text-2xl font-bold text-slate-800">Time's Up!</h3>
                                    <p className="text-lg text-muted-foreground">Score: {score} <span className="text-sm">(Need 50 to unlock)</span></p>
                                    <Button onClick={startGame} variant="outline" className="gap-2 border-2 mt-4">
                                        <RotateCcw className="w-4 h-4" /> Try Again
                                    </Button>
                                </>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </section>
    )
}
