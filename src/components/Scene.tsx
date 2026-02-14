"use client";

import React, { useRef, useMemo, Suspense } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, Environment, Sparkles, MeshDistortMaterial, useGLTF, Stars } from "@react-three/drei";
import * as THREE from "three";

/* ========================================================================== */
/*  ERROR BOUNDARY — catches useGLTF 404 errors and renders fallback          */
/* ========================================================================== */
class ModelErrorBoundary extends React.Component<
    { children: React.ReactNode; fallback: React.ReactNode },
    { hasError: boolean }
> {
    constructor(props: { children: React.ReactNode; fallback: React.ReactNode }) {
        super(props);
        this.state = { hasError: false };
    }

    static getDerivedStateFromError() {
        return { hasError: true };
    }

    componentDidCatch(error: Error) {
        console.log(
            "%c[Diseño Divino]%c No custom 3D model found at /models/hero-model.glb — using fallback shape. Drop a .glb file there to replace it.",
            "color: #40E0D0; font-weight: bold;",
            "color: #888;"
        );
    }

    render() {
        if (this.state.hasError) {
            return this.props.fallback;
        }
        return this.props.children;
    }
}

interface SceneProps {
    scrollProgress: number; // 0 to 1
}

/* ========================================================================== */
/*  SCROLL-DRIVEN WRAPPER                                                      */
/*  Handles position, rotation, scale based on scroll for ANY child model.     */
/* ========================================================================== */
function ScrollDrivenModel({
    progress,
    children,
}: {
    progress: number;
    children: React.ReactNode;
}) {
    const groupRef = useRef<THREE.Group>(null);

    useFrame((state, delta) => {
        if (!groupRef.current) return;

        // Continuous rotation
        groupRef.current.rotation.y += delta * 0.12;
        groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.25) * 0.1;

        // Scale: large at top, shrinks as you scroll
        const scale = THREE.MathUtils.lerp(1.8, 0.5, Math.min(progress * 1.6, 1));
        groupRef.current.scale.setScalar(scale);

        // Position: moves across the viewport per section
        let x = 0,
            y = 0;
        if (progress < 0.2) {
            x = 0;
            y = 0;
        } else if (progress < 0.4) {
            const t = (progress - 0.2) / 0.2;
            x = THREE.MathUtils.lerp(0, 3.5, t);
            y = THREE.MathUtils.lerp(0, 0.5, t);
        } else if (progress < 0.6) {
            const t = (progress - 0.4) / 0.2;
            x = THREE.MathUtils.lerp(3.5, -3, t);
            y = THREE.MathUtils.lerp(0.5, 1.5, t);
        } else if (progress < 0.8) {
            const t = (progress - 0.6) / 0.2;
            x = THREE.MathUtils.lerp(-3, 3.5, t);
            y = THREE.MathUtils.lerp(1.5, -0.5, t);
        } else {
            const t = (progress - 0.8) / 0.2;
            x = THREE.MathUtils.lerp(3.5, 0, t);
            y = THREE.MathUtils.lerp(-0.5, 0, t);
        }
        groupRef.current.position.set(x, y, 0);
    });

    return <group ref={groupRef}>{children}</group>;
}

/* ========================================================================== */
/*  GLB MODEL — loads from public/models/hero-model.glb                        */
/*  ➜ Just replace the file and refresh. That's it.                            */
/* ========================================================================== */
function GLBModel() {
    const { scene } = useGLTF("/models/hero-model.glb");
    return <primitive object={scene} scale={1} dispose={null} />;
}

/* ========================================================================== */
/*  FALLBACK — shown when no .glb exists or while it loads                     */
/* ========================================================================== */
function FallbackModel({ progress }: { progress: number }) {
    return (
        <mesh>
            <icosahedronGeometry args={[1, 4]} />
            <MeshDistortMaterial
                color="#40E0D0"
                metalness={0.9}
                roughness={0.1}
                distort={0.25 + progress * 0.35}
                speed={1.8}
                transparent
                opacity={0.85}
            />
        </mesh>
    );
}

/* ========================================================================== */
/*  FLOATING ACCENT SHAPES — smaller geometries orbiting in the background     */
/* ========================================================================== */
function FloatingAccents({ progress }: { progress: number }) {
    const group = useRef<THREE.Group>(null);

    useFrame((state) => {
        if (!group.current) return;
        group.current.rotation.y = state.clock.elapsedTime * 0.06;
        group.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.15) * 0.08;
    });

    const accents = useMemo(() => {
        const items = [];
        for (let i = 0; i < 15; i++) {
            const angle = (i / 15) * Math.PI * 2;
            const radius = 5 + Math.random() * 3;
            items.push({
                position: [
                    Math.cos(angle) * radius,
                    (Math.random() - 0.5) * 6,
                    Math.sin(angle) * radius,
                ] as [number, number, number],
                scale: 0.08 + Math.random() * 0.25,
                type: i % 3,
                speed: 1 + Math.random() * 1.5,
            });
        }
        return items;
    }, []);

    return (
        <group ref={group}>
            {accents.map((a, i) => (
                <Float key={i} speed={a.speed} rotationIntensity={0.4} floatIntensity={0.4}>
                    <mesh position={a.position} scale={a.scale}>
                        {a.type === 0 && <octahedronGeometry args={[1, 0]} />}
                        {a.type === 1 && <boxGeometry args={[1, 1, 1]} />}
                        {a.type === 2 && <tetrahedronGeometry args={[1, 0]} />}
                        <meshStandardMaterial
                            color={i % 2 === 0 ? "#40E0D0" : "#ffffff"}
                            metalness={0.7}
                            roughness={0.3}
                            transparent
                            opacity={0.3 + (1 - progress) * 0.25}
                            wireframe={i % 4 === 0}
                        />
                    </mesh>
                </Float>
            ))}
        </group>
    );
}

/* ========================================================================== */
/*  WIREFRAME TORUS — secondary accent reacting to scroll                      */
/* ========================================================================== */
function WireframeTorus({ progress }: { progress: number }) {
    const ref = useRef<THREE.Mesh>(null);

    useFrame((state, delta) => {
        if (!ref.current) return;
        ref.current.rotation.x += delta * 0.08;
        ref.current.rotation.z += delta * 0.04;

        const s = 1.2 + Math.sin(progress * Math.PI * 2) * 0.4;
        ref.current.scale.setScalar(s);

        const x = Math.sin(progress * Math.PI) * 4.5;
        const y = Math.cos(progress * Math.PI * 2) * 2.5;
        ref.current.position.set(x, y, -4);
    });

    return (
        <mesh ref={ref}>
            <torusGeometry args={[1, 0.25, 16, 100]} />
            <meshStandardMaterial color="#40E0D0" wireframe transparent opacity={0.18} />
        </mesh>
    );
}

/* ========================================================================== */
/*  GRID FLOOR — subtle scrolling ground plane                                 */
/* ========================================================================== */
function GridFloor({ progress }: { progress: number }) {
    const ref = useRef<THREE.GridHelper>(null);

    useFrame(() => {
        if (!ref.current) return;
        ref.current.position.z = (progress * 30) % 2;
        (ref.current.material as THREE.Material).opacity = 0.1;
    });

    return (
        <gridHelper
            ref={ref as any}
            args={[40, 40, "#40E0D0", "#40E0D0"]}
            position={[0, -5, 0]}
        />
    );
}

/* ========================================================================== */
/*  MAIN SCENE EXPORT                                                          */
/* ========================================================================== */
export function Scene({ scrollProgress }: SceneProps) {
    return (
        <>
            <color attach="background" args={["#000000"]} />
            <fog attach="fog" args={["#000000", 10, 30]} />

            <Environment preset="city" environmentIntensity={0.5} />
            <ambientLight intensity={0.5} />
            <spotLight
                position={[20, 30, 20]}
                angle={0.2}
                penumbra={1}
                intensity={1.8}
                castShadow
                color="#40E0D0"
            />
            <pointLight position={[-6, 6, -6]} intensity={0.4} color="#ffffff" />

            {/* IMMERSIVE BACKGROUND */}
            <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
            <Sparkles count={800} scale={25} size={2} color="#40E0D0" speed={0.4} opacity={0.5} />

            {/* ────────────────────────────────────────────────────────────────── */}
            {/*  HERO MODEL                                                       */}
            {/*  ErrorBoundary catches 404, Suspense catches loading promise.      */}
            {/*  ➜ Drop your .glb at: public/models/hero-model.glb                */}
            {/* ────────────────────────────────────────────────────────────────── */}
            <ScrollDrivenModel progress={scrollProgress}>
                <ModelErrorBoundary fallback={<FallbackModel progress={scrollProgress} />}>
                    <Suspense fallback={<FallbackModel progress={scrollProgress} />}>
                        <GLBModel />
                    </Suspense>
                </ModelErrorBoundary>
            </ScrollDrivenModel>

            <FloatingAccents progress={scrollProgress} />
            <WireframeTorus progress={scrollProgress} />
            <GridFloor progress={scrollProgress} />
        </>
    );
}
