"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ShieldCheck, Truck, MapPin, Wallet } from "lucide-react";

const features = [
    {
        id: 1,
        title: "Safe & Secure Packing",
        description: "Multi-layer premium packing materials to ensure zero damage to your belongings.",
        icon: ShieldCheck,
    },
    {
        id: 2,
        title: "On-Time Delivery",
        description: "GPS-enabled fleet ensuring your goods reach the destination exactly on schedule.",
        icon: Truck,
    },
    {
        id: 3,
        title: "PAN India Service",
        description: "Extensive network covering 500+ cities with reliable end-to-end moving solutions.",
        icon: MapPin,
    },
    {
        id: 4,
        title: "Affordable Pricing",
        description: "100% transparent pricing with no hidden charges. Premium service at best rates.",
        icon: Wallet,
    },
];

const particles = Array.from({ length: 20 }).map((_, i) => ({
    id: i,
    size: (i % 4) + 2,
    top: `${(i * 13 + 7) % 100}%`,
    left: `${(i * 29 + 11) % 100}%`,
    xMovement: ((i * 17) % 60) - 30,
    yMovement: ((i * 23) % 100) * -1 - 50,
    duration: (i % 5) * 4 + 15,
    delay: (i % 10),
}));

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.15,
        },
    },
};

const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.7,
            ease: [0.22, 1, 0.36, 1]
        }
    },
};

export default function WhyChooseUs() {
    const sectionRef = useRef(null);
    const inView = useInView(sectionRef, { once: true, margin: "-100px" });

    return (
        <section
            id="why-us"
            className="relative py-24 md:py-32 bg-[#0B0F19] overflow-hidden font-sans"
        >
            {/* Background Ambient Glows */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80vw] max-w-[800px] h-[400px] bg-blue-600/20 blur-[120px] rounded-full pointer-events-none" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-indigo-600/10 blur-[100px] rounded-full pointer-events-none" />

            {/* Floating Light Particles Drop */}
            <div className="absolute inset-0 pointer-events-none">
                {particles.map((p) => (
                    <motion.div
                        key={p.id}
                        className="absolute rounded-full bg-blue-400"
                        style={{
                            width: p.size,
                            height: p.size,
                            top: p.top,
                            left: p.left,
                            opacity: 0,
                            boxShadow: "0 0 10px 2px rgba(96, 165, 250, 0.4)",
                        }}
                        animate={{
                            y: [0, p.yMovement],
                            x: [0, p.xMovement],
                            opacity: [0, 0.5, 0],
                            scale: [1, 1.5, 1],
                        }}
                        transition={{
                            duration: p.duration,
                            repeat: Infinity,
                            delay: p.delay,
                            ease: "linear",
                        }}
                    />
                ))}
            </div>

            <div className="container mx-auto px-4 max-w-7xl relative z-10">

                {/* Section Header */}
                <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="inline-flex items-center justify-center px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 mb-6 shadow-[0_0_15px_rgba(59,130,246,0.15)]"
                    >
                        <span className="text-blue-400 font-semibold tracking-widest uppercase text-xs md:text-sm">
                            Trusted Moving Partner Across India
                        </span>
                    </motion.div>

                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-[1.15]"
                    >
                        Why Choose <br className="md:hidden" />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">Apna Packers?</span>
                    </motion.h2>
                </div>

                {/* Features Grid */}
                <motion.div
                    ref={sectionRef}
                    variants={containerVariants}
                    initial="hidden"
                    animate={inView ? "visible" : "hidden"}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8"
                >
                    {features.map((feature) => (
                        <motion.div
                            key={feature.id}
                            variants={cardVariants}
                            whileHover="hover"
                            className="group relative bg-[#131825] border border-white/[0.05] rounded-[24px] p-8 md:p-10 transition-all duration-300 ease-out hover:-translate-y-2.5 hover:bg-[#1A2030] hover:border-blue-500/30 overflow-hidden shadow-lg hover:shadow-[0_10px_40px_-10px_rgba(59,130,246,0.3)]"
                        >
                            {/* Blue subtle glow inside border on hover */}
                            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none rounded-[24px] [box-shadow:inset_0_0_20px_rgba(59,130,246,0.15)]" />

                            {/* Light Sweep Effect */}
                            <motion.div
                                className="absolute inset-0 w-[50%] bg-gradient-to-r from-transparent via-white/[0.08] to-transparent skew-x-12 -translate-x-[150%] z-0"
                                variants={{
                                    hover: {
                                        translateX: ["-150%", "300%"],
                                        transition: { duration: 1.5, repeat: Infinity, ease: "linear" }
                                    }
                                }}
                            />

                            <div className="relative z-10 flex flex-col h-full">
                                {/* Icon container */}
                                <div className="w-16 h-16 rounded-2xl bg-[#0B0F19] border border-white/5 flex items-center justify-center mb-8 group-hover:scale-110 group-hover:bg-[#0B0F19] group-hover:border-blue-500/30 transition-all duration-300 group-hover:shadow-[0_0_25px_rgba(59,130,246,0.4)]">
                                    <feature.icon className="w-8 h-8 text-blue-400" />
                                </div>

                                <h3 className="text-xl md:text-2xl font-semibold text-gray-100 mb-4 tracking-wide group-hover:text-white transition-colors duration-300">
                                    {feature.title}
                                </h3>

                                <p className="text-gray-400 leading-relaxed font-light text-base group-hover:text-gray-300 transition-colors duration-300">
                                    {feature.description}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
