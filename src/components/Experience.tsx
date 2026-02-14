"use client";

import dynamic from "next/dynamic";
import { useEffect, useState, useCallback } from "react";
import { ScrollContent } from "./Overlay";

// Dynamic import to avoid SSR issues with Three.js
const ThreeCanvas = dynamic(() => import("./ThreeCanvas"), {
    ssr: false,
    loading: () => (
        <div className="fixed inset-0 bg-black flex items-center justify-center z-50">
            <div className="flex flex-col items-center gap-4">
                <div className="w-48 h-1 bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full bg-[#40E0D0] rounded-full animate-pulse" style={{ width: "60%" }} />
                </div>
                <span className="text-[#40E0D0] text-sm tracking-widest">LOADING EXPERIENCE</span>
            </div>
        </div>
    ),
});

export default function Experience() {
    const [scrollProgress, setScrollProgress] = useState(0);

    const handleScroll = useCallback(() => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = docHeight > 0 ? scrollTop / docHeight : 0;
        setScrollProgress(Math.min(Math.max(progress, 0), 1));
    }, []);

    useEffect(() => {
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, [handleScroll]);

    return (
        <>
            {/* FIXED 3D BACKGROUND */}
            <ThreeCanvas scrollProgress={scrollProgress} />

            {/* SCROLLING HTML CONTENT ON TOP */}
            <ScrollContent />
        </>
    );
}
