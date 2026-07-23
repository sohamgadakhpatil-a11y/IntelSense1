import { motion } from "framer-motion";
import {
    FaEye,
    FaTrash,
    FaSmile,
    FaMeh,
    FaFrown,
} from "react-icons/fa";

const historyData = [
    {
        id: 1,
        review: "Excellent product quality and fast delivery.",
        sentiment: "Positive",
        confidence: "98.21%",
        model: "RoBERTa",
        date: "21 Jul 2026",
    },
    {
        id: 2,
        review: "Packaging was average but product works fine.",
        sentiment: "Neutral",
        confidence: "89.76%",
        model: "RoBERTa",
        date: "20 Jul 2026",
    },
    {
        id: 3,
        review: "Very disappointed with customer support.",
        sentiment: "Negative",
        confidence: "96.44%",
        model: "RoBERTa",
        date: "19 Jul 2026",
    },
    {
        id: 4,
        review: "Amazing battery backup and premium quality.",
        sentiment: "Positive",
        confidence: "97.55%",
        model: "RoBERTa",
        date: "18 Jul 2026",
    },
    {
        id: 5,
        review: "Average performance for this price.",
        sentiment: "Neutral",
        confidence: "85.13%",
        model: "RoBERTa",
        date: "17 Jul 2026",
    },
];

const sentimentBadge = (sentiment) => {

    switch (sentiment) {

        case "Positive":

            return (
                <span className="flex items-center gap-2 bg-green-500/10 text-green-400 px-3 py-1 rounded-full text-sm">
                    <FaSmile />
                    Positive
                </span>
            );

        case "Neutral":

            return (
                <span className="flex items-center gap-2 bg-yellow-500/10 text-yellow-400 px-3 py-1 rounded-full text-sm">
                    <FaMeh />
                    Neutral
                </span>
            );

        default:

            return (
                <span className="flex items-center gap-2 bg-red-500/10 text-red-400 px-3 py-1 rounded-full text-sm">
                    <FaFrown />
                    Negative
                </span>
            );

    }

};

const HistoryTable = () => {

    return (

        <motion.div

            initial={{ opacity: 0, y: 20 }}

            animate={{ opacity: 1, y: 0 }}

            className="
            bg-slate-900
            border
            border-slate-800
            rounded-2xl
            p-6
            overflow-hidden
            "

        >

            <div className="flex justify-between items-center mb-6">

                <div>

                    <h2 className="text-2xl font-bold">

                        Prediction History

                    </h2>

                    <p className="text-gray-400 mt-1">

                        All previous AI sentiment predictions

                    </p>

                </div>

            </div>

            <div className="overflow-x-auto">

                <table className="w-full">

                    <thead>

                    <tr className="border-b border-slate-700">

                        <th className="text-left py-4">

                            Review

                        </th>

                        <th className="text-center py-4">

                            Sentiment

                        </th>

                        <th className="text-center py-4">

                            Confidence

                        </th>

                        <th className="text-center py-4">

                            Model

                        </th>

                        <th className="text-center py-4">

                            Date

                        </th>

                        <th className="text-center py-4">

                            Actions

                        </th>

                    </tr>

                    </thead>

                    <tbody>

                    {historyData.map((item) => (

                        <tr

                            key={item.id}

                            className="
                                border-b
                                border-slate-800
                                hover:bg-slate-800/40
                                transition
                                "

                        >

                            <td className="py-5 max-w-md">

                                <p className="line-clamp-2">

                                    {item.review}

                                </p>

                            </td>

                            <td className="text-center">

                                {sentimentBadge(item.sentiment)}

                            </td>

                            <td className="text-center">

                                    <span className="text-cyan-400 font-semibold">

                                        {item.confidence}

                                    </span>

                            </td>

                            <td className="text-center">

                                {item.model}

                            </td>

                            <td className="text-center">

                                {item.date}

                            </td>

                            <td className="text-center">

                                <div className="flex justify-center gap-3">
                                    <button

                                        className="
                                            w-10
                                            h-10
                                            rounded-lg
                                            bg-cyan-500/10
                                            text-cyan-400
                                            hover:bg-cyan-500
                                            hover:text-white
                                            transition
                                            "

                                        title="View Details"

                                    >

                                        <FaEye />

                                    </button>

                                    <button

                                        className="
                                            w-10
                                            h-10
                                            rounded-lg
                                            bg-red-500/10
                                            text-red-400
                                            hover:bg-red-500
                                            hover:text-white
                                            transition
                                            "

                                        title="Delete"

                                    >

                                        <FaTrash />

                                    </button>

                                </div>

                            </td>

                        </tr>

                    ))}

                    </tbody>

                </table>

            </div>

            {/* Table Summary */}

            <div

                className="
                mt-6
                flex
                flex-col
                md:flex-row
                items-center
                justify-between
                gap-4
                "

            >

                <div className="text-gray-400 text-sm">

                    Showing

                    <span className="text-cyan-400 font-semibold mx-1">

                        {historyData.length}

                    </span>

                    predictions

                </div>

                <div className="flex gap-3">

                    <div
                        className="
                        bg-green-500/10
                        text-green-400
                        px-4
                        py-2
                        rounded-lg
                        text-sm
                        "
                    >

                        Positive:
                        {" "}
                        {

                            historyData.filter(
                                item => item.sentiment === "Positive"
                            ).length

                        }

                    </div>

                    <div
                        className="
                        bg-yellow-500/10
                        text-yellow-400
                        px-4
                        py-2
                        rounded-lg
                        text-sm
                        "
                    >

                        Neutral:
                        {" "}
                        {

                            historyData.filter(
                                item => item.sentiment === "Neutral"
                            ).length

                        }

                    </div>

                    <div
                        className="
                        bg-red-500/10
                        text-red-400
                        px-4
                        py-2
                        rounded-lg
                        text-sm
                        "
                    >

                        Negative:
                        {" "}
                        {

                            historyData.filter(
                                item => item.sentiment === "Negative"
                            ).length

                        }

                    </div>

                </div>

            </div>
        </motion.div>

    );

};

export default HistoryTable;