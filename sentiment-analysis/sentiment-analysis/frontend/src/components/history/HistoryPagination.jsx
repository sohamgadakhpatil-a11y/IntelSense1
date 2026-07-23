import { motion } from "framer-motion";
import {
    FaChevronLeft,
    FaChevronRight,
} from "react-icons/fa";

const HistoryPagination = ({
                               currentPage = 1,
                               totalPages = 10,
                               onPageChange,
                           }) => {

    const changePage = (page) => {

        if (page < 1 || page > totalPages) return;

        if (onPageChange) {

            onPageChange(page);

        }

    };

    return (

        <motion.div

            initial={{ opacity: 0, y: 20 }}

            animate={{ opacity: 1, y: 0 }}

            className="
            mt-8
            flex
            flex-col
            md:flex-row
            justify-between
            items-center
            gap-5
            "

        >

            <p className="text-gray-400 text-sm">

                Page

                <span className="text-cyan-400 font-semibold mx-2">

                    {currentPage}

                </span>

                of

                <span className="text-cyan-400 font-semibold mx-2">

                    {totalPages}

                </span>

            </p>

            <div className="flex items-center gap-2">

                {/* Previous */}

                <button

                    onClick={() =>
                        changePage(currentPage - 1)
                    }

                    disabled={currentPage === 1}

                    className="
                    w-10
                    h-10
                    rounded-lg
                    bg-slate-900
                    border
                    border-slate-700
                    flex
                    items-center
                    justify-center
                    hover:border-cyan-500
                    hover:text-cyan-400
                    disabled:opacity-40
                    disabled:cursor-not-allowed
                    transition
                    "

                >

                    <FaChevronLeft />

                </button>

                {

                    [...Array(totalPages)].map((_, index) => {

                        const page = index + 1;

                        return (

                            <button

                                key={page}

                                onClick={() =>
                                    changePage(page)
                                }

                                className={`
                                w-10
                                h-10
                                rounded-lg
                                transition
                                ${page === currentPage
                                    ? "bg-cyan-500 text-white"
                                    : "bg-slate-900 border border-slate-700 hover:border-cyan-500 hover:text-cyan-400"
                                }
                                `}

                            >

                                {page}

                            </button>

                        );

                    })

                }

                {/* Next */}

                <button

                    onClick={() =>
                        changePage(currentPage + 1)
                    }

                    disabled={currentPage === totalPages}

                    className="
                    w-10
                    h-10
                    rounded-lg
                    bg-slate-900
                    border
                    border-slate-700
                    flex
                    items-center
                    justify-center
                    hover:border-cyan-500
                    hover:text-cyan-400
                    disabled:opacity-40
                    disabled:cursor-not-allowed
                    transition
                    "

                >

                    <FaChevronRight />

                </button>

            </div>

        </motion.div>

    );

};

export default HistoryPagination;