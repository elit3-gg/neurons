"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { Timer, Trophy, RotateCcw } from "lucide-react"
import { Button } from "~/components/ui/button"

interface LevelProps {
    onComplete: (score: number) => void
    onNextLevel: () => void
    canAdvance: boolean
}

export function Level2Math({ onComplete, onNextLevel, canAdvance }: LevelProps) {
    const [gameState, setGameState] = React.useState<"idle" | "playing" | "result">("idle")
    const [options, setOptions] = React.useState<number[]>([])
    const [question, setQuestion] = React.useState({ text: "", ans: 0 })
    const [score, setScore] = React.useState(0)
    const [timeLeft, setTimeLeft] = React.useState(15)

    React.useEffect(() => {
        let timer: NodeJS.Timeout
        if (gameState === "playing") {
            if (timeLeft > 0) {
                timer = setTimeout(() => setTimeLeft(t => t - 1), 1000)
            } else {
                setGameState("result")
                if (score >= 40) onComplete(score) // Pass threshold
            }
        }
        return () => clearTimeout(timer)
    }, [gameState, timeLeft, score, onComplete])

    const generateQ = () => {
        const a = Math.floor(Math.random() * 20) + 1
        const b = Math.floor(Math.random() * 10) + 1
        const isPlus = Math.random() > 0.5
        const ans = isPlus ? a + b : (a > b ? a - b : b - a)
        const text = isPlus ? `${a} + ${b}` : (a > b ? `${a} - ${b}` : `${b} - ${a}`)

        setQuestion({ text, ans })

        // distractors
        const opts = [ans, ans + 1, ans - 1].sort(() => Math.random() - 0.5)
        setOptions(opts)
    }

    const startGame = () => {
        setScore(0)
        setTimeLeft(15)
        setGameState("playing")
        generateQ()
    }

    const handleAns = (val: number) => {
        if (val === question.ans) {
            setScore(s => s + 10)
            setTimeLeft(t => Math.min(t + 2, 20))
            generateQ()
        } else {
            // Penalty but don't end game immediately, just reduce time
            setTimeLeft(t => Math.max(0, t - 3))
        }
    }

    return (
        <div className="flex flex-col items-center justify-center p-8 h-full min-h-[400px]">
            {gameState === "idle" && (
                <div className="text-center space-y-6">
                    <div className="w-20 h-20 bg-orange-100 rounded-full flex items-center justify-center mx-auto text-orange-600">
                        <Trophy className="w-10 h-10" />
                    </div>
                    <h3 className="text-2xl font-bold font-heading">Level 2: Speed Math</h3>
                    <p className="text-muted-foreground">Score 40+ points before time runs out to pass.</p>
                    <Button onClick={startGame} size="lg" className="rounded-full px-8 font-bold bg-orange-500 hover:bg-orange-600">
                        Start Level
                    </Button>
                </div>
            )}

            {gameState === "playing" && (
                <div className="w-full max-w-sm space-y-8 text-center">
                    <div className="flex justify-between items-center text-xl font-bold text-muted-foreground">
                        <span>Score: <span className="text-orange-500">{score}</span></span>
                        <span className="flex items-center gap-2"><Timer className="w-5 h-5" /> {timeLeft}s</span>
                    </div>
                    <motion.div
                        key={question.text}
                        initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
                        className="text-6xl font-bold font-mono text-foreground"
                    >
                        {question.text}
                    </motion.div>
                    <div className="grid grid-cols-3 gap-4">
                        {options.map((opt, i) => (
                            <button key={i} onClick={() => handleAns(opt)} className="h-20 bg-card border-b-4 border-border rounded-xl hover:border-orange-500 hover:bg-orange-500/10 text-2xl font-bold text-foreground active:border-b-0 active:translate-y-1 transition-all">
                                {opt}
                            </button>
                        ))}
                    </div>
                </div>
            )}

            {gameState === "result" && (
                <div className="text-center space-y-6">
                    {score >= 40 ? (
                        <>
                            <h3 className="text-3xl font-bold text-orange-600">Level Cleared!</h3>
                            <p className="text-xl font-bold">Score: {score}</p>
                            <div className="flex gap-4 justify-center">
                                <Button variant="outline" onClick={startGame}>Replay</Button>
                                <Button onClick={onNextLevel} className="bg-orange-600 hover:bg-orange-700 font-bold">
                                    Next Level &rarr;
                                </Button>
                            </div>
                        </>
                    ) : (
                        <>
                            <h3 className="text-2xl font-bold">Time's Up!</h3>
                            <p className="text-muted-foreground">Score: {score} / 40 needed</p>
                            <Button onClick={startGame} className="gap-2 bg-secondary text-secondary-foreground hover:bg-secondary/80"><RotateCcw className="w-4 h-4" /> Try Again</Button>
                        </>
                    )}
                </div>
            )}
        </div>
    )
}
