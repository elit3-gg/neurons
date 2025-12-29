"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { Zap, RotateCcw } from "lucide-react"
import { Button } from "~/components/ui/button"

interface LevelProps {
    onComplete: (score: number) => void
    onNextLevel: () => void
    canAdvance: boolean
}

const COLORS = [
    { name: "RED", value: "text-red-500", bg: "bg-red-500" },
    { name: "BLUE", value: "text-blue-500", bg: "bg-blue-500" },
    { name: "GREEN", value: "text-green-500", bg: "bg-green-500" },
    { name: "PURPLE", value: "text-purple-500", bg: "bg-purple-500" },
]

export function Level3Focus({ onComplete, onNextLevel, canAdvance }: LevelProps) {
    const [gameState, setGameState] = React.useState<"idle" | "playing" | "result">("idle")
    const [q, setQ] = React.useState({ text: "", color: "", correct: "" })
    const [score, setScore] = React.useState(0)
    const [timeLeft, setTimeLeft] = React.useState(20)

    React.useEffect(() => {
        let t: NodeJS.Timeout
        if (gameState === "playing") {
            if (timeLeft > 0) t = setTimeout(() => setTimeLeft(prev => prev - 1), 1000)
            else {
                setGameState("result")
                if (score >= 50) onComplete(score)
            }
        }
        return () => clearTimeout(t)
    }, [gameState, timeLeft, score, onComplete])

    const newRound = () => {
        const tIdx = Math.floor(Math.random() * COLORS.length)
        let cIdx = Math.floor(Math.random() * COLORS.length)
        // Bias towards mismatch
        if (Math.random() > 0.3 && cIdx === tIdx) cIdx = (cIdx + 1) % COLORS.length

        setQ({
            text: COLORS[tIdx]?.name || "RED",
            color: COLORS[cIdx]?.value || "text-red-500",
            correct: COLORS[cIdx]?.name || "RED"
        })
    }

    const startGame = () => {
        setScore(0)
        setTimeLeft(20)
        setGameState("playing")
        newRound()
    }

    return (
        <div className="flex flex-col items-center justify-center p-8 h-full min-h-[400px]">
            {gameState === "idle" && (
                <div className="text-center space-y-6">
                    <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mx-auto text-purple-600">
                        <Zap className="w-10 h-10" />
                    </div>
                    <h3 className="text-2xl font-bold font-heading">Level 3: Focus Trap</h3>
                    <p className="text-muted-foreground">Select the <span className="font-bold underline">Color of the Ink</span>, not the Word.</p>
                    <Button onClick={startGame} size="lg" className="rounded-full px-8 font-bold bg-purple-600 hover:bg-purple-700">Start Level</Button>
                </div>
            )}

            {gameState === "playing" && (
                <div className="text-center w-full max-w-sm space-y-10">
                    <div className="flex justify-between font-bold text-muted-foreground">
                        <span>Score: <span className="text-purple-600">{score}</span></span>
                        <span>Time: {timeLeft}s</span>
                    </div>

                    <h2 className={`text-6xl font-black ${q.color} tracking-widest uppercase transition-all transform scale-100 hover:scale-105 duration-75`}>
                        {q.text}
                    </h2>

                    <div className="grid grid-cols-4 gap-4">
                        {COLORS.map((c) => (
                            <button
                                key={c.name}
                                onClick={() => {
                                    if (c.name === q.correct) {
                                        setScore(s => s + 10)
                                        setTimeLeft(t => Math.min(t + 1, 25))
                                        newRound()
                                    } else {
                                        setTimeLeft(t => Math.max(0, t - 4))
                                        newRound()
                                    }
                                }}
                                className={`w-16 h-16 rounded-2xl ${c.bg} border-4 border-background shadow-lg shadow-black/5 hover:scale-110 transition-transform`}
                            />
                        ))}
                    </div>
                </div>
            )}

            {gameState === "result" && (
                <div className="text-center space-y-6">
                    {score >= 50 ? (
                        <>
                            <h3 className="text-3xl font-bold text-purple-600">Focus Master!</h3>
                            <p className="font-bold text-xl">{score} Points</p>
                            <div className="flex gap-4 justify-center">
                                <Button variant="outline" onClick={startGame}>Replay</Button>
                                <Button onClick={onNextLevel} className="bg-purple-600 hover:bg-purple-700 font-bold">Next Level &rarr;</Button>
                            </div>
                        </>
                    ) : (
                        <>
                            <h3 className="text-2xl font-bold">Trapped!</h3>
                            <p className="text-muted-foreground">Score: {score} / 50 required</p>
                            <Button onClick={startGame} size="lg" className="gap-2"><RotateCcw className="w-4 h-4" /> Retry</Button>
                        </>
                    )}
                </div>
            )}
        </div>
    )
}
