"use client"

import * as React from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import { Float, ContactShadows, Environment, MeshDistortMaterial } from "@react-three/drei"
import * as THREE from "three"

interface ShapeProps {
    position: [number, number, number]
    rotation: [number, number, number]
    color: string
    geometry: any
    scale?: number
}

function Shape({ position, rotation, color, geometry: Geometry, scale = 1 }: ShapeProps) {
    const mesh = React.useRef<THREE.Mesh>(null!)

    useFrame((state) => {
        // Subtle extra rotation
        if (mesh.current) {
            mesh.current.rotation.x = rotation[0] + Math.sin(state.clock.elapsedTime * 0.3) * 0.2
            mesh.current.rotation.y = rotation[1] + state.clock.elapsedTime * 0.1
        }
    })

    return (
        <Float speed={2} rotationIntensity={1} floatIntensity={1}>
            <mesh ref={mesh} position={position} scale={scale} castShadow receiveShadow>
                <Geometry args={[1, 0.4, 16, 32]} />
                <meshStandardMaterial
                    color={color}
                    roughness={0.2}
                    metalness={0.1}
                />
            </mesh>
        </Float>
    )
}

interface BlobProps {
    position: [number, number, number]
    color: string
    scale: number
}

function DistortedBlob({ position, color, scale }: BlobProps) {
    return (
        <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.5}>
            <mesh position={position} scale={scale}>
                <sphereGeometry args={[1, 32, 32]} />
                <MeshDistortMaterial
                    color={color}
                    speed={2}
                    distort={0.4}
                    roughness={0.2}
                />
            </mesh>
        </Float>
    )
}

function Scene() {
    return (
        <>
            <ambientLight intensity={1.5} />
            <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={2} castShadow />
            <pointLight position={[-10, -10, -10]} intensity={1} color="#ffffff" />

            {/* Background "Playground" of Shapes */}

            {/* Main Blob - Top Right */}
            <DistortedBlob position={[3, 2, 0]} scale={1.8} color="#FF6B6B" />

            {/* Torus - Left */}
            <group position={[-3, 0, -2]}>
                <Float speed={2} rotationIntensity={2}>
                    <mesh rotation={[Math.PI / 4, 0, 0]} scale={1.2}>
                        <torusGeometry args={[1, 0.4, 16, 32]} />
                        <meshStandardMaterial color="#4ECDC4" roughness={0.1} />
                    </mesh>
                </Float>
            </group>

            {/* Icosahedron - Bottom Center/Right */}
            <group position={[2, -2.5, 1]}>
                <Float speed={2.5} rotationIntensity={1.5}>
                    <mesh scale={1.2}>
                        <icosahedronGeometry args={[1, 0]} />
                        <meshStandardMaterial color="#FFE66D" roughness={0.2} />
                    </mesh>
                </Float>
            </group>

            {/* Cube - High Left */}
            <group position={[-2.5, 3, -4]}>
                <Float speed={1.5} rotationIntensity={0.5}>
                    <mesh scale={1.5} rotation={[0.5, 0.5, 0]}>
                        <boxGeometry args={[1, 1, 1]} />
                        <meshStandardMaterial color="#6C5CE7" roughness={0.1} />
                    </mesh>
                </Float>
            </group>

            {/* Small decorative spheres */}
            <Shape position={[0, -3, -5]} rotation={[0, 0, 0]} color="#FF9FF3" geometry={THREE.SphereGeometry} scale={0.5} />
            <Shape position={[-5, 1, -6]} rotation={[0, 0, 0]} color="#54A0FF" geometry={THREE.SphereGeometry} scale={0.8} />

            <ContactShadows resolution={512} scale={20} blur={2} opacity={0.2} far={10} color="#000000" />
            {/* Environment preset for nice reflections */}
            <Environment preset="city" />
        </>
    )
}

export function FloatingShapes() {
    return (
        <div className="absolute inset-0 z-0 bg-background">
            <Canvas camera={{ position: [0, 0, 8], fov: 50 }} shadows gl={{ antialias: true }}>
                <Scene />
            </Canvas>
        </div>
    )
}
