"use client"

import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Brain, Play, RefreshCw, CheckCircle2 } from "lucide-react"
import { Button } from "~/components/ui/button"

interface LevelProps {
    onComplete: (score: number) => void
    onNextLevel: () => void
    canAdvance: boolean
}

export function Level1Memory({ onComplete, onNextLevel, canAdvance }: LevelProps) {
    const [gameState, setGameState] = React.useState<"idle" | "memorize" | "input" | "result">("idle")
    const [sequence, setSequence] = React.useState<number[]>([])
    const [userSequence, setUserSequence] = React.useState<number[]>([])

    const startGame = () => {
        const newSeq = Array.from({ length: 4 }, () => Math.floor(Math.random() * 9) + 1)
        setSequence(newSeq)
        setGameState("memorize")
        setUserSequence([])

        setTimeout(() => {
            setGameState("input")
        }, 3000)
    }

    const handleInput = (num: number) => {
        if (gameState !== "input") return
        const newSeq = [...userSequence, num]
        setUserSequence(newSeq)

        if (newSeq.length === sequence.length) {
            const isCorrect = newSeq.every((val, index) => val === sequence[index])
            if (isCorrect) onComplete(100)
            setGameState("result")
        }
    }

    return (
        <div className="flex flex-col items-center justify-center p-8 h-full min-h-[400px]">
            <AnimatePresence mode="wait">
                {gameState === "idle" && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-center space-y-6">
                        <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto text-primary">
                            <Brain className="w-10 h-10" />
                        </div>
                        <h3 className="text-2xl font-bold font-heading">Level 1: Memory Recall</h3>
                        <p className="text-muted-foreground">Memorize the 4-digit sequence before it vanishes.</p>
                        <Button onClick={startGame} size="lg" className="rounded-full px-8 font-bold bg-blue-600 hover:bg-blue-700 text-white">
                            Start Level <Play className="ml-2 w-4 h-4" />
                        </Button>
                    </motion.div>
                )}

                {gameState === "memorize" && (
                    <motion.div className="flex gap-4">
                        {sequence.map((n, i) => (
                            <motion.div
                                key={i}
                                initial={{ scale: 0 }} animate={{ scale: 1 }}
                                className="w-16 h-20 bg-primary text-primary-foreground rounded-xl flex items-center justify-center text-4xl font-bold shadow-lg"
                            >
                                {n}
                            </motion.div>
                        ))}
                    </motion.div>
                )}

                {gameState === "input" && (
                    <div className="space-y-8 w-full max-w-sm">
                        <div className="flex justify-center gap-4 h-20">
                            {Array.from({ length: 4 }).map((_, i) => (
                                <div key={i} className={`w-14 h-16 border-2 rounded-xl flex items-center justify-center text-3xl font-bold ${userSequence[i] ? 'border-primary bg-secondary text-primary' : 'border-border'}`}>
                                    {userSequence[i]}
                                </div>
                            ))}
                        </div>
                        <div className="grid grid-cols-3 gap-3">
                            {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => (
                                <button key={n} onClick={() => handleInput(n)} className="h-14 rounded-lg bg-card border-2 border-border hover:border-blue-500/50 text-xl font-bold text-foreground shadow-sm active:scale-95 transition-all">
                                    {n}
                                </button>
                            ))}
                        </div>
                    </div>
                )}

                {gameState === "result" && (
                    <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} className="text-center space-y-6">
                        {userSequence.every((v, i) => v === sequence[i]) ? (
                            <>
                                <CheckCircle2 className="w-20 h-20 text-green-500 mx-auto" />
                                <h3 className="text-3xl font-bold">Perfect Recall!</h3>
                                <div className="flex gap-4 justify-center">
                                    <Button variant="outline" onClick={startGame}>Replay Level</Button>
                                    <Button onClick={onNextLevel} className="bg-green-600 hover:bg-green-700 font-bold">
                                        Next Level &rarr;
                                    </Button>
                                </div>
                            </>
                        ) : (
                            <>
                                <div className="text-6xl mb-4">😅</div>
                                <h3 className="text-2xl font-bold">Oops!</h3>
                                <p className="text-muted-foreground">Correct: <span className="font-bold text-foreground">{sequence.join("")}</span></p>
                                <Button onClick={startGame} size="lg" className="w-full">Try Again <RefreshCw className="ml-2 w-4 h-4" /></Button>
                            </>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
}
