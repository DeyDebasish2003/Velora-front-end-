import { FaUserShield } from "react-icons/fa";

const PrivacyPolicy = () => {
    const policies = [
        {
            title: "1. Information We Collect",
            content:
                "When you register, browse, or place an order on Velora, we collect your name, email address, shipping addresses, and order history. When you use our AI assistant or voice search, your queries are processed solely to return relevant store answers and product results.",
        },
        {
            title: "2. Payment Data Security",
            content:
                "Velora does not store your raw credit or debit card numbers on our servers. All payment transactions are encrypted and handled directly by Stripe in compliance with PCI-DSS standards.",
        },
        {
            title: "3. Authentication & Cookies",
            content:
                "We use secure HTTP-only JWT cookies to keep you signed in and protect your account against cross-site scripting. You can clear cookies or sign out at any time from your profile menu.",
        },
        {
            title: "4. How We Use Your Data",
            content:
                "Your information is used strictly to fulfill orders, send order confirmation emails, provide customer support, and improve storefront search accuracy. We never sell or rent your personal data to third parties.",
        },
        {
            title: "5. Your Privacy Rights & Contact",
            content:
                "You may request access to, correction of, or deletion of your personal account data at any time by emailing 04debasish03@gmail.com, calling +4 8961 944 149, or writing to 123 Main, Town, USA.",
        },
    ];

    return (
        <div className="min-h-screen py-14 px-4 sm:px-8 lg:px-16 text-slate-100">
            <div className="max-w-4xl mx-auto space-y-8">
                <div className="glass-card rounded-2xl p-8 sm:p-10 text-center space-y-3">
                    <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-amber-400 bg-amber-500/10 border border-amber-500/30 px-3 py-1 rounded-full">
                        <FaUserShield />
                        <span>Data Protection</span>
                    </div>
                    <h1 className="text-3xl sm:text-4xl font-bold text-white">
                        Privacy Policy
                    </h1>
                    <p className="text-xs text-slate-400">
                        Last Updated: November 2026 • Velora Legal Compliance
                    </p>
                </div>

                <div className="glass-card rounded-2xl p-6 sm:p-10 space-y-6">
                    {policies.map((item) => (
                        <div key={item.title} className="glass-panel rounded-xl p-5 space-y-2">
                            <h2 className="text-lg font-semibold text-amber-400">
                                {item.title}
                            </h2>
                            <p className="text-sm text-slate-300 leading-relaxed">
                                {item.content}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default PrivacyPolicy;