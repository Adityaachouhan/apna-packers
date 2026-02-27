"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from "framer-motion";
import { ArrowRight, Shield, Star, Clock, Phone } from "lucide-react";
import Magnetic from "@/components/Magnetic";

// ── Hover Image Popup Data ───────────────────────────────────────────────────
const HOVER_IMAGES = [
    "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1586528116311-ad8ed7c663e0?q=80&w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1519003722824-194d4455a60c?q=80&w=400&h=300&fit=crop"
];

// Context to share mouse position globally across cards
let globalMouseX = 0;
let globalMouseY = 0;
if (typeof window !== "undefined") {
    window.addEventListener("mousemove", (e) => {
        globalMouseX = e.clientX;
        globalMouseY = e.clientY;
    });
}

// ── Floating dust particle ──────────────────────────────────────────────────
function Particle({
    size,
    x,
    y,
    delay,
    duration,
    opacity,
}: {
    size: number;
    x: number;
    y: number;
    delay: number;
    duration: number;
    opacity: number;
}) {
    return (
        <motion.div
            className="absolute rounded-full pointer-events-none"
            style={{
                width: size,
                height: size,
                left: `${x}%`,
                top: `${y}%`,
                background: `rgba(180,220,255,${opacity})`,
                boxShadow: `0 0 ${size * 4}px rgba(180,220,255,${opacity})`,
            }}
            animate={{
                y: [0, -300 - (size * 50)], // Fast flow upwards
                x: [0, (x % 50) - 25], // Slight horizontal drift
                opacity: [0, opacity * 1.5, opacity, 0],
                scale: [0.5, 1.2, 0.8],
            }}
            transition={{
                duration: duration * 1.5, // slower organic flow
                delay,
                repeat: Infinity,
                ease: "easeInOut", // smoother flow
            }}
        />
    );
}

// ── Static particle config ──────────────────────────────────────────────────
const particles = Array.from({ length: 70 }, (_, i) => ({
    id: i,
    size: (i % 3) + 1,
    x: 40 + (i % 30), // tightly clustered around beam (center-right)
    y: 80 + (i % 50), // start lower so they flow up
    delay: (i % 5),
    duration: 3 + (i % 4),
    opacity: 0.2 + ((i % 6) / 10),
}));

// ── Hover UI mockup card ────────────────────────────────────────────────────
function MockupCard({
    title,
    items,
    x,
    y,
    rotateY,
    delay,
    hovered,
    imageIndex,
}: {
    title: string;
    items: string[];
    x: string;
    y: string;
    rotateY: number;
    delay: number;
    hovered: boolean;
    imageIndex: number;
}) {
    const [isCardHovered, setIsCardHovered] = useState(false);
    const cardRef = useRef<HTMLDivElement>(null);
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const handleMouseMove = (e: React.MouseEvent) => {
        if (!cardRef.current) return;
        const rect = cardRef.current.getBoundingClientRect();
        mouseX.set(e.clientX - rect.left);
        mouseY.set(e.clientY - rect.top);
    };

    return (
        <motion.div
            className="absolute pointer-events-auto group"
            style={{ left: x, top: y, zIndex: isCardHovered ? 50 : 10 }}
            initial={{ opacity: 0, scale: 0.85 }}
            animate={
                hovered
                    ? { opacity: 1, scale: isCardHovered ? 1.05 : 1, rotateY: isCardHovered ? 0 : rotateY }
                    : { opacity: 0, scale: 0.9, rotateY }
            }
            transition={{ duration: hovered ? 0.5 : 0.2, delay: hovered ? delay : 0, ease: [0.23, 1, 0.32, 1] }}
            onMouseEnter={() => setIsCardHovered(true)}
            onMouseLeave={() => setIsCardHovered(false)}
            onMouseMove={handleMouseMove}
        >
            <div
                ref={cardRef}
                className="relative rounded-2xl border p-4 text-left min-w-[200px] cursor-pointer overflow-hidden backdrop-blur-xl transition-all duration-500"
                style={{
                    backgroundColor: isCardHovered ? "rgba(10, 14, 23, 0.85)" : "rgba(10, 14, 23, 0.6)",
                    boxShadow: isCardHovered ? "0 30px 60px rgba(0,0,0,0.8), inset 0 1px 0 rgba(255,255,255,0.15)" : "0 10px 30px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.05)",
                    borderColor: isCardHovered ? "rgba(255,255,255,0.2)" : "rgba(255,255,255,0.08)",
                    transform: isCardHovered ? "translateY(-4px)" : "translateY(0)"
                }}
            >
                {/* ── Spotlight Hover Effect ── */}
                <motion.div
                    className="pointer-events-none absolute -inset-px rounded-xl opacity-0 transition duration-300 group-hover:opacity-100"
                    style={{
                        background: useMotionValue(0) /* Fallback */,
                    }}
                >
                    <motion.div
                        className="absolute inset-0 rounded-xl"
                        style={{
                            background: `radial-gradient(150px circle at ${mouseX.get()}px ${mouseY.get()}px, rgba(255,255,255,0.15), transparent 40%)`,
                        }}
                    />
                </motion.div>

                <div className="relative z-10 text-[12px] font-semibold text-blue-400 mb-3 uppercase tracking-widest">
                    {title}
                </div>
                {items.map((item, i) => (
                    <div
                        key={i}
                        className="relative z-10 flex items-center gap-2 py-1.5 border-b border-white/5 last:border-0"
                    >
                        <div className="w-1.5 h-1.5 rounded-full bg-blue-400 flex-shrink-0" />
                        <span className="text-[12px] text-gray-300">{item}</span>
                    </div>
                ))}
            </div>

            {/* Hover Image Reveal */}
            <AnimatePresence>
                {isCardHovered && (
                    <motion.div
                        className="absolute pointer-events-none rounded-xl overflow-hidden shadow-2xl border border-white/10"
                        style={{
                            width: "240px",
                            height: "140px",
                            top: "-155px", // Appears above the card
                            left: "50%",
                            backgroundImage: `url(${HOVER_IMAGES[imageIndex]})`,
                            backgroundSize: "cover",
                            backgroundPosition: "center",
                            zIndex: 100, // Make sure it sits above everything
                        }}
                        initial={{ opacity: 0, y: 15, x: "-50%", scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, x: "-50%", scale: 1 }}
                        exit={{ opacity: 0, y: 10, x: "-50%", scale: 0.95 }}
                        transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
                    />
                )}
            </AnimatePresence>
        </motion.div>
    );
}

