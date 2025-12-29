"use client"

import * as React from "react"
import Link from "next/link"
import { Menu, X } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

import { cn } from "~/lib/utils"
import { Button } from "~/components/ui/button"
import { Logo } from "~/components/ui/logo"
import { ModeToggle } from "~/components/ui/mode-toggle"

const navItems = [
    { name: "About", href: "#about" },
    { name: "Why Us", href: "#why-us" },
    { name: "Experiences", href: "#experiences" },
    { name: "Contact", href: "#contact" },
]

export function Navbar() {
    const [isOpen, setIsOpen] = React.useState(false)
    const [isScrolled, setIsScrolled] = React.useState(false)

    React.useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20)
            // setIsScrolled(window.scrollY > 20) // This is no longer needed
        }
        window.addEventListener("scroll", handleScroll)
        return () => window.removeEventListener("scroll", handleScroll)
    }, [])

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            className={`fixed top-6 left-0 right-0 z-50 transition-all duration-300`}
        >
            <div className="container mx-auto px-4 flex justify-center">
                <div className="bg-background/90 backdrop-blur-md shadow-lg border border-border rounded-full px-6 py-3 flex items-center justify-between gap-8 md:gap-12 min-w-[300px] max-w-4xl w-full">

                    <Logo />

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center gap-8">
                        {["Home", "About", "Contact"].map((item) => (
                            <Link
                                key={item}
                                href={`#${item.toLowerCase().replace(" ", "-")}`}
                                className="text-sm font-semibold text-muted-foreground hover:text-foreground transition-colors"
                            >
                                {item}
                            </Link>
                        ))}
                    </div>

                    <div className="flex items-center gap-4">
                        {/* Theme Toggle */}
                        <ModeToggle />

                        {/* CTA Button */}
                        <div className="hidden md:block">
                            <Button
                                size="sm"
                                className="rounded-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold shadow-md shadow-primary/20"
                                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                            >
                                Join Now
                            </Button>
                        </div>

                        {/* Mobile Menu Toggle */}
                        <button
                            className="md:hidden p-1 text-foreground hover:bg-secondary rounded-full transition-colors"
                            onClick={() => setIsOpen(!isOpen)}
                        >
                            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -20, scale: 0.95 }}
                        className="absolute top-24 left-4 right-4 bg-background/95 backdrop-blur-xl border border-border shadow-2xl rounded-3xl overflow-hidden md:hidden"
                    >
                        <div className="p-6 flex flex-col gap-2">
                            {["Home", "About", "Why Us", "Contact"].map((item) => (
                                <Link
                                    key={item}
                                    href={`#${item.toLowerCase().replace(" ", "-")}`}
                                    className="text-lg font-bold text-foreground py-3 px-4 hover:bg-secondary rounded-xl transition-colors"
                                    onClick={() => setIsOpen(false)}
                                >
                                    {item}
                                </Link>
                            ))}
                            <Button className="mt-2 w-full rounded-xl py-6 text-lg font-bold" onClick={() => setIsOpen(false)}>
                                Join the Olympiad
                            </Button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.nav>
    )
}
