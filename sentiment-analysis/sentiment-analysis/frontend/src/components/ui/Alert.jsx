// frontend/src/components/ui/Alert.jsx

import React from "react";
import { motion } from "framer-motion";

import {
    FaCheckCircle,
    FaTimesCircle,
    FaInfoCircle,
    FaExclamationTriangle,
    FaTimes,
} from "react-icons/fa";


const Alert = ({
                   title,
                   message,
                   type = "info",
                   closable = false,
                   onClose,
                   icon = true,
                   animate = true,
               }) => {


    const alertTypes = {

        success: {
            icon: <FaCheckCircle />,
            classes:
                `
                bg-green-500/10
                border-green-400/30
                text-green-400
                `,
        },


        error: {
            icon: <FaTimesCircle />,
            classes:
                `
                bg-red-500/10
                border-red-400/30
                text-red-400
                `,
        },


        warning: {
            icon: <FaExclamationTriangle />,
            classes:
                `
                bg-yellow-500/10
                border-yellow-400/30
                text-yellow-400
                `,
        },


        info: {
            icon: <FaInfoCircle />,
            classes:
                `
                bg-cyan-500/10
                border-cyan-400/30
                text-cyan-400
                `,
        },

    };



    const currentType =
        alertTypes[type] || alertTypes.info;



    const Component = animate
        ? motion.div
        : "div";



    return (

        <Component

            initial={
                animate
                    ?
                    {
                        opacity:0,
                        y:-20
                    }
                    :
                    undefined
            }


            animate={
                animate
                    ?
                    {
                        opacity:1,
                        y:0
                    }
                    :
                    undefined
            }


            transition={{
                duration:0.3
            }}


            className={`
            w-full
            flex
            items-start
            gap-4
            p-5
            rounded-2xl
            border
            backdrop-blur-xl
            shadow-lg

            ${currentType.classes}

            `}
        >



            {/* Icon */}

            {
                icon && (

                    <div
                        className="
                        text-xl
                        mt-1
                        "
                    >

                        {currentType.icon}

                    </div>

                )
            }





            {/* Content */}


            <div
                className="
                flex-1
                "
            >


                {
                    title && (

                        <h3
                            className="
                            font-semibold
                            text-white
                            mb-1
                            "
                        >

                            {title}

                        </h3>

                    )
                }



                {
                    message && (

                        <p
                            className="
                            text-sm
                            text-gray-300
                            "
                        >

                            {message}

                        </p>

                    )
                }


            </div>






            {/* Close Button */}


            {
                closable && (

                    <button

                        type="button"

                        onClick={onClose}

                        className="
                        text-gray-400
                        hover:text-white
                        transition
                        "

                    >

                        <FaTimes />

                    </button>

                )
            }



        </Component>

    );

};


export default Alert;