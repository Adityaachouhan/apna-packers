"use client";

import { useState, useEffect } from "react";
import { Menu, X, Truck, Phone } from "lucide-react";
import Link from "next/link";
import Magnetic from "@/components/Magnetic";
const navLinks = [
    { name: "Services", href: "#services" },
    { name: "Why Us", href: "#why-us" },
    { name: "Coverage", href: "#coverage" },
    { name: "Testimonials", href: "#testimonials" },
    { name: "Contact", href: "#quote" },
];

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const handleNavClick = (href: string) => {
        setIsOpen(false);
        const el = document.querySelector(href);
        if (el) el.scrollIntoView({ behavior: "smooth" });
    };

    return (
        <>
            <nav
                className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled
                    ? "bg-[#0D0F14]/95 backdrop-blur-xl border-b border-white/[0.06] shadow-2xl"
                    : "bg-transparent"
                    }`}
            >
                <div className="container-custom">
                    <div className="flex items-center justify-between h-[72px]">
                        {/* Logo */}
                        <Magnetic padding={20}>
                            <Link href="/" className="flex items-center gap-3 group">
                                <div className="w-9 h-9 rounded-xl bg-accent flex items-center justify-center shadow-glow group-hover:scale-110 transition-transform duration-300">
                                    <Truck className="w-5 h-5 text-white" strokeWidth={2.5} />
                                </div>
                                <div>
                                    <div className="font-bold text-white text-[15px] leading-tight">
                                        Apna Packers
                                    </div>
                                    <div className="text-[10px] text-blue-400 font-medium tracking-wider uppercase">
                                        & Movers
                                    </div>
                                </div>
                            </Link>
                        </Magnetic>

                        {/* Desktop Nav */}
                        <div className="hidden md:flex items-center gap-8">
                            {navLinks.map((link) => (
                                <Magnetic padding={15} key={link.name}>
                                    <button
                                        onClick={() => handleNavClick(link.href)}
                                        className="text-[14px] font-medium text-gray-300 hover:text-white transition-colors duration-200 relative group"
                                    >
                                        {link.name}
                                        <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-accent rounded-full group-hover:w-full transition-all duration-300" />
                                    </button>
                                </Magnetic>
                            ))}
                        </div>

                        {/* Desktop Nav Actions */}
                        <div className="hidden lg:flex items-center gap-6">
                            <Magnetic padding={20}>
                                <a
                                    href="tel:+918340461426"
                                    className="flex items-center gap-2 text-sm font-semibold text-gray-300 hover:text-white transition-colors"
                                >
                                    <Phone className="w-4 h-4 text-blue-400" />
                                    +91 83404 61426
                                </a>
                            </Magnetic>
                            <Magnetic padding={20}>
                                <button
                                    onClick={() => handleNavClick("#quote")}
                                    className="btn-primary text-sm px-6 py-2.5"
                                    style={{
                                        background: "linear-gradient(180deg, #3B82F6 0%, #2563EB 100%)",
                                        boxShadow: "0 0 0 1px rgba(255,255,255,0.1) inset, 0 4px 14px rgba(37,99,235,0.3)",
                                        textShadow: "0 1px 2px rgba(0,0,0,0.2)"
                                    }}
                                >
                                    get servey
                                </button>
                            </Magnetic>
                        </div>
                        {/* Mobile hamburger */}
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="md:hidden w-10 h-10 flex items-center justify-center rounded-xl text-white hover:bg-white/10 transition-colors"
                        >
                            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                        </button>
                    </div>
                </div>
            </nav>

            {/* Mobile menu */}
            <div
                className={`fixed inset-0 z-40 md:hidden transition-all duration-300 ${isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
                    }`}
            >
                <div
                    className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                    onClick={() => setIsOpen(false)}
                />
                <div
                    className={`absolute top-[72px] left-0 right-0 bg-[#0D0F14] border-b border-white/10 transition-transform duration-300 ${isOpen ? "translate-y-0" : "-translate-y-4"
                        }`}
                >
                    <div className="container-custom py-6 flex flex-col gap-1">
                        {navLinks.map((link) => (
                            <button
                                key={link.name}
                                onClick={() => handleNavClick(link.href)}
                                className="text-left px-4 py-3 text-gray-300 hover:text-white hover:bg-white/5 rounded-xl font-medium transition-all duration-200"
                            >
                                {link.name}
                            </button>
                        ))}
                        <div className="mt-4 flex flex-col gap-3">
                            <a
                                href="tel:+918340461426"
                                className="flex items-center justify-center gap-2 text-white bg-white/10 rounded-xl py-3 font-medium"
                            >
                                <Phone className="w-4 h-4" /> +91 83404 61426
                            </a>
                            <button
                                onClick={() => handleNavClick("#quote")}
                                className="btn-primary justify-center"
                            >
                                get servey
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
