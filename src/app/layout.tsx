import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
    title: "Apna Packers & Movers — India's Most Trusted Relocation Service",
    description:
        "Professional packers and movers serving 500+ cities across India. Safe, secure, and on-time home shifting, office relocation, and vehicle transport services.",
    keywords:
        "packers movers India, home shifting, office relocation, vehicle transport, pan India movers, trusted packers",
    openGraph: {
        title: "Apna Packers & Movers",
        description:
            "India's most reliable packers and movers. 10,000+ happy moves, 500+ cities, 15+ years of excellence.",
        type: "website",
        locale: "en_IN",
    },
};

import CustomCursor from "@/components/CustomCursor";

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <head>
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link
                    rel="preconnect"
                    href="https://fonts.gstatic.com"
                    crossOrigin="anonymous"
                />
                <link
                    href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap"
                    rel="stylesheet"
                />
                <meta name="viewport" content="width=device-width, initial-scale=1" />
            </head>
            <body className="antialiased noise-bg">
                <CustomCursor />
                {children}
            </body>
        </html>
    );
}
