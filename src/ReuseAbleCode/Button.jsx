
function PremiumButton({ children, color, onClick }) {
    const colors = {
        purple:
            "from-violet-600 to-indigo-600 shadow-violet-500/30",
        blue:
            "from-blue-500 to-cyan-500 shadow-blue-500/30",
        green:
            "from-emerald-500 to-green-600 shadow-green-500/30",
        red:
            "from-rose-500 to-red-600 shadow-red-500/30",
        orange:
            "from-orange-500 to-amber-500 shadow-orange-500/30",
        pink:
            "from-pink-500 to-rose-500 shadow-pink-500/30",
        yellow:
            "from-yellow-400 to-orange-500 shadow-yellow-500/30",
        cyan:
            "from-cyan-500 to-teal-500 shadow-cyan-500/30",
        black:
            "from-gray-700 to-black shadow-black/30",
        white:
            "from-white to-gray-200 text-gray-900 shadow-gray-400/30",
    };

    return (
        <button
            onClick={onClick}
            className={`rounded-xl bg-gradient-to-r ${colors[color] || colors.purple
                } px-6 py-3 cursor-pointer font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:scale-105 hover:shadow-xl active:scale-95`}
        >
            {children}
        </button>
    );
}

export default PremiumButton;
