import { motion } from "framer-motion";
import {
    FaSmile,
    FaMeh,
    FaFrown,
    FaEye,
    FaTrash,
    FaClock,
    FaBrain,
} from "react-icons/fa";

const HistoryCard = ({
                         prediction,
                         onView,
                         onDelete,
                     }) => {

    const badge = () => {

        switch (prediction.sentiment) {

            case "Positive":

                return (
                    <span className="flex items-center gap-2 px-3 py-1 rounded-full bg-green-500/10 text-green-400 text-sm">
                        <FaSmile />
                        Positive
                    </span>
                );

            case "Neutral":

                return (
                    <span className="flex items-center gap-2 px-3 py-1 rounded-full bg-yellow-500/10 text-yellow-400 text-sm">
                        <FaMeh />
                        Neutral
                    </span>
                );

            default:

                return (
                    <span className="flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 text-red-400 text-sm">
                        <FaFrown />
                        Negative
                    </span>
                );

        }

    };

    return (

        <motion.div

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
            }}

            viewport={{
                once: true,
            }}

            className="
            bg-slate-900
            border
            border-slate-800
            rounded-2xl
            p-6
            shadow-lg
            transition-all
            "

        >

            <div className="flex justify-between items-start gap-4">

                <div className="flex-1">

                    {badge()}

                    <p className="mt-5 text-gray-300 leading-7 line-clamp-3">

                        {prediction.review}

                    </p>

                </div>

            </div>

            <div className="grid grid-cols-2 gap-5 mt-6">

                <div className="bg-slate-950 rounded-xl p-4">

                    <div className="flex items-center gap-2 text-cyan-400">

                        <FaBrain />

                        <span className="text-sm">

                            Model

                        </span>

                    </div>

                    <p className="mt-2 font-semibold">

                        {prediction.model}

                    </p>

                </div>

                <div className="bg-slate-950 rounded-xl p-4">

                    <div className="flex items-center gap-2 text-cyan-400">

                        <FaClock />

                        <span className="text-sm">

                            Date

                        </span>

                    </div>

                    <p className="mt-2 font-semibold">

                        {prediction.date}

                    </p>

                </div>

            </div>

            <div className="mt-6">

                <div className="flex justify-between mb-2">

                    <span className="text-sm text-gray-400">

                        Confidence

                    </span>

                    <span className="text-cyan-400 font-semibold">

                        {prediction.confidence}

                    </span>

                </div>

                <div className="h-3 rounded-full bg-slate-800 overflow-hidden">

                    <motion.div

                        initial={{
                            width: 0,
                        }}

                        animate={{
                            width: prediction.confidence,
                        }}

                        transition={{
                            duration: 1,
                        }}

                        className="
                        h-full
                        bg-gradient-to-r
                        from-cyan-400
                        to-blue-500
                        "

                    />

                </div>

            </div>

            <div className="flex gap-4 mt-8">

                <button

                    onClick={() => onView(prediction)}

                    className="
                    flex-1
                    flex
                    justify-center
                    items-center
                    gap-2
                    py-3
                    rounded-xl
                    bg-cyan-500
                    hover:bg-cyan-600
                    transition
                    "

                >

                    <FaEye />

                    View

                </button>

                <button

                    onClick={() => onDelete(prediction.id)}

                    className="
                    flex-1
                    flex
                    justify-center
                    items-center
                    gap-2
                    py-3
                    rounded-xl
                    bg-red-500/10
                    text-red-400
                    hover:bg-red-500
                    hover:text-white
                    transition
                    "

                >

                    <FaTrash />

                    Delete

                </button>

            </div>

        </motion.div>

    );

};

export default HistoryCard;