import { motion } from "framer-motion";
import {
    FaHistory,
    FaRobot,
    FaSignInAlt,
    FaDownload,
    FaUserEdit,
    FaShieldAlt,
    FaCheckCircle,
    FaClock,
} from "react-icons/fa";

const activities = [

    {
        id: 1,
        title: "AI Sentiment Prediction Completed",
        description: "Analyzed Amazon product review using RoBERTa model.",
        time: "2 minutes ago",
        icon: <FaRobot />,
        color: "text-cyan-400",
        bg: "bg-cyan-500/10",
    },

    {
        id: 2,
        title: "Profile Updated",
        description: "Personal information was successfully updated.",
        time: "1 hour ago",
        icon: <FaUserEdit />,
        color: "text-green-400",
        bg: "bg-green-500/10",
    },

    {
        id: 3,
        title: "Security Verification",
        description: "Two-factor authentication verified successfully.",
        time: "Yesterday",
        icon: <FaShieldAlt />,
        color: "text-purple-400",
        bg: "bg-purple-500/10",
    },

    {
        id: 4,
        title: "Model Report Downloaded",
        description: "Performance analytics report exported as PDF.",
        time: "2 days ago",
        icon: <FaDownload />,
        color: "text-yellow-400",
        bg: "bg-yellow-500/10",
    },

    {
        id: 5,
        title: "Successful Login",
        description: "Logged in from Chrome on Windows.",
        time: "3 days ago",
        icon: <FaSignInAlt />,
        color: "text-blue-400",
        bg: "bg-blue-500/10",
    },

];

const ActivityHistory = () => {

    return (

        <motion.div

            initial={{
                opacity: 0,
                y: 20,
            }}

            whileInView={{
                opacity: 1,
                y: 0,
            }}

            viewport={{
                once: true,
            }}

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
                    w-14
                    h-14
                    rounded-2xl
                    bg-cyan-500/10
                    flex
                    items-center
                    justify-center
                    "
                >

                    <FaHistory className="text-cyan-400 text-2xl"/>

                </div>

                <div>

                    <h2 className="text-2xl font-bold">

                        Activity History

                    </h2>

                    <p className="text-gray-400 mt-1">

                        Recent account activities and AI usage

                    </p>

                </div>

            </div>

            {/* Timeline */}

            <div className="relative border-l-2 border-slate-700 ml-6">

                {

                    activities.map((activity) => (

                        <motion.div

                            key={activity.id}

                            whileHover={{
                                x: 8,
                            }}

                            className="relative mb-10 ml-8"

                        >

                            <div
                                className={`
                                absolute
                                -left-[52px]
                                top-1
                                w-10
                                h-10
                                rounded-full
                                ${activity.bg}
                                flex
                                items-center
                                justify-center
                                `}
                            >

                                <span className={activity.color}>

                                    {activity.icon}

                                </span>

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

                                <div className="flex justify-between items-start gap-4">

                                    <div>

                                        <h3 className="text-lg font-semibold">

                                            {activity.title}

                                        </h3>

                                        <p className="text-gray-400 mt-2 leading-7">

                                            {activity.description}

                                        </p>

                                    </div>

                                    <div
                                        className="
                                        flex
                                        items-center
                                        gap-2
                                        text-sm
                                        text-gray-400
                                        whitespace-nowrap
                                        "
                                    >

                                        <FaClock />

                                        {activity.time}

                                    </div>

                                </div>

                            </div>

                        </motion.div>

                    ))

                }

            </div>

            {/* Footer */}

            <div
                className="
                mt-8
                bg-slate-950
                border
                border-slate-800
                rounded-2xl
                p-6
                flex
                justify-between
                items-center
                flex-wrap
                gap-4
                "
            >

                <div className="flex items-center gap-3">

                    <FaCheckCircle className="text-green-400 text-xl"/>

                    <span className="text-gray-300">

                        All recent activities have been synchronized successfully.

                    </span>

                </div>

                <button
                    className="
                    px-5
                    py-2
                    rounded-xl
                    bg-cyan-500
                    hover:bg-cyan-600
                    transition
                    "
                >

                    View All History

                </button>

            </div>

        </motion.div>

    );

};

export default ActivityHistory;