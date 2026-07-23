import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

import {
    FaTimes,
} from "react-icons/fa";


const Modal = ({
                   isOpen,
                   onClose,
                   title,
                   children,
                   size = "md",
                   showClose = true,
               }) => {



    const sizes = {

        sm:
            "max-w-md",

        md:
            "max-w-xl",

        lg:
            "max-w-3xl",

        xl:
            "max-w-5xl",

    };




    // Close with Escape key

    useEffect(()=>{


        const handleEscape = (e)=>{

            if(e.key==="Escape"){

                onClose?.();

            }

        };


        document.addEventListener(
            "keydown",
            handleEscape
        );


        return ()=>{

            document.removeEventListener(
                "keydown",
                handleEscape
            );

        };


    },[onClose]);







    return (

        <AnimatePresence>


            {

                isOpen && (


                    <motion.div


                        initial={{
                            opacity:0
                        }}


                        animate={{
                            opacity:1
                        }}


                        exit={{
                            opacity:0
                        }}


                        className="
                        fixed
                        inset-0
                        z-50
                        flex
                        items-center
                        justify-center
                        px-5
                        bg-black/60
                        backdrop-blur-md
                        "


                        onClick={onClose}


                    >





                        <motion.div


                            initial={{
                                opacity:0,
                                scale:0.9,
                                y:30
                            }}


                            animate={{
                                opacity:1,
                                scale:1,
                                y:0
                            }}


                            exit={{
                                opacity:0,
                                scale:0.9,
                                y:30
                            }}


                            transition={{
                                duration:0.3
                            }}



                            onClick={(e)=>e.stopPropagation()}



                            className={`
                            w-full
                            ${sizes[size]}
                            rounded-3xl
                            bg-slate-900/95
                            backdrop-blur-xl
                            border
                            border-white/10
                            shadow-2xl
                            overflow-hidden
                            `}
                        >





                            {/* Header */}


                            {

                                (title || showClose) && (

                                    <div
                                        className="
                                        flex
                                        items-center
                                        justify-between
                                        px-7
                                        py-5
                                        border-b
                                        border-white/10
                                        "
                                    >


                                        <h2
                                            className="
                                            text-xl
                                            font-semibold
                                            text-white
                                            "
                                        >

                                            {title}

                                        </h2>





                                        {

                                            showClose && (

                                                <button

                                                    onClick={onClose}

                                                    className="
                                                    w-9
                                                    h-9
                                                    rounded-xl
                                                    flex
                                                    items-center
                                                    justify-center
                                                    bg-white/5
                                                    text-gray-400
                                                    hover:text-red-400
                                                    hover:bg-red-400/10
                                                    transition
                                                    "

                                                >

                                                    <FaTimes />

                                                </button>

                                            )

                                        }


                                    </div>

                                )

                            }








                            {/* Body */}


                            <div
                                className="
                                p-7
                                text-gray-300
                                "
                            >

                                {children}


                            </div>





                        </motion.div>



                    </motion.div>


                )

            }


        </AnimatePresence>


    );

};



export default Modal;