/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                glass: {
                    surface: "rgba(255, 255, 255, 0.4)",
                    border: "rgba(255, 255, 255, 0.5)",
                    text: "#1d1d1f",
                    muted: "#86868b",
                    accent: "#0071e3",
                    success: "#28cd41",
                    danger: "#ff3b30",
                    warning: "#ff9f0a",
                }
            },
            fontFamily: {
                sans: ['"Inter"', "system-ui", "sans-serif"],
                mono: ['"SF Mono"', '"JetBrains Mono"', "monospace"],
            },
            boxShadow: {
                'glass-soft': '0 8px 32px 0 rgba(31, 38, 135, 0.08)',
                'glass-button': '0 4px 12px 0 rgba(0, 0, 0, 0.05)',
            },
            backdropBlur: {
                xs: '2px',
            },
            borderRadius: {
                'glass': '24px',
            }
        },
    },
    plugins: [],
};
