"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense, useEffect, useState, useRef } from "react";
import { Scene } from "./Scene";

/**
 * ThreeCanvas: A FIXED, full-viewport 3D background.
 * It receives scroll progress (0-1) from the parent and passes it to the Scene.
 */
export default function ThreeCanvas({ scrollProgress }: { scrollProgress: number }) {
    return (
        <div
            style={{
                position: "fixed",
                top: 0,
                left: 0,
                width: "100vw",
                height: "100vh",
                zIndex: 0,
                pointerEvents: "none", // Let clicks pass through to scrolling content
            }}
        >
            <Canvas
                shadows
                dpr={[1, 2]}
                camera={{ position: [0, 0, 7], fov: 45 }}
                gl={{ antialias: true, alpha: false }}
            >
                <Suspense fallback={null}>
                    <Scene scrollProgress={scrollProgress} />
                </Suspense>
            </Canvas>
        </div>
    );
}
