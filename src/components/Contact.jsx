import { useState } from "react";
import { FaEnvelope, FaMapMarkedAlt, FaPhone } from "react-icons/fa";
import toast from "react-hot-toast";
import api from "../api/api";

const Contact = () => {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            setLoading(true);
            await api.post("/public/contact", { name, email, message });
            toast.success("Message sent! We'll get back to you soon.");
            setName("");
            setEmail("");
            setMessage("");
        } catch (error) {
            toast.error(
                error?.response?.data?.message || "Failed to send message"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div
            className="flex flex-col bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 items-center justify-center min-h-screen py-12 px-4 bg-cover bg-center"
            style={{ backgroundImage: "url('')" }}
        >
            <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-xl rounded-xl p-8 w-full max-w-lg">
                <h1 className="text-4xl font-bold text-center text-gray-900 dark:text-white mb-3">
                    Contact us
                </h1>
                <p className="text-gray-600 dark:text-gray-300 text-center text-sm mb-6">
                    We would love to hear from you! Please fill out the form below or contact us directly
                </p>

                <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 dark:text-gray-200 mb-1.5">
                            Name
                        </label>
                        <input
                            type="text"
                            required
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            disabled={loading}
                            className="block w-full bg-white dark:bg-gray-700 text-gray-900 dark:text-white border border-gray-300 dark:border-gray-600 rounded-lg px-3.5 py-2.5 shadow-xs focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200 disabled:opacity-60"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-semibold text-gray-700 dark:text-gray-200 mb-1.5">
                            Email
                        </label>
                        <input
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            disabled={loading}
                            className="block w-full bg-white dark:bg-gray-700 text-gray-900 dark:text-white border border-gray-300 dark:border-gray-600 rounded-lg px-3.5 py-2.5 shadow-xs focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200 disabled:opacity-60"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-semibold text-gray-700 dark:text-gray-200 mb-1.5">
                            Message
                        </label>
                        <textarea
                            rows="4"
                            required
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            disabled={loading}
                            className="block w-full bg-white dark:bg-gray-700 text-gray-900 dark:text-white border border-gray-300 dark:border-gray-600 rounded-lg px-3.5 py-2.5 shadow-xs focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200 resize-none disabled:opacity-60"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-blue-600 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500 text-white font-semibold py-2.5 rounded-lg shadow-sm transition duration-200 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                        {loading ? "Sending..." : "Send Message"}
                    </button>
                </form>

                <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-700 text-center">
                    <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                        Contact Information
                    </h2>
                    <div className="flex flex-col items-center space-y-2.5 mt-4">
                        <div className="flex items-center">
                            <FaPhone className="text-blue-600 dark:text-blue-400 mr-2.5" />
                            <span className="text-gray-700 dark:text-gray-300">+4 8961 944 149</span>
                        </div>

                        <div className="flex items-center">
                            <FaEnvelope className="text-blue-600 dark:text-blue-400 mr-2.5" />
                            <span className="text-gray-700 dark:text-gray-300">04debasish03@gmail.com</span>
                        </div>

                        <div className="flex items-center">
                            <FaMapMarkedAlt className="text-blue-600 dark:text-blue-400 mr-2.5" />
                            <span className="text-gray-700 dark:text-gray-300">123 Main, Town, USA</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Contact;