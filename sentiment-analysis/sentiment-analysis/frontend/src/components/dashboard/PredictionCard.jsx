import { motion } from "framer-motion";
import {
    FaSmile,
    FaFrown,
    FaMeh,
    FaRobot,
} from "react-icons/fa";

const sentimentConfig = {
    Positive: {
        icon: <FaSmile />,
        color: "text-green-400",
        bg: "bg-green-500/10",
        border: "border-green-500/30",
    },
    Negative: {
        icon: <FaFrown />,
        color: "text-red-400",
        bg: "bg-red-500/10",
        border: "border-red-500/30",
    },
    Neutral: {
        icon: <FaMeh />,
        color: "text-yellow-400",
        bg: "bg-yellow-500/10",
        border: "border-yellow-500/30",
    },
};

const PredictionCard = ({
                            sentiment = "Positive",
                            confidence = 97.6,
                            explanation = "The review contains highly positive words and expresses customer satisfaction.",
                        }) => {

    const config = sentimentConfig[sentiment];

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className={`rounded-2xl border ${config.border} ${config.bg} p-6`}
        >

            <div className="flex items-center gap-4">

                <div className={`text-5xl ${config.color}`}>
                    {config.icon}
                </div>

                <div>

                    <p className="text-gray-400">
                        Prediction
                    </p>

                    <h2 className={`text-3xl font-bold ${config.color}`}>
                        {sentiment}
                    </h2>

                </div>

            </div>

            <div className="mt-8">

                <div className="flex justify-between">

          <span className="text-gray-400">
            Confidence
          </span>

                    <span className="font-semibold">
            {confidence}%
          </span>

                </div>

            </div>

            <div className="mt-8">

                <div className="flex items-center gap-3 mb-4">

                    <FaRobot className="text-cyan-400"/>

                    <h3 className="font-semibold">
                        AI Explanation
                    </h3>

                </div>

                <p className="text-gray-300 leading-7">
                    {explanation}
                </p>

            </div>

        </motion.div>
    );
};

export default PredictionCard;