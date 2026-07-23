import { motion, AnimatePresence } from "framer-motion";
import {
    FaTimes,
    FaSmile,
    FaMeh,
    FaFrown,
    FaBrain,
    FaCalendarAlt,
    FaPercentage,
} from "react-icons/fa";

const HistoryModal = ({
                          isOpen,
                          onClose,
                          prediction,
                      }) => {

    if (!isOpen || !prediction) return null;

    const sentimentBadge = () => {

        switch (prediction.sentiment) {

            case "Positive":

                return (
                    <span className="flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/10 text-green-400">
                        <FaSmile />
                        Positive
                    </span>
                );

            case "Neutral":

                return (
                    <span className="flex items-center gap-2 px-4 py-2 rounded-full bg-yellow-500/10 text-yellow-400">
                        <FaMeh />
                        Neutral
                    </span>
                );

            default:

                return (
                    <span className="flex items-center gap-2 px-4 py-2 rounded-full bg-red-500/10 text-red-400">
                        <FaFrown />
                        Negative
                    </span>
                );

        }

    };

    return (

        <AnimatePresence>

            <motion.div

                initial={{ opacity: 0 }}

                animate={{ opacity: 1 }}

                exit={{ opacity: 0 }}

                className="
                fixed
                inset-0
                bg-black/70
                backdrop-blur-sm
                z-50
                flex
                items-center
                justify-center
                p-6
                "

            >

                <motion.div

                    initial={{
                        scale: 0.9,
                        opacity: 0,
                    }}

                    animate={{
                        scale: 1,
                        opacity: 1,
                    }}

                    exit={{
                        scale: 0.9,
                        opacity: 0,
                    }}

                    className="
                    w-full
                    max-w-3xl
                    rounded-3xl
                    bg-slate-900
                    border
                    border-slate-700
                    overflow-hidden
                    "

                >

                    {/* Header */}

                    <div
                        className="
                        flex
                        justify-between
                        items-center
                        px-8
                        py-6
                        border-b
                        border-slate-800
                        "
                    >

                        <div>

                            <h2 className="text-2xl font-bold">

                                Prediction Details

                            </h2>

                            <p className="text-gray-400 mt-1">

                                Complete AI prediction information

                            </p>

                        </div>

                        <button

                            onClick={onClose}

                            className="
                            w-11
                            h-11
                            rounded-xl
                            bg-red-500/10
                            hover:bg-red-500
                            hover:text-white
                            transition
                            "

                        >

                            <FaTimes />

                        </button>

                    </div>

                    {/* Content */}

                    <div className="p-8 space-y-8">

                        <div>

                            <h3 className="font-semibold mb-3">

                                Review Text

                            </h3>

                            <div
                                className="
                                bg-slate-950
                                border
                                border-slate-800
                                rounded-xl
                                p-5
                                leading-8
                                "
                            >

                                {prediction.review}

                            </div>

                        </div>

                        <div className="grid md:grid-cols-2 gap-6">

                            <div>

                                <h4 className="text-gray-400 mb-3">

                                    Sentiment

                                </h4>

                                {sentimentBadge()}

                            </div>

                            <div>

                                <h4 className="text-gray-400 mb-3">

                                    AI Model

                                </h4>

                                <div className="flex items-center gap-3">

                                    <FaBrain className="text-cyan-400" />

                                    <span>

                                        {prediction.model}

                                    </span>

                                </div>

                            </div>

                            <div>

                                <h4 className="text-gray-400 mb-3">

                                    Prediction Date

                                </h4>

                                <div className="flex items-center gap-3">

                                    <FaCalendarAlt className="text-cyan-400" />

                                    {prediction.date}

                                </div>

                            </div>

                            <div>

                                <h4 className="text-gray-400 mb-3">

                                    Confidence

                                </h4>

                                <div className="flex items-center gap-3">

                                    <FaPercentage className="text-cyan-400" />

                                    {prediction.confidence}

                                </div>

                            </div>

                        </div>

                        {/* Confidence */}

                        <div>

                            <div className="flex justify-between mb-2">

                                <span>

                                    Confidence Score

                                </span>

                                <span className="text-cyan-400">

                                    {prediction.confidence}

                                </span>

                            </div>

                            <div className="h-3 rounded-full bg-slate-800 overflow-hidden">

                                <motion.div

                                    initial={{ width: 0 }}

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

                    </div>

                    {/* Footer */}

                    <div
                        className="
                        border-t
                        border-slate-800
                        p-6
                        flex
                        justify-end
                        "
                    >

                        <button

                            onClick={onClose}

                            className="
                            px-6
                            py-3
                            rounded-xl
                            bg-cyan-500
                            hover:bg-cyan-600
                            transition
                            "

                        >

                            Close

                        </button>

                    </div>

                </motion.div>

            </motion.div>

        </AnimatePresence>

    );

};

export default HistoryModal;