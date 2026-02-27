"use client";

import { Truck, Phone, Mail, MapPin, Instagram, MessageCircle, Youtube, ChevronRight } from "lucide-react";
import Link from "next/link";

const footerLinks = {
    Services: [
        "Home Shifting",
        "Office Relocation",
        "Vehicle Transport",
        "Warehousing",
        "Expert Packing",
        "International Moving",
    ],
    Company: [
        "About Us",
        "Our Story",
        "Careers",
        "Press & Media",
        "Blog",
        "Privacy Policy",
    ],
    Support: [
        "Track Your Move",
        "Get a Quote",
        "FAQs",
        "Insurance Claims",
        "Customer Reviews",
        "Contact Us",
    ],
};

export default function Footer() {
    const handleScroll = (href: string) => {
        const el = document.querySelector(href);
        if (el) el.scrollIntoView({ behavior: "smooth" });
    };

    return (
        <footer className="bg-[#080A0E] border-t border-white/[0.06] mt-16">
            {/* Main footer content */}
            <div className="container-custom pt-16 pb-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
                    {/* Brand column */}
                    <div className="lg:col-span-2">
                        {/* Logo */}
                        <div className="flex items-center gap-3 mb-5">
                            <div className="w-9 h-9 rounded-xl bg-accent flex items-center justify-center">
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
                        </div>

                        <p className="text-gray-400 text-sm leading-relaxed mb-6 max-w-xs">
                            India&apos;s most trusted relocation service. Safe, secure, and on-time delivery across 500+ cities for over 15 years.
                        </p>

                        {/* Social links */}
                        <div className="flex gap-3">
                            {[
                                { icon: MessageCircle, href: "https://wa.me/918340461426", label: "WhatsApp", color: "#25D366" },
                                { icon: Instagram, href: "#", label: "Instagram", color: "#E1306C" },
                                { icon: Youtube, href: "#", label: "YouTube", color: "#FF0000" },
                            ].map(({ icon: Icon, href, label, color }) => (
                                <a
                                    key={label}
                                    href={href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-9 h-9 rounded-xl bg-white/5 flex items-center justify-center hover:scale-110 transition-transform duration-200"
                                    style={{ border: "1px solid rgba(255,255,255,0.08)" }}
                                    aria-label={label}
                                >
                                    <Icon className="w-4 h-4" style={{ color }} />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Links columns */}
                    {Object.entries(footerLinks).map(([category, links]) => (
                        <div key={category}>
                            <h4 className="text-white font-semibold text-sm mb-5 uppercase tracking-widest text-[11px] mt-2">
                                {category}
                            </h4>
                            <ul className="space-y-3">
                                {links.map((link) => (
                                    <li key={link}>
                                        <Link
                                            href="#"
                                            className="text-gray-400 hover:text-white text-sm transition-colors duration-200"
                                        >
                                            {link}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Contact info bar */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12">
                    {[
                        { icon: Phone, label: "+91 83404 61426", sub: "Available 24/7" },
                        { icon: Mail, label: "support@apnapackers.in", sub: "Response within 2 hours" },
                        { icon: MapPin, label: "500+ Cities Across India", sub: "PAN India Coverage" },
                    ].map(({ icon: Icon, label, sub }) => (
                        <div
                            key={label}
                            className="flex items-center gap-3 glass-card rounded-xl p-4"
                        >
                            <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                                <Icon className="w-4 h-4 text-accent" />
                            </div>
                            <div>
                                <div className="text-white text-sm font-medium">{label}</div>
                                <div className="text-gray-500 text-[11px]">{sub}</div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Bottom bar */}
                <div className="border-t border-white/[0.06] pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-gray-500 text-xs">
                        © 2025 Apna Packers & Movers. All rights reserved. | GST: 07AABCA1234B1Z5
                    </p>
                    <div className="flex items-center gap-6">
                        {["Privacy Policy", "Terms of Service", "Refund Policy"].map((item) => (
                            <Link
                                key={item}
                                href="#"
                                className="text-gray-500 hover:text-gray-300 text-xs transition-colors duration-200"
                            >
                                {item}
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
}
