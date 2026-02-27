"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import {
    MapPin,
    Calendar,
    User,
    Phone,
    Package,
    ArrowRight,
    CheckCircle,
    ChevronRight,
} from "lucide-react";

const moveTypes = [
    "Home Shifting",
    "Office Relocation",
    "Vehicle Transport",
    "Warehouse Storage",
    "International Move",
];

const steps = [
    { id: 1, label: "From & To", icon: MapPin },
    { id: 2, label: "Move Details", icon: Package },
    { id: 3, label: "Your Info", icon: User },
];

export default function QuoteForm() {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, margin: "-80px" });
    const [step, setStep] = useState(1);
    const [submitted, setSubmitted] = useState(false);
    const [form, setForm] = useState({
        from: "",
        to: "",
        moveType: "",
        moveDate: "",
        name: "",
        phone: "",
        email: "",
    });

    const update = (field: string, val: string) =>
        setForm((f) => ({ ...f, [field]: val }));

    const handleSubmit = () => {
        const msg = encodeURIComponent(
            `Hi! I need a moving quote.\n\n📍 From: ${form.from}\n📍 To: ${form.to}\n📦 Type: ${form.moveType}\n📅 Date: ${form.moveDate}\n👤 Name: ${form.name}\n📞 Phone: ${form.phone}\n📧 Email: ${form.email}`
        );
        window.open(`https://wa.me/918340461426?text=${msg}`, "_blank");
        setSubmitted(true);
    };

    const inputClass =
        "w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-accent focus:bg-white/10 transition-all duration-200";

    return (
        <section id="quote" className="bg-[#0D0F14] py-24 md:py-32 relative overflow-hidden" ref={ref}>
            {/* Background */}
            <div className="orb orb-blue absolute w-[500px] h-[500px] top-[-100px] right-[-100px] opacity-25" />
            <div className="orb orb-purple absolute w-[400px] h-[400px] bottom-[-100px] left-[-100px] opacity-20" />

            <div className="container-custom relative z-10">
                <div className="max-w-3xl mx-auto">
                    {/* Header */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={inView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.6 }}
                        className="text-center mb-12"
                    >
                        <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 mb-5">
                            <span className="text-xs text-gray-300 font-semibold uppercase tracking-widest">
                                get servey
                            </span>
                        </div>
                        <h2 className="text-[36px] md:text-[48px] font-bold text-white leading-tight tracking-tight mb-4">
                            Get Your <span className="gradient-text-blue">Instant Quote</span>
                        </h2>
                        <p className="text-gray-400 max-w-md mx-auto">
                            Fill in a few details and we&apos;ll WhatsApp you a custom quote within minutes.
                        </p>
                    </motion.div>

                    {/* Step indicator */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={inView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="flex items-center justify-center gap-2 mb-8"
                    >
                        {steps.map((s, i) => (
                            <div key={s.id} className="flex items-center">
                                <div
                                    className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold transition-all duration-300 ${step === s.id
                                        ? "bg-accent text-white"
                                        : step > s.id
                                            ? "bg-emerald-500/20 text-emerald-400"
                                            : "bg-white/5 text-gray-500"
                                        }`}
                                >
                                    {step > s.id ? (
                                        <CheckCircle className="w-3.5 h-3.5" />
                                    ) : (
                                        <s.icon className="w-3.5 h-3.5" />
                                    )}
                                    {s.label}
                                </div>
                                {i < steps.length - 1 && (
                                    <ChevronRight className="w-4 h-4 text-gray-600 mx-1" />
                                )}
                            </div>
                        ))}
                    </motion.div>

                    {/* Form */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={inView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="glass-card rounded-3xl p-8 md:p-10"
                    >
                        <AnimatePresence mode="wait">
                            {!submitted ? (
                                <motion.div
                                    key={step}
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    {step === 1 && (
                                        <div className="space-y-4">
                                            <h3 className="text-white font-semibold mb-6">Where are you moving?</h3>
                                            <div className="relative">
                                                <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                                                <input
                                                    type="text"
                                                    placeholder="Moving from (city)"
                                                    value={form.from}
                                                    onChange={(e) => update("from", e.target.value)}
                                                    className={`${inputClass} pl-10`}
                                                />
                                            </div>
                                            <div className="relative">
                                                <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-accent" />
                                                <input
                                                    type="text"
                                                    placeholder="Moving to (city)"
                                                    value={form.to}
                                                    onChange={(e) => update("to", e.target.value)}
                                                    className={`${inputClass} pl-10`}
                                                />
                                            </div>
                                        </div>
                                    )}

                                    {step === 2 && (
                                        <div className="space-y-4">
                                            <h3 className="text-white font-semibold mb-6">Tell us more about your move</h3>
                                            <div>
                                                <label className="block text-gray-400 text-xs font-medium mb-2 uppercase tracking-widest">
                                                    Move Type
                                                </label>
                                                <div className="grid grid-cols-2 gap-2">
                                                    {moveTypes.map((type) => (
                                                        <button
                                                            key={type}
                                                            onClick={() => update("moveType", type)}
                                                            className={`text-left px-4 py-3 rounded-xl border text-sm font-medium transition-all duration-200 ${form.moveType === type
                                                                ? "bg-accent border-accent text-white"
                                                                : "bg-white/5 border-white/10 text-gray-300 hover:border-white/30"
                                                                }`}
                                                        >
                                                            {type}
                                                        </button>
                                                    ))}
                                                </div>
                                            </div>
                                            <div className="relative">
                                                <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                                                <input
                                                    type="date"
                                                    value={form.moveDate}
                                                    onChange={(e) => update("moveDate", e.target.value)}
                                                    className={`${inputClass} pl-10`}
                                                />
                                            </div>
                                        </div>
                                    )}

                                    {step === 3 && (
                                        <div className="space-y-4">
                                            <h3 className="text-white font-semibold mb-6">Your contact details</h3>
                                            <div className="relative">
                                                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                                                <input
                                                    type="text"
                                                    placeholder="Your full name"
                                                    value={form.name}
                                                    onChange={(e) => update("name", e.target.value)}
                                                    className={`${inputClass} pl-10`}
                                                />
                                            </div>
                                            <div className="relative">
                                                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                                                <input
                                                    type="tel"
                                                    placeholder="Phone number"
                                                    value={form.phone}
                                                    onChange={(e) => update("phone", e.target.value)}
                                                    className={`${inputClass} pl-10`}
                                                />
                                            </div>
                                            <div className="relative">
                                                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 text-sm">@</span>
                                                <input
                                                    type="email"
                                                    placeholder="Email address (optional)"
                                                    value={form.email}
                                                    onChange={(e) => update("email", e.target.value)}
                                                    className={`${inputClass} pl-8`}
                                                />
                                            </div>
                                        </div>
                                    )}

                                    {/* Nav buttons */}
                                    <div className="flex items-center justify-between mt-8">
                                        {step > 1 ? (
                                            <button
                                                onClick={() => setStep((s) => s - 1)}
                                                className="btn-ghost px-6 py-3 text-sm"
                                            >
                                                Back
                                            </button>
                                        ) : (
                                            <div />
                                        )}
                                        {step < 3 ? (
                                            <button
                                                onClick={() => setStep((s) => s + 1)}
                                                className="btn-primary px-6 py-3 text-sm"
                                            >
                                                Continue
                                                <ArrowRight className="w-4 h-4" />
                                            </button>
                                        ) : (
                                            <button
                                                onClick={handleSubmit}
                                                className="btn-primary px-6 py-3 text-sm"
                                            >
                                                Get My Quote on WhatsApp
                                                <ArrowRight className="w-4 h-4" />
                                            </button>
                                        )}
                                    </div>
                                </motion.div>
                            ) : (
                                <motion.div
                                    key="success"
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="text-center py-12"
                                >
                                    <div className="w-16 h-16 rounded-full bg-emerald-500/20 flex items-center justify-center mx-auto mb-4">
                                        <CheckCircle className="w-8 h-8 text-emerald-400" />
                                    </div>
                                    <h3 className="text-white font-bold text-xl mb-2">
                                        Quote Request Sent!
                                    </h3>
                                    <p className="text-gray-400 text-sm mb-6">
                                        We&apos;ve opened WhatsApp with your details. Our team will respond within 15 minutes.
                                    </p>
                                    <button
                                        onClick={() => { setSubmitted(false); setStep(1); }}
                                        className="btn-ghost text-sm px-6 py-3"
                                    >
                                        Submit Another Request
                                    </button>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
