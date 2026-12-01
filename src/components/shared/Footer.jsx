import { Link } from "react-router-dom";
import { FaEnvelope, FaMapMarkerAlt, FaPhoneAlt, FaShieldAlt } from "react-icons/fa";
import VeloraLogo from "./VeloraLogo";

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-slate-950/90 backdrop-blur-md border-t border-slate-800/80 text-slate-300 mt-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-14 py-12">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
                    {/* Brand Column */}
                    <div className="space-y-4">
                        <Link to="/" className="inline-block">
                            <VeloraLogo size="md" />
                        </Link>
                        <p className="text-sm text-slate-400 leading-relaxed">
                            Modern everyday essentials and curated tech with fast checkout,
                            AI-assisted support, and reliable doorstep delivery.
                        </p>
                        <div className="inline-flex items-center gap-2 text-xs text-amber-400 bg-amber-500/10 border border-amber-500/25 px-3 py-1.5 rounded-full">
                            <FaShieldAlt />
                            <span>SSL Encrypted & Stripe Secured</span>
                        </div>
                    </div>

                    {/* Explore Links */}
                    <div className="space-y-3">
                        <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
                            Explore
                        </h3>
                        <ul className="space-y-2.5 text-sm">
                            <li>
                                <Link to="/" className="text-slate-400 hover:text-amber-400 transition-colors">
                                    Home
                                </Link>
                            </li>
                            <li>
                                <Link to="/products" className="text-slate-400 hover:text-amber-400 transition-colors">
                                    Products
                                </Link>
                            </li>
                            <li>
                                <Link to="/about" className="text-slate-400 hover:text-amber-400 transition-colors">
                                    About Us
                                </Link>
                            </li>
                            <li>
                                <Link to="/contact" className="text-slate-400 hover:text-amber-400 transition-colors">
                                    Contact
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Legal & Support Links */}
                    <div className="space-y-3">
                        <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
                            Legal & Support
                        </h3>
                        <ul className="space-y-2.5 text-sm">
                            <li>
                                <Link to="/terms" className="text-slate-400 hover:text-amber-400 transition-colors">
                                    Terms & Conditions
                                </Link>
                            </li>
                            <li>
                                <Link to="/privacy-policy" className="text-slate-400 hover:text-amber-400 transition-colors">
                                    Privacy Policy
                                </Link>
                            </li>
                            <li>
                                <Link to="/return-policy" className="text-slate-400 hover:text-amber-400 transition-colors">
                                    Return & Refund Policy
                                </Link>
                            </li>
                            <li>
                                <Link to="/customer-support" className="text-slate-400 hover:text-amber-400 transition-colors">
                                    Customer Support
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Contact & Legal Information */}
                    <div className="space-y-3">
                        <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
                            Contact Information
                        </h3>
                        <ul className="space-y-3 text-sm text-slate-400">
                            <li className="flex items-start gap-3">
                                <FaPhoneAlt className="text-amber-400 mt-1 shrink-0" size={14} />
                                <a
                                    href="tel:+48961944149"
                                    className="hover:text-amber-400 transition-colors"
                                >
                                    +4 8961 944 149
                                </a>
                            </li>
                            <li className="flex items-start gap-3">
                                <FaEnvelope className="text-amber-400 mt-1 shrink-0" size={14} />
                                <a
                                    href="mailto:04debasish03@gmail.com"
                                    className="hover:text-amber-400 transition-colors break-all"
                                >
                                    04debasish03@gmail.com
                                </a>
                            </li>
                            <li className="flex items-start gap-3">
                                <FaMapMarkerAlt className="text-amber-400 mt-1 shrink-0" size={15} />
                                <span>123 Main, Town, USA</span>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Copyright Bar */}
                <div className="mt-10 pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
                    <p>© {currentYear} Velora. All rights reserved.</p>
                    <div className="flex flex-wrap items-center gap-5">
                        <Link to="/terms" className="hover:text-slate-300 transition-colors">
                            Terms
                        </Link>
                        <Link to="/privacy-policy" className="hover:text-slate-300 transition-colors">
                            Privacy
                        </Link>
                        <Link to="/return-policy" className="hover:text-slate-300 transition-colors">
                            Returns
                        </Link>
                        <Link to="/customer-support" className="hover:text-slate-300 transition-colors">
                            Helpdesk
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;