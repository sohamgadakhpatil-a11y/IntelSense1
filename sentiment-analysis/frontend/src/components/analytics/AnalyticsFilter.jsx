import { useState } from "react";
import { motion } from "framer-motion";
import {
    FaCalendarAlt,
    FaFilter,
    FaSearch,
    FaTimes,
} from "react-icons/fa";

const AnalyticsFilters = ({
                              onFilterChange,
                          }) => {

    const [filters, setFilters] = useState({

        dateRange: "30days",

        sentiment: "all",

        search: "",

    });

    const updateFilter = (field, value) => {

        const updated = {

            ...filters,

            [field]: value,

        };

        setFilters(updated);

        if (onFilterChange) {

            onFilterChange(updated);

        }

    };

    const clearFilters = () => {

        const reset = {

            dateRange: "30days",

            sentiment: "all",

            search: "",

        };

        setFilters(reset);

        if (onFilterChange) {

            onFilterChange(reset);

        }

    };

    return (

        <motion.div

            initial={{ opacity: 0, y: -20 }}

            animate={{ opacity: 1, y: 0 }}

            className="bg-slate-900 border border-slate-800 rounded-2xl p-6"

        >

            <div className="flex items-center gap-3 mb-6">

                <FaFilter className="text-cyan-400 text-xl" />

                <h2 className="text-xl font-semibold">

                    Analytics Filters

                </h2>

            </div>

            <div className="grid xl:grid-cols-4 md:grid-cols-2 gap-5">

                {/* Search */}

                <div className="relative">

                    <FaSearch className="absolute left-4 top-4 text-gray-500" />

                    <input

                        type="text"

                        placeholder="Search..."

                        value={filters.search}

                        onChange={(e) =>
                            updateFilter("search", e.target.value)
                        }

                        className="
            w-full
            bg-slate-950
            border
            border-slate-700
            rounded-xl
            pl-12
            pr-4
            py-3
            outline-none
            focus:border-cyan-500
            "

                    />

                </div>

                {/* Date */}

                <div className="relative">

                    <FaCalendarAlt className="absolute left-4 top-4 text-gray-500" />

                    <select

                        value={filters.dateRange}

                        onChange={(e) =>
                            updateFilter("dateRange", e.target.value)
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

                        <option value="today">Today</option>

                        <option value="7days">Last 7 Days</option>

                        <option value="30days">Last 30 Days</option>

                        <option value="90days">Last 90 Days</option>

                        <option value="year">This Year</option>

                    </select>

                </div>

                {/* Sentiment */}

                <select

                    value={filters.sentiment}

                    onChange={(e) =>
                        updateFilter("sentiment", e.target.value)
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

                        All Sentiments

                    </option>

                    <option value="positive">

                        Positive

                    </option>

                    <option value="neutral">

                        Neutral

                    </option>

                    <option value="negative">

                        Negative

                    </option>

                </select>

                {/* Clear */}

                <button

                    onClick={clearFilters}

                    className="
          flex
          items-center
          justify-center
          gap-3
          rounded-xl
          bg-red-500
          hover:bg-red-600
          transition
          "

                >

                    <FaTimes />

                    Clear Filters

                </button>

            </div>

        </motion.div>

    );

};

export default AnalyticsFilters;