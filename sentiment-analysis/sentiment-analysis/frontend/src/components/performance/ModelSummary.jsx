import { motion } from "framer-motion";
import {
    FaBrain,
    FaDatabase,
    FaRobot,
    FaCode,
    FaServer,
    FaLayerGroup,
    FaCheckCircle,
    FaPython,
    FaJava,
} from "react-icons/fa";

const summary = [

    {
        title: "Model",
        value: "RoBERTa-base",
        icon: <FaBrain />,
        color: "text-cyan-400",
    },

    {
        title: "Framework",
        value: "PyTorch + HuggingFace",
        icon: <FaPython />,
        color: "text-yellow-400",
    },

    {
        title: "Backend API",
        value: "Spring Boot + FastAPI",
        icon: <FaJava />,
        color: "text-green-400",
    },

    {
        title: "Dataset",
        value: "Twitter & Product Reviews",
        icon: <FaDatabase />,
        color: "text-purple-400",
    },

    {
        title: "Training Samples",
        value: "120,000+",
        icon: <FaLayerGroup />,
        color: "text-pink-400",
    },

    {
        title: "Epochs",
        value: "5",
        icon: <FaRobot />,
        color: "text-orange-400",
    },

    {
        title: "Learning Rate",
        value: "2e-5",
        icon: <FaCode />,
        color: "text-cyan-400",
    },

    {
        title: "Deployment",
        value: "REST API",
        icon: <FaServer />,
        color: "text-red-400",
    },

];

const finalMetrics = [

    {
        label: "Accuracy",
        value: "96.82%",
    },

    {
        label: "Precision",
        value: "95.74%",
    },

    {
        label: "Recall",
        value: "94.89%",
    },

    {
        label: "F1 Score",
        value: "95.31%",
    },

    {
        label: "ROC-AUC",
        value: "0.982",
    },

];

const ModelSummary = () => {

    return (

        <motion.div

            initial={{ opacity: 0, y: 20 }}

            whileInView={{ opacity: 1, y: 0 }}

            viewport={{ once: true }}

            className="
            bg-slate-900
            border
            border-slate-800
            rounded-2xl
            p-8
            "

        >

            <div className="flex items-center gap-3 mb-8">

                <FaBrain className="text-cyan-400 text-3xl" />

                <div>

                    <h2 className="text-3xl font-bold">

                        AI Model Summary

                    </h2>

                    <p className="text-gray-400 mt-2">

                        IntelSense AI Sentiment Analysis Model Overview

                    </p>

                </div>

            </div>

            <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-6">

                {

                    summary.map((item, index) => (

                        <motion.div

                            key={index}

                            whileHover={{
                                scale: 1.03,
                                y: -5,
                            }}

                            className="
                            bg-slate-950
                            border
                            border-slate-800
                            rounded-xl
                            p-5
                            "

                        >

                            <div className={`text-4xl ${item.color}`}>

                                {item.icon}

                            </div>

                            <h3 className="mt-5 text-gray-400">

                                {item.title}

                            </h3>

                            <p className="font-semibold text-lg mt-2">

                                {item.value}

                            </p>

                        </motion.div>

                    ))

                }

            </div>

            <div className="mt-10 bg-slate-950 border border-slate-800 rounded-2xl p-8">

                <div className="flex items-center gap-3 mb-6">

                    <FaCheckCircle className="text-green-400 text-2xl" />

                    <h2 className="text-2xl font-bold">

                        Final Evaluation

                    </h2>

                </div>

                <div className="grid lg:grid-cols-5 md:grid-cols-2 gap-5">

                    {

                        finalMetrics.map((metric, index) => (

                            <div

                                key={index}

                                className="
                                bg-slate-900
                                rounded-xl
                                p-5
                                text-center
                                "

                            >

                                <h4 className="text-gray-400">

                                    {metric.label}

                                </h4>

                                <p className="text-3xl font-bold text-cyan-400 mt-3">

                                    {metric.value}

                                </p>

                            </div>

                        ))

                    }

                </div>

            </div>

            <div className="mt-10 bg-cyan-500/10 border border-cyan-500/30 rounded-2xl p-6">

                <h3 className="text-xl font-bold text-cyan-400 mb-4">

                    Project Technology Stack

                </h3>

                <div className="grid md:grid-cols-2 gap-5 text-gray-300">

                    <div>

                        • React + Vite + Tailwind CSS

                    </div>

                    <div>

                        • Spring Boot REST API

                    </div>

                    <div>

                        • FastAPI AI Service

                    </div>

                    <div>

                        • HuggingFace Transformers

                    </div>

                    <div>

                        • PyTorch Deep Learning

                    </div>

                    <div>

                        • MySQL Database

                    </div>

                    <div>

                        • JWT Authentication

                    </div>

                    <div>

                        • Docker Ready Deployment

                    </div>

                </div>

            </div>

        </motion.div>

    );

};

export default ModelSummary;