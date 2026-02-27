"use client";

import React, { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import {
    Home,
    Building2,
    Car,
    Warehouse,
    Package,
    Globe,
    ArrowRight,
} from "lucide-react";

const services = [
    {
        icon: Home,
        title: "Home Relocation",
        description:
            "Complete household shifting with careful packing, safe transport, and timely delivery. Stress-free moving guaranteed.",
        highlight: "Popular",
    },
    {
        icon: Building2,
        title: "Corporate Moving",
        description:
            "Seamless office transitions with minimal downtime. IT equipment and modular furniture handled with absolute expertise.",
        highlight: null,
    },
    {
        icon: Car,
        title: "Vehicle Transport",
        description:
            "Enclosed carrier transport ensuring the utmost safety for your cars, bikes, and luxury vehicles across the nation.",
        highlight: null,
    },
    {
        icon: Warehouse,
        title: "Secure Storage",
        description:
            "Climate-controlled warehousing facilities providing short-term and long-term secure storage with 24/7 surveillance.",
        highlight: null,
    },
    {
        icon: Package,
        title: "Premium Packing",
        description:
            "Industry-grade packing materials and detailed techniques. Fragile items handled by our certified specialists.",
        highlight: null,
    },
    {
        icon: Globe,
        title: "Global Mobility",
        description:
            "End-to-end international relocation services, complete with customs clearance, freight forwarding and local support.",
        highlight: "New",
    },
];

const containerVariants = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.15,
            delayChildren: 0.2,
        },
    },
};

const cardVariants = {
    hidden: { opacity: 0, y: 60, scale: 0.95 },
    visible: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: {
            duration: 0.8,
            ease: [0.22, 1, 0.36, 1], // Custom smooth ease-out
        },
    },
};

const wordVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.8,
            ease: [0.16, 1, 0.3, 1],
        },
    },
};

function AnimatedText({ text, inView, className }: { text: string; inView: boolean; className?: string }) {
    const words = text.split(" ");
    return (
        <motion.div
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            variants={{
                visible: { transition: { staggerChildren: 0.05, delayChildren: 0.1 } },
                hidden: {},
            }}
            className={`flex flex-wrap ${className}`}
        >
            {words.map((word, idx) => (
                <motion.span key={idx} className="mr-2 inline-block" variants={wordVariants}>
                    {word}
                </motion.span>
            ))}
        </motion.div>
    );
}

