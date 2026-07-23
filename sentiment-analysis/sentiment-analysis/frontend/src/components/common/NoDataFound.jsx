import { motion } from "framer-motion";
import {
    FaSearch,
    FaFilter,
    FaRedoAlt,
    FaInbox,
} from "react-icons/fa";

const NoDataFound = ({
                         title = "No Results Found",
                         description = "We couldn't find any matching records. Try changing your search or filters.",
                         onReset,
                         onClearFilters,
                     }) => {

    return (

        <motion.div

            initial={{
                opacity: 0,
                scale: 0.95,
            }}

            animate={{
                opacity: 1,
                scale: 1,
            }}

            transition={{
                duration: 0.4,
            }}

            className="
            bg-slate-900
            border
            border-slate-800
            rounded-3xl
            p-12
            text-center
            "

        >

            {/* Animated Illustration */}

            <div className="relative w-40 h-40 mx-auto">

                <motion.div

                    animate={{
                        rotate: 360,
                    }}

                    transition={{
                        duration: 15,
                        repeat: Infinity,
                        ease: "linear",
                    }}

                    className="
                    absolute
                    inset-0
                    rounded-full
                    border-2
                    border-dashed
                    border-cyan-500/40
                    "

                />

                <motion.div

                    animate={{
                        scale: [1, 1.08, 1],
                    }}

                    transition={{
                        duration: 2,
                        repeat: Infinity,
                    }}

                    className="
                    absolute
                    inset-6
                    rounded-full
                    bg-cyan-500/10
                    flex
                    items-center
                    justify-center
                    "

                >

                    <FaSearch className="text-6xl text-cyan-400"/>

                </motion.div>

            </div>

            {/* Title */}

            <h2 className="mt-10 text-3xl font-bold">

                {title}

            </h2>

            {/* Description */}

            <p

                className="
                mt-4
                text-gray-400
                max-w-2xl
                mx-auto
                leading-8
                "

            >

                {description}

            </p>

            {/* Suggestions */}

            <div

                className="
                mt-10
                grid
                md:grid-cols-3
                gap-5
                "

            >

                <div
                    className="
                    bg-slate-950
                    border
                    border-slate-800
                    rounded-2xl
                    p-6
                    "
                >

                    <FaSearch className="text-cyan-400 text-3xl mx-auto"/>

                    <h3 className="mt-4 font-semibold">

                        Check Search

                    </h3>

                    <p className="text-gray-400 text-sm mt-2">

                        Verify spelling or use broader keywords.

                    </p>

                </div>

                <div
                    className="
                    bg-slate-950
                    border
                    border-slate-800
                    rounded-2xl
                    p-6
                    "
                >

                    <FaFilter className="text-yellow-400 text-3xl mx-auto"/>

                    <h3 className="mt-4 font-semibold">

                        Clear Filters

                    </h3>

                    <p className="text-gray-400 text-sm mt-2">

                        Remove active filters to see more results.

                    </p>

                </div>

                <div
                    className="
                    bg-slate-950
                    border
                    border-slate-800
                    rounded-2xl
                    p-6
                    "
                >

                    <FaInbox className="text-green-400 text-3xl mx-auto"/>

                    <h3 className="mt-4 font-semibold">

                        Import Data

                    </h3>

                    <p className="text-gray-400 text-sm mt-2">

                        Upload new records for AI analysis.

                    </p>

                </div>

            </div>

            {/* Buttons */}

            <div

                className="
                mt-10
                flex
                justify-center
                flex-wrap
                gap-5
                "

            >

                {

                    onClearFilters && (

                        <motion.button

                            whileHover={{
                                scale: 1.05,
                            }}

                            whileTap={{
                                scale: 0.95,
                            }}

                            onClick={onClearFilters}

                            className="
                            px-7
                            py-3
                            rounded-xl
                            bg-slate-800
                            hover:bg-slate-700
                            transition
                            flex
                            items-center
                            gap-3
                            "

                        >

                            <FaFilter />

                            Clear Filters

                        </motion.button>

                    )

                }

                {

                    onReset && (

                        <motion.button

                            whileHover={{
                                scale: 1.05,
                            }}

                            whileTap={{
                                scale: 0.95,
                            }}

                            onClick={onReset}

                            className="
                            px-7
                            py-3
                            rounded-xl
                            bg-cyan-500
                            hover:bg-cyan-600
                            transition
                            flex
                            items-center
                            gap-3
                            "

                        >

                            <FaRedoAlt />

                            Reset Search

                        </motion.button>

                    )

                }

            </div>

        </motion.div>

    );

};

export default NoDataFound;