import { motion } from "framer-motion";
import {
    FaChartLine,
    FaRobot,
    FaBolt,
    FaDatabase,
    FaClock,
    FaServer,
    FaFire,
} from "react-icons/fa";

const statistics = [

    {
        title: "Total AI Predictions",
        value: "18,542",
        progress: 94,
        icon: <FaRobot />,
        color: "bg-cyan-500",
        text: "text-cyan-400",
    },

    {
        title: "API Requests",
        value: "52,184",
        progress: 87,
        icon: <FaServer />,
        color: "bg-green-500",
        text: "text-green-400",
    },

    {
        title: "Storage Used",
        value: "2.4 GB",
        progress: 61,
        icon: <FaDatabase />,
        color: "bg-purple-500",
        text: "text-purple-400",
    },

    {
        title: "Average Response",
        value: "118 ms",
        progress: 78,
        icon: <FaBolt />,
        color: "bg-yellow-500",
        text: "text-yellow-400",
    },

];

const weeklyUsage = [

    {
        day: "Mon",
        value: 70,
    },

    {
        day: "Tue",
        value: 86,
    },

    {
        day: "Wed",
        value: 95,
    },

    {
        day: "Thu",
        value: 82,
    },

    {
        day: "Fri",
        value: 90,
    },

    {
        day: "Sat",
        value: 62,
    },

    {
        day: "Sun",
        value: 74,
    },

];

const UsageStatistics = () => {

    return (

        <motion.div

            initial={{ opacity: 0, y: 20 }}

            whileInView={{ opacity: 1, y: 0 }}

            viewport={{ once: true }}

            className="
            bg-slate-900
            border
            border-slate-800
            rounded-3xl
            p-8
            "

        >

            {/* Header */}

            <div className="flex items-center gap-4 mb-10">

                <div
                    className="
                    w-16
                    h-16
                    rounded-2xl
                    bg-cyan-500/10
                    flex
                    items-center
                    justify-center
                    "
                >

                    <FaChartLine className="text-cyan-400 text-3xl"/>

                </div>

                <div>

                    <h2 className="text-3xl font-bold">

                        Usage Statistics

                    </h2>

                    <p className="text-gray-400 mt-2">

                        AI usage and system performance overview

                    </p>

                </div>

            </div>

            {/* Statistics Cards */}

            <div className="grid lg:grid-cols-2 gap-6">

                {

                    statistics.map((item, index) => (

                        <motion.div

                            key={index}

                            whileHover={{

                                scale: 1.02,

                                y: -5,

                            }}

                            className="
                            bg-slate-950
                            border
                            border-slate-800
                            rounded-2xl
                            p-6
                            "

                        >

                            <div className="flex justify-between items-center">

                                <div>

                                    <p className="text-gray-400">

                                        {item.title}

                                    </p>

                                    <h3 className="text-3xl font-bold mt-3">

                                        {item.value}

                                    </h3>

                                </div>

                                <div className={`text-4xl ${item.text}`}>

                                    {item.icon}

                                </div>

                            </div>

                            <div className="mt-6">

                                <div className="h-3 rounded-full bg-slate-800 overflow-hidden">

                                    <motion.div

                                        initial={{ width: 0 }}

                                        whileInView={{
                                            width: `${item.progress}%`,
                                        }}

                                        transition={{
                                            duration: 1,
                                        }}

                                        className={`h-full ${item.color}`}

                                    />

                                </div>

                            </div>

                        </motion.div>

                    ))

                }

            </div>

            {/* Weekly Usage */}

            <div className="mt-10">

                <h3 className="text-2xl font-semibold mb-8">

                    Weekly AI Activity

                </h3>

                <div className="grid grid-cols-7 gap-4">

                    {

                        weeklyUsage.map((item, index) => (

                            <motion.div

                                key={index}

                                whileHover={{

                                    scale: 1.05,

                                }}

                                className="text-center"

                            >

                                <div

                                    className="
                                    bg-slate-950
                                    border
                                    border-slate-800
                                    rounded-xl
                                    h-52
                                    flex
                                    items-end
                                    justify-center
                                    p-3
                                    "

                                >

                                    <motion.div

                                        initial={{
                                            height: 0,
                                        }}

                                        whileInView={{
                                            height: `${item.value}%`,
                                        }}

                                        transition={{
                                            duration: 1,
                                            delay: index * 0.08,
                                        }}

                                        className="
                                        w-full
                                        rounded-lg
                                        bg-gradient-to-t
                                        from-cyan-500
                                        to-blue-500
                                        "

                                    />

                                </div>

                                <p className="mt-3 text-gray-400">

                                    {item.day}

                                </p>

                            </motion.div>

                        ))

                    }

                </div>

            </div>

            {/* Summary */}

            <div
                className="
                mt-10
                bg-slate-950
                border
                border-slate-800
                rounded-2xl
                p-6
                flex
                items-center
                gap-5
                "
            >

                <FaFire className="text-5xl text-orange-400"/>

                <div>

                    <h3 className="text-xl font-semibold">

                        AI Performance Summary

                    </h3>

                    <p className="text-gray-400 mt-2 leading-7">

                        Your IntelSense AI account processed over
                        <span className="text-cyan-400 font-semibold">
                            {" "}18,542{" "}
                        </span>
                        predictions with an average response time of
                        <span className="text-green-400 font-semibold">
                            {" "}118 ms
                        </span>
                        and maintained a model accuracy of
                        <span className="text-yellow-400 font-semibold">
                            {" "}96.82%.
                        </span>

                    </p>

                </div>

            </div>

        </motion.div>

    );

};

export default UsageStatistics;