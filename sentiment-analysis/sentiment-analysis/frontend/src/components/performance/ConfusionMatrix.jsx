import { motion } from "framer-motion";
import {
    FaCheckCircle,
    FaTimesCircle,
    FaRobot,
} from "react-icons/fa";

const matrix = {
    tp: 1245,
    fp: 42,
    fn: 35,
    tn: 978,
};

const MatrixCard = ({
                        title,
                        value,
                        color,
                        description,
                    }) => {

    return (

        <motion.div

            whileHover={{
                scale: 1.03,
            }}

            className={`
            rounded-2xl
            border
            p-6
            ${color}
            transition-all
            duration-300
            `}

        >

            <h3 className="text-lg font-semibold">

                {title}

            </h3>

            <h2 className="text-4xl font-bold mt-3">

                {value}

            </h2>

            <p className="text-gray-400 mt-3 text-sm">

                {description}

            </p>

        </motion.div>

    );

};

const ConfusionMatrix = () => {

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

            viewport={{
                once: true,
            }}

            className="
            bg-slate-900
            border
            border-slate-800
            rounded-2xl
            p-8
            "

        >

            <div className="flex items-center gap-3 mb-8">

                <FaRobot className="text-cyan-400 text-2xl" />

                <div>

                    <h2 className="text-2xl font-bold">

                        Confusion Matrix

                    </h2>

                    <p className="text-gray-400">

                        Model prediction performance

                    </p>

                </div>

            </div>

            {/* Matrix */}

            <div className="grid md:grid-cols-2 gap-6">

                <MatrixCard

                    title="True Positive"

                    value={matrix.tp}

                    description="Correct Positive Predictions"

                    color="bg-green-500/10 border-green-500/30"

                />

                <MatrixCard

                    title="False Positive"

                    value={matrix.fp}

                    description="Incorrect Positive Predictions"

                    color="bg-red-500/10 border-red-500/30"

                />

                <MatrixCard

                    title="False Negative"

                    value={matrix.fn}

                    description="Missed Positive Predictions"

                    color="bg-yellow-500/10 border-yellow-500/30"

                />

                <MatrixCard

                    title="True Negative"

                    value={matrix.tn}

                    description="Correct Negative Predictions"

                    color="bg-cyan-500/10 border-cyan-500/30"

                />

            </div>

            {/* Visual Matrix */}

            <div className="mt-10">

                <h3 className="text-xl font-semibold mb-6">

                    Visual Matrix

                </h3>

                <div className="grid grid-cols-2 gap-4 max-w-xl mx-auto">

                    <div
                        className="
                        bg-green-500/20
                        border
                        border-green-500/30
                        rounded-xl
                        p-8
                        text-center
                        "
                    >

                        <FaCheckCircle className="mx-auto text-3xl text-green-400 mb-3"/>

                        <p className="font-semibold">

                            TP

                        </p>

                        <h2 className="text-3xl font-bold mt-2">

                            {matrix.tp}

                        </h2>

                    </div>

                    <div
                        className="
                        bg-red-500/20
                        border
                        border-red-500/30
                        rounded-xl
                        p-8
                        text-center
                        "
                    >

                        <FaTimesCircle className="mx-auto text-3xl text-red-400 mb-3"/>

                        <p className="font-semibold">

                            FP

                        </p>

                        <h2 className="text-3xl font-bold mt-2">

                            {matrix.fp}

                        </h2>

                    </div>

                    <div
                        className="
                        bg-yellow-500/20
                        border
                        border-yellow-500/30
                        rounded-xl
                        p-8
                        text-center
                        "
                    >

                        <FaTimesCircle className="mx-auto text-3xl text-yellow-400 mb-3"/>

                        <p className="font-semibold">

                            FN

                        </p>

                        <h2 className="text-3xl font-bold mt-2">

                            {matrix.fn}

                        </h2>

                    </div>

                    <div
                        className="
                        bg-cyan-500/20
                        border
                        border-cyan-500/30
                        rounded-xl
                        p-8
                        text-center
                        "
                    >

                        <FaCheckCircle className="mx-auto text-3xl text-cyan-400 mb-3"/>

                        <p className="font-semibold">

                            TN

                        </p>

                        <h2 className="text-3xl font-bold mt-2">

                            {matrix.tn}

                        </h2>

                    </div>

                </div>

            </div>

        </motion.div>

    );

};

export default ConfusionMatrix;