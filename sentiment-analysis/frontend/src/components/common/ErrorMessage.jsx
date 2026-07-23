import { motion } from "framer-motion";
import {
    FaExclamationTriangle,
    FaRedo,
    FaHeadset,
} from "react-icons/fa";

const ErrorMessage = ({
                          title = "Something Went Wrong",
                          message = "An unexpected error occurred while processing your request. Please try again.",
                          onRetry,
                          onSupport,
                      }) => {

    return (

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
            border-red-500/30
            rounded-3xl
            p-10
            text-center
            shadow-2xl
            "

        >

            {/* Error Icon */}

            <motion.div

                animate={{
                    scale: [1, 1.1, 1],
                    rotate: [-5, 5, -5],
                }}

                transition={{
                    duration: 2,
                    repeat: Infinity,
                }}

                className="
                w-28
                h-28
                mx-auto
                rounded-full
                bg-red-500/10
                flex
                items-center
                justify-center
                "

            >

                <FaExclamationTriangle className="text-6xl text-red-400"/>

            </motion.div>

            {/* Title */}

            <h2 className="mt-8 text-3xl font-bold">

                {title}

            </h2>

            {/* Description */}

            <p

                className="
                mt-4
                text-gray-400
                max-w-2xl
                mx-auto
                leading-8
                "

            >

                {message}

            </p>

            {/* Action Buttons */}

            <div

                className="
                mt-10
                flex
                justify-center
                flex-wrap
                gap-5
                "

            >

                {

                    onRetry && (

                        <motion.button

                            whileHover={{
                                scale: 1.05,
                            }}

                            whileTap={{
                                scale: 0.95,
                            }}

                            onClick={onRetry}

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

                            <FaRedo />

                            Retry

                        </motion.button>

                    )

                }

                {

                    onSupport && (

                        <motion.button

                            whileHover={{
                                scale: 1.05,
                            }}

                            whileTap={{
                                scale: 0.95,
                            }}

                            onClick={onSupport}

                            className="
                            flex
                            items-center
                            gap-3
                            px-7
                            py-3
                            rounded-xl
                            bg-red-500
                            hover:bg-red-600
                            transition
                            "

                        >

                            <FaHeadset />

                            Contact Support

                        </motion.button>

                    )

                }

            </div>

            {/* Footer */}

            <div

                className="
                mt-10
                pt-6
                border-t
                border-slate-800
                text-sm
                text-gray-500
                "

            >

                Error Code:
                {" "}
                <span className="text-red-400 font-semibold">

                    AI-500

                </span>

            </div>

        </motion.div>

    );

};

export default ErrorMessage;