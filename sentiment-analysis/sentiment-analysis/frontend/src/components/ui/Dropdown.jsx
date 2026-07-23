import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

import {
    FaChevronDown,
    FaCheck,
} from "react-icons/fa";


const Dropdown = ({
                      label,
                      options = [],
                      value = "",
                      onChange,
                      placeholder = "Select option",
                      disabled = false,
                      icon,
                  }) => {


    const [open, setOpen] = useState(false);

    const dropdownRef = useRef(null);



    // Close outside click

    useEffect(() => {


        const handleClickOutside = (event) => {

            if(
                dropdownRef.current &&
                !dropdownRef.current.contains(event.target)
            ){

                setOpen(false);

            }

        };


        document.addEventListener(
            "mousedown",
            handleClickOutside
        );


        return () => {

            document.removeEventListener(
                "mousedown",
                handleClickOutside
            );

        };


    }, []);





    const handleSelect = (option) => {

        onChange?.(option);

        setOpen(false);

    };




    return (

        <div
            ref={dropdownRef}
            className="
            relative
            w-full
            "
        >


            {
                label && (

                    <label
                        className="
                        block
                        mb-2
                        text-sm
                        font-medium
                        text-gray-300
                        "
                    >

                        {label}

                    </label>

                )
            }




            {/* Trigger Button */}


            <motion.button

                type="button"

                whileTap={{
                    scale:0.98
                }}

                disabled={disabled}

                onClick={() => setOpen(!open)}


                className={`
                w-full
                flex
                items-center
                justify-between
                gap-3

                px-5
                py-4

                rounded-2xl

                bg-slate-900/80

                backdrop-blur-xl

                border

                transition-all


                ${
                    open
                        ?
                        "border-cyan-400"
                        :
                        "border-slate-700 hover:border-cyan-400"
                }


                ${
                    disabled
                        ?
                        "opacity-50 cursor-not-allowed"
                        :
                        "cursor-pointer"
                }

                `}

            >


                <div
                    className="
                    flex
                    items-center
                    gap-3
                    "
                >


                    {
                        icon && (

                            <span
                                className="
                                text-cyan-400
                                "
                            >

                                {icon}

                            </span>

                        )
                    }



                    <span
                        className={
                            value
                                ?
                                "text-white"
                                :
                                "text-gray-500"
                        }
                    >

                        {
                            value || placeholder
                        }

                    </span>


                </div>




                <motion.div

                    animate={{
                        rotate: open ? 180 : 0
                    }}

                >

                    <FaChevronDown
                        className="
                        text-cyan-400
                        "
                    />


                </motion.div>


            </motion.button>







            {/* Dropdown Menu */}


            <AnimatePresence>


                {
                    open && (

                        <motion.div


                            initial={{
                                opacity:0,
                                y:-10,
                                scale:0.95
                            }}


                            animate={{
                                opacity:1,
                                y:0,
                                scale:1
                            }}


                            exit={{
                                opacity:0,
                                y:-10,
                                scale:0.95
                            }}


                            transition={{
                                duration:0.2
                            }}


                            className="
                            absolute
                            z-50
                            mt-3
                            w-full

                            rounded-2xl

                            bg-slate-900/95

                            backdrop-blur-xl

                            border
                            border-white/10

                            shadow-2xl

                            overflow-hidden

                            "
                        >



                            {
                                options.length > 0
                                    ?

                                    options.map((option,index)=>(


                                        <motion.button

                                            key={index}

                                            whileHover={{
                                                x:5
                                            }}


                                            onClick={() =>
                                                handleSelect(option)
                                            }


                                            className="
                                        w-full
                                        flex
                                        items-center
                                        justify-between

                                        px-5
                                        py-3

                                        text-left

                                        text-gray-300

                                        hover:bg-cyan-400/10

                                        hover:text-white

                                        transition
                                        "

                                        >


                                        <span>
                                            {option}
                                        </span>




                                            {
                                                value === option && (

                                                    <FaCheck
                                                        className="
                                                    text-cyan-400
                                                    "
                                                    />

                                                )
                                            }



                                        </motion.button>


                                    ))


                                    :

                                    (

                                        <div
                                            className="
                                        px-5
                                        py-4
                                        text-gray-500
                                        text-sm
                                        "
                                        >

                                            No options available

                                        </div>

                                    )

                            }



                        </motion.div>

                    )
                }


            </AnimatePresence>



        </div>

    );

};


export default Dropdown;