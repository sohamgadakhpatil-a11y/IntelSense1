import { motion } from "framer-motion";
import {
    FaRobot,
    FaBrain,
    FaMicrochip,
    FaBolt,
    FaServer,
    FaSyncAlt,
    FaSave,
} from "react-icons/fa";

const models = [

    {
        name: "BERT Base",

        description: "Balanced accuracy and performance.",

        active: true,

    },

    {
        name: "RoBERTa",

        description: "Higher sentiment prediction accuracy.",

        active: false,

    },

    {
        name: "DistilBERT",

        description: "Fast lightweight inference.",

        active: false,

    },

    {
        name: "XLNet",

        description: "Advanced contextual language model.",

        active: false,

    },

];

const AIModelSettings = () => {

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
            rounded-3xl
            p-8
            "

        >

            {/* Header */}

            <div className="mb-10">

                <h2 className="text-2xl font-bold flex items-center gap-3">

                    <FaRobot className="text-cyan-400"/>

                    AI Model Settings

                </h2>

                <p className="text-gray-400 mt-2">

                    Configure IntelSense AI prediction engine.

                </p>

            </div>

            {/* AI Models */}

            <div>

                <h3 className="text-xl font-semibold mb-5">

                    Select AI Model

                </h3>

                <div className="grid lg:grid-cols-2 gap-6">

                    {

                        models.map((model, index) => (

                            <motion.div

                                key={index}

                                whileHover={{
                                    y: -5,
                                }}

                                className={`
                                border
                                rounded-2xl
                                p-6
                                cursor-pointer
                                transition
                                ${
                                    model.active

                                        ? "border-cyan-500 bg-cyan-500/10"

                                        : "border-slate-700 bg-slate-950"
                                }
                                `}

                            >

                                <div className="flex items-center gap-4">

                                    <FaBrain className="text-3xl text-cyan-400"/>

                                    <div>

                                        <h4 className="text-xl font-semibold">

                                            {model.name}

                                        </h4>

                                        <p className="text-gray-400 mt-2">

                                            {model.description}

                                        </p>

                                    </div>

                                </div>

                            </motion.div>

                        ))

                    }

                </div>

            </div>

            {/* Confidence Threshold */}

            <div className="mt-10">

                <label className="font-semibold flex items-center gap-3 mb-4">

                    <FaBolt className="text-yellow-400"/>

                    Confidence Threshold

                </label>

                <input

                    type="range"

                    min="50"

                    max="100"

                    defaultValue="90"

                    className="w-full accent-cyan-500"

                />

                <div className="flex justify-between text-gray-400 text-sm mt-2">

                    <span>50%</span>

                    <span>75%</span>

                    <span>100%</span>

                </div>

            </div>

            {/* Inference Engine */}

            <div className="mt-10">

                <label className="font-semibold flex items-center gap-3 mb-4">

                    <FaMicrochip className="text-cyan-400"/>

                    Inference Device

                </label>

                <select

                    className="
                    w-full
                    bg-slate-950
                    border
                    border-slate-700
                    rounded-xl
                    px-5
                    py-3
                    outline-none
                    focus:border-cyan-500
                    "

                >

                    <option>Automatic</option>

                    <option>CPU</option>

                    <option>GPU (CUDA)</option>

                </select>

            </div>

            {/* Prediction Mode */}

            <div className="mt-10">

                <label className="font-semibold flex items-center gap-3 mb-4">

                    <FaServer className="text-green-400"/>

                    Prediction Mode

                </label>

                <select

                    className="
                    w-full
                    bg-slate-950
                    border
                    border-slate-700
                    rounded-xl
                    px-5
                    py-3
                    outline-none
                    focus:border-cyan-500
                    "

                >

                    <option>Balanced</option>

                    <option>Maximum Accuracy</option>

                    <option>Fast Prediction</option>

                    <option>Batch Processing</option>

                </select>

            </div>

            {/* Auto Update */}

            <div className="mt-10">

                <div
                    className="
                    flex
                    justify-between
                    items-center
                    bg-slate-950
                    border
                    border-slate-800
                    rounded-2xl
                    p-6
                    "
                >

                    <div>

                        <h3 className="text-lg font-semibold flex items-center gap-3">

                            <FaSyncAlt className="text-cyan-400"/>

                            Automatic Model Updates

                        </h3>

                        <p className="text-gray-400 mt-2">

                            Automatically download improved AI models.

                        </p>

                    </div>

                    <label className="relative inline-flex cursor-pointer">

                        <input

                            type="checkbox"

                            defaultChecked

                            className="sr-only peer"

                        />

                        <div
                            className="
                            w-14
                            h-8
                            bg-slate-700
                            rounded-full
                            peer
                            peer-checked:bg-cyan-500
                            transition
                            after:absolute
                            after:top-1
                            after:left-1
                            after:bg-white
                            after:w-6
                            after:h-6
                            after:rounded-full
                            after:transition-all
                            peer-checked:after:translate-x-6
                            "
                        />

                    </label>

                </div>

            </div>

            {/* Save */}

            <div className="mt-10 flex justify-end">

                <motion.button

                    whileHover={{
                        scale: 1.05,
                    }}

                    whileTap={{
                        scale: 0.95,
                    }}

                    className="
                    flex
                    items-center
                    gap-3
                    px-7
                    py-3
                    rounded-xl
                    bg-cyan-500
                    hover:bg-cyan-600
                    transition
                    "

                >

                    <FaSave />

                    Save AI Settings

                </motion.button>

            </div>

        </motion.div>

    );

};

export default AIModelSettings;