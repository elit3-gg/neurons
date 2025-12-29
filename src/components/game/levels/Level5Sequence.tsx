"use client"

import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Crown, Star, Square, Circle, Triangle, RotateCcw } from "lucide-react"
import { Button } from "~/components/ui/button"

interface LevelProps {
    onComplete: (score: number) => void
    onNextLevel: () => void
    canAdvance: boolean
}

type Item = { icon: any, color: string, name: string }

const ITEMS: Item[] = [
    { icon: Star, color: "text-yellow-500", name: "Star" },
    { icon: Square, color: "text-blue-500", name: "Square" },
    { icon: Circle, color: "text-red-500", name: "Circle" },
    { icon: Triangle, color: "text-green-500", name: "Triangle" },
]

export function Level5Sequence({ onComplete }: LevelProps) {
    const [gameState, setGameState] = React.useState<"idle" | "memorize" | "input" | "result">("idle")
    const [sequence, setSequence] = React.useState<Item[]>([])
    const [displayIdx, setDisplayIdx] = React.useState(0)
    const [userSeq, setUserSeq] = React.useState<Item[]>([])

    const startGame = () => {
        // 5 items sequence
        const seq = Array.from({ length: 5 }, () => ITEMS[Math.floor(Math.random() * ITEMS.length)]!)
        setSequence(seq)
        setGameState("memorize")
        setDisplayIdx(0)
        setUserSeq([])
    }

    // Show items one by one
    React.useEffect(() => {
        if (gameState === "memorize") {
            if (displayIdx < sequence.length) {
                const t = setTimeout(() => setDisplayIdx(p => p + 1), 1200) // Show each for 1.2s
                return () => clearTimeout(t)
            } else {
                setGameState("input")
            }
        }
    }, [gameState, displayIdx, sequence])

    const handleInput = (item: Item) => {
        if (gameState !== "input") return
        const newSeq = [...userSeq, item]
        setUserSeq(newSeq)

        if (newSeq.length === sequence.length) {
            const win = newSeq.every((it, i) => it.name === sequence[i]?.name)
            if (win) onComplete(500) // Grand Prize
            setGameState("result")
        }
    }

    return (
        <div className="flex flex-col items-center justify-center p-8 h-full min-h-[400px]">
            {gameState === "idle" && (
                <div className="text-center space-y-6">
                    <div className="w-20 h-20 bg-pink-500/10 rounded-full flex items-center justify-center mx-auto text-pink-600">
                        <Crown className="w-10 h-10" />
                    </div>
                    <h3 className="text-2xl font-bold font-heading">Level 5: Grandmaster</h3>
                    <p className="text-muted-foreground">Memorize the sequence of 5 shapes shown one by one.</p>
                    <Button onClick={startGame} size="lg" className="rounded-full px-8 font-bold bg-pink-600 hover:bg-pink-700 text-white">Start Challenge</Button>
                </div>
            )}

            {gameState === "memorize" && (() => {
                const item = sequence[displayIdx];
                if (!item) return null;

                return (
                    <motion.div
                        key={displayIdx}
                        initial={{ scale: 0, rotate: -20 }}
                        animate={{ scale: 1, rotate: 0 }}
                        exit={{ scale: 0, rotate: 20 }}
                        className="w-40 h-40 bg-card border-4 border-border rounded-3xl flex items-center justify-center shadow-xl"
                    >
                        {React.createElement(item.icon, { className: `w-20 h-20 ${item.color}` })}
                    </motion.div>
                );
            })()}

            {gameState === "input" && (
                <div className="space-y-8 w-full max-w-md">
                    <div className="flex justify-center gap-2 h-16">
                        {Array.from({ length: 5 }).map((_, i) => (
                            <div key={i} className="w-12 h-12 border-2 border-border rounded-lg flex items-center justify-center bg-secondary/50">
                                {userSeq[i] && React.createElement(userSeq[i].icon, { className: `w-6 h-6 ${userSeq[i].color}` })}
                            </div>
                        ))}
                    </div>
                    <div className="flex justify-center gap-6">
                        {ITEMS.map((item, i) => (
                            <button
                                key={i}
                                onClick={() => handleInput(item)}
                                className="w-20 h-20 bg-card rounded-2xl border-2 border-border shadow-md hover:scale-110 transition-transform flex items-center justify-center"
                            >
                                {React.createElement(item.icon, { className: `w-8 h-8 ${item.color}` })}
                            </button>
                        ))}
                    </div>
                </div>
            )}

            {gameState === "result" && (
                <div className="text-center space-y-6">
                    {userSeq.every((it, i) => it.name === sequence[i]?.name) ? (
                        <>
                            <Crown className="w-24 h-24 text-yellow-500 mx-auto animate-bounce" />
                            <h3 className="text-4xl font-black text-foreground">GRANDMASTER!</h3>
                            <p className="text-xl text-pink-600 font-bold">You beat all 5 levels!</p>
                            <Button className="w-full bg-primary text-primary-foreground font-bold h-12" asChild>
                                <a href="#contact">Register for Championships</a>
                            </Button>
                        </>
                    ) : (
                        <>
                            <h3 className="text-2xl font-bold">Sequence Broken</h3>
                            <p className="text-muted-foreground">The 5th level is unforgiving.</p>
                            <Button onClick={startGame} className="gap-2"><RotateCcw className="w-4 h-4" /> Retry Level 5</Button>
                        </>
                    )}
                </div>
            )}
        </div>
    )
}
