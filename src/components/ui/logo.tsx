"use client"

import Link from "next/link"

export function Logo() {
    return (
        <Link href="/" className="flex items-center gap-2 group">
            <div className="relative w-10 h-10 transition-transform group-hover:scale-110">
                {/* Simple img tag since users logo is in public folder */}
                <img
                    src="/logo.svg"
                    alt="Neurons Logo"
                    className="w-full h-full object-contain"
                />
            </div>
            <span className="font-heading font-bold text-xl tracking-tight text-foreground">
                Neurons <span className="text-muted-foreground">Mind Sports</span>
            </span>
        </Link>
    )
}
