import React from "react";
import { motion } from "framer-motion";


const StatsCard = ({
                       title,
                       value,
                       icon,
                       trend,
                       trendType = "up",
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

    };



    return (

        <motion.div

            initial={{
                opacity:0,
                y:20
            }}

            animate={{
                opacity:1,
                y:0
            }}

            whileHover={{
                y:-5
            }}

            transition={{
                duration:0.3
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


            <div
                className={`
                absolute
                top-0
                right-0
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
                flex
                justify-between
                items-start
                "
            >


                <div>

                    <p
                        className="
                        text-gray-400
                        text-sm
                        "
                    >
                        {title}
                    </p>


                    <h2
                        className="
                        mt-3
                        text-3xl
                        font-bold
                        text-white
                        "
                    >
                        {value}
                    </h2>


                </div>



                <div
                    className={`
                    w-12
                    h-12
                    rounded-2xl
                    flex
                    items-center
                    justify-center
                    text-xl
                    text-slate-950
                    bg-gradient-to-r
                    ${colors[color]}
                    `}
                >

                    {icon}

                </div>


            </div>




            {
                trend && (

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
                            text-sm
                            font-semibold

                            ${
                                trendType==="up"
                                    ?
                                    "text-green-400"
                                    :
                                    "text-red-400"
                            }
                            `}
                        >

                            {
                                trendType==="up"
                                    ?
                                    "↑"
                                    :
                                    "↓"
                            }

                            {trend}

                        </span>


                    </div>

                )
            }



            {
                description && (

                    <p
                        className="
                        mt-3
                        text-xs
                        text-gray-500
                        "
                    >

                        {description}

                    </p>

                )
            }



        </motion.div>

    );

};


export default StatsCard;