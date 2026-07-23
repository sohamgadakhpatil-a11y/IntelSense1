import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    FaChevronDown,
    FaCheck,
    FaSearch,
} from "react-icons/fa";

const Select = ({
                    label,
                    options = [],
                    value = "",
                    onChange,
                    placeholder = "Select an option",
                    searchable = false,
                    error = "",
                    success = "",
                    required = false,
                    disabled = false,
                }) => {

    const [open, setOpen] = useState(false);

    const [search, setSearch] = useState("");

    const filteredOptions = options.filter((item) =>
        item.toLowerCase().includes(search.toLowerCase())
    );

    const handleSelect = (option) => {

        onChange?.(option);

        setOpen(false);

        setSearch("");

    };

    return (

        <div className="relative w-full">

            {

                label && (

                    <label className="block mb-2 text-sm font-medium text-gray-300">

                        {label}

                        {

                            required && (

                                <span className="text-red-400 ml-1">*</span>

                            )

                        }

                    </label>

                )

            }

            <motion.button

                whileTap={{ scale: 0.98 }}

                disabled={disabled}

                onClick={() => setOpen(!open)}

                className={`
                w-full
                flex
                items-center
                justify-between
                px-5
                py-4
                rounded-2xl
                bg-slate-900/80
                backdrop-blur-xl
                border
                transition-all

                ${
                    error
                        ? "border-red-500"
                        : success
                            ? "border-green-500"
                            : "border-slate-700 hover:border-cyan-500"
                }

                ${
                    disabled
                        ? "opacity-60 cursor-not-allowed"
                        : ""
                }
                `}
            >

                <span
                    className={
                        value
                            ? "text-white"
                            : "text-gray-500"
                    }
                >

                    {value || placeholder}

                </span>

                <motion.div

                    animate={{
                        rotate: open ? 180 : 0,
                    }}

                >

                    <FaChevronDown className="text-cyan-400"/>

                </motion.div>

            </motion.button>
            <AnimatePresence>

                {

                    open && (

                        <motion.div

                            initial={{
                                opacity:0,
                                y:-10
                            }}

                            animate={{
                                opacity:1,
                                y:0
                            }}

                            exit={{
                                opacity:0,
                                y:-10
                            }}

                            transition={{
                                duration:0.2
                            }}

                            className="
                            absolute
                            mt-3
                            w-full
                            rounded-2xl
                            border
                            border-slate-700
                            bg-slate-900
                            shadow-2xl
                            overflow-hidden
                            z-50
                            "

                        >

                            {

                                searchable && (

                                    <div className="relative p-4">

                                        <FaSearch
                                            className="
                                            absolute
                                            left-8
                                            top-1/2
                                            -translate-y-1/2
                                            text-cyan-400
                                            "
                                        />

                                        <input

                                            value={search}

                                            onChange={(e)=>setSearch(e.target.value)}

                                            placeholder="Search..."

                                            className="
                                            w-full
                                            bg-slate-800
                                            rounded-xl
                                            pl-10
                                            pr-4
                                            py-3
                                            outline-none
                                            "

                                        />

                                    </div>

                                )

                            }

                            <div className="max-h-72 overflow-y-auto">
                                {

                                    filteredOptions.map((option,index)=>(

                                        <motion.button

                                            key={index}

                                            whileHover={{
                                                x:6
                                            }}

                                            onClick={()=>handleSelect(option)}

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

                                                value===option && (

                                                    <FaCheck className="text-cyan-400"/>

                                                )

                                            }

                                        </motion.button>

                                    ))

                                }

                            </div>

                        </motion.div>

                    )

                }

            </AnimatePresence>

            {

                error && (

                    <p className="mt-2 text-sm text-red-400">

                        {error}

                    </p>

                )

            }

            {

                !error && success && (

                    <p className="mt-2 text-sm text-green-400">

                        {success}

                    </p>

                )

            }

        </div>

    );

};

export default Select;