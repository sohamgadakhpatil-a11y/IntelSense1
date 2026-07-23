import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";


const Tooltip = ({
                     children,
                     content,
                     position = "top",
                     delay = 300,
                 }) => {


    const [visible, setVisible] = useState(false);



    const positions = {

        top:
            "bottom-full left-1/2 -translate-x-1/2 mb-3",

        bottom:
            "top-full left-1/2 -translate-x-1/2 mt-3",

        left:
            "right-full top-1/2 -translate-y-1/2 mr-3",

        right:
            "left-full top-1/2 -translate-y-1/2 ml-3",

    };



    const showTooltip = () => {

        setTimeout(() => {

            setVisible(true);

        }, delay);

    };



    const hideTooltip = () => {

        setVisible(false);

    };



    return (

        <div
            className="
            relative
            inline-flex
            "
            onMouseEnter={showTooltip}
            onMouseLeave={hideTooltip}
        >


            {children}




            <AnimatePresence>


                {
                    visible && (

                        <motion.div

                            initial={{
                                opacity:0,
                                scale:0.8
                            }}

                            animate={{
                                opacity:1,
                                scale:1
                            }}

                            exit={{
                                opacity:0,
                                scale:0.8
                            }}

                            transition={{
                                duration:0.2
                            }}


                            className={`
                        absolute
                        z-50
                        ${positions[position]}
                        px-4
                        py-2
                        rounded-xl
                        bg-slate-900/95
                        backdrop-blur-xl
                        border
                        border-white/10
                        shadow-xl
                        text-sm
                        text-gray-200
                        whitespace-nowrap
                        `}
                        >

                            {content}


                        </motion.div>

                    )
                }


            </AnimatePresence>


        </div>

    );

};


export default Tooltip;