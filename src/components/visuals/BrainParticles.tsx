"use client"

import * as React from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import { Points, PointMaterial, Float } from "@react-three/drei"
import * as THREE from "three"

// Generate points in a "Brain" shape (two ellipsoids)
const generateBrainParticles = (count: number) => {
    const positions = new Float32Array(count * 3)
    const colors = new Float32Array(count * 3)
    const sizes = new Float32Array(count)

    const colorPalette = [
        new THREE.Color("#e2e8f0"), // Slate 200
        new THREE.Color("#94a3b8"), // Slate 400
        new THREE.Color("#475569"), // Slate 600
        new THREE.Color("#ffffff"), // White
    ]

    for (let i = 0; i < count; i++) {
        // ... (existing geometry logic) ...
        const isRight = Math.random() > 0.5 ? 1 : -1
        const theta = Math.random() * 2 * Math.PI
        const phi = Math.acos(2 * Math.random() - 1)
        let x = 0.8 * Math.sin(phi) * Math.cos(theta)
        let y = 0.6 * Math.sin(phi) * Math.sin(theta)
        let z = 0.9 * Math.cos(phi)
        x += isRight * 0.25
        const noise = 0.1
        x += (Math.random() - 0.5) * noise
        y += (Math.random() - 0.5) * noise
        z += (Math.random() - 0.5) * noise

        positions[i * 3] = x * 2.5
        positions[i * 3 + 1] = y * 2.5
        positions[i * 3 + 2] = z * 2.5

        // Fix: Use modulo to safely access color palette
        const colorIndex = Math.floor(Math.random() * colorPalette.length)
        const color = colorPalette[colorIndex] ?? colorPalette[0] // Fallback ensures no undefined

        colors[i * 3] = color.r
        colors[i * 3 + 1] = color.g
        colors[i * 3 + 2] = color.b

        sizes[i] = Math.random()
    }
    return { positions, colors, sizes }
}

function BrainPoints() {
    const ref = React.useRef<THREE.Points>(null!)
    const [data] = React.useState(() => generateBrainParticles(3000))
    // Use theme hook to adjust opacity or color if needed dynamically, 
    // but for now, rely on additive blending against the black/white bg.

    useFrame((state, delta) => {
        ref.current.rotation.y += delta * 0.05
        ref.current.rotation.z += delta * 0.01
    })

    return (
        <group rotation={[0, Math.PI / 2, 0]}>
            <Points ref={ref} positions={data.positions} colors={data.colors} stride={3} frustumCulled={false}>
                <PointMaterial
                    transparent
                    vertexColors
                    size={0.04}
                    sizeAttenuation={true}
                    depthWrite={false}
                    blending={THREE.NormalBlending}
                    opacity={0.6}
                />
            </Points>
        </group>
    )
}

export function BrainParticles() {
    return (
        <div className="absolute inset-0 z-0 bg-background transition-colors duration-300">
            {/* Subtle adaptive overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/50 to-background z-0 pointer-events-none" />

            <Canvas camera={{ position: [0, 0, 6], fov: 50 }} gl={{ antialias: true, alpha: true }}>
                {/* Adaptive Fog: We can't easily toggle fog color inside Canvas without context bridge, 
                    so we omit fog or assume a neutral fog color. 
                    Simple fix: No fog, just clean particles. 
                */}
                <ambientLight intensity={1} />

                <Float speed={1} rotationIntensity={0.1} floatIntensity={0.2}>
                    <BrainPoints />
                </Float>
            </Canvas>
        </div>
    )
}