// ── Main Hero ───────────────────────────────────────────────────────────────
export default function HeroSection() {
    const containerRef = useRef<HTMLDivElement>(null);
    const [hovered, setHovered] = useState(false);

    // Parallax mouse tracking for the beam
    const mouseX = useMotionValue(0.5);
    const mouseY = useMotionValue(0.5);
    const springX = useSpring(mouseX, { stiffness: 60, damping: 20 });
    const springY = useSpring(mouseY, { stiffness: 60, damping: 20 });
    const beamTranslateX = useTransform(springX, [0, 1], [-18, 18]);
    const beamTranslateY = useTransform(springY, [0, 1], [-10, 10]);

    useEffect(() => {
        const el = containerRef.current;
        if (!el) return;
        const onMove = (e: MouseEvent) => {
            const { left, top, width, height } = el.getBoundingClientRect();
            mouseX.set((e.clientX - left) / width);
            mouseY.set((e.clientY - top) / height);
        };
        el.addEventListener("mousemove", onMove);
        return () => el.removeEventListener("mousemove", onMove);
    }, [mouseX, mouseY]);

    const handleScroll = (href: string) => {
        document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    };

    return (
        <section
            ref={containerRef}
            id="home"
            className="relative min-h-screen flex flex-col overflow-hidden bg-[rgb(5,6,10)]"
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
        >
            <style jsx>{`
                @keyframes flowLight {
                    0% { background-position: 0% -200%; }
                    100% { background-position: 0% 200%; }
                }
                .flowing-beam {
                    background-size: 100% 200%;
                    animation: flowLight 4s linear infinite;
                }
            `}</style>
            {/* ── Background subtle grid pattern ───────────────────── */}
            <div
                className="absolute inset-0 opacity-[0.03]"
                style={{
                    backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
                    backgroundSize: "60px 60px",
                    maskImage: "radial-gradient(ellipse 80% 80% at 50% 50%, black 20%, transparent 80%)",
                    WebkitMaskImage: "radial-gradient(ellipse 80% 80% at 50% 50%, black 20%, transparent 80%)"
                }}
            />

            {/* ── Ambient dark-blue gradient glow (left) ────────── */}
            <div
                className="absolute inset-0 pointer-events-none"
                style={{
                    background:
                        "radial-gradient(ellipse 90% 100% at 20% 30%, rgba(30,58,138,0.25) 0%, rgba(15,23,42,0.15) 50%, transparent 100%)",
                }}
            />

            {/* ── Soft noise overlay ────────────────────────────── */}
            <div
                className="absolute inset-0 pointer-events-none mix-blend-overlay opacity-[0.15]"
                style={{
                    backgroundImage: "url('data:image/svg+xml;utf8,%3Csvg viewBox=\"0 0 200 200\" xmlns=\"http://www.w3.org/2000/svg\"%3E%3Cfilter id=\"noiseFilter\"%3E%3CfeTurbulence type=\"fractalNoise\" baseFrequency=\"0.85\" numOctaves=\"3\" stitchTiles=\"stitch\"/%3E%3C/filter%3E%3Crect width=\"100%25\" height=\"100%25\" filter=\"url(%23noiseFilter)\"/%3E%3C/svg%3E')"
                }}
            />
            {/* ── Floating dust particles ───────────────────────── */}
            {particles.map((p) => (
                <Particle key={p.id} {...p} />
            ))}

            {/* ── LIGHT BEAM (the hero visual) ──────────────────── */}
            <motion.div
                className="absolute pointer-events-none"
                style={{
                    left: "55%",
                    top: 0,
                    bottom: 0,
                    width: "45%",
                    translateX: beamTranslateX,
                    translateY: beamTranslateY,
                }}
            >
                {/* Outer glowing atmospheric clouds */}
                <motion.div
                    className="absolute"
                    style={{
                        left: "15%",
                        top: "10%",
                        width: "600px",
                        height: "700px",
                        borderRadius: "50%",
                        background:
                            "radial-gradient(ellipse, rgba(76,29,149,0.2) 0%, rgba(37,99,235,0.15) 40%, transparent 70%)",
                        filter: "blur(60px)",
                    }}
                    animate={{
                        scale: [1, 1.1, 0.95, 1.05, 1],
                        opacity: [0.6, 0.9, 0.7, 1, 0.6],
                        rotate: [0, 10, -10, 5, 0],
                    }}
                    transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                />

                {/* Additional inner glowing cloud (more concentrated) */}
                <motion.div
                    className="absolute"
                    style={{
                        left: "30%",
                        top: "-10%",
                        width: "400px",
                        height: "800px",
                        borderRadius: "50%",
                        background:
                            "radial-gradient(ellipse, rgba(96,165,250,0.15) 0%, rgba(59,130,246,0.1) 40%, transparent 70%)",
                        filter: "blur(40px)",
                    }}
                    animate={{
                        scale: [1, 1.05, 1],
                        opacity: [0.5, 0.8, 0.5],
                    }}
                    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                />

                {/* Main sharp vertical light beam (Flowing) */}
                <motion.div
                    className="absolute flowing-beam"
                    style={{
                        left: "45%",
                        top: "-20%",
                        width: "4px", // slightly thicker core
                        height: "140%",
                        background:
                            "linear-gradient(180deg, transparent 0%, rgba(255,255,255,0) 20%, rgba(200,230,255,0.95) 40%, #ffffff 50%, rgba(200,230,255,0.95) 60%, rgba(96,165,250,0.5) 80%, transparent 100%)",
                        boxShadow:
                            "0 0 15px 4px rgba(180,220,255,0.9), 0 0 40px 15px rgba(96,165,250,0.8), 0 0 80px 30px rgba(59,130,246,0.6)",
                        filter: "blur(1px)",
                    }}
                />

                {/* Beam soft wide spread (Flowing) */}
                <motion.div
                    className="absolute flowing-beam"
                    style={{
                        left: "25%",
                        top: "-20%",
                        width: "35%",
                        height: "140%",
                        background:
                            "linear-gradient(180deg, transparent 0%, rgba(96,165,250,0) 20%, rgba(96,165,250,0.15) 45%, rgba(59,130,246,0.25) 50%, rgba(96,165,250,0.15) 55%, transparent 80%)",
                        filter: "blur(20px)",
                    }}
                />

                {/* Beam impact glow at bottom */}
                <motion.div
                    className="absolute"
                    style={{
                        left: "25%",
                        top: "72%",
                        width: "50%",
                        height: "200px",
                        background:
                            "radial-gradient(ellipse 60% 40% at 50% 0%, rgba(96,165,250,0.5) 0%, rgba(59,130,246,0.2) 40%, transparent 70%)",
                        filter: "blur(20px)",
                    }}
                    animate={{ opacity: [0.5, 1, 0.6, 1, 0.5], scaleX: [0.9, 1.1, 0.95, 1, 0.9] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                />

                {/* Hot white core — top of beam */}
                <motion.div
                    className="absolute"
                    style={{
                        left: "38%",
                        top: "20%",
                        width: "12%",
                        height: "30%",
                        background:
                            "linear-gradient(180deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.8) 30%, rgba(200,220,255,0.6) 70%, transparent 100%)",
                        filter: "blur(4px)",
                    }}
                    animate={{ opacity: [0.7, 1, 0.8, 1, 0.7] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                />

                {/* Faint product UI mockup — RIGHT side */}
                <motion.div
                    className="absolute"
                    style={{ right: "0%", top: "15%", width: "55%" }}
                    animate={hovered ? { opacity: 0.85 } : { opacity: 0 }}
                    transition={{ duration: hovered ? 0.8 : 0, ease: "easeOut" }}
                >
                    <div
                        className="rounded-2xl border border-white/[0.05] p-5"
                        style={{
                            background: "rgba(10,14,25,0.6)",
                            backdropFilter: "blur(20px)",
                            boxShadow:
                                "0 20px 60px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.05)",
                        }}
                    >
                        <div className="flex gap-1.5 mb-3">
                            <div className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
                            <div className="w-2.5 h-2.5 rounded-full bg-yellow-400/60" />
                            <div className="w-2.5 h-2.5 rounded-full bg-green-400/60" />
                        </div>
                        <div className="space-y-2">
                            {["Home Shifting", "Office Relocation", "Vehicle Transport"].map((s, i) => (
                                <div
                                    key={s}
                                    className="flex items-center gap-2 rounded-lg px-2 py-1.5"
                                    style={{ background: i === 0 ? "rgba(37,99,235,0.3)" : "rgba(255,255,255,0.04)" }}
                                >
                                    <div className={`w-2 h-2 rounded-full ${i === 0 ? "bg-blue-400" : "bg-gray-600"}`} />
                                    <span className="text-[11px] text-gray-300">{s}</span>
                                    <span
                                        className="ml-auto text-[9px] px-1.5 py-0.5 rounded-full"
                                        style={{ background: i === 0 ? "rgba(37,99,235,0.5)" : "rgba(255,255,255,0.05)", color: i === 0 ? "#93c5fd" : "#6b7280" }}
                                    >
                                        {["Active", "Pending", "Booked"][i]}
                                    </span>
                                </div>
                            ))}
                        </div>
                        <div className="mt-3 pt-2 border-t border-white/5 flex justify-between items-center">
                            <span className="text-[10px] text-gray-500">Mumbai → Delhi</span>
                            <span className="text-[10px] text-blue-400 font-semibold">₹18,500</span>
                        </div>
                    </div>
                </motion.div>
            </motion.div>

            {/* ── Floating hover-reveal UI cards ────────────────── */}
            <MockupCard
                title="Live Tracking"
                items={["Delhi → Mumbai", "In Transit · 68%", "ETA: Tomorrow 2 PM"]}
                x="55%"
                y="55%"
                rotateY={-12}
                delay={0.1}
                hovered={hovered}
                imageIndex={0}
            />
            <MockupCard
                title="Quote Summary"
                items={["2 BHK · 45 items", "Expert Packing: Yes", "Total: ₹22,000"]}
                x="75%"
                y="45%"
                rotateY={8}
                delay={0.2}
                hovered={hovered}
                imageIndex={1}
            />
            <MockupCard
                title="Team Assignment"
                items={["Lead: Raj Kumar", "Members: 4", "Vehicle: Eicher Pro"]}
                x="65%"
                y="75%"
                rotateY={-5}
                delay={0.3}
                hovered={hovered}
                imageIndex={2}
            />

            {/* ── Hero text & CTAs ──────────────────────────────── */}
            <div className="relative z-10 flex flex-col justify-center flex-1 pt-[72px] px-6 md:px-12 lg:px-24 xl:px-40">
                <div className="w-full">
                    <div className="max-w-[560px]">
                        {/* Badge */}
                        <motion.div
                            initial={{ opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.1 }}
                            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 mb-8"
                        >
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                            <span className="text-xs text-gray-300 font-medium">
                                India&apos;s #1 Trusted Relocation Network
                            </span>
                        </motion.div>

                        {/* Headline */}
                        <motion.h1
                            initial={{ opacity: 0, scale: 0.95, y: 15 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.2, ease: [0.23, 1, 0.32, 1] }}
                            className="text-[52px] sm:text-[64px] md:text-[76px] font-bold leading-[1.05] tracking-[-0.02em] text-white mb-6"
                        >
                            India&apos;s Most{" "}
                            <span className="relative inline-block">
                                <span className="absolute -inset-2 bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 blur-2xl opacity-40 animate-pulse" />
                                <span className="relative text-transparent bg-clip-text bg-gradient-to-r from-blue-100 via-white to-blue-200 filter drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]">
                                    Reliable
                                </span>
                            </span>
                            <br />
                            <span className="text-gray-200/90 font-medium">Packers &amp; Movers</span>
                        </motion.h1>

                        {/* Sub */}
                        <motion.p
                            initial={{ opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.3 }}
                            className="text-base md:text-xl text-gray-400 font-light leading-relaxed mb-10 max-w-[480px]"
                        >
                            Safe. Secure. On Time. Trusted by 10,000+ families across
                            500+ cities. Professional relocation made effortless.
                        </motion.p>

                        {/* CTAs */}
                        <motion.div
                            initial={{ opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.4 }}
                            className="flex flex-wrap items-center gap-6 mb-12"
                        >
                            <Magnetic padding={25}>
                                <div className="relative group">
                                    <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 rounded-full opacity-60 group-hover:opacity-100 blur-md transition duration-500"></div>
                                    <button
                                        onClick={() => handleScroll("#quote")}
                                        className="relative flex items-center gap-2 px-8 py-4 text-[15px] rounded-full font-medium text-white transition-all duration-300"
                                        style={{
                                            background: "linear-gradient(to bottom, rgba(30, 41, 59, 0.9), rgba(15, 23, 42, 0.9))",
                                            boxShadow: "inset 0 1px 0 rgba(255,255,255,0.2)",
                                        }}
                                    >
                                        get servey
                                        <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                                    </button>
                                </div>
                            </Magnetic>
                            <Magnetic padding={25}>
                                <a
                                    href="tel:+918340461426"
                                    className="group flex items-center gap-2 px-8 py-4 border border-white/10 hover:border-white/20 hover:bg-white/5 rounded-full text-gray-300 hover:text-white transition-all duration-300 backdrop-blur-sm"
                                >
                                    <Phone className="w-4 h-4 text-gray-400 group-hover:text-blue-400 transition-colors" />
                                    Call Now
                                </a>
                            </Magnetic>
                        </motion.div>

                        {/* Trust pills */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.6, delay: 0.55 }}
                            className="flex flex-wrap gap-3"
                        >
                            {[
                                { icon: Shield, label: "GST Verified" },
                                { icon: Star, label: "4.9★ Rating" },
                                { icon: Clock, label: "On-Time Guarantee" },
                            ].map(({ icon: Icon, label }) => (
                                <div
                                    key={label}
                                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs text-gray-400 font-medium border border-white/[0.08]"
                                    style={{ background: "rgba(255,255,255,0.04)" }}
                                >
                                    <Icon className="w-3.5 h-3.5 text-blue-400" />
                                    {label}
                                </div>
                            ))}
                        </motion.div>
                    </div>
                </div>
            </div>

            {/* ── Stats ticker ──────────────────────────────────── */}
            <div className="relative z-10 w-full border-t border-white/[0.06] bg-white/[0.02] py-3 overflow-hidden">
                <div className="flex whitespace-nowrap animate-ticker">
                    {[
                        "✦ PAN India Coverage",
                        "✦ 10,000+ Happy Moves",
                        "✦ 500+ Cities",
                        "✦ 15+ Years Experience",
                        "✦ GPS Tracked",
                        "✦ Fully Insured",
                        "✦ Zero Damage Promise",
                        "✦ Expert Team",
                        "✦ PAN India Coverage",
                        "✦ 10,000+ Happy Moves",
                        "✦ 500+ Cities",
                        "✦ 15+ Years Experience",
                        "✦ GPS Tracked",
                        "✦ Fully Insured",
                        "✦ Zero Damage Promise",
                        "✦ Expert Team",
                    ].map((item, i) => (
                        <span key={i} className="text-xs text-gray-500 font-medium px-8 uppercase tracking-widest">
                            {item}
                        </span>
                    ))}
                </div>
            </div>
        </section>
    );
}