function ServiceCard({ service }: { service: typeof services[0] }) {
    return (
        <motion.div
            variants={cardVariants}
            whileHover={{ y: -12, scale: 1.02 }}
            className="group relative flex flex-col h-full bg-white p-8 md:p-10 border border-neutral-200/80 rounded-2xl transition-all duration-500 cursor-pointer overflow-hidden shadow-sm hover:shadow-2xl"
        >
            {/* Hover shadow transition applied via Tailwind class for smoothness */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none bg-gradient-to-br from-neutral-50/50 to-transparent" />

            {/* Decorative expanding top border */}
            <div className="absolute top-0 left-0 h-[3px] w-0 bg-neutral-900 group-hover:w-full transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]" />

            <div className="relative z-10 flex justify-between items-start mb-10">
                <div className="p-4 bg-neutral-50 rounded-2xl group-hover:bg-neutral-900 group-hover:text-white transition-colors duration-500 shadow-sm border border-neutral-100 group-hover:border-neutral-800">
                    <service.icon className="w-8 h-8 stroke-[1.5] transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-3" />
                </div>
                {service.highlight && (
                    <span className="text-[11px] font-bold uppercase tracking-widest text-neutral-700 bg-neutral-100 border border-neutral-200 px-4 py-1.5 rounded-full group-hover:border-neutral-300 group-hover:bg-white transition-all duration-500 shadow-sm">
                        {service.highlight}
                    </span>
                )}
            </div>

            <div className="relative z-10 flex-1 flex flex-col">
                <h3 className="text-2xl font-semibold text-neutral-900 mb-4 tracking-tight group-hover:translate-x-2 transition-transform duration-500">
                    {service.title}
                </h3>
                <p className="text-neutral-600 text-base leading-relaxed mb-8 flex-1 group-hover:text-neutral-800 transition-colors duration-500">
                    {service.description}
                </p>

                <div className="flex items-center gap-2 text-neutral-900 text-sm font-bold opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500 mt-auto">
                    <span className="relative overflow-hidden">
                        <span className="inline-block relative z-10">Explore Service</span>
                        <span className="absolute bottom-0 left-0 w-full h-[2px] bg-neutral-900 origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 delay-100" />
                    </span>
                    <ArrowRight className="w-5 h-5 transition-transform duration-500 group-hover:translate-x-2" />
                </div>
            </div>
        </motion.div>
    );
}

export default function ServicesSection() {
    const sectionRef = useRef(null);
    const contentRef = useRef(null);

    // Check if section is in view
    const inView = useInView(contentRef, { once: false, margin: "-100px" });

    // Parallax scroll effect
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start end", "end start"]
    });

    // Parallax values
    const yBg = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
    const opacityBg = useTransform(scrollYProgress, [0, 0.5, 1], [0.3, 0.8, 0.3]);

    return (
        <section
            id="services"
            ref={sectionRef}
            className="bg-[#fafafa] py-28 md:py-40 relative overflow-hidden selection:bg-neutral-900 selection:text-white"
        >
            {/* Subtle background pattern/texture */}
            <motion.div
                style={{ y: yBg, opacity: opacityBg }}
                className="absolute inset-0 pointer-events-none flex items-center justify-center opacity-50"
            >
                <div className="w-[800px] h-[800px] bg-gradient-to-tr from-neutral-200/40 via-transparent to-transparent rounded-full blur-[120px]" />
                <div className="absolute top-1/4 right-0 w-[600px] h-[600px] bg-gradient-to-bl from-neutral-200/30 via-transparent to-transparent rounded-full blur-[100px]" />
            </motion.div>

            <div className="container-custom relative z-10" ref={contentRef}>

                <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 gap-12">
                    <div className="max-w-2xl">
                        <motion.div
                            initial={{ opacity: 0, width: 0 }}
                            animate={inView ? { opacity: 1, width: "auto" } : {}}
                            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                            className="inline-flex items-center gap-3 mb-6"
                        >
                            <div className="h-[1px] w-8 bg-neutral-400" />
                            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-neutral-500">
                                Excellence in Motion
                            </span>
                        </motion.div>

                        <div className="text-4xl md:text-5xl lg:text-6xl font-semibold text-neutral-900 tracking-tight leading-[1.1]">
                            <AnimatedText text="Bespoke Relocation" inView={inView} />
                            <AnimatedText text="Tailored For You." inView={inView} className="text-neutral-400" />
                        </div>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={inView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
                        className="pb-2 md:text-right"
                    >
                        <p className="text-neutral-500 text-base max-w-sm leading-relaxed mb-6 md:ml-auto">
                            We deliver a seamless, stress-free moving experience with meticulous attention to detail and uncompromising standards.
                        </p>
                        <a
                            href="https://wa.me/918340461426?text=Hi, I would like to inquire about your premium moving services"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group inline-flex items-center gap-3 text-neutral-900 font-medium transition-all duration-300 relative"
                        >
                            <span className="relative z-10">Discuss Your Move</span>
                            <div className="w-8 h-8 rounded-full bg-neutral-100 flex items-center justify-center group-hover:bg-neutral-900 group-hover:text-white transition-colors duration-500">
                                <ArrowRight className="w-4 h-4 transform group-hover:translate-x-0.5 transition-transform duration-300" />
                            </div>
                        </a>
                    </motion.div>
                </div>

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate={inView ? "visible" : "hidden"}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                >
                    {services.map((service, i) => (
                        <ServiceCard key={service.title} service={service} />
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
