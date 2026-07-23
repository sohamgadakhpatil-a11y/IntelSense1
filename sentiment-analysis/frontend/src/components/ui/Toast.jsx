import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

import {
    FaCheckCircle,
    FaTimesCircle,
    FaInfoCircle,
    FaExclamationTriangle,
    FaTimes,
} from "react-icons/fa";


const Toast = ({
                   show = false,
                   message = "",
                   type = "success",
                   duration = 3000,
                   onClose,
                   position = "top-right",
               }) => {


    useEffect(() => {

        if (show && duration) {

            const timer = setTimeout(() => {

                onClose?.();

            }, duration);


            return () => clearTimeout(timer);

        }

    }, [show, duration, onClose]);



    const toastTypes = {

        success: {
            icon: <FaCheckCircle />,
            classes: `
                border-green-400/30
                bg-green-500/10
                text-green-400
            `,
        },


        error: {
            icon: <FaTimesCircle />,
            classes: `
                border-red-400/30
                bg-red-500/10
                text-red-400
            `,
        },


        warning: {
            icon: <FaExclamationTriangle />,
            classes: `
                border-yellow-400/30
                bg-yellow-500/10
                text-yellow-400
            `,
        },


        info: {
            icon: <FaInfoCircle />,
            classes: `
                border-cyan-400/30
                bg-cyan-500/10
                text-cyan-400
            `,
        },

    };



    const positions = {

        "top-right": `
            top-6
            right-6
        `,

        "top-left": `
            top-6
            left-6
        `,

        "bottom-right": `
            bottom-6
            right-6
        `,

        "bottom-left": `
            bottom-6
            left-6
        `,

        center: `
            top-1/2
            left-1/2
            -translate-x-1/2
            -translate-y-1/2
        `,

    };



    const currentType =
        toastTypes[type] || toastTypes.info;



    const currentPosition =
        positions[position] || positions["top-right"];




    return (

        <AnimatePresence>


            {
                show && (

                    <motion.div

                        initial={{
                            opacity: 0,
                            y: -20,
                            scale: 0.95,
                        }}

                        animate={{
                            opacity: 1,
                            y: 0,
                            scale: 1,
                        }}

                        exit={{
                            opacity: 0,
                            y: -20,
                            scale: 0.95,
                        }}

                        transition={{
                            duration: 0.3,
                        }}


                        className={`
                        fixed
                        z-50
                        ${currentPosition}
                        `}

                    >


                        <div

                            className={`
                            flex
                            items-center
                            gap-4
                            min-w-[320px]
                            max-w-md
                            px-5
                            py-4
                            rounded-2xl
                            border
                            backdrop-blur-xl
                            shadow-xl

                            ${currentType.classes}
                            `}

                        >


                            {/* Icon */}

                            <div
                                className="
                                text-xl
                                "
                            >

                                {currentType.icon}

                            </div>




                            {/* Message */}

                            <p
                                className="
                                flex-1
                                text-sm
                                text-white
                                "
                            >

                                {message}

                            </p>




                            {/* Close Button */}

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


                        </div>


                    </motion.div>

                )
            }


        </AnimatePresence>

    );

};



export default Toast;