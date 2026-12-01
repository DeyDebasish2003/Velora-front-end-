import { Link } from "react-router-dom";
import { FaFileContract } from "react-icons/fa";

const TermsAndConditions = () => {
    const sections = [
        {
            title: "1. Acceptance of Terms",
            content:
                "By accessing or placing an order on Velora, you agree to be bound by these Terms and Conditions and all applicable laws. If you do not agree with any part of these terms, please refrain from using the platform.",
        },
        {
            title: "2. User Accounts & Security",
            content:
                "You are responsible for maintaining the confidentiality of your account credentials and for all activity conducted under your account. Velora reserves the right to suspend accounts involved in unauthorized access, fraudulent orders, or policy violations.",
        },
        {
            title: "3. Product Pricing & Availability",
            content:
                "All prices are listed in USD and are subject to change without prior notice. While we strive for accurate stock counts and product descriptions, Velora reserves the right to cancel or refund any order affected by pricing or inventory errors.",
        },
        {
            title: "4. Payments & Order Processing",
            content:
                "Payments are processed securely through Stripe. Orders are confirmed once payment authorization succeeds, and standard delivery takes 3–5 business days with free shipping on orders above $50.",
        },
        {
            title: "5. Intellectual Property",
            content:
                "All trademarks, logos, product graphics, and software components on Velora are the property of Velora and may not be copied, reproduced, or distributed without written permission.",
        },
        {
            title: "6. Legal & Registered Contact",
            content:
                "For legal notices or questions regarding these terms, reach us at 04debasish03@gmail.com, call +4 8961 944 149, or write to 123 Main, Town, USA.",
        },
    ];

    return (
        <div className="min-h-screen py-14 px-4 sm:px-8 lg:px-16 text-slate-100">
            <div className="max-w-4xl mx-auto space-y-8">
                <div className="glass-card rounded-2xl p-8 sm:p-10 text-center space-y-3">
                    <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-amber-400 bg-amber-500/10 border border-amber-500/30 px-3 py-1 rounded-full">
                        <FaFileContract />
                        <span>Legal Documentation</span>
                    </div>
                    <h1 className="text-3xl sm:text-4xl font-bold text-white">
                        Terms & Conditions
                    </h1>
                    <p className="text-xs text-slate-400">
                        Effective Date: November 2026 • Registered Office: 123 Main, Town, USA
                    </p>
                </div>

                <div className="glass-card rounded-2xl p-6 sm:p-10 space-y-6">
                    {sections.map((item) => (
                        <div key={item.title} className="glass-panel rounded-xl p-5 space-y-2">
                            <h2 className="text-lg font-semibold text-amber-400">
                                {item.title}
                            </h2>
                            <p className="text-sm text-slate-300 leading-relaxed">
                                {item.content}
                            </p>
                        </div>
                    ))}

                    <div className="pt-2 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-400">
                        <span>Questions about these terms?</span>
                        <Link
                            to="/customer-support"
                            className="text-amber-400 hover:text-amber-300 font-semibold transition-colors"
                        >
                            Contact Customer Support →
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TermsAndConditions;