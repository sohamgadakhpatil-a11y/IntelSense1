import { motion } from "framer-motion";
import {
    FaRobot,
    FaChartLine,
    FaBrain,
    FaSmile,
    FaMeh,
    FaFrown,
    FaClock,
    FaFire,
} from "react-icons/fa";

const statistics = [

    {
        title: "Total Predictions",
        value: "18,542",
        icon: <FaRobot />,
        color: "cyan",
        progress: 95,
    },

    {
        title: "This Month",
        value: "2,846",
        icon: <FaChartLine />,
        color: "green",
        progress: 82,
    },

    {
        title: "AI Accuracy",
        value: "96.82%",
        icon: <FaBrain />,
        color: "purple",
        progress: 97,
    },

    {
        title: "Daily Average",
        value: "148",
        icon: <FaClock />,
        color: "yellow",
        progress: 74,
    },

];

const sentimentStats = [

    {
        title: "Positive",
        value: "10,842",
        percentage: "58%",
        icon: <FaSmile />,
        color: "green",
    },

    {
        title: "Neutral",
        value: "4,281",
        percentage: "23%",
        icon: <FaMeh />,
        color: "yellow",
    },

    {
        title: "Negative",
        value: "3,419",
        percentage: "19%",
        icon: <FaFrown />,
        color: "red",
    },

];

const colors = {

    cyan: {
        text: "text-cyan-400",
        bg: "bg-cyan-500",
    },

    green: {
        text: "text-green-400",
        bg: "bg-green-500",
    },

    purple: {
        text: "text-purple-400",
        bg: "bg-purple-500",
    },

    yellow: {
        text: "text-yellow-400",
        bg: "bg-yellow-500",
    },

    red: {
        text: "text-red-400",
        bg: "bg-red-500",
    },

};

const UserStatistics = () => {

    return (

        <div className="space-y-8">

            {/* Statistics */}

            <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-6">

                {

                    statistics.map((item, index) => {

                        const style = colors[item.color];

                        return (

                            <motion.div

                                key={index}

                                whileHover={{
                                    y: -6,
                                    scale: 1.03,
                                }}

                                className="
                                bg-slate-900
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

                                        <h2 className="text-3xl font-bold mt-3">

                                            {item.value}

                                        </h2>

                                    </div>

                                    <div className={`text-4xl ${style.text}`}>

                                        {item.icon}

                                    </div>

                                </div>

                                <div className="mt-6">

                                    <div className="h-2 rounded-full bg-slate-800 overflow-hidden">

                                        <motion.div

                                            initial={{
                                                width: 0,
                                            }}

                                            whileInView={{
                                                width: `${item.progress}%`,
                                            }}

                                            transition={{
                                                duration: 1,
                                            }}

                                            className={`h-full ${style.bg}`}

                                        />

                                    </div>

                                </div>

                            </motion.div>

                        );

                    })

                }

            </div>

            {/* Sentiment Breakdown */}

            <div
                className="
                bg-slate-900
                border
                border-slate-800
                rounded-2xl
                p-8
                "
            >

                <div className="flex items-center gap-3 mb-8">

                    <FaFire className="text-cyan-400 text-2xl"/>

                    <div>

                        <h2 className="text-2xl font-bold">

                            Sentiment Distribution

                        </h2>

                        <p className="text-gray-400">

                            Analysis of all user predictions

                        </p>

                    </div>

                </div>

                <div className="grid md:grid-cols-3 gap-6">

                    {

                        sentimentStats.map((item, index) => {

                            const style = colors[item.color];

                            return (

                                <motion.div

                                    key={index}

                                    whileHover={{
                                        y: -5,
                                        scale: 1.03,
                                    }}

                                    className="
                                    bg-slate-950
                                    rounded-2xl
                                    border
                                    border-slate-800
                                    p-6
                                    text-center
                                    "

                                >

                                    <div className={`text-5xl ${style.text}`}>

                                        {item.icon}

                                    </div>

                                    <h3 className="mt-5 text-xl font-semibold">

                                        {item.title}

                                    </h3>

                                    <p className="text-4xl font-bold mt-3">

                                        {item.value}

                                    </p>

                                    <span
                                        className={`
                                        inline-block
                                        mt-4
                                        px-4
                                        py-2
                                        rounded-full
                                        ${style.text}
                                        bg-white/5
                                        `}
                                    >

                                        {item.percentage}

                                    </span>

                                </motion.div>

                            );

                        })

                    }

                </div>

            </div>

        </div>

    );

};

export default UserStatistics;