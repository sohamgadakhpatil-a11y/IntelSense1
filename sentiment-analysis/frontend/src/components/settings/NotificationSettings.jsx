import { motion } from "framer-motion";
import {
    FaBell,
    FaEnvelope,
    FaMobileAlt,
    FaRobot,
    FaChartBar,
    FaShieldAlt,
    FaVolumeUp,
    FaSave,
} from "react-icons/fa";

const notifications = [

    {
        title: "Email Notifications",
        description: "Receive important updates via email.",
        icon: <FaEnvelope />,
        enabled: true,
    },

    {
        title: "Push Notifications",
        description: "Browser notifications for real-time alerts.",
        icon: <FaMobileAlt />,
        enabled: true,
    },

    {
        title: "AI Analysis Completed",
        description: "Notify when AI finishes sentiment prediction.",
        icon: <FaRobot />,
        enabled: true,
    },

    {
        title: "Weekly Analytics Report",
        description: "Receive weekly AI performance summary.",
        icon: <FaChartBar />,
        enabled: false,
    },

    {
        title: "Security Alerts",
        description: "Alert on suspicious login attempts.",
        icon: <FaShieldAlt />,
        enabled: true,
    },

    {
        title: "Sound Notifications",
        description: "Play notification sounds inside the application.",
        icon: <FaVolumeUp />,
        enabled: false,
    },

];

const NotificationSettings = () => {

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

            <div className="mb-10">

                <h2 className="text-2xl font-bold flex items-center gap-3">

                    <FaBell className="text-cyan-400"/>

                    Notification Settings

                </h2>

                <p className="text-gray-400 mt-2">

                    Control how IntelSense AI sends notifications.

                </p>

            </div>

            {/* Notification Cards */}

            <div className="space-y-5">

                {

                    notifications.map((item, index) => (

                        <motion.div

                            key={index}

                            whileHover={{
                                scale: 1.01,
                            }}

                            className="
                            bg-slate-950
                            border
                            border-slate-800
                            rounded-2xl
                            p-6
                            "

                        >

                            <div className="flex justify-between items-center gap-6">

                                <div className="flex items-center gap-5">

                                    <div
                                        className="
                                        w-14
                                        h-14
                                        rounded-xl
                                        bg-cyan-500/10
                                        flex
                                        items-center
                                        justify-center
                                        text-cyan-400
                                        text-xl
                                        "
                                    >

                                        {item.icon}

                                    </div>

                                    <div>

                                        <h3 className="font-semibold text-lg">

                                            {item.title}

                                        </h3>

                                        <p className="text-gray-400 mt-1">

                                            {item.description}

                                        </p>

                                    </div>

                                </div>

                                {/* Toggle */}

                                <label className="relative inline-flex cursor-pointer">

                                    <input

                                        type="checkbox"

                                        defaultChecked={item.enabled}

                                        className="sr-only peer"

                                    />

                                    <div
                                        className="
                                        w-14
                                        h-8
                                        bg-slate-700
                                        rounded-full
                                        peer
                                        peer-checked:bg-cyan-500
                                        transition
                                        after:absolute
                                        after:top-1
                                        after:left-1
                                        after:bg-white
                                        after:w-6
                                        after:h-6
                                        after:rounded-full
                                        after:transition-all
                                        peer-checked:after:translate-x-6
                                        "
                                    />

                                </label>

                            </div>

                        </motion.div>

                    ))

                }

            </div>

            {/* Footer */}

            <div
                className="
                mt-10
                bg-cyan-500/10
                border
                border-cyan-500/30
                rounded-2xl
                p-6
                "
            >

                <h3 className="text-xl font-semibold text-cyan-400">

                    Notification Summary

                </h3>

                <p className="mt-3 text-gray-300 leading-7">

                    Stay informed about AI predictions, security updates,
                    analytics reports, and account activity. You can
                    customize each notification type individually to
                    match your workflow.

                </p>

            </div>

            {/* Save */}

            <div className="mt-10 flex justify-end">

                <motion.button

                    whileHover={{
                        scale: 1.05,
                    }}

                    whileTap={{
                        scale: 0.95,
                    }}

                    className="
                    flex
                    items-center
                    gap-3
                    px-7
                    py-3
                    rounded-xl
                    bg-cyan-500
                    hover:bg-cyan-600
                    transition
                    "

                >

                    <FaSave />

                    Save Notification Settings

                </motion.button>

            </div>

        </motion.div>

    );

};

export default NotificationSettings;