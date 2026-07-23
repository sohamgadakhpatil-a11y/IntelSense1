import { motion } from "framer-motion";
import {
    FaRobot,
    FaArrowTrendUp,
    FaArrowTrendDown,
    FaCircleInfo,
    FaLightbulb,
} from "react-icons/fa6";

const insights = [
    {
        title: "Positive Trend",
        description:
            "Positive customer sentiment increased by 18% compared to last month. Customers appreciate product quality and delivery speed.",
        icon: <FaArrowTrendUp />,
        color: "green",
    },
    {
        title: "Negative Alert",
        description:
            "Shipping delays are responsible for most negative reviews. Logistics optimization is recommended.",
        icon: <FaArrowTrendDown />,
        color: "red",
    },
    {
        title: "Business Insight",
        description:
            "Products with ratings above 4.5 receive nearly 3× more positive reviews than average.",
        icon: <FaCircleInfo />,
        color: "yellow",
    },
];

const colorClasses = {
    green: {
        border: "border-green-500/30",
        bg: "bg-green-500/10",
        text: "text-green-400",
    },
    red: {
        border: "border-red-500/30",
        bg: "bg-red-500/10",
        text: "text-red-400",
    },
    yellow: {
        border: "border-yellow-500/30",
        bg: "bg-yellow-500/10",
        text: "text-yellow-400",
    },
};

const InsightCard = () => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="bg-slate-900 border border-slate-800 rounded-2xl p-6"
        >
            <div className="flex items-center gap-3 mb-8">

                <FaRobot className="text-cyan-400 text-2xl" />

                <h2 className="text-xl font-semibold">

                    AI Generated Insights

                </h2>

            </div>

            <div className="space-y-6">

                {insights.map((item, index) => {

                    const styles = colorClasses[item.color];

                    return (

                        <motion.div
                            key={index}
                            whileHover={{
                                scale: 1.02,
                            }}
                            className={`
                rounded-xl
                border
                ${styles.border}
                ${styles.bg}
                p-5
                transition
              `}
                        >

                            <div className="flex items-start gap-4">

                                <div
                                    className={`
                    text-2xl
                    ${styles.text}
                  `}
                                >
                                    {item.icon}
                                </div>

                                <div>

                                    <h3
                                        className={`
                      font-semibold
                      text-lg
                      ${styles.text}
                    `}
                                    >
                                        {item.title}
                                    </h3>

                                    <p className="text-gray-300 mt-3 leading-7">

                                        {item.description}

                                    </p>

                                </div>

                            </div>

                        </motion.div>

                    );

                })}

            </div>

            <div className="mt-8 rounded-xl bg-cyan-500/10 border border-cyan-500/30 p-5">

                <div className="flex items-center gap-3 mb-3">

                    <FaLightbulb className="text-cyan-400 text-xl" />

                    <h3 className="font-semibold text-cyan-300">

                        AI Recommendation

                    </h3>

                </div>

                <p className="text-gray-300 leading-7">

                    Improve shipping efficiency and strengthen packaging quality.
                    These two improvements are expected to significantly reduce
                    negative sentiment while increasing customer satisfaction.

                </p>

            </div>

        </motion.div>
    );
};

export default InsightCard;