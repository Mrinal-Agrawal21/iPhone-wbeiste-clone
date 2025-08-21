/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        blue: "#2997FF",
        gray: {
          DEFAULT: "#86868b",
          100: "#94928d",
          200: "#afafaf",
          300: "#42424570",
        },
        zinc: "#101010",
      },
    },
  },
  plugins: [
    function ({ addUtilities }) {
      const newUtilities = {
        // Layout helpers
        ".flex-center": {
          display: "flex",
          "align-items": "center",
          "justify-content": "center",
        },
        ".nav-height": {
          height: "calc(100vh - 60px)",
        },

        // Buttons
        ".btn": {
          padding: "0.5rem 1.25rem",
          "border-radius": "1.5rem",
          "background-color": "#3b82f6",
          margin: "1.25rem 0",
          border: "1px solid transparent",
          transition: "all 0.2s ease",
        },
        ".btn:hover": {
          background: "transparent",
          color: "#3b82f6",
          border: "1px solid #3b82f6",
        },

        // Color/size controls
        ".color-container": {
          display: "flex",
          "align-items": "center",
          "justify-content": "center",
          padding: "1rem",
          "border-radius": "9999px",
          "background-color": "#d1d5db",
          "backdrop-filter": "blur(4px)",
        },
        ".size-btn-container": {
          display: "flex",
          "align-items": "center",
          "justify-content": "center",
          padding: "0.25rem",
          "border-radius": "9999px",
          "background-color": "#d1d5db",
          "backdrop-filter": "blur(4px)",
          "margin-left": "0.75rem",
          gap: "0.25rem",
        },
        ".size-btn": {
          width: "2.5rem",
          height: "2.5rem",
          "font-size": "0.875rem",
          display: "flex",
          "align-items": "center",
          "justify-content": "center",
          "background-color": "#fff",
          color: "#000",
          "border-radius": "9999px",
          transition: "all 0.2s ease",
        },

        // Typography / layout
        ".common-padding": {
          padding: "5rem 1.25rem",
        },
        ".section-heading": {
          color: "#9ca3af",
          "font-size": "1.875rem",
          "font-weight": "500",
          opacity: "0",
          transform: "translateY(5rem)",
        },
        ".feature-text": {
          color: "#9ca3af",
          "max-width": "28rem",
          "font-size": "1.25rem",
          "font-weight": "600",
          opacity: "0",
          transform: "translateY(100px)",
        },

        // Animations / transitions
        ".g_fadeIn": {
          opacity: "0",
          transform: "translateY(100px)",
        },
      };

      addUtilities(newUtilities, ["responsive", "hover"]);
    },
  ],
};