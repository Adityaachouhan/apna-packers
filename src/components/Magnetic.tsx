"use client";

import React, { useRef, useState, useEffect } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

interface MagneticProps {
    children: React.ReactNode;
    padding?: number;
    stiffness?: number;
    damping?: number;
    mass?: number;
}

export default function Magnetic({
    children,
    padding = 50,
    stiffness = 150,
    damping = 15,
    mass = 0.5,
}: MagneticProps) {
    const ref = useRef<HTMLDivElement>(null);
    const [isHovered, setIsHovered] = useState(false);

    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const springConfig = { stiffness, damping, mass };
    const springX = useSpring(x, springConfig);
    const springY = useSpring(y, springConfig);

    useEffect(() => {
        const calculateDistance = (e: MouseEvent) => {
            if (!ref.current) return;
            const { clientX, clientY } = e;
            const { height, width, left, top } = ref.current.getBoundingClientRect();
            const middleX = clientX - (left + width / 2);
            const middleY = clientY - (top + height / 2);

            if (
                Math.abs(middleX) <= width / 2 + padding &&
                Math.abs(middleY) <= height / 2 + padding
            ) {
                setIsHovered(true);
                x.set(middleX * 0.3);
                y.set(middleY * 0.3);
            } else {
                setIsHovered(false);
                x.set(0);
                y.set(0);
            }
        };

        window.addEventListener("mousemove", calculateDistance);
        return () => {
            window.removeEventListener("mousemove", calculateDistance);
        };
    }, [padding, x, y]);

    return (
        <motion.div
            ref={ref}
            style={{ x: springX, y: springY, display: 'inline-flex' }}
            animate={{
                scale: isHovered ? 1.05 : 1,
            }}
            transition={{
                type: "spring",
                stiffness,
                damping,
                mass
            }}
        >
            {children}
        </motion.div>
    );
}
