import { Link } from "react-router-dom";
import { FaBoxOpen, FaCheckCircle, FaClock, FaUndoAlt } from "react-icons/fa";

const ReturnPolicy = () => {
    return (
        <div className="min-h-screen py-14 px-4 sm:px-8 lg:px-16 text-slate-100">
            <div className="max-w-4xl mx-auto space-y-8">
                {/* Header */}
                <div className="glass-card rounded-2xl p-8 sm:p-10 text-center space-y-3">
                    <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-amber-400 bg-amber-500/10 border border-amber-500/30 px-3 py-1 rounded-full">
                        <FaUndoAlt />
                        <span>Hassle-Free Returns</span>
                    </div>
                    <h1 className="text-3xl sm:text-4xl font-bold text-white">
                        Return & Refund Policy
                    </h1>
                    <p className="text-sm text-slate-300 max-w-2xl mx-auto">
                        We want you to shop with confidence. If your order isn't quite right,
                        review our return window and refund timeline below.
                    </p>
                </div>

                {/* Highlights Grid */}
                <div className="grid sm:grid-cols-3 gap-4">
                    <div className="glass-card rounded-xl p-5 space-y-2">
                        <FaClock className="text-amber-400 text-xl" />
                        <h3 className="font-semibold text-white">7-Day Return Window</h3>
                        <p className="text-xs text-slate-400 leading-relaxed">
                            Initiate a return within 7 calendar days from the date your package is delivered.
                        </p>
                    </div>

                    <div className="glass-card rounded-xl p-5 space-y-2">
                        <FaBoxOpen className="text-amber-400 text-xl" />
                        <h3 className="font-semibold text-white">Original Condition</h3>
                        <p className="text-xs text-slate-400 leading-relaxed">
                            Items must be unused, unwashed, and packed in their original packaging with tags intact.
                        </p>
                    </div>

                    <div className="glass-card rounded-xl p-5 space-y-2">
                        <FaCheckCircle className="text-amber-400 text-xl" />
                        <h3 className="font-semibold text-white">5–7 Day Refunds</h3>
                        <p className="text-xs text-slate-400 leading-relaxed">
                            Approved refunds are credited back to your original Stripe payment method within 5–7 business days.
                        </p>
                    </div>
                </div>

                {/* Detailed Terms */}
                <div className="glass-card rounded-2xl p-6 sm:p-10 space-y-6">
                    <div className="glass-panel rounded-xl p-5 space-y-2">
                        <h2 className="text-lg font-semibold text-amber-400">
                            How to Request a Return
                        </h2>
                        <ol className="list-decimal list-inside space-y-2 text-sm text-slate-300">
                            <li>
                                Email <span className="text-white font-medium">04debasish03@gmail.com</span> or call our helpline at{" "}
                                <span className="text-white font-medium">+4 8961 944 149</span> with your Order ID.
                            </li>
                            <li>
                                Our support team will verify eligibility and share return shipping instructions within 24 hours.
                            </li>
                            <li>
                                Ship the item back to our return desk at <span className="text-white font-medium">123 Main, Town, USA</span>.
                            </li>
                        </ol>
                    </div>

                    <div className="glass-panel rounded-xl p-5 space-y-2">
                        <h2 className="text-lg font-semibold text-amber-400">
                            Damaged or Defective Items
                        </h2>
                        <p className="text-sm text-slate-300 leading-relaxed">
                            If you receive a damaged, defective, or incorrect product, contact us within 48 hours of delivery with photos of the package so we can arrange a free replacement or full refund immediately.
                        </p>
                    </div>

                    <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                        <p className="text-xs text-slate-400">
                            Need help starting a return right now?
                        </p>
                        <Link
                            to="/customer-support"
                            className="px-5 py-2.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold text-sm transition"
                        >
                            Reach Customer Support
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ReturnPolicy;