import React from "react";
import { Link } from "react-router-dom";
import { FaArrowLeft, FaRocket } from "react-icons/fa";

const ComingSoon = () => {
    return (
        <main className="min-h-screen bg-slate-950 px-6 py-24 text-white">
            <div className="mx-auto flex max-w-3xl flex-col items-center rounded-3xl border border-white/10 bg-slate-900/70 p-10 text-center shadow-2xl backdrop-blur-xl">
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950">
                    <FaRocket size={28} />
                </div>
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">IntelSense AI</p>
                <h1 className="mt-4 text-4xl font-bold">This experience is on the way</h1>
                <p className="mt-5 text-lg leading-8 text-slate-400">
                    The page you requested is being prepared for the full IntelSense experience. Return to the main workspace and explore the live prediction and analytics flows in the meantime.
                </p>
                <Link to="/" className="mt-8 inline-flex items-center gap-3 rounded-2xl bg-cyan-500 px-6 py-3 font-semibold text-slate-950 transition hover:scale-105">
                    <FaArrowLeft />
                    Return Home
                </Link>
            </div>
        </main>
    );
};

export default ComingSoon;
