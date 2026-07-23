// frontend/src/components/home/AIModel.jsx

import React from "react";
import { motion } from "framer-motion";
import {
    FaBrain,
    FaRobot,
    FaDatabase,
    FaChartLine,
    FaBolt,
    FaCheckCircle,
} from "react-icons/fa";

const features = [
    {
        icon: <FaBrain />,
        title: "Transformer NLP",
        description:
            "Uses state-of-the-art transformer architecture to understand customer opinions with high contextual accuracy.",
        color: "from-cyan-400 to-blue-500",
    },
    {
        icon: <FaRobot />,
        title: "AI Prediction Engine",
        description:
            "Automatically classifies customer feedback into Positive, Negative, or Neutral sentiment.",
        color: "from-purple-500 to-pink-500",
    },
    {
        icon: <FaDatabase />,
        title: "Data Processing",
        description:
            "Preprocesses text by cleaning, tokenizing, and preparing it for AI model inference.",
        color: "from-emerald-400 to-green-500",
    },
    {
        icon: <FaChartLine />,
        title: "Confidence Analysis",
        description:
            "Displays confidence scores and sentiment probabilities for every prediction.",
        color: "from-orange-400 to-red-500",
    },
];

const workflow = [
    "Receive Customer Feedback",
    "Text Preprocessing",
    "Transformer NLP Model",
    "Sentiment Classification",
    "Confidence Score",
    "Analytics Dashboard",
];

const AIModel = () => {
    return (
        <section className="relative py-24 bg-slate-950 overflow-hidden">
            {/* Background Effects */}
            <div className="absolute -top-32 -left-24 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-32 -right-24 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                {/* Heading */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                    viewport={{ once: true }}
                    className="text-center mb-20"
                >
          <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-cyan-500/10 border border-cyan-400/20 text-cyan-400 text-sm font-semibold">
            <FaBolt />
            AI Model
          </span>

                    <h2 className="mt-6 text-4xl md:text-5xl font-bold text-white">
                        Powered by Modern{" "}
                        <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
              Artificial Intelligence
            </span>
                    </h2>

                    <p className="mt-6 max-w-3xl mx-auto text-gray-400 text-lg">
                        IntelSense AI combines Natural Language Processing, Transformer
                        models, and Machine Learning to understand customer emotions and
                        provide accurate sentiment predictions.
                    </p>
                </motion.div>

                {/* Main Grid */}
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    {/* Left Side */}
                    <motion.div
                        initial={{ opacity: 0, x: -60 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.7 }}
                        viewport={{ once: true }}
                        className="space-y-8"
                    >
                        {features.map((item, index) => (
                            <motion.div
                                key={index}
                                whileHover={{
                                    y: -6,
                                    scale: 1.02,
                                }}
                                className="flex gap-5 p-6 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl"
                            >
                                <div
                                    className={`w-16 h-16 rounded-2xl flex items-center justify-center bg-gradient-to-r ${item.color} text-white text-2xl shadow-lg`}
                                >
                                    {item.icon}
                                </div>

                                <div>
                                    <h3 className="text-xl font-semibold text-white mb-2">
                                        {item.title}
                                    </h3>

                                    <p className="text-gray-400 leading-relaxed">
                                        {item.description}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>

                    {/* Right Side */}
                    <motion.div
                        initial={{ opacity: 0, x: 60 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.7 }}
                        viewport={{ once: true }}
                    >
                        <div className="rounded-3xl border border-cyan-400/20 bg-gradient-to-br from-slate-900/90 to-slate-800/80 backdrop-blur-xl p-8 shadow-2xl">
                            <div className="flex items-center justify-center mb-10">
                                <div className="w-28 h-28 rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 flex items-center justify-center text-5xl text-white shadow-2xl">
                                    <FaBrain />
                                </div>
                            </div>

                            <h3 className="text-3xl font-bold text-center text-white mb-10">
                                AI Prediction Workflow
                            </h3>

                            <div className="space-y-4">
                                {workflow.map((step, index) => (
                                    <motion.div
                                        key={index}
                                        whileHover={{ x: 8 }}
                                        className="flex items-center gap-4 p-4 rounded-2xl bg-slate-800/60 border border-slate-700 hover:border-cyan-400/40 transition-all"
                                    >
                                        <div className="w-10 h-10 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 flex items-center justify-center text-slate-900 font-bold">
                                            {index + 1}
                                        </div>

                                        <div className="flex-1">
                      <span className="text-gray-200 font-medium">
                        {step}
                      </span>
                                        </div>

                                        <FaCheckCircle className="text-green-400" />
                                    </motion.div>
                                ))}
                            </div>

                            <div className="mt-10 rounded-2xl bg-cyan-500/10 border border-cyan-400/20 p-5 text-center">
                                <h4 className="text-cyan-400 font-semibold mb-2">
                                    Model Accuracy
                                </h4>

                                <div className="text-5xl font-bold text-white">95%</div>

                                <p className="mt-2 text-gray-400">
                                    High-accuracy sentiment prediction powered by Transformer
                                    architecture and deep learning.
                                </p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default AIModel;