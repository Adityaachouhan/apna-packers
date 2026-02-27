import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                "bg-primary": "#F8F9FB",
                "bg-dark": "#0D0F14",
                "card-dark": "#1A1D24",
                "card-border": "rgba(255,255,255,0.08)",
                accent: "#2563EB",
                "accent-hover": "#1D4ED8",
                "accent-light": "#3B82F6",
                success: "#10B981",
                "text-muted": "#6B7280",
                "text-muted-dark": "#8E9196",
                "border-light": "#E5E7EB",
            },
            fontFamily: {
                sans: ["Inter", "system-ui", "sans-serif"],
            },
            borderRadius: {
                card: "16px",
                btn: "12px",
                "btn-lg": "14px",
            },
            boxShadow: {
                card: "0 10px 30px rgba(0,0,0,0.05)",
                "card-hover": "0 20px 50px rgba(0,0,0,0.1)",
                "card-dark": "0 10px 40px rgba(0,0,0,0.3)",
                glow: "0 0 40px rgba(37,99,235,0.3)",
                "glow-lg": "0 0 80px rgba(37,99,235,0.2)",
            },
            backgroundImage: {
                "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
                "gradient-hero":
                    "radial-gradient(ellipse 80% 60% at 50% -20%, rgba(37,99,235,0.25) 0%, transparent 60%)",
                "gradient-accent":
                    "linear-gradient(135deg, #2563EB 0%, #1D4ED8 50%, #1E40AF 100%)",
            },
            keyframes: {
                float: {
                    "0%, 100%": { transform: "translateY(0px)" },
                    "50%": { transform: "translateY(-20px)" },
                },
                shimmer: {
                    "0%": { backgroundPosition: "-200% 0" },
                    "100%": { backgroundPosition: "200% 0" },
                },
                pulse_glow: {
                    "0%, 100%": { opacity: "0.6", transform: "scale(1)" },
                    "50%": { opacity: "1", transform: "scale(1.05)" },
                },
                "gradient-shift": {
                    "0%": { backgroundPosition: "0% 50%" },
                    "50%": { backgroundPosition: "100% 50%" },
                    "100%": { backgroundPosition: "0% 50%" },
                },
            },
            animation: {
                float: "float 6s ease-in-out infinite",
                shimmer: "shimmer 2s linear infinite",
                pulse_glow: "pulse_glow 3s ease-in-out infinite",
                "gradient-shift": "gradient-shift 6s ease infinite",
            },
        },
    },
    plugins: [],
};

export default config;
