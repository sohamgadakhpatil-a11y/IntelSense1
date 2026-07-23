import { motion } from "framer-motion";
import {
    FaBolt,
    FaMicrochip,
    FaMemory,
    FaClock,
    FaServer,
    FaRocket,
} from "react-icons/fa";

const performanceMetrics = [
    {
        title: "Average Inference Time",
        value: "42 ms",
        percentage: 92,
        icon: <FaClock />,
        color: "cyan",
    },
    {
        title: "Predictions / Second",
        value: "285",
        percentage: 88,
        icon: <FaRocket />,
        color: "green",
    },
    {
        title: "CPU Utilization",
        value: "34%",
        percentage: 34,
        icon: <FaMicrochip />,
        color: "yellow",
    },
    {
        title: "Memory Usage",
        value: "1.8 GB",
        percentage: 56,
        icon: <FaMemory />,
        color: "purple",
    },
    {
        title: "GPU Utilization",
        value: "71%",
        percentage: 71,
        icon: <FaBolt />,
        color: "red",
    },
    {
        title: "API Response Time",
        value: "118 ms",
        percentage: 81,
        icon: <FaServer />,
        color: "blue",
    },
];

const colors = {
    cyan: {
        text: "text-cyan-400",
        bg: "bg-cyan-500",
    },
    green: {
        text: "text-green-400",
        bg: "bg-green-500",
    },
    yellow: {
        text: "text-yellow-400",
        bg: "bg-yellow-500",
    },
    purple: {
        text: "text-purple-400",
        bg: "bg-purple-500",
    },
    red: {
        text: "text-red-400",
        bg: "bg-red-500",
    },
    blue: {
        text: "text-blue-400",
        bg: "bg-blue-500",
    },
};

const InferenceSpeed = () => {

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

                <FaBolt className="text-cyan-400 text-2xl"/>

                <div>

                    <h2 className="text-2xl font-bold">

                        Model Performance

                    </h2>

                    <p className="text-gray-400">

                        Real-time AI inference statistics

                    </p>

                </div>

            </div>

            <div className="grid lg:grid-cols-2 gap-6">

                {

                    performanceMetrics.map((metric, index) => {

                        const style = colors[metric.color];

                        return (

                            <motion.div

                                key={index}

                                whileHover={{
                                    y: -4,
                                    scale: 1.02,
                                }}

                                className="
                                bg-slate-950
                                rounded-xl
                                border
                                border-slate-800
                                p-5
                                "

                            >

                                <div className="flex justify-between items-center mb-4">

                                    <div className="flex items-center gap-3">

                                        <div className={`text-2xl ${style.text}`}>

                                            {metric.icon}

                                        </div>

                                        <div>

                                            <h3 className="font-semibold">

                                                {metric.title}

                                            </h3>

                                            <p className={`text-xl font-bold mt-1 ${style.text}`}>

                                                {metric.value}

                                            </p>

                                        </div>

                                    </div>

                                    <span className="text-gray-400">

                                        {metric.percentage}%

                                    </span>

                                </div>

                                <div className="w-full h-3 rounded-full bg-slate-800 overflow-hidden">

                                    <motion.div

                                        initial={{ width: 0 }}

                                        whileInView={{
                                            width: `${metric.percentage}%`,
                                        }}

                                        transition={{
                                            duration: 1,
                                            delay: index * 0.1,
                                        }}

                                        className={`h-full ${style.bg}`}

                                    />

                                </div>

                            </motion.div>

                        );

                    })

                }

            </div>

        </motion.div>

    );

};

export default InferenceSpeed;