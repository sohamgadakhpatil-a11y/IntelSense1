import { motion } from "framer-motion";
import {
    FaBullseye,
    FaArrowTrendUp,
    FaBrain,
    FaCheckCircle,
} from "react-icons/fa6";

const AccuracyCard = () => {

    const metrics = [

        {
            title: "Accuracy",
            value: "96.82%",
            icon: <FaBullseye />,
            color: "cyan",
        },

        {
            title: "Precision",
            value: "95.74%",
            icon: <FaCheckCircle />,
            color: "green",
        },

        {
            title: "Recall",
            value: "94.89%",
            icon: <FaArrowTrendUp />,
            color: "yellow",
        },

        {
            title: "F1 Score",
            value: "95.31%",
            icon: <FaBrain />,
            color: "purple",
        },

    ];

    const colors = {

        cyan: {

            bg: "bg-cyan-500/10",

            border: "border-cyan-500/30",

            text: "text-cyan-400",

        },

        green: {

            bg: "bg-green-500/10",

            border: "border-green-500/30",

            text: "text-green-400",

        },

        yellow: {

            bg: "bg-yellow-500/10",

            border: "border-yellow-500/30",

            text: "text-yellow-400",

        },

        purple: {

            bg: "bg-purple-500/10",

            border: "border-purple-500/30",

            text: "text-purple-400",

        },

    };

    return (

        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-6">

            {

                metrics.map((metric, index) => {

                    const style = colors[metric.color];

                    return (

                        <motion.div

                            key={index}

                            initial={{
                                opacity: 0,
                                y: 20,
                            }}

                            whileInView={{
                                opacity: 1,
                                y: 0,
                            }}

                            whileHover={{
                                y: -6,
                                scale: 1.03,
                            }}

                            viewport={{
                                once: true,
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

                                    <h2 className="text-4xl font-bold mt-3">

                                        {metric.value}

                                    </h2>

                                </div>

                                <div className={`text-5xl ${style.text}`}>

                                    {metric.icon}

                                </div>

                            </div>

                        </motion.div>

                    );

                })

            }

        </div>

    );

};

export default AccuracyCard;