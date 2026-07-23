import { motion } from "framer-motion";
import {
    FaBullseye,
    FaCheckCircle,
    FaBalanceScale,
    FaChartLine,
    FaBrain,
    FaChartPie,
    FaArrowTrendUp,
} from "react-icons/fa6";

const metrics = [
    {
        title: "Accuracy",
        value: "96.82%",
        icon: <FaBullseye />,
        color: "cyan",
        description: "Overall prediction correctness",
    },
    {
        title: "Precision",
        value: "95.74%",
        icon: <FaCheckCircle />,
        color: "green",
        description: "Positive prediction accuracy",
    },
    {
        title: "Recall",
        value: "94.89%",
        icon: <FaArrowTrendUp />,
        color: "yellow",
        description: "Positive class detection",
    },
    {
        title: "F1 Score",
        value: "95.31%",
        icon: <FaBrain />,
        color: "purple",
        description: "Precision & Recall balance",
    },
    {
        title: "MCC",
        value: "0.941",
        icon: <FaBalanceScale />,
        color: "red",
        description: "Matthews Correlation",
    },
    {
        title: "Cohen's Kappa",
        value: "0.928",
        icon: <FaChartPie />,
        color: "blue",
        description: "Agreement Score",
    },
    {
        title: "Log Loss",
        value: "0.084",
        icon: <FaChartLine />,
        color: "orange",
        description: "Prediction Error",
    },
    {
        title: "ROC-AUC",
        value: "0.982",
        icon: <FaBullseye />,
        color: "pink",
        description: "Area Under Curve",
    },
];

const colors = {

    cyan: {
        text: "text-cyan-400",
        bg: "bg-cyan-500/10",
        border: "border-cyan-500/30",
    },

    green: {
        text: "text-green-400",
        bg: "bg-green-500/10",
        border: "border-green-500/30",
    },

    yellow: {
        text: "text-yellow-400",
        bg: "bg-yellow-500/10",
        border: "border-yellow-500/30",
    },

    purple: {
        text: "text-purple-400",
        bg: "bg-purple-500/10",
        border: "border-purple-500/30",
    },

    red: {
        text: "text-red-400",
        bg: "bg-red-500/10",
        border: "border-red-500/30",
    },

    blue: {
        text: "text-blue-400",
        bg: "bg-blue-500/10",
        border: "border-blue-500/30",
    },

    orange: {
        text: "text-orange-400",
        bg: "bg-orange-500/10",
        border: "border-orange-500/30",
    },

    pink: {
        text: "text-pink-400",
        bg: "bg-pink-500/10",
        border: "border-pink-500/30",
    },

};

const ModelMetrics = () => {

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

            <div className="mb-8">

                <h2 className="text-2xl font-bold">

                    AI Model Evaluation Metrics

                </h2>

                <p className="text-gray-400 mt-2">

                    Complete evaluation of the trained RoBERTa sentiment model.

                </p>

            </div>

            <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-6">

                {

                    metrics.map((metric, index) => {

                        const style = colors[metric.color];

                        return (

                            <motion.div

                                key={index}

                                whileHover={{
                                    scale: 1.03,
                                    y: -6,
                                }}

                                className={`
                                rounded-2xl
                                border
                                ${style.border}
                                ${style.bg}
                                p-6
                                transition-all
                                duration-300
                                `}

                            >

                                <div className="flex justify-between items-center">

                                    <div>

                                        <p className="text-gray-400">

                                            {metric.title}

                                        </p>

                                        <h2 className="text-3xl font-bold mt-3">

                                            {metric.value}

                                        </h2>

                                    </div>

                                    <div className={`text-4xl ${style.text}`}>

                                        {metric.icon}

                                    </div>

                                </div>

                                <p className="text-gray-400 text-sm mt-5 leading-6">

                                    {metric.description}

                                </p>

                            </motion.div>

                        );

                    })

                }

            </div>

        </motion.div>

    );

};

export default ModelMetrics;