"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { Grid, Eye, RotateCcw } from "lucide-react"
import { Button } from "~/components/ui/button"

interface LevelProps {
    onComplete: (score: number) => void
    onNextLevel: () => void
    canAdvance: boolean
}

export function Level4Matrix({ onComplete, onNextLevel, canAdvance }: LevelProps) {
    const [gameState, setGameState] = React.useState<"idle" | "memorize" | "input" | "result">("idle")
    const [pattern, setPattern] = React.useState<number[]>([])
    const [userPattern, setUserPattern] = React.useState<number[]>([])
    const [gridSize] = React.useState(9) // 3x3 grid

    const startGame = () => {
        // Pick 4 random distinct squares
        const newPattern: number[] = []
        while (newPattern.length < 5) {
            const r = Math.floor(Math.random() * gridSize)
            if (!newPattern.includes(r)) newPattern.push(r)
        }
        setPattern(newPattern)
        setGameState("memorize")
        setUserPattern([])

        // Stay in memorize for 2s
        setTimeout(() => setGameState("input"), 2000)
    }

    const handleClick = (idx: number) => {
        if (gameState !== "input") return
        if (userPattern.includes(idx)) return // already clicked

        const newP = [...userPattern, idx]
        setUserPattern(newP)

        if (newP.length === pattern.length) {
            // Check if all selected match
            const sortedP = [...pattern].sort()
            const sortedU = [...newP].sort()
            const win = sortedP.every((v, i) => v === sortedU[i])
            if (win) onComplete(150) // High score for Hard level
            setGameState("result")
        }
    }

    return (
        <div className="flex flex-col items-center justify-center p-8 h-full min-h-[400px]">
            {gameState === "idle" && (
                <div className="text-center space-y-6">
                    <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center mx-auto text-green-600">
                        <Grid className="w-10 h-10" />
                    </div>
                    <h3 className="text-2xl font-bold font-heading">Level 4: Spatial Matrix</h3>
                    <p className="text-muted-foreground">Remember the Pattern of highlighted squares.</p>
                    <Button onClick={startGame} size="lg" className="rounded-full px-8 font-bold bg-green-600 hover:bg-green-700 text-white">Start Level</Button>
                </div>
            )}

            {(gameState === "memorize" || gameState === "input") && (
                <div className="grid grid-cols-3 gap-3">
                    {Array.from({ length: gridSize }).map((_, i) => {
                        const isHighlighted = gameState === "memorize" && pattern.includes(i)
                        const isSelected = userPattern.includes(i)

                        return (
                            <motion.button
                                key={i}
                                onClick={() => handleClick(i)}
                                disabled={gameState === "memorize"}
                                animate={{
                                    backgroundColor: isHighlighted ? "#22c55e" : isSelected ? "#4ade80" : "hsl(var(--secondary))",
                                    scale: isHighlighted ? 1.05 : 1
                                }}
                                className="w-20 h-20 rounded-xl border-2 border-border shadow-sm"
                            />
                        )
                    })}
                </div>
            )}

            {gameState === "result" && (
                <div className="text-center space-y-6">
                    {userPattern.length === pattern.length && [...userPattern].sort().every((v, i) => v === [...pattern].sort()[i]) ? (
                        <>
                            <h3 className="text-3xl font-bold text-green-600">Pattern Matched!</h3>
                            <div className="flex gap-4 justify-center">
                                <Button variant="outline" onClick={startGame}>Replay</Button>
                                <Button onClick={onNextLevel} className="bg-green-600 hover:bg-green-700 font-bold">Final Level &rarr;</Button>
                            </div>
                        </>
                    ) : (
                        <>
                            <h3 className="text-2xl font-bold">Incorrect Pattern</h3>
                            <Button onClick={startGame} size="lg" className="gap-2"><RotateCcw className="w-4 h-4" /> Retry</Button>
                        </>
                    )}
                </div>
            )}
        </div>
    )
}
