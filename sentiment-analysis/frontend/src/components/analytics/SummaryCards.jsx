import { motion } from "framer-motion";
import {
    FaComments,
    FaSmile,
    FaFrown,
    FaBrain,
    FaClock,
    FaChartLine,
} from "react-icons/fa";

const summary = [
    {
        title: "Total Reviews",
        value: "12,458",
        subtitle: "+15% this month",
        icon: <FaComments />,
        color: "cyan",
    },
    {
        title: "Positive Rate",
        value: "72%",
        subtitle: "Excellent",
        icon: <FaSmile />,
        color: "green",
    },
    {
        title: "Negative Rate",
        value: "13%",
        subtitle: "Needs Improvement",
        icon: <FaFrown />,
        color: "red",
    },
    {
        title: "Model Accuracy",
        value: "96.82%",
        subtitle: "Transformer Model",
        icon: <FaBrain />,
        color: "purple",
    },
    {
        title: "Avg Response",
        value: "0.42s",
        subtitle: "Prediction Speed",
        icon: <FaClock />,
        color: "yellow",
    },
    {
        title: "Monthly Growth",
        value: "+18%",
        subtitle: "Compared to Last Month",
        icon: <FaChartLine />,
        color: "blue",
    },
];

const colorMap = {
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
    red: {
        bg: "bg-red-500/10",
        border: "border-red-500/30",
        text: "text-red-400",
    },
    purple: {
        bg: "bg-purple-500/10",
        border: "border-purple-500/30",
        text: "text-purple-400",
    },
    yellow: {
        bg: "bg-yellow-500/10",
        border: "border-yellow-500/30",
        text: "text-yellow-400",
    },
    blue: {
        bg: "bg-blue-500/10",
        border: "border-blue-500/30",
        text: "text-blue-400",
    },
};

const SummaryCards = () => {
    return (
        <div className="grid xl:grid-cols-3 md:grid-cols-2 gap-6">

            {summary.map((item, index) => {

                const style = colorMap[item.color];

                return (

                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        whileHover={{
                            y: -5,
                            scale: 1.02,
                        }}
                        viewport={{ once: true }}
                        transition={{
                            duration: 0.3,
                        }}
                        className={`
              rounded-2xl
              border
              ${style.border}
              ${style.bg}
              p-6
            `}
                    >

                        <div className="flex justify-between items-center">

                            <div>

                                <p className="text-gray-400">

                                    {item.title}

                                </p>

                                <h2 className="text-4xl font-bold mt-3">

                                    {item.value}

                                </h2>

                                <p className={`${style.text} mt-4`}>

                                    {item.subtitle}

                                </p>

                            </div>

                            <div
                                className={`
                  text-5xl
                  ${style.text}
                `}
                            >

                                {item.icon}

                            </div>

                        </div>

                    </motion.div>

                );

            })}

        </div>
    );
};

export default SummaryCards;