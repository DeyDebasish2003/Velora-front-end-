const VeloraLogo = ({ size = "md", showText = true }) => {
    const dimensions = {
        sm: "w-7 h-7",
        md: "w-9 h-9",
        lg: "w-11 h-11",
    };

    const textSizes = {
        sm: "text-lg",
        md: "text-2xl",
        lg: "text-3xl",
    };

    return (
        <div className="inline-flex items-center gap-2.5 select-none group">
            {/* Emblem: Stylized Shopping Bag + Geometric V */}
            <div className="relative flex items-center justify-center">
                <div className="absolute inset-0 rounded-xl bg-amber-500/25 blur-md group-hover:bg-amber-400/40 transition-all duration-300" />
                <svg
                    className={`${dimensions[size]} relative z-10 transition-transform duration-300 group-hover:scale-105`}
                    viewBox="0 0 40 40"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <defs>
                        <linearGradient id="veloraGrad" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
                            <stop offset="0%" stopColor="#fbbf24" />
                            <stop offset="100%" stopColor="#d97706" />
                        </linearGradient>
                    </defs>

                    {/* Dark Slate Rounded Badge */}
                    <rect
                        x="2"
                        y="2"
                        width="36"
                        height="36"
                        rx="10"
                        fill="#0f172a"
                        stroke="url(#veloraGrad)"
                        strokeWidth="2"
                    />

                    {/* Bag Handle Arc */}
                    <path
                        d="M15 13V11.5C15 9.01472 17.0147 7 19.5 7H20.5C22.9853 7 25 9.01472 25 11.5V13"
                        stroke="#fbbf24"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                    />

                    {/* Bold Geometric V */}
                    <path
                        d="M13 15.5L20 29L27 15.5"
                        stroke="url(#veloraGrad)"
                        strokeWidth="3.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                </svg>
            </div>

            {showText && (
                <span
                    className={`${textSizes[size]} font-bold tracking-tight text-white flex items-center`}
                >
                    Vel<span className="text-amber-400">ora</span>
                </span>
            )}
        </div>
    );
};

export default VeloraLogo;