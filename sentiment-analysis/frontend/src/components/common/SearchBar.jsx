import { useState } from "react";
import { motion } from "framer-motion";
import {
    FaSearch,
    FaTimes,
    FaMicrophone,
} from "react-icons/fa";

const SearchBar = ({
                       placeholder = "Search...",
                       onSearch,
                       showVoice = true,
                   }) => {

    const [query, setQuery] = useState("");

    const handleChange = (e) => {

        const value = e.target.value;

        setQuery(value);

        if (onSearch) {

            onSearch(value);

        }

    };

    const clearSearch = () => {

        setQuery("");

        if (onSearch) {

            onSearch("");

        }

    };

    return (

        <motion.div

            whileHover={{
                scale: 1.01,
            }}

            whileFocus={{
                scale: 1.02,
            }}

            className="
            relative
            w-full
            "

        >

            <div

                className="
                flex
                items-center
                bg-slate-900/80
                backdrop-blur-xl
                border
                border-slate-700
                rounded-2xl
                px-5
                py-3
                transition-all
                duration-300
                focus-within:border-cyan-500
                focus-within:shadow-lg
                focus-within:shadow-cyan-500/20
                "

            >

                {/* Search Icon */}

                <motion.div

                    animate={{
                        rotate: query ? 360 : 0,
                    }}

                    transition={{
                        duration: 0.4,
                    }}

                >

                    <FaSearch className="text-cyan-400 text-lg"/>

                </motion.div>

                {/* Input */}

                <input

                    type="text"

                    value={query}

                    onChange={handleChange}

                    placeholder={placeholder}

                    className="
                    flex-1
                    bg-transparent
                    outline-none
                    px-4
                    text-white
                    placeholder:text-gray-500
                    "

                />

                {/* Right Buttons */}

                <div className="flex items-center gap-3">

                    {

                        query && (

                            <motion.button

                                whileHover={{
                                    scale: 1.15,
                                }}

                                whileTap={{
                                    scale: 0.9,
                                }}

                                onClick={clearSearch}

                                className="
                                text-gray-400
                                hover:text-red-400
                                transition
                                "

                            >

                                <FaTimes />

                            </motion.button>

                        )

                    }

                    {

                        showVoice && (

                            <motion.button

                                whileHover={{
                                    scale: 1.15,
                                }}

                                whileTap={{
                                    scale: 0.9,
                                }}

                                className="
                                text-cyan-400
                                hover:text-cyan-300
                                transition
                                "

                            >

                                <FaMicrophone />

                            </motion.button>

                        )

                    }

                </div>

            </div>

        </motion.div>

    );

};

export default SearchBar;