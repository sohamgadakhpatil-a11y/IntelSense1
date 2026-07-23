import React from "react";
import { motion } from "framer-motion";
import {
    FaArrowRight,
    FaBrain,
    FaChartBar,
    FaMagic,
} from "react-icons/fa";
import { Link } from "react-router-dom";

import AnimatedBackground from "./AnimatedBackground";
import HeroStats from "./HeroStats";
import "../../styles/hero.css"
const Hero = () => {
    return (
        <section className="relative min-h-screen overflow-hidden bg-slate-950 text-white">

            {/* Animated Background */}
            <AnimatedBackground />

            {/* Background Blur */}
            <div className="absolute -top-40 -left-40 w-[500px] h-[500px] rounded-full bg-cyan-500/10 blur-[180px]" />
            <div className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full bg-purple-500/10 blur-[180px]" />

            <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">

                <div className="grid lg:grid-cols-2 gap-20 items-center min-h-screen">

                    {/* ================= LEFT CONTENT ================= */}

                    <motion.div
                        initial={{ opacity: 0, x: -80 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.9 }}
                    >

                        {/* Badge */}

                        <div className="inline-flex items-center gap-3 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-5 py-2 backdrop-blur-md">

                            <FaMagic className="text-cyan-400" />

                            <span className="text-sm font-semibold text-cyan-300">

                AI Powered Customer Intelligence

              </span>

                        </div>

                        {/* Heading */}

                        <h1 className="mt-8 text-5xl md:text-6xl xl:text-7xl font-black leading-tight">

                            Transform

                            <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">

                {" "}Customer Feedback{" "}

              </span>

                            Into

                            <br />

                            Smart Business Decisions

                        </h1>

                        {/* Description */}

                        <p className="mt-8 text-lg md:text-xl text-slate-300 leading-9 max-w-2xl">

                            IntelSense AI combines Hugging Face Transformers,
                            FastAPI, Spring Boot and Machine Learning to analyze
                            customer reviews in real-time and accurately classify
                            them into Positive, Neutral and Negative sentiments.

                        </p>

                        {/* Buttons */}

                        <div className="mt-10 flex flex-wrap gap-5">

                            <Link to="/prediction">

                                <button className="group flex items-center gap-3 rounded-2xl bg-cyan-500 px-8 py-4 text-lg font-bold text-black transition-all duration-300 hover:scale-105 hover:bg-cyan-400">

                                    Start Prediction

                                    <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-2" />

                                </button>

                            </Link>

                            <Link to="/dashboard">

                                <button className="rounded-2xl border border-slate-700 bg-slate-900 px-8 py-4 text-lg font-semibold text-white transition-all duration-300 hover:border-cyan-500 hover:bg-slate-800">

                                    Live Dashboard

                                </button>

                            </Link>

                        </div>

                        {/* Stats */}

                        <div className="mt-16">

                            <HeroStats />

                        </div>

                    </motion.div>

                    {/* ================= RIGHT CONTENT ================= */}

                    <motion.div
                        initial={{ opacity: 0, x: 80 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1 }}
                        className="relative"
                    >
                        <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-2xl p-8 shadow-2xl">

                            {/* Header */}

                            <div className="flex items-center justify-between">

                                <div className="flex items-center gap-4">

                                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-r from-cyan-400 to-blue-500">

                                        <FaBrain className="text-3xl text-white" />

                                    </div>

                                    <div>

                                        <h2 className="text-2xl font-bold text-white">

                                            AI Prediction

                                        </h2>

                                        <p className="text-slate-400">

                                            Live Analysis Engine

                                        </p>

                                    </div>

                                </div>

                                <span className="rounded-full bg-green-500/20 px-4 py-2 text-sm font-semibold text-green-400">

                  ● Online

                </span>

                            </div>

                            {/* Review */}

                            <div className="mt-8 rounded-2xl bg-slate-900/80 p-6">

                                <h3 className="mb-3 text-lg font-semibold text-white">

                                    Customer Review

                                </h3>

                                <p className="leading-8 text-slate-300">

                                    "The delivery was incredibly fast and customer support
                                    solved my issue within minutes. The overall experience
                                    exceeded my expectations."

                                </p>

                            </div>

                            {/* Analysis Cards */}

                            <div className="mt-8 grid grid-cols-3 gap-4">

                                <div className="rounded-2xl bg-slate-900/80 p-5 text-center">

                                    <FaChartBar className="mx-auto text-3xl text-cyan-400" />

                                    <p className="mt-3 text-sm text-slate-400">

                                        Sentiment

                                    </p>

                                    <h3 className="mt-2 text-xl font-bold text-green-400">

                                        Positive

                                    </h3>

                                </div>

                                <div className="rounded-2xl bg-slate-900/80 p-5 text-center">

                                    <FaBrain className="mx-auto text-3xl text-cyan-400" />

                                    <p className="mt-3 text-sm text-slate-400">

                                        Confidence

                                    </p>

                                    <h3 className="mt-2 text-xl font-bold text-cyan-400">

                                        99.94%

                                    </h3>

                                </div>

                                <div className="rounded-2xl bg-slate-900/80 p-5 text-center">

                                    <FaMagic className="mx-auto text-3xl text-yellow-400" />

                                    <p className="mt-3 text-sm text-slate-400">

                                        AI Model

                                    </p>

                                    <h3 className="mt-2 text-lg font-bold text-white">

                                        RoBERTa

                                    </h3>

                                </div>

                            </div>

                            {/* Progress */}

                            <div className="mt-8">

                                <div className="mb-3 flex justify-between">

                  <span className="text-slate-400">

                    AI Processing

                  </span>

                                    <span className="font-semibold text-cyan-400">

                    100%

                  </span>

                                </div>

                                <div className="h-3 overflow-hidden rounded-full bg-slate-800">

                                    <motion.div
                                        initial={{ width: 0 }}
                                        animate={{ width: "100%" }}
                                        transition={{
                                            duration: 2,
                                            delay: 0.8,
                                        }}
                                        className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500"
                                    />

                                </div>

                            </div>

                            {/* Bottom Stats */}

                            <div className="mt-8 grid grid-cols-2 gap-5">

                                <div className="rounded-2xl bg-slate-900/80 p-6">

                                    <h4 className="text-slate-400">

                                        Predictions

                                    </h4>

                                    <p className="mt-2 text-4xl font-black text-cyan-400">

                                        25K+

                                    </p>

                                </div>

                                <div className="rounded-2xl bg-slate-900/80 p-6">

                                    <h4 className="text-slate-400">

                                        Accuracy

                                    </h4>

                                    <p className="mt-2 text-4xl font-black text-green-400">

                                        98.7%

                                    </p>

                                </div>

                            </div>

                        </div>

                        {/* Floating Glow */}

                        <motion.div
                            animate={{
                                y: [0, -20, 0],
                            }}
                            transition={{
                                repeat: Infinity,
                                duration: 5,
                            }}
                            className="absolute -top-12 -right-10 h-44 w-44 rounded-full bg-cyan-500/20 blur-3xl"
                        />

                        <motion.div
                            animate={{
                                y: [0, 20, 0],
                            }}
                            transition={{
                                repeat: Infinity,
                                duration: 6,
                            }}
                            className="absolute -bottom-16 -left-10 h-56 w-56 rounded-full bg-purple-500/20 blur-3xl"
                        />

                    </motion.div>

                </div>

            </div>

        </section>

    );

};

export default Hero;