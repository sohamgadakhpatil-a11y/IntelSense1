import React from "react";
import { motion } from "framer-motion";
import {
    FaFileAlt,
    FaBrain,
    FaChartBar,
    FaCheckCircle,
    FaArrowRight,
} from "react-icons/fa";

const steps = [
    {
        id: "01",
        icon: <FaFileAlt />,
        title: "Enter Customer Feedback",
        description:
            "Users can paste customer reviews, survey responses, or social media comments into the analyzer for processing.",
        color: "from-cyan-400 to-blue-500",
    },
    {
        id: "02",
        icon: <FaBrain />,
        title: "AI Sentiment Analysis",
        description:
            "Our AI model uses Natural Language Processing and Transformer technology to understand emotions and classify the sentiment.",
        color: "from-purple-500 to-pink-500",
    },
    {
        id: "03",
        icon: <FaChartBar />,
        title: "Generate Insights",
        description:
            "The system predicts Positive, Negative, or Neutral sentiment along with confidence scores and visual analytics.",
        color: "from-emerald-400 to-green-500",
    },
    {
        id: "04",
        icon: <FaCheckCircle />,
        title: "Make Better Decisions",
        description:
            "Businesses use AI-driven insights to improve customer satisfaction, products, and overall decision making.",
        color: "from-orange-400 to-red-500",
    },
];

const HowItWorks = () => {
    return (
        <section className="relative py-24 px-6 overflow-hidden bg-slate-950">
            {/* Background Blur */}
            <div className="absolute top-20 left-10 w-72 h-72 bg-cyan-500/10 blur-3xl rounded-full" />
            <div className="absolute bottom-20 right-10 w-80 h-80 bg-purple-500/10 blur-3xl rounded-full" />

            <div className="relative max-w-7xl mx-auto">
                {/* Section Heading */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                    viewport={{ once: true }}
                    className="text-center mb-20"
                >
          <span className="inline-block px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-400/30 text-cyan-400 text-sm font-semibold mb-5">
            How It Works
          </span>

                    <h2 className="text-4xl md:text-5xl font-bold text-white">
                        AI Powered{" "}
                        <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
              Sentiment Analysis
            </span>
                    </h2>

                    <p className="mt-6 max-w-3xl mx-auto text-gray-400 text-lg leading-relaxed">
                        IntelSense AI transforms raw customer feedback into meaningful
                        business insights using advanced NLP, Transformer models, and
                        Artificial Intelligence.
                    </p>
                </motion.div>

                {/* Steps */}
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {steps.map((step, index) => (
                        <motion.div
                            key={step.id}
                            initial={{ opacity: 0, y: 60 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.2, duration: 0.6 }}
                            viewport={{ once: true }}
                            whileHover={{ y: -10, scale: 1.03 }}
                            className="relative"
                        >
                            <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-8 h-full hover:border-cyan-400/40 transition-all duration-300 shadow-xl">
                                {/* Step Number */}
                                <div className="text-sm font-bold text-cyan-400 mb-4">
                                    STEP {step.id}
                                </div>

                                {/* Icon */}
                                <div
                                    className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${step.color} flex items-center justify-center text-white text-2xl mb-6 shadow-lg`}
                                >
                                    {step.icon}
                                </div>

                                {/* Title */}
                                <h3 className="text-xl font-bold text-white mb-4">
                                    {step.title}
                                </h3>

                                {/* Description */}
                                <p className="text-gray-400 leading-relaxed">
                                    {step.description}
                                </p>
                            </div>

                            {/* Arrow Between Cards */}
                            {index !== steps.length - 1 && (
                                <div className="hidden lg:flex absolute top-1/2 -right-7 transform -translate-y-1/2 text-cyan-400 text-2xl z-10">
                                    <FaArrowRight />
                                </div>
                            )}
                        </motion.div>
                    ))}
                </div>

                {/* Bottom CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5, duration: 0.7 }}
                    viewport={{ once: true }}
                    className="mt-20 text-center"
                >
                    <div className="inline-flex items-center gap-3 rounded-full border border-cyan-400/20 bg-cyan-500/10 px-6 py-3">
                        <FaBrain className="text-cyan-400 text-xl" />
                        <span className="text-gray-300 font-medium">
              Powered by NLP • Transformers • Machine Learning • Spring Boot •
              FastAPI
            </span>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default HowItWorks;