import { motion } from "framer-motion";
import {
    FaInbox,
    FaArrowRight,
} from "react-icons/fa";

const EmptyState = ({
                        icon = <FaInbox />,
                        title = "Nothing Found",
                        description = "There is currently no data available to display.",
                        buttonText,
                        onAction,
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
                duration: 0.5,
            }}

            className="
            bg-slate-900
            border
            border-slate-800
            rounded-3xl
            p-12
            text-center
            "

        >

            {/* Icon */}

            <motion.div

                animate={{
                    y: [0, -10, 0],
                }}

                transition={{
                    duration: 2,
                    repeat: Infinity,
                }}

                className="
                mx-auto
                w-28
                h-28
                rounded-full
                bg-cyan-500/10
                flex
                items-center
                justify-center
                text-cyan-400
                text-6xl
                "

            >

                {icon}

            </motion.div>

            {/* Title */}

            <h2 className="mt-8 text-3xl font-bold">

                {title}

            </h2>

            {/* Description */}

            <p

                className="
                mt-4
                max-w-xl
                mx-auto
                text-gray-400
                leading-8
                "

            >

                {description}

            </p>

            {/* Optional Button */}

            {

                buttonText && (

                    <motion.button

                        whileHover={{
                            scale: 1.05,
                        }}

                        whileTap={{
                            scale: 0.95,
                        }}

                        onClick={onAction}

                        className="
                        mt-10
                        inline-flex
                        items-center
                        gap-3
                        px-8
                        py-3
                        rounded-xl
                        bg-cyan-500
                        hover:bg-cyan-600
                        transition
                        "

                    >

                        {buttonText}

                        <FaArrowRight />

                    </motion.button>

                )

            }

        </motion.div>

    );

};

export default EmptyState;