"use client"

import * as React from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import { Float, Environment, Lightformer } from "@react-three/drei"
import * as THREE from "three"

function Noodle({ color, position, rotation, scale }: { color: string, position: [number, number, number], rotation: [number, number, number], scale: number }) {
    const mesh = React.useRef<THREE.Mesh>(null!)

    // Create a random tube curve
    const curve = React.useMemo(() => {
        const points = []
        for (let i = 0; i < 5; i++) {
            points.push(new THREE.Vector3(
                (Math.random() - 0.5) * 2,
                (Math.random() - 0.5) * 5,
                (Math.random() - 0.5) * 2
            ))
        }
        return new THREE.CatmullRomCurve3(points, true)
    }, [])

    useFrame((state, delta) => {
        if (mesh.current) {
            mesh.current.rotation.x += delta * 0.1
            mesh.current.rotation.y += delta * 0.1
        }
    })

    return (
        <Float speed={2} rotationIntensity={1} floatIntensity={0.5}>
            <mesh ref={mesh} position={position} rotation={rotation} scale={scale}>
                <tubeGeometry args={[curve, 64, 0.2, 8, true]} />
                <meshPhysicalMaterial
                    color={color}
                    roughness={0.2}
                    metalness={0.1}
                    clearcoat={1}
                    clearcoatRoughness={0.2}
                    transmission={0}
                    emissive={color}
                    emissiveIntensity={0.2}
                />
            </mesh>
        </Float>
    )
}

function Scene() {
    return (
        <>
            <ambientLight intensity={1} />
            <spotLight position={[10, 10, 10]} intensity={2} angle={0.15} penumbra={1} castShadow />

            <Noodle position={[3, 0, -2]} rotation={[0, 0, 0]} scale={1.5} color="#4ECDC4" />  {/* Teal */}
            <Noodle position={[-3, 1, -1]} rotation={[Math.PI / 2, 0, 0]} scale={1.8} color="#FF6B6B" /> {/* Coral */}
            <Noodle position={[0, -2, -3]} rotation={[0, Math.PI / 4, 0]} scale={1.4} color="#FFE66D" /> {/* Yellow */}
            <Noodle position={[-2, 3, -4]} rotation={[0, 0, Math.PI / 3]} scale={1.2} color="#6C5CE7" /> {/* Purple */}

            <Environment resolution={256}>
                <group rotation={[-Math.PI / 3, 0, 1]}>
                    <Lightformer form="circle" intensity={4} rotation-x={Math.PI / 2} position={[0, 5, -9]} scale={2} />
                    <Lightformer form="circle" intensity={2} rotation-y={Math.PI / 2} position={[-5, 1, -1]} scale={2} />
                    <Lightformer form="circle" intensity={2} rotation-y={Math.PI / 2} position={[-5, -1, -1]} scale={2} />
                    <Lightformer form="circle" intensity={2} rotation-y={-Math.PI / 2} position={[10, 1, 0]} scale={8} />
                </group>
            </Environment>
        </>
    )
}

export function UnicornBackground() {
    return (
        <div className="absolute inset-0 z-0 bg-slate-50/50">
            <Canvas camera={{ position: [0, 0, 10], fov: 40 }} gl={{ antialias: true, alpha: true }}>
                <Scene />
            </Canvas>
        </div>
    )
}
