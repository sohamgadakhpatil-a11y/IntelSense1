import React, { useState } from "react";
import {
    motion,
    AnimatePresence
} from "framer-motion";

import {
    FaChevronDown
} from "react-icons/fa";


const Accordion = ({
                       items = [],
                       multiple = false,
                       defaultOpen = null,
                   }) => {


    const [openItems, setOpenItems] = useState(
        defaultOpen !== null
            ? [defaultOpen]
            : []
    );



    const toggleItem = (index) => {


        if (multiple) {


            setOpenItems((previous) => {


                if (previous.includes(index)) {

                    return previous.filter(
                        (item) => item !== index
                    );

                }


                return [
                    ...previous,
                    index
                ];

            });


        } else {


            setOpenItems((previous) =>

                previous.includes(index)
                    ? []
                    : [index]

            );


        }


    };



    return (

        <div
            className="
            w-full
            space-y-4
            "
        >


            {
                items.map((item, index) => {


                    const isOpen =
                        openItems.includes(index);



                    return (

                        <div
                            key={index}

                            className="
                            rounded-2xl
                            overflow-hidden
                            bg-slate-900/70
                            backdrop-blur-xl
                            border
                            border-white/10
                            shadow-lg
                            "
                        >



                            {/* Header */}


                            <button

                                type="button"

                                onClick={() =>
                                    toggleItem(index)
                                }

                                className="
                                w-full
                                flex
                                items-center
                                justify-between
                                gap-5
                                px-6
                                py-5
                                text-left
                                hover:bg-white/5
                                transition
                                "

                            >


                                <div
                                    className="
                                    flex
                                    items-center
                                    gap-4
                                    "
                                >


                                    {
                                        item.icon && (

                                            <span
                                                className="
                                                text-cyan-400
                                                text-xl
                                                "
                                            >

                                                {item.icon}

                                            </span>

                                        )
                                    }



                                    <h3
                                        className="
                                        text-white
                                        font-semibold
                                        "
                                    >

                                        {item.title}

                                    </h3>


                                </div>





                                <motion.div

                                    animate={{
                                        rotate:
                                            isOpen
                                                ? 180
                                                : 0
                                    }}

                                    transition={{
                                        duration: 0.25
                                    }}

                                >

                                    <FaChevronDown
                                        className="
                                        text-cyan-400
                                        "
                                    />

                                </motion.div>


                            </button>






                            {/* Content */}


                            <AnimatePresence>


                                {
                                    isOpen && (

                                        <motion.div

                                            initial={{
                                                height:0,
                                                opacity:0
                                            }}

                                            animate={{
                                                height:"auto",
                                                opacity:1
                                            }}

                                            exit={{
                                                height:0,
                                                opacity:0
                                            }}

                                            transition={{
                                                duration:0.3
                                            }}

                                            className="
                                            overflow-hidden
                                            "

                                        >


                                            <div
                                                className="
                                                px-6
                                                pb-6
                                                text-gray-400
                                                leading-relaxed
                                                border-t
                                                border-white/10
                                                pt-5
                                                "
                                            >

                                                {
                                                    item.content
                                                }

                                            </div>


                                        </motion.div>

                                    )
                                }


                            </AnimatePresence>


                        </div>

                    );


                })
            }


        </div>

    );

};


export default Accordion;