import { useState } from "react";
import { motion } from "framer-motion";
import {
    FaSearch,
    FaTimes,
} from "react-icons/fa";

const HistorySearch = ({
                           onSearch,
                       }) => {

    const [search, setSearch] = useState("");

    const handleChange = (e) => {

        const value = e.target.value;

        setSearch(value);

        if (onSearch) {

            onSearch(value);

        }

    };

    const clearSearch = () => {

        setSearch("");

        if (onSearch) {

            onSearch("");

        }

    };

    return (

        <motion.div

            initial={{ opacity: 0, y: -20 }}

            animate={{ opacity: 1, y: 0 }}

            className="relative w-full"

        >

            <FaSearch

                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"

            />

            <input

                type="text"

                value={search}

                onChange={handleChange}

                placeholder="Search reviews, products, keywords..."

                className="
                w-full
                bg-slate-900
                border
                border-slate-700
                rounded-xl
                pl-12
                pr-12
                py-3
                outline-none
                text-white
                focus:border-cyan-500
                transition
                "

            />

            {

                search && (

                    <button

                        onClick={clearSearch}

                        className="
                        absolute
                        right-4
                        top-1/2
                        -translate-y-1/2
                        text-gray-400
                        hover:text-red-400
                        transition
                        "

                    >

                        <FaTimes />

                    </button>

                )

            }

        </motion.div>

    );

};

export default HistorySearch;