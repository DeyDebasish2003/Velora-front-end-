import { useEffect, useRef, useState } from "react";
import { FaPaperPlane, FaRobot, FaTimes } from "react-icons/fa";
import api from "../../api/api";

const QUICK_PROMPTS = [
    "Show available products",
    "What is your return policy?",
    "Customer support helpline?",
];

const ChatBot = () => {
    const [open, setOpen] = useState(false);
    const [input, setInput] = useState("");
    const [loading, setLoading] = useState(false);
    const [messages, setMessages] = useState([
        {
            sender: "bot",
            text: "Hi! I'm Velora Assistant. Ask me about available products, prices, refunds, shipping, or support contact details.",
        },
    ]);

    const bottomRef = useRef(null);

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages, loading, open]);

    const sendQuery = async (text) => {
        const trimmed = text.trim();
        if (!trimmed || loading) return;

        setMessages((prev) => [...prev, { sender: "user", text: trimmed }]);
        setInput("");
        setLoading(true);

        try {
            const { data } = await api.post("/public/chat", { message: trimmed });
            setMessages((prev) => [...prev, { sender: "bot", text: data.reply }]);
        } catch (err) {
            const fallback =
                err?.response?.data?.reply ||
                "I'm having trouble connecting right now. You can reach support at +4 8961 944 149.";
            setMessages((prev) => [...prev, { sender: "bot", text: fallback }]);
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        sendQuery(input);
    };

    return (
        <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end">
            {open && (
                <div className="mb-3 w-80 sm:w-96 glass-card rounded-2xl overflow-hidden flex flex-col border border-slate-700/80 shadow-2xl">
                    {/* Header */}
                    <div className="bg-slate-900/95 border-b border-slate-800 px-4 py-3.5 flex items-center justify-between">
                        <div className="flex items-center gap-2.5">
                            <div className="w-8 h-8 rounded-lg bg-amber-500/15 border border-amber-500/40 flex items-center justify-center text-amber-400">
                                <FaRobot size={16} />
                            </div>
                            <div>
                                <h3 className="text-sm font-semibold text-white leading-none">
                                    Velora Assistant
                                </h3>
                                <span className="text-[11px] text-emerald-400 flex items-center gap-1 mt-1">
                                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block" />
                                    Powered by Gemini AI
                                </span>
                            </div>
                        </div>

                        <button
                            onClick={() => setOpen(false)}
                            className="text-slate-400 hover:text-white transition-colors p-1 cursor-pointer"
                            aria-label="Close chat"
                        >
                            <FaTimes size={16} />
                        </button>
                    </div>

                    {/* Messages Area */}
                    <div className="h-80 overflow-y-auto p-3.5 space-y-3 text-sm">
                        {messages.map((msg, idx) => (
                            <div
                                key={idx}
                                className={`max-w-[85%] px-3.5 py-2.5 rounded-xl leading-relaxed whitespace-pre-line ${
                                    msg.sender === "user"
                                        ? "ml-auto bg-amber-500 text-slate-950 font-medium rounded-br-xs"
                                        : "glass-panel text-slate-100 rounded-bl-xs"
                                }`}
                            >
                                {msg.text}
                            </div>
                        ))}

                        {loading && (
                            <div className="glass-panel text-slate-400 px-3.5 py-2 rounded-xl w-fit text-xs animate-pulse">
                                Velora AI is checking store data...
                            </div>
                        )}
                        <div ref={bottomRef} />
                    </div>

                    {/* Quick Starter Prompts */}
                    {messages.length <= 2 && !loading && (
                        <div className="px-3 pb-2 flex flex-wrap gap-1.5">
                            {QUICK_PROMPTS.map((prompt) => (
                                <button
                                    key={prompt}
                                    type="button"
                                    onClick={() => sendQuery(prompt)}
                                    className="text-[11px] px-2.5 py-1 rounded-full bg-slate-900/90 hover:bg-amber-500/15 text-slate-300 hover:text-amber-300 border border-slate-700/80 hover:border-amber-500/40 transition cursor-pointer"
                                >
                                    {prompt}
                                </button>
                            ))}
                        </div>
                    )}

                    {/* Input Form */}
                    <form
                        onSubmit={handleSubmit}
                        className="p-2.5 border-t border-slate-800/80 bg-slate-950/60 flex items-center gap-2"
                    >
                        <input
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            placeholder="Ask about products, refunds..."
                            className="flex-1 glass-input text-sm px-3 py-2 rounded-xl placeholder-slate-400"
                        />
                        <button
                            type="submit"
                            disabled={loading || !input.trim()}
                            className="bg-amber-500 hover:bg-amber-400 text-slate-950 p-2.5 rounded-xl transition cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                            aria-label="Send message"
                        >
                            <FaPaperPlane size={14} />
                        </button>
                    </form>
                </div>
            )}

            {/* Floating Launcher Button */}
            <button
                onClick={() => setOpen(!open)}
                className="bg-amber-500 hover:bg-amber-400 text-slate-950 p-4 rounded-full shadow-lg shadow-amber-500/20 cursor-pointer transition-transform duration-200 hover:scale-105 flex items-center justify-center"
                aria-label="Toggle Velora Assistant"
            >
                {open ? <FaTimes size={20} /> : <FaRobot size={22} />}
            </button>
        </div>
    );
};

export default ChatBot;