import { Link } from "react-router-dom";
import { FaClock, FaEnvelope, FaHeadset, FaMapMarkerAlt, FaPhoneAlt } from "react-icons/fa";

const CustomerSupport = () => {
    const faqs = [
        {
            q: "How do I track my order?",
            a: "You receive an order confirmation email immediately after checkout, and you can view live order statuses anytime under your account's Orders section.",
        },
        {
            q: "What are your shipping charges?",
            a: "Standard delivery takes 3–5 business days. Shipping is completely free on orders above $50.",
        },
        {
            q: "Can I get instant answers about store policies?",
            a: "Yes — click the Store Assistant chat bubble in the bottom-right corner of any page for instant 24/7 answers on refunds, shipping, and payments.",
        },
    ];

    return (
        <div className="min-h-screen py-14 px-4 sm:px-8 lg:px-16 text-slate-100">
            <div className="max-w-5xl mx-auto space-y-10">
                {/* Header */}
                <div className="glass-card rounded-2xl p-8 sm:p-10 text-center space-y-3">
                    <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-amber-400 bg-amber-500/10 border border-amber-500/30 px-3 py-1 rounded-full">
                        <FaHeadset />
                        <span>Velora Helpdesk</span>
                    </div>
                    <h1 className="text-3xl sm:text-4xl font-bold text-white">
                        Customer Support & Helpline
                    </h1>
                    <p className="text-sm text-slate-300 max-w-2xl mx-auto">
                        Have a question about an order, payment, or return? Reach our dedicated support desk by phone, email, or message.
                    </p>
                </div>

                {/* Direct Contact Cards */}
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="glass-card glass-card-hover rounded-xl p-5 space-y-2">
                        <FaPhoneAlt className="text-amber-400 text-xl" />
                        <h3 className="font-semibold text-white text-sm">Support Helpline</h3>
                        <a
                            href="tel:+48961944149"
                            className="block text-base font-bold text-amber-400 hover:text-amber-300 transition-colors"
                        >
                            +4 8961 944 149
                        </a>
                        <p className="text-xs text-slate-400">Direct voice support</p>
                    </div>

                    <div className="glass-card glass-card-hover rounded-xl p-5 space-y-2">
                        <FaEnvelope className="text-amber-400 text-xl" />
                        <h3 className="font-semibold text-white text-sm">Email Desk</h3>
                        <a
                            href="mailto:04debasish03@gmail.com"
                            className="block text-sm font-semibold text-amber-400 hover:text-amber-300 break-all transition-colors"
                        >
                            04debasish03@gmail.com
                        </a>
                        <p className="text-xs text-slate-400">Replies within 24 hours</p>
                    </div>

                    <div className="glass-card glass-card-hover rounded-xl p-5 space-y-2">
                        <FaClock className="text-amber-400 text-xl" />
                        <h3 className="font-semibold text-white text-sm">Support Hours</h3>
                        <p className="text-sm font-semibold text-white">
                            Mon – Sat
                        </p>
                        <p className="text-xs text-slate-400">9:00 AM – 6:00 PM IST</p>
                    </div>

                    <div className="glass-card glass-card-hover rounded-xl p-5 space-y-2">
                        <FaMapMarkerAlt className="text-amber-400 text-xl" />
                        <h3 className="font-semibold text-white text-sm">Registered Office</h3>
                        <p className="text-sm font-semibold text-white">
                            123 Main, Town, USA
                        </p>
                        <p className="text-xs text-slate-400">Returns & legal mail</p>
                    </div>
                </div>

                {/* Quick FAQs + CTA */}
                <div className="glass-card rounded-2xl p-6 sm:p-10 space-y-6">
                    <h2 className="text-xl font-bold text-white">
                        Frequently Asked Questions
                    </h2>

                    <div className="space-y-4">
                        {faqs.map((faq) => (
                            <div key={faq.q} className="glass-panel rounded-xl p-5 space-y-1.5">
                                <h3 className="font-semibold text-amber-400 text-sm sm:text-base">
                                    {faq.q}
                                </h3>
                                <p className="text-sm text-slate-300 leading-relaxed">
                                    {faq.a}
                                </p>
                            </div>
                        ))}
                    </div>

                    <div className="pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-4">
                        <p className="text-sm text-slate-300">
                            Prefer sending a message directly through the website?
                        </p>
                        <Link
                            to="/contact"
                            className="px-5 py-2.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold text-sm transition"
                        >
                            Open Contact Form
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CustomerSupport;