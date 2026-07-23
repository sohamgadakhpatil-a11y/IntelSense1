import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    FaChevronDown,
    FaCheck,
} from "react-icons/fa";

const FilterDropdown = ({
                            label = "Filter",
                            options = [],
                            defaultValue = "",
                            onChange,
                        }) => {

    const [open, setOpen] = useState(false);

    const [selected, setSelected] = useState(
        defaultValue || options[0] || ""
    );

    const selectOption = (option) => {

        setSelected(option);

        setOpen(false);

        if (onChange) {

            onChange(option);

        }

    };

    return (

        <div className="relative inline-block w-full md:w-72">

            {/* Label */}

            <label className="block text-sm text-gray-400 mb-2">

                {label}

            </label>

            {/* Dropdown Button */}

            <motion.button

                whileHover={{
                    scale: 1.01,
                }}

                whileTap={{
                    scale: 0.98,
                }}

                onClick={() => setOpen(!open)}

                className="
                w-full
                flex
                justify-between
                items-center
                px-5
                py-3
                bg-slate-900/80
                backdrop-blur-xl
                border
                border-slate-700
                rounded-2xl
                hover:border-cyan-500
                transition
                "

            >

                <span>

                    {selected}

                </span>

                <motion.div

                    animate={{
                        rotate: open ? 180 : 0,
                    }}

                >

                    <FaChevronDown className="text-cyan-400"/>

                </motion.div>

            </motion.button>

            {/* Menu */}

            <AnimatePresence>

                {

                    open && (

                        <motion.div

                            initial={{
                                opacity:0,
                                y:-10,
                            }}

                            animate={{
                                opacity:1,
                                y:0,
                            }}

                            exit={{
                                opacity:0,
                                y:-10,
                            }}

                            transition={{
                                duration:0.2,
                            }}

                            className="
                            absolute
                            left-0
                            right-0
                            mt-3
                            bg-slate-900
                            border
                            border-slate-700
                            rounded-2xl
                            shadow-xl
                            overflow-hidden
                            z-50
                            "

                        >

                            {

                                options.map((option,index)=>(

                                    <motion.button

                                        key={index}

                                        whileHover={{
                                            x:5,
                                        }}

                                        onClick={() => selectOption(option)}

                                        className="
                                        w-full
                                        flex
                                        justify-between
                                        items-center
                                        px-5
                                        py-4
                                        hover:bg-slate-800
                                        transition
                                        "

                                    >

                                        <span>

                                            {option}

                                        </span>

                                        {

                                            selected===option && (

                                                <FaCheck className="text-cyan-400"/>

                                            )

                                        }

                                    </motion.button>

                                ))

                            }

                        </motion.div>

                    )

                }

            </AnimatePresence>

        </div>

    );

};

export default FilterDropdown;