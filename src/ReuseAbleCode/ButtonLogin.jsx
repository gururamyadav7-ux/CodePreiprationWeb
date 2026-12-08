
const PremiumButtonLogin = ({
    children = "Get Started",
    onClick,
    type = "button",
    className = "",
    disabled = false,
}) => {
    return (
        <button
            type={type}
            onClick={onClick}
            disabled={disabled}
            className={`
        group relative inline-flex items-center cursor-pointer justify-center gap-2
        overflow-hidden rounded-3xl
        bg-gradient-to-r from-yellow-400 via-purple-600 to-green-600
        px-7 py-2.5
        text-sm font-semibold text-white
        shadow-lg shadow-purple-500/30
        transition-all duration-300 ease-out
        hover:-translate-y-1
        hover:shadow-xl hover:shadow-purple-500/40
        active:translate-y-0 active:scale-95
        focus:outline-none focus:ring-2
        focus:ring-purple-500 focus:ring-offset-2
        disabled:cursor-not-allowed disabled:opacity-50
        ${className}
      `}
        >
            {/* Shine Effect */}
            <span
                className="
          absolute inset-0 -translate-x-full
          bg-gradient-to-r from-transparent
          via-white/25 to-transparent
          transition-transform duration-700
          group-hover:translate-x-full
        "
            />

            {/* Button Text */}
            <span className="relative z-10">{children}</span>

            {/* Arrow Icon */}
            <svg
                className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
            >
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M13 7l5 5m0 0l-5 5m5-5H6"
                />
            </svg>
        </button>
    );
};

export default PremiumButtonLogin;

