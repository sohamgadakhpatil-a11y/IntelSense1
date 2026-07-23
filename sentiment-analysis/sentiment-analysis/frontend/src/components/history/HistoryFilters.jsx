import { motion } from "framer-motion";
import {
    FaFilter,
    FaCalendarAlt,
    FaSmile,
    FaFrown,
    FaMeh,
} from "react-icons/fa";

const HistoryFilters = ({ filters, onFilterChange }) => {

    const updateFilter = (field, value) => {

        if (onFilterChange) {

            onFilterChange({

                ...filters,

                [field]: value,

            });

        }

    };

    return (

        <motion.div

            initial={{ opacity: 0, y: -20 }}

            animate={{ opacity: 1, y: 0 }}

            className="
            bg-slate-900
            border
            border-slate-800
            rounded-2xl
            p-6
            "

        >

            <div className="flex items-center gap-3 mb-6">

                <FaFilter className="text-cyan-400 text-xl" />

                <h2 className="text-xl font-semibold">

                    Filter Predictions

                </h2>

            </div>

            <div className="grid xl:grid-cols-4 md:grid-cols-2 gap-5">

                {/* Date */}

                <div className="relative">

                    <FaCalendarAlt
                        className="
                        absolute
                        left-4
                        top-4
                        text-gray-500
                        "
                    />

                    <select

                        value={filters?.date || "30days"}

                        onChange={(e) =>
                            updateFilter("date", e.target.value)
                        }

                        className="
                        w-full
                        bg-slate-950
                        border
                        border-slate-700
                        rounded-xl
                        pl-12
                        py-3
                        outline-none
                        focus:border-cyan-500
                        "

                    >

                        <option value="today">

                            Today

                        </option>

                        <option value="7days">

                            Last 7 Days

                        </option>

                        <option value="30days">

                            Last 30 Days

                        </option>

                        <option value="90days">

                            Last 90 Days

                        </option>

                        <option value="year">

                            This Year

                        </option>

                    </select>

                </div>

                {/* Sentiment */}

                <div className="relative">

                    <FaSmile
                        className="
                        absolute
                        left-4
                        top-4
                        text-green-400
                        "
                    />

                    <select

                        value={filters?.sentiment || "all"}

                        onChange={(e) =>
                            updateFilter("sentiment", e.target.value)
                        }

                        className="
                        w-full
                        bg-slate-950
                        border
                        border-slate-700
                        rounded-xl
                        pl-12
                        py-3
                        outline-none
                        focus:border-cyan-500
                        "

                    >

                        <option value="all">

                            All Sentiments

                        </option>

                        <option value="positive">

                            😊 Positive

                        </option>

                        <option value="neutral">

                            😐 Neutral

                        </option>

                        <option value="negative">

                            😞 Negative

                        </option>

                    </select>

                </div>

                {/* Confidence */}

                <select

                    value={filters?.confidence || "all"}

                    onChange={(e) =>
                        updateFilter("confidence", e.target.value)
                    }

                    className="
                    bg-slate-950
                    border
                    border-slate-700
                    rounded-xl
                    px-4
                    py-3
                    outline-none
                    focus:border-cyan-500
                    "

                >

                    <option value="all">

                        All Confidence

                    </option>

                    <option value="90">

                        Above 90%

                    </option>

                    <option value="80">

                        Above 80%

                    </option>

                    <option value="70">

                        Above 70%

                    </option>

                </select>

                {/* Reset */}

                <button

                    onClick={() =>
                        onFilterChange?.({

                            date: "30days",

                            sentiment: "all",

                            confidence: "all",

                        })
                    }

                    className="
                    rounded-xl
                    bg-red-500
                    hover:bg-red-600
                    transition
                    font-medium
                    "

                >

                    Reset Filters

                </button>

            </div>

        </motion.div>

    );

};

export default HistoryFilters;