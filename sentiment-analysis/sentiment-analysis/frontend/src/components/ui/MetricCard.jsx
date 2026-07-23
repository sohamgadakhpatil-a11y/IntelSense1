import React from "react";
import { motion } from "framer-motion";

import {
    FaArrowUp,
    FaArrowDown,
} from "react-icons/fa";


const MetricCard = ({
                        title,
                        value,
                        icon,
                        change,
                        changeType = "up",
                        description,
                        color = "cyan",
                    }) => {


    const colors = {

        cyan:
            "from-cyan-400 to-blue-500",

        purple:
            "from-purple-400 to-pink-500",

        green:
            "from-green-400 to-emerald-500",

        orange:
            "from-orange-400 to-red-500",

        red:
            "from-red-400 to-pink-500",

    };



    return (

        <motion.div

            initial={{
                opacity: 0,
                y: 20
            }}

            animate={{
                opacity: 1,
                y: 0
            }}

            whileHover={{
                y: -6
            }}

            transition={{
                duration: 0.3
            }}

            className="
            relative
            overflow-hidden
            rounded-3xl
            p-6
            bg-slate-900/70
            backdrop-blur-xl
            border
            border-white/10
            shadow-xl
            "
        >


            {/* Glow Background */}

            <div
                className={`
                absolute
                -top-10
                -right-10
                w-32
                h-32
                rounded-full
                blur-3xl
                opacity-20
                bg-gradient-to-r
                ${colors[color]}
                `}
            />



            <div
                className="
                relative
                flex
                items-start
                justify-between
                "
            >


                {/* Text Section */}

                <div>


                    <p
                        className="
                        text-sm
                        text-gray-400
                        mb-2
                        "
                    >
                        {title}
                    </p>



                    <h2
                        className="
                        text-3xl
                        font-bold
                        text-white
                        "
                    >
                        {value}
                    </h2>


                </div>



                {/* Icon */}

                {
                    icon && (

                        <div
                            className={`
                            flex
                            items-center
                            justify-center
                            w-14
                            h-14
                            rounded-2xl
                            bg-gradient-to-r
                            ${colors[color]}
                            text-slate-950
                            text-xl
                            `}
                        >

                            {icon}

                        </div>

                    )
                }


            </div>




            {/* Change Indicator */}


            {
                change && (

                    <div
                        className="
                        mt-5
                        flex
                        items-center
                        gap-2
                        "
                    >


                        <span
                            className={`
                            flex
                            items-center
                            gap-1
                            text-sm
                            font-semibold

                            ${
                                changeType === "up"
                                    ?
                                    "text-green-400"
                                    :
                                    "text-red-400"
                            }

                            `}
                        >

                            {
                                changeType === "up"
                                    ?
                                    <FaArrowUp />
                                    :
                                    <FaArrowDown />
                            }


                            {change}


                        </span>



                        {
                            description && (

                                <span
                                    className="
                                    text-xs
                                    text-gray-500
                                    "
                                >

                                    {description}

                                </span>

                            )
                        }


                    </div>

                )

            }



        </motion.div>

    );

};


export default MetricCard;