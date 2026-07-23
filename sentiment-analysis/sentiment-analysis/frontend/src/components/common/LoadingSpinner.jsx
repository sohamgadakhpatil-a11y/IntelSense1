import { motion } from "framer-motion";
import {
    FaBrain,
    FaCircleNotch,
} from "react-icons/fa";

const LoadingSpinner = ({
                            title = "Loading...",
                            subtitle = "Please wait while IntelSense AI processes your request.",
                            fullscreen = false,
                        }) => {

    return (

        <div

            className={`
            flex
            items-center
            justify-center
            ${
                fullscreen
                    ? "fixed inset-0 bg-slate-950/90 z-50"
                    : "w-full py-20"
            }
            `}

        >

            <motion.div

                initial={{
                    opacity: 0,
                    scale: 0.9,
                }}

                animate={{
                    opacity: 1,
                    scale: 1,
                }}

                transition={{
                    duration: 0.4,
                }}

                className="
                bg-slate-900
                border
                border-slate-800
                rounded-3xl
                p-10
                text-center
                shadow-2xl
                max-w-md
                w-full
                "

            >

                {/* AI Logo */}

                <motion.div

                    animate={{
                        scale: [1, 1.15, 1],
                    }}

                    transition={{
                        duration: 2,
                        repeat: Infinity,
                    }}

                    className="
                    w-24
                    h-24
                    mx-auto
                    rounded-full
                    bg-cyan-500/10
                    flex
                    items-center
                    justify-center
                    "

                >

                    <FaBrain className="text-cyan-400 text-5xl"/>

                </motion.div>

                {/* Spinner */}

                <motion.div

                    animate={{
                        rotate: 360,
                    }}

                    transition={{
                        duration: 1,
                        repeat: Infinity,
                        ease: "linear",
                    }}

                    className="mt-8"

                >

                    <FaCircleNotch className="text-5xl text-cyan-400 mx-auto"/>

                </motion.div>

                {/* Loading Text */}

                <h2 className="mt-8 text-2xl font-bold">

                    {title}

                </h2>

                <p

                    className="
                    mt-3
                    text-gray-400
                    leading-7
                    "

                >

                    {subtitle}

                </p>

                {/* Progress Dots */}

                <div className="flex justify-center gap-3 mt-8">

                    {

                        [0, 1, 2].map((dot) => (

                            <motion.div

                                key={dot}

                                animate={{
                                    y: [0, -8, 0],
                                    opacity: [0.4, 1, 0.4],
                                }}

                                transition={{
                                    duration: 0.8,
                                    repeat: Infinity,
                                    delay: dot * 0.2,
                                }}

                                className="
                                w-3
                                h-3
                                rounded-full
                                bg-cyan-400
                                "

                            />

                        ))

                    }

                </div>

                {/* Progress Bar */}

                <div

                    className="
                    mt-8
                    h-2
                    rounded-full
                    overflow-hidden
                    bg-slate-800
                    "

                >

                    <motion.div

                        initial={{
                            x: "-100%",
                        }}

                        animate={{
                            x: "100%",
                        }}

                        transition={{
                            duration: 1.5,
                            repeat: Infinity,
                            ease: "linear",
                        }}

                        className="
                        h-full
                        w-1/3
                        bg-cyan-400
                        rounded-full
                        "

                    />

                </div>

            </motion.div>

        </div>

    );

};

export default LoadingSpinner;