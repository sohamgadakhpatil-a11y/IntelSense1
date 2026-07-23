import React from "react";
import { motion } from "framer-motion";
import {
    FaBrain,
    FaChartBar,
    FaShieldAlt,
    FaDatabase,
    FaChartLine,
    FaMagic,
} from "react-icons/fa";

const features = [
    {
        icon: FaBrain,
        title: "AI Sentiment Analysis",
        description:
            "Advanced RoBERTa Transformer model accurately detects Positive, Neutral and Negative customer sentiments in real time with high confidence.",
        color: "from-cyan-500 to-blue-500",
    },
    {
        icon: FaChartLine,
        title: "Real-Time Prediction",
        description:
            "Analyze customer reviews instantly using FastAPI inference engine with extremely low latency and enterprise-grade performance.",
        color: "from-green-500 to-emerald-500",
    },
    {
        icon: FaChartBar,
        title: "Interactive Analytics",
        description:
            "Beautiful dashboards displaying confidence scores, sentiment trends, charts and business intelligence.",
        color: "from-purple-500 to-pink-500",
    },
    {
        icon: FaDatabase,
        title: "History Management",
        description:
            "Store every prediction securely inside the database for future reporting, auditing and customer behavior analysis.",
        color: "from-orange-500 to-red-500",
    },
    {
        icon: FaShieldAlt,
        title: "Enterprise Security",
        description:
            "Secure authentication, JWT authorization and protected REST APIs built using Spring Boot Security.",
        color: "from-indigo-500 to-cyan-500",
    },
    {
        icon: FaMagic,
        title: "AI Business Insights",
        description:
            "Transform customer opinions into actionable business decisions using Artificial Intelligence and Machine Learning.",
        color: "from-yellow-500 to-orange-500",
    },
];

const Features = () => {
    return (
        <section className="relative overflow-hidden bg-slate-950 py-28">
            {/* Background Blur */}
            <div className="absolute -top-40 left-0 h-96 w-96 rounded-full bg-cyan-500/10 blur-[150px]" />
            <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-purple-500/10 blur-[150px]" />

            <div className="relative mx-auto max-w-7xl px-6 lg:px-8">

                {/* Section Header */}

                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="text-center"
                >
          <span className="inline-flex rounded-full border border-cyan-500/30 bg-cyan-500/10 px-6 py-2 font-semibold text-cyan-300">
            Premium Features
          </span>

                    <h2 className="mt-8 text-5xl font-black text-white">
                        Everything You Need{" "}
                        <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
              For AI Sentiment Analysis
            </span>
                    </h2>

                    <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-slate-400">
                        IntelSense AI combines Artificial Intelligence, Machine Learning,
                        FastAPI, Spring Boot, React and MySQL into one complete enterprise
                        platform for intelligent customer sentiment analysis.
                    </p>
                </motion.div>

                {/* Feature Cards */}

                <div className="mt-20 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                    {features.map((feature, index) => {
                        const Icon = feature.icon;

                        return (
                            <motion.div
                                key={index}
                                initial={{
                                    opacity: 0,
                                    y: 60,
                                }}
                                whileInView={{
                                    opacity: 1,
                                    y: 0,
                                }}
                                viewport={{
                                    once: true,
                                }}
                                transition={{
                                    duration: 0.6,
                                    delay: index * 0.15,
                                }}
                                whileHover={{
                                    y: -12,
                                    scale: 1.03,
                                }}
                                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl transition-all duration-500"
                            >
                                {/* Hover Gradient */}
                                <div
                                    className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 transition-all duration-700 group-hover:opacity-10`}
                                />

                                {/* Animated Shine */}
                                <motion.div
                                    animate={{
                                        x: ["-120%", "180%"],
                                    }}
                                    transition={{
                                        duration: 4,
                                        repeat: Infinity,
                                        ease: "linear",
                                    }}
                                    className="absolute left-0 top-0 h-full w-20 skew-x-12 bg-gradient-to-r from-transparent via-white/10 to-transparent"
                                />

                                {/* Icon */}
                                <motion.div
                                    whileHover={{
                                        rotate: 360,
                                        scale: 1.1,
                                    }}
                                    transition={{
                                        duration: 0.8,
                                    }}
                                    className={`relative z-10 flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br ${feature.color} shadow-2xl`}
                                >
                                    <Icon
                                        size={38}
                                        className="text-white"
                                    />
                                </motion.div>

                                {/* Title */}
                                <h3 className="relative z-10 mt-8 text-2xl font-bold text-white">
                                    {feature.title}
                                </h3>

                                {/* Description */}
                                <p className="relative z-10 mt-5 leading-8 text-slate-400">
                                    {feature.description}
                                </p>

                                {/* Footer */}
                                <div className="relative z-10 mt-8 flex items-center justify-between">
                                    <button className="font-semibold text-cyan-400 transition hover:text-cyan-300">
                                        Learn More →
                                    </button>

                                    <div
                                        className={`h-3 w-3 rounded-full bg-gradient-to-r ${feature.color}`}
                                    />
                                </div>

                                {/* Hover Border */}
                                <div className="absolute inset-0 rounded-3xl border border-transparent transition-all duration-500 group-hover:border-cyan-400/30" />
                            </motion.div>
                        );
                    })}
                </div>
                {/* Bottom Section */}

                <motion.div
                    initial={{
                        opacity: 0,
                        y: 50,
                    }}
                    whileInView={{
                        opacity: 1,
                        y: 0,
                    }}
                    transition={{
                        duration: 0.8,
                        delay: 0.3,
                    }}
                    viewport={{
                        once: true,
                    }}
                    className="mt-24 text-center"
                >
                    <div className="mx-auto h-px w-40 bg-gradient-to-r from-transparent via-cyan-400 to-transparent" />

                    <h3 className="mt-10 text-3xl font-bold text-white">
                        Why Choose IntelSense AI?
                    </h3>

                    <p className="mx-auto mt-6 max-w-4xl text-lg leading-8 text-slate-400">
                        IntelSense AI provides a complete enterprise solution for customer
                        sentiment analysis by combining Artificial Intelligence, Machine
                        Learning, Natural Language Processing, FastAPI, Spring Boot, React,
                        and MySQL into one powerful platform.
                    </p>

                    <div className="mt-10 flex flex-wrap items-center justify-center gap-4">

            <span className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-5 py-2 text-cyan-300">
              Artificial Intelligence
            </span>

                        <span className="rounded-full border border-blue-500/30 bg-blue-500/10 px-5 py-2 text-blue-300">
              Machine Learning
            </span>

                        <span className="rounded-full border border-purple-500/30 bg-purple-500/10 px-5 py-2 text-purple-300">
              NLP
            </span>

                        <span className="rounded-full border border-green-500/30 bg-green-500/10 px-5 py-2 text-green-300">
              FastAPI
            </span>

                        <span className="rounded-full border border-orange-500/30 bg-orange-500/10 px-5 py-2 text-orange-300">
              Spring Boot
            </span>

                        <span className="rounded-full border border-pink-500/30 bg-pink-500/10 px-5 py-2 text-pink-300">
              React
            </span>

                        <span className="rounded-full border border-red-500/30 bg-red-500/10 px-5 py-2 text-red-300">
              MySQL
            </span>

                    </div>
                </motion.div>

            </div>
        </section>
    );
};

export default Features;