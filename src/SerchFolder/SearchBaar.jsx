
import { useState } from "react";
import { FiSearch, FiX } from "react-icons/fi";

function PremiumSearch({
    color = "yellow",
    placeholder = "Search anything...",
    onSearch,
}) {
    const [search, setSearch] = useState("");

    const colors = {
        purple: {
            glow: "from-violet-600 to-indigo-600",
            focus: "focus-within:border-violet-500",
            icon: "text-violet-400",
            button: "from-violet-600 to-indigo-600",
            shadow: "shadow-violet-500/30",
        },

        blue: {
            glow: "from-blue-500 to-cyan-500",
            focus: "focus-within:border-blue-500",
            icon: "text-blue-400",
            button: "from-blue-500 to-cyan-500",
            shadow: "shadow-blue-500/30",
        },

        green: {
            glow: "from-emerald-500 to-green-600",
            focus: "focus-within:border-green-500",
            icon: "text-green-400",
            button: "from-emerald-500 to-green-600",
            shadow: "shadow-green-500/30",
        },

        red: {
            glow: "from-rose-500 to-red-600",
            focus: "focus-within:border-red-500",
            icon: "text-red-400",
            button: "from-rose-500 to-red-600",
            shadow: "shadow-red-500/30",
        },

        orange: {
            glow: "from-orange-500 to-amber-500",
            focus: "focus-within:border-orange-500",
            icon: "text-orange-400",
            button: "from-orange-500 to-amber-500",
            shadow: "shadow-orange-500/30",
        },

        pink: {
            glow: "from-pink-500 to-rose-500",
            focus: "focus-within:border-pink-500",
            icon: "text-pink-400",
            button: "from-pink-500 to-rose-500",
            shadow: "shadow-pink-500/30",
        },

        cyan: {
            glow: "from-cyan-500 to-teal-500",
            focus: "focus-within:border-cyan-500",
            icon: "text-cyan-400",
            button: "from-cyan-500 to-teal-500",
            shadow: "shadow-cyan-500/30",
        },

        black: {
            glow: "from-gray-600 to-black",
            focus: "focus-within:border-gray-500",
            icon: "text-gray-300",
            button: "from-gray-700 to-black",
            shadow: "shadow-black/40",
        },

        yellow: {
            glow: "from-yellow-400 to-orange-500",
            focus: "focus-within:border-yellow-400",
            icon: "text-yellow-400",
            button: "from-yellow-400 to-orange-500",
            shadow: "shadow-yellow-500/30",
        },

        white: {
            glow: "from-gray-200 to-white",
            focus: "focus-within:border-gray-300",
            icon: "text-gray-600",
            button: "from-gray-100 to-white",
            shadow: "shadow-white/20",
        },
    };

    const theme = colors[color] || colors.purple;
    const isLight = color === "white" || color === "yellow";

    const handleSubmit = (e) => {
        e.preventDefault();
        onSearch?.(search.trim());
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="group relative w-full max-w-md"
        >
            {/* Gradient Glow */}
            <div
                className={`absolute -inset-0.5 rounded-2xl bg-gradient-to-r ${theme.glow} opacity-20 blur-md transition duration-500 group-focus-within:opacity-70`}
            />

            {/* Search Bar */}
            <div
                className={`relative flex items-center gap-1 px-1 rounded-2xl border border-white/10 bg-slate-900 shadow-xl transition-all duration-300 ${theme.focus}`}
            >
                {/* Search Icon */}
                <div
                    className={`flex h-11 w-10 shrink-0 items-center justify-center ${theme.icon}`}
                >
                    <FiSearch size={21} />
                </div>

                {/* Input */}
                <input
                    type="search"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder={placeholder}
                    aria-label="Search"
                    className="min-w-0 flex-1 bg-transparent  text-sm text-white outline-none placeholder:text-slate-500"
                />

                {/* Clear Button */}
                {search && (
                    <button
                        type="button"
                        onClick={() => setSearch("")}
                        aria-label="Clear search"
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-slate-400 transition hover:bg-white/10 hover:text-white"
                    >
                        <FiX size={18} />
                    </button>
                )}

                {/* Search Button */}
                <button
                    type="submit"
                    className={`shrink-0 rounded-xl cursor-pointer bg-gradient-to-r ${theme.button} px-4 py-2 text-sm font-semibold transition-all duration-300 hover:scale-105 active:scale-95 ${theme.shadow} shadow-lg ${isLight ? "text-gray-900" : "text-white"
                        }`}
                >
                    Search
                </button>
            </div>
        </form>
    );
}

export default PremiumSearch;