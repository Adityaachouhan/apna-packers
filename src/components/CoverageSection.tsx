"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { MapPin, CheckCircle } from "lucide-react";

const cities = [
    { name: "Delhi", x: "38%", y: "28%" },
    { name: "Mumbai", x: "25%", y: "55%" },
    { name: "Bangalore", x: "32%", y: "72%" },
    { name: "Hyderabad", x: "38%", y: "62%" },
    { name: "Chennai", x: "40%", y: "78%" },
    { name: "Kolkata", x: "60%", y: "42%" },
    { name: "Ahmedabad", x: "22%", y: "44%" },
    { name: "Pune", x: "27%", y: "58%" },
    { name: "Jaipur", x: "32%", y: "34%" },
    { name: "Lucknow", x: "48%", y: "32%" },
    { name: "Chandigarh", x: "37%", y: "18%" },
    { name: "Bhopal", x: "38%", y: "46%" },
];

const coverageStats = [
    { number: "29", label: "States" },
    { number: "500+", label: "Cities" },
    { number: "8", label: "Zones" },
    { number: "24/7", label: "Operations" },
];

export default function CoverageSection() {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, margin: "-80px" });

    return (
        <section id="coverage" className="bg-[#0D0F14] py-24 md:py-32 relative overflow-hidden" ref={ref}>
            <div className="orb orb-blue absolute w-[500px] h-[500px] top-0 left-[-150px] opacity-25" />

            <div className="container-custom relative z-10">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 mb-5">
                        <span className="text-xs text-gray-300 font-semibold uppercase tracking-widest">
                            PAN India Coverage
                        </span>
                    </div>
                    <h2 className="text-[36px] md:text-[48px] font-bold text-white leading-tight tracking-tight mb-4">
                        We Move <span className="gradient-text-blue">Everywhere</span> India Goes
                    </h2>
                    <p className="text-lg text-gray-400 max-w-xl mx-auto">
                        From the Himalayas to Kanyakumari — our network spans every corner of India.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    {/* India Map Visual */}
                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        animate={inView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.7, delay: 0.2 }}
                        className="relative"
                    >
                        {/* SVG India Map Outline */}
                        <div className="relative w-full aspect-[3/4] max-w-[360px] mx-auto">
                            {/* Map background glow */}
                            <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-accent/10 to-transparent border border-white/10 glass-card" />

                            {/* India map SVG */}
                            <svg
                                viewBox="0 0 400 480"
                                xmlns="http://www.w3.org/2000/svg"
                                className="w-full h-full p-8 opacity-40"
                                fill="none"
                                stroke="rgba(255,255,255,0.4)"
                                strokeWidth="1.5"
                            >
                                {/* Simplified India outline */}
                                <path d="M 150 20 L 200 15 L 250 25 L 290 50 L 310 80 L 320 110 L 310 140 L 330 160 L 340 190 L 320 220 L 310 250 L 330 270 L 320 300 L 290 320 L 280 350 L 270 380 L 250 400 L 230 420 L 220 440 L 210 460 L 200 470 L 190 455 L 180 440 L 165 410 L 150 380 L 140 350 L 130 320 L 110 300 L 100 270 L 90 240 L 80 210 L 90 180 L 80 160 L 70 140 L 80 110 L 100 90 L 120 60 L 150 20 Z" />
                                {/* Kashmir */}
                                <path d="M 150 20 L 140 10 L 155 5 L 175 8 L 200 15" />
                                {/* Northeast */}
                                <path d="M 310 140 L 330 130 L 360 140 L 370 160 L 350 170 L 330 160" />
                            </svg>

                            {/* City dots */}
                            {cities.map((city, i) => (
                                <motion.div
                                    key={city.name}
                                    initial={{ opacity: 0, scale: 0 }}
                                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                                    transition={{ duration: 0.4, delay: 0.5 + i * 0.06 }}
                                    whileHover={{ scale: 1.5, zIndex: 10 }}
                                    className="absolute"
                                    style={{ left: city.x, top: city.y }}
                                >
                                    <div className="relative group cursor-pointer">
                                        {/* Pulse ring */}
                                        <div className="absolute inset-0 w-4 h-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent opacity-30 animate-ping" />
                                        {/* Dot */}
                                        <div className="w-3 h-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent border-2 border-white shadow-glow" />
                                        {/* Tooltip */}
                                        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-white text-gray-900 text-[10px] font-bold px-2 py-1 rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none shadow-lg">
                                            {city.name}
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Right side content */}
                    <motion.div
                        initial={{ opacity: 0, x: 40 }}
                        animate={inView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.7, delay: 0.3 }}
                    >
                        {/* Stats */}
                        <div className="grid grid-cols-2 gap-4 mb-10">
                            {coverageStats.map((s) => (
                                <motion.div
                                    key={s.label}
                                    className="glass-card rounded-2xl p-5 text-center cursor-pointer"
                                    whileHover={{ scale: 1.05, y: -5 }}
                                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                                >
                                    <div className="text-2xl font-black gradient-text-blue mb-1">{s.number}</div>
                                    <div className="text-xs text-gray-400 font-medium uppercase tracking-widest">{s.label}</div>
                                </motion.div>
                            ))}
                        </div>

                        {/* City list */}
                        <div className="mb-8">
                            <h3 className="text-white font-bold text-base mb-4">Major Service Hubs</h3>
                            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                                {[
                                    "Delhi NCR", "Mumbai", "Bangalore", "Hyderabad",
                                    "Chennai", "Kolkata", "Ahmedabad", "Pune",
                                    "Jaipur", "Lucknow", "Chandigarh", "Kochi"
                                ].map((city) => (
                                    <motion.div
                                        key={city}
                                        className="flex items-center gap-2 text-gray-300 text-sm py-1.5 cursor-pointer hover:text-white"
                                        whileHover={{ x: 5 }}
                                        transition={{ type: "spring", stiffness: 400, damping: 25 }}
                                    >
                                        <CheckCircle className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                                        {city}
                                    </motion.div>
                                ))}
                            </div>
                        </div>

                        <motion.div
                            className="glass-card rounded-2xl p-5 border border-accent/20 cursor-pointer"
                            whileHover={{ scale: 1.02 }}
                            transition={{ type: "spring", stiffness: 400, damping: 25 }}
                        >
                            <div className="flex items-start gap-3">
                                <motion.div
                                    whileHover={{ rotate: 15, scale: 1.2 }}
                                    transition={{ type: "spring", stiffness: 300 }}
                                >
                                    <MapPin className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                                </motion.div>
                                <div>
                                    <div className="text-white font-semibold text-sm mb-1">
                                        Your City Not Listed?
                                    </div>
                                    <p className="text-gray-400 text-xs leading-relaxed">
                                        We serve 500+ cities. Call us or WhatsApp — we&apos;ll find a way to reach you.
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
