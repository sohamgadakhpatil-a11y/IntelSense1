import React from "react";
import { motion } from "framer-motion";


const ProgressBar = ({
                         value = 0,
                         label,
                         showValue = true,
                         variant = "primary",
                         size = "md",
                         animate = true,
                     }) => {


    const variants = {

        primary:
            "from-cyan-400 to-blue-500",

        success:
            "from-green-400 to-emerald-500",

        danger:
            "from-red-400 to-orange-500",

        warning:
            "from-yellow-400 to-orange-500",

        purple:
            "from-purple-400 to-pink-500",

        gradient:
            "from-cyan-400 via-blue-500 to-purple-500",

    };



    const sizes = {

        sm:
            "h-2",

        md:
            "h-3",

        lg:
            "h-5",

    };



    const safeValue = Math.min(
        Math.max(value,0),
        100
    );



    return (

        <div className="w-full">


            {/* Header */}


            {
                (label || showValue) && (

                    <div
                        className="
                        flex
                        justify-between
                        items-center
                        mb-2
                        "
                    >

                        {
                            label && (

                                <span
                                    className="
                                    text-sm
                                    text-gray-300
                                    font-medium
                                    "
                                >

                                    {label}

                                </span>

                            )
                        }


                        {
                            showValue && (

                                <span
                                    className="
                                    text-sm
                                    text-cyan-400
                                    font-semibold
                                    "
                                >

                                    {safeValue}%

                                </span>

                            )
                        }


                    </div>

                )
            }







            {/* Progress Background */}


            <div
                className={`
                w-full
                rounded-full
                bg-slate-800
                overflow-hidden
                border
                border-white/10

                ${sizes[size]}
                `}
            >



                {/* Progress Fill */}


                <motion.div

                    initial={
                        animate
                            ?
                            {
                                width:0
                            }
                            :
                            {
                                width:`${safeValue}%`
                            }
                    }


                    animate={{
                        width:`${safeValue}%`
                    }}


                    transition={{
                        duration:1,
                        ease:"easeOut"
                    }}


                    className={`
                    h-full
                    rounded-full
                    bg-gradient-to-r

                    ${variants[variant]}

                    shadow-lg
                    `}
                />


            </div>



        </div>

    );

};


export default ProgressBar;