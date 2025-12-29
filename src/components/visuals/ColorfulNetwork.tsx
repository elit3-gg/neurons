"use client"

import * as React from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import { Points, PointMaterial, Float, Line } from "@react-three/drei"
import * as THREE from "three"

// Generate random points for a "Neural Playfield"
const generateNetwork = (count: number) => {
    const positions = new Float32Array(count * 3)
    const colors = new Float32Array(count * 3)

    // Vibrant Kid-Friendly Palette
    const colorPalette = [
        new THREE.Color("#FF6B6B"), // Coral Red
        new THREE.Color("#4ECDC4"), // Teal
        new THREE.Color("#FFD93D"), // Sunny Yellow
        new THREE.Color("#6C5CE7"), // Purple
        new THREE.Color("#A8E6CF"), // Mint
    ]

    for (let i = 0; i < count; i++) {
        // Spread widely
        const x = (Math.random() - 0.5) * 12
        const y = (Math.random() - 0.5) * 8
        const z = (Math.random() - 0.5) * 8

        positions[i * 3] = x
        positions[i * 3 + 1] = y
        positions[i * 3 + 2] = z

        const color = colorPalette[Math.floor(Math.random() * colorPalette.length)] || (colorPalette[0] || new THREE.Color("#FF6B6B"))
        colors[i * 3] = color.r
        colors[i * 3 + 1] = color.g
        colors[i * 3 + 2] = color.b
    }
    return { positions, colors }
}

function Nodes({ mouse }: { mouse: React.MutableRefObject<THREE.Vector2> }) {
    const count = 150
    const [data] = React.useState(() => generateNetwork(count))
    const group = React.useRef<THREE.Group>(null!)

    useFrame((state, delta) => {
        // Gentle floating rotation
        group.current.rotation.y += delta * 0.05
        group.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.2) * 0.1

        // Mouse Interaction (Parallax)
        const targetX = mouse.current.x * 0.5
        const targetY = mouse.current.y * 0.5
        group.current.rotation.y += (targetX - group.current.rotation.y) * 0.02
        group.current.rotation.x += (targetY - group.current.rotation.x) * 0.02
    })

    return (
        <group ref={group}>
            <Points positions={data.positions} colors={data.colors} stride={3} frustumCulled={false}>
                <PointMaterial
                    transparent
                    vertexColors
                    size={0.15}
                    sizeAttenuation={true}
                    depthWrite={false}
                />
            </Points>
            {/* Decorative Dashed Lines for a "Blueprint" feel */}
            <Line
                points={[[0, -5, 0], [0, 5, 0]]}
                color="#E2E8F0"
                lineWidth={1}
                dashed={true}
            />
        </group>
    )
}

export function ColorfulNetwork() {
    const mouse = React.useRef(new THREE.Vector2(0, 0))

    const onMouseMove = (e: React.MouseEvent) => {
        mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1
        mouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1
    }

    return (
        <div className="absolute inset-0 z-0 bg-white" onMouseMove={onMouseMove}>
            {/* Subtle grid pattern for "Notebook" feel */}
            <div className="absolute inset-0 z-0 opacity-[0.2]"
                style={{
                    backgroundImage: 'radial-gradient(#CBD5E1 1px, transparent 1px)',
                    backgroundSize: '30px 30px'
                }}
            />

            <Canvas camera={{ position: [0, 0, 8], fov: 60 }} gl={{ antialias: true, alpha: true }}>
                <ambientLight intensity={1.5} />
                <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
                    <Nodes mouse={mouse} />
                </Float>
            </Canvas>
        </div>
    )
}
