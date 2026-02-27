"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

// Sample Content
const testimonials = [
    {
        name: "Rahul Sharma",
        city: "Mumbai",
        rating: 5,
        review: "Smooth relocation experience. Everything was handled professionally and on time.",
        initials: "RS",
        color: "from-blue-600 to-cyan-400"
    },
    {
        name: "Priya Verma",
        city: "Delhi",
        rating: 5,
        review: "Safe packing and zero damage. Highly recommended!",
        initials: "PV",
        color: "from-purple-500 to-pink-500"
    },
    {
        name: "Amit Singh",
        city: "Bangalore",
        rating: 5,
        review: "Affordable pricing and excellent customer support.",
        initials: "AS",
        color: "from-emerald-500 to-teal-400"
    }
];

// Pre-generated deterministic particles to avoid hydration mismatches
const particles = Array.from({ length: 15 }).map((_, i) => ({
    id: i,
    size: (i % 3) * 2 + 3 + "px",
    left: (i * 17 + 13) % 100 + "%",
    top: (i * 23 + 7) % 100 + "%",
    duration: (i % 5) * 5 + 15 + "s",
    delay: (i % 4) * 2 + "s"
}));

export default function Testimonials() {
    return (
        <section id="testimonials" className="relative w-full py-24 md:py-32 bg-gradient-to-b from-[#0a0f1c] to-[#010308] overflow-hidden">
            <style>{`
        @keyframes floatParticle {
          0% { transform: translateY(0px) translateX(0px); opacity: 0; }
          20% { opacity: 0.6; }
          80% { opacity: 0.6; }
          100% { transform: translateY(-150px) translateX(30px); opacity: 0; }
        }
        @keyframes infiniteScroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-scroll-track {
          animation: infiniteScroll 20s linear infinite;
          width: max-content;
        }
        .animate-scroll-track:hover {
          animation-play-state: paused;
        }
        /* Mobile Mask */
        .mask-edges {
          mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);
          -webkit-mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);
        }
        /* Light Sweep Effect */
        .card-sweep::before {
          content: '';
          position: absolute;
          top: 0;
          left: -150%;
          width: 80%;
          height: 100%;
          background: linear-gradient(
            to right,
            transparent,
            rgba(255, 255, 255, 0.08),
            transparent
          );
          transform: skewX(-25deg);
          transition: left 0.7s ease-in-out;
          pointer-events: none;
          z-index: 10;
        }
        .group:hover .card-sweep::before {
          left: 150%;
        }
      `}</style>

            {/* Floating Background Particles */}
            <div className="absolute inset-0 pointer-events-none">
                {particles.map((p) => (
                    <div
                        key={p.id}
                        className="absolute rounded-full bg-blue-400/30 blur-[1px]"
                        style={{
                            width: p.size,
                            height: p.size,
                            left: p.left,
                            top: p.top,
                            animation: `floatParticle ${p.duration} linear infinite`,
                            animationDelay: p.delay
                        }}
                    />
                ))}
            </div>

            <div className="container-custom relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Section Header */}
                <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.7, ease: "easeOut" }}
                    >
                        <h2 className="text-3xl md:text-5xl font-bold text-white mb-5 tracking-tight drop-shadow-sm font-['Inter',sans-serif]">
                            What Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">Customers</span> Say
                        </h2>
                        <p className="text-gray-400 text-lg md:text-xl font-medium tracking-wide font-['Inter',sans-serif]">
                            Trusted by 1000+ Happy Customers Across India
                        </p>
                    </motion.div>
                </div>

                {/* Infinite Scroll Carousel (All Devices) */}
                <div className="relative w-full overflow-hidden pb-10 -mx-4 px-4 md:mx-0 md:px-0 mask-edges">
                    <div className="animate-scroll-track flex gap-6 md:gap-8 w-max">
                        {/* Duplicate map items for seamless infinite loop */}
                        {[...testimonials, ...testimonials, ...testimonials, ...testimonials].map((testi, idx) => (
                            <div key={idx} className="w-[300px] md:w-[400px] shrink-0">
                                <TestimonialCard data={testi} index={idx} isMobile />
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </section >
    );
}

function TestimonialCard({
    data, index, isMobile = false, delay = 0
}: {
    data: typeof testimonials[0]; index: number; isMobile?: boolean; delay?: number;
}) {
    const CardContent = (
        <div className="group relative h-full rounded-2xl p-8 bg-[#111623] border border-white/[0.04] overflow-hidden transition-all duration-[400ms] ease-out hover:-translate-y-2 hover:bg-[#151a2a] hover:border-blue-500/30 hover:shadow-[0_15px_40px_-10px_rgba(59,130,246,0.2)] shadow-lg cursor-default flex flex-col justify-between card-sweep">

            {/* Inner top glow to give a premium 3D edge feel */}
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            {/* Background Glow accent */}
            <div className="absolute -top-12 -right-12 w-40 h-40 bg-blue-500/5 rounded-full blur-[50px] group-hover:bg-blue-400/10 transition-colors duration-500 border-none" />

            {/* Quote Icon */}
            <Quote className="absolute top-8 right-8 w-12 h-12 text-white/[0.03] rotate-180 z-0 group-hover:text-white/[0.06] transition-colors duration-500" />

            <div className="relative z-10 flex-grow">
                <div className="flex gap-1 mb-8">
                    {[...Array(data.rating)].map((_, i) => (
                        <motion.div
                            key={i}
                            initial={!isMobile ? { opacity: 0, scale: 0 } : undefined}
                            whileInView={!isMobile ? { opacity: 1, scale: 1 } : undefined}
                            viewport={{ once: true }}
                            transition={{ delay: delay + 0.3 + (i * 0.05), type: "spring" }}
                        >
                            <Star className="w-4 h-4 fill-yellow-500 text-yellow-500 drop-shadow-[0_0_8px_rgba(234,179,8,0.4)]" />
                        </motion.div>
                    ))}
                </div>

                <p className="text-gray-300 leading-[1.8] font-light text-[15px] md:text-base mb-8 relative z-10">
                    &quot;{data.review}&quot;
                </p>
            </div>

            <div className="flex items-center gap-4 mt-auto pt-6 relative z-10">
                <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-white/10 via-white/5 to-transparent" />
                <div className="relative">
                    {/* Avatar outer soft glow */}
                    <div className="absolute inset-0 rounded-full bg-blue-400/0 blur-md group-hover:bg-blue-400/30 transition-colors duration-500" />

                    <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${data.color} flex items-center justify-center text-white font-medium text-lg relative z-10 shadow-lg group-hover:scale-110 transition-transform duration-[400ms] border border-white/20`} style={{ textShadow: "0 2px 4px rgba(0,0,0,0.2)" }}>
                        {data.initials}
                    </div>
                </div>
                <div className="flex flex-col">
                    <h4 className="text-white/95 font-medium text-[15px] tracking-wide group-hover:text-white transition-colors">{data.name}</h4>
                    <p className="text-gray-400/80 text-[11px] font-medium uppercase tracking-widest mt-0.5">{data.city}</p>
                </div>
            </div>
        </div>
    );

    // If mobile, we just render without WhileInView motion wrapping due to infinite slide loop constraints
    if (isMobile) {
        return CardContent;
    }

    // Desktop stagger fade up
    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.7, delay, ease: "easeOut" }}
            className="h-full"
        >
            {CardContent}
        </motion.div>
    );
}
