"use client"

import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Trophy, Lock, RotateCcw, Star, ChevronRight } from "lucide-react"
import { Button } from "~/components/ui/button"
import { Badge } from "~/components/ui/badge"

// Level Imports
import { Level1Memory } from "./levels/Level1Memory"
import { Level2Math } from "./levels/Level2Math"
import { Level3Focus } from "./levels/Level3Focus"
import { Level4Matrix } from "./levels/Level4Matrix"
import { Level5Sequence } from "./levels/Level5Sequence"

export const LEVELS = [
    { id: 1, name: "Memory Recall", component: Level1Memory, color: "bg-blue-500", icon: Star },
    { id: 2, name: "Speed Math", component: Level2Math, color: "bg-orange-500", icon: Star },
    { id: 3, name: "Focus Trap", component: Level3Focus, color: "bg-purple-500", icon: Star },
    { id: 4, name: "Spatial Grid", component: Level4Matrix, color: "bg-green-500", icon: Star },
    { id: 5, name: "Grandmaster", component: Level5Sequence, color: "bg-pink-600", icon: Trophy },
]

const LiquidBackground = () => (
    <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10 rounded-3xl">
        <div className="absolute inset-0 bg-background/80 backdrop-blur-sm z-10" />
        <motion.div
            animate={{
                scale: [1, 1.2, 1],
                rotate: [0, 90, 0],
            }}
            transition={{
                duration: 20,
                repeat: Infinity,
                ease: "linear"
            }}
            className="absolute -top-[50%] -left-[50%] w-[100%] h-[100%] bg-primary/20 rounded-full blur-[100px]"
        />
        <motion.div
            animate={{
                scale: [1, 1.1, 1],
                x: [0, 100, 0],
                y: [0, 50, 0],
            }}
            transition={{
                duration: 15,
                repeat: Infinity,
                ease: "easeInOut"
            }}
            className="absolute top-[20%] right-[20%] w-[80%] h-[80%] bg-secondary/30 rounded-full blur-[120px]"
        />
        <motion.div
            animate={{
                scale: [1, 1.3, 1],
                x: [0, -50, 0],
            }}
            transition={{
                duration: 18,
                repeat: Infinity,
                ease: "easeInOut"
            }}
            className="absolute -bottom-[20%] left-[20%] w-[70%] h-[70%] bg-blue-500/10 rounded-full blur-[100px]"
        />
    </div>
)

export function MindGymArena() {
    const [currentLevel, setCurrentLevel] = React.useState(1)
    const [unlockedLevels, setUnlockedLevels] = React.useState([1])
    const [totalScore, setTotalScore] = React.useState(0)
    const [scores, setScores] = React.useState<Record<number, number>>({})

    const handleLevelComplete = (levelId: number, score: number) => {
        // Update Score
        const newScores = { ...scores, [levelId]: Math.max(score, scores[levelId] || 0) }
        setScores(newScores)
        setTotalScore(Object.values(newScores).reduce((a, b) => a + b, 0))

        // Unlock Next
        if (levelId < 5 && !unlockedLevels.includes(levelId + 1)) {
            setUnlockedLevels([...unlockedLevels, levelId + 1])
        }
    }

    const ActiveComponent = LEVELS.find(l => l.id === currentLevel)?.component || Level1Memory

    return (
        <div className="w-full max-w-4xl mx-auto relative isolate">
            <LiquidBackground />

            {/* HUD */}
            <div className="bg-background/40 backdrop-blur-md rounded-t-3xl border-b border-white/20 dark:border-white/10 p-4 flex flex-col md:flex-row items-center justify-between gap-4 shadow-sm relative z-20">
                <div className="flex items-center gap-4 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 no-scrollbar" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
                    {LEVELS.map((level) => {
                        const isUnlocked = unlockedLevels.includes(level.id)
                        const isCurrent = currentLevel === level.id
                        const isCompleted = (scores[level.id] || 0) > 0

                        return (
                            <button
                                key={level.id}
                                onClick={() => isUnlocked && setCurrentLevel(level.id)}
                                disabled={!isUnlocked}
                                className={`flex items-center flex-shrink-0 gap-2 px-3 py-1.5 rounded-full text-sm font-bold transition-all ${isCurrent
                                    ? `${level.color} text-white shadow-md scale-105`
                                    : isUnlocked
                                        ? "bg-muted text-muted-foreground hover:bg-muted/80"
                                        : "bg-muted/50 text-muted-foreground/50 cursor-not-allowed"
                                    }`}
                            >
                                {isUnlocked ? (
                                    isCompleted ? <Star className="w-3 h-3 fill-current" /> : <span>{level.id}</span>
                                ) : (
                                    <Lock className="w-3 h-3" />
                                )}
                                <span className="hidden md:inline">{level.name}</span>
                            </button>
                        )
                    })}
                </div>
                <div className="flex items-center gap-3">
                    <Badge variant="secondary" className="text-lg px-4 py-1">
                        <Trophy className="w-4 h-4 mr-2 text-yellow-600" />
                        <span className="font-mono">{totalScore}</span>
                    </Badge>
                </div>
            </div>

            {/* Game Area */}
            <div className="bg-background/20 backdrop-blur-md rounded-b-3xl border border-t-0 border-white/20 dark:border-white/10 min-h-[500px] relative overflow-hidden flex flex-col shadow-xl z-20">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={currentLevel}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.3 }}
                        className="flex-1 flex flex-col h-full"
                    >
                        <ActiveComponent
                            onComplete={(score: number) => handleLevelComplete(currentLevel, score)}
                            onNextLevel={() => setCurrentLevel(Math.min(5, currentLevel + 1))}
                            canAdvance={unlockedLevels.includes(currentLevel + 1)}
                        />
                    </motion.div>
                </AnimatePresence>
            </div>
        </div>
    )
}
