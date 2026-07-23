import { motion } from "framer-motion";
import {
    FaArrowUp,
    FaArrowDown,
} from "react-icons/fa";

const StatCard = ({
                      title,
                      value,
                      icon,
                      change,
                      positive = true,
                      subtitle = "",
                      color = "cyan",
                  }) => {

    const colors = {

        cyan: {
            bg: "bg-cyan-500/10",
            text: "text-cyan-400",
            border: "border-cyan-500/30",
        },

        green: {
            bg: "bg-green-500/10",
            text: "text-green-400",
            border: "border-green-500/30",
        },

        blue: {
            bg: "bg-blue-500/10",
            text: "text-blue-400",
            border: "border-blue-500/30",
        },

        yellow: {
            bg: "bg-yellow-500/10",
            text: "text-yellow-400",
            border: "border-yellow-500/30",
        },

        purple: {
            bg: "bg-purple-500/10",
            text: "text-purple-400",
            border: "border-purple-500/30",
        },

        red: {
            bg: "bg-red-500/10",
            text: "text-red-400",
            border: "border-red-500/30",
        },

    };

    const theme = colors[color] || colors.cyan;

    return (

        <motion.div

            whileHover={{
                y: -8,
                scale: 1.02,
            }}

            transition={{
                duration: 0.25,
            }}

            className={`
            relative
            overflow-hidden
            rounded-3xl
            border
            ${theme.border}
            bg-slate-900
            p-6
            shadow-xl
            `}
        >

            {/* Background Glow */}

            <div

                className={`
                absolute
                -top-16
                -right-16
                w-40
                h-40
                rounded-full
                blur-3xl
                opacity-20
                ${theme.bg}
                `}

            />
            {/* Header */}

            <div className="flex justify-between items-center relative z-10">

                <div>

                    <p className="text-gray-400 text-sm">

                        {title}

                    </p>

                    <h2 className="text-4xl font-bold mt-3">

                        {value}

                    </h2>

                    {

                        subtitle && (

                            <p className="text-gray-500 mt-2 text-sm">

                                {subtitle}

                            </p>

                        )

                    }

                </div>

                <motion.div

                    whileHover={{
                        rotate: 15,
                        scale: 1.15,
                    }}

                    className={`
                    w-16
                    h-16
                    rounded-2xl
                    flex
                    items-center
                    justify-center
                    text-3xl
                    ${theme.bg}
                    ${theme.text}
                    `}

                >

                    {icon}

                </motion.div>

            </div>

            {/* Divider */}

            <div className="my-6 border-t border-slate-800" />
            {/* Footer */}

            <div className="flex justify-between items-center relative z-10">

                <div

                    className={`
                    flex
                    items-center
                    gap-2
                    font-semibold
                    ${
                        positive
                            ? "text-green-400"
                            : "text-red-400"
                    }
                    `}

                >

                    {

                        positive

                            ? <FaArrowUp />

                            : <FaArrowDown />

                    }

                    {change}

                </div>

                <span className="text-gray-500 text-sm">

                    Compared to last period

                </span>

            </div>

            {/* Bottom Accent */}

            <motion.div

                initial={{
                    width: 0,
                }}

                whileInView={{
                    width: "100%",
                }}

                viewport={{
                    once: true,
                }}

                transition={{
                    duration: 1,
                }}

                className={`
                mt-6
                h-1
                rounded-full
                ${
                    color === "green"
                        ? "bg-green-400"
                        : color === "red"
                            ? "bg-red-400"
                            : color === "yellow"
                                ? "bg-yellow-400"
                                : color === "purple"
                                    ? "bg-purple-400"
                                    : color === "blue"
                                        ? "bg-blue-400"
                                        : "bg-cyan-400"
                }
                `}

            />

        </motion.div>

    );

};

export default StatCard;