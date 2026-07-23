import { motion } from "framer-motion";
import {
    FaShieldAlt,
    FaLock,
    FaKey,
    FaMobileAlt,
    FaLaptop,
    FaBell,
    FaClock,
    FaCheckCircle,
    FaSave,
} from "react-icons/fa";

const securityOptions = [

    {
        title: "Two-Factor Authentication",
        description: "Add an extra layer of security using OTP authentication.",
        icon: <FaMobileAlt />,
        enabled: true,
    },

    {
        title: "Login Alerts",
        description: "Receive notifications whenever a new device logs in.",
        icon: <FaBell />,
        enabled: true,
    },

    {
        title: "Remember Trusted Devices",
        description: "Skip verification on trusted devices.",
        icon: <FaLaptop />,
        enabled: true,
    },

    {
        title: "Automatic Session Timeout",
        description: "Automatically log out after inactivity.",
        icon: <FaClock />,
        enabled: false,
    },

];

const activeSessions = [

    {
        device: "Windows 11 • Chrome",
        location: "Pune, India",
        status: "Current Session",
    },

    {
        device: "Android • Chrome",
        location: "Mumbai, India",
        status: "Last Active • 2 Hours Ago",
    },

];

const SecurityPreferences = () => {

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

                    <FaShieldAlt className="text-cyan-400"/>

                    Security Preferences

                </h2>

                <p className="text-gray-400 mt-2">

                    Protect your IntelSense AI account with advanced security.

                </p>

            </div>

            {/* Change Password */}

            <div
                className="
                bg-slate-950
                border
                border-slate-800
                rounded-2xl
                p-6
                mb-8
                "
            >

                <div className="flex justify-between items-center flex-wrap gap-4">

                    <div className="flex items-center gap-4">

                        <FaLock className="text-3xl text-cyan-400"/>

                        <div>

                            <h3 className="text-xl font-semibold">

                                Password

                            </h3>

                            <p className="text-gray-400 mt-2">

                                Change your account password regularly.

                            </p>

                        </div>

                    </div>

                    <button

                        className="
                        px-5
                        py-3
                        rounded-xl
                        bg-cyan-500
                        hover:bg-cyan-600
                        transition
                        flex
                        items-center
                        gap-2
                        "

                    >

                        <FaKey />

                        Change Password

                    </button>

                </div>

            </div>

            {/* Security Options */}

            <div className="space-y-5">

                {

                    securityOptions.map((item, index) => (

                        <motion.div

                            key={index}

                            whileHover={{ scale: 1.01 }}

                            className="
                            bg-slate-950
                            border
                            border-slate-800
                            rounded-2xl
                            p-6
                            "

                        >

                            <div className="flex justify-between items-center">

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

                                        <h3 className="text-lg font-semibold">

                                            {item.title}

                                        </h3>

                                        <p className="text-gray-400 mt-1">

                                            {item.description}

                                        </p>

                                    </div>

                                </div>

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

            {/* Active Sessions */}

            <div className="mt-10">

                <h3 className="text-xl font-semibold mb-5">

                    Active Sessions

                </h3>

                <div className="space-y-4">

                    {

                        activeSessions.map((session, index) => (

                            <motion.div

                                key={index}

                                whileHover={{ x: 5 }}

                                className="
                                bg-slate-950
                                border
                                border-slate-800
                                rounded-2xl
                                p-5
                                "

                            >

                                <div className="flex justify-between items-center flex-wrap gap-4">

                                    <div>

                                        <h4 className="font-semibold">

                                            {session.device}

                                        </h4>

                                        <p className="text-gray-400 mt-2">

                                            {session.location}

                                        </p>

                                    </div>

                                    <span
                                        className="
                                        px-4
                                        py-2
                                        rounded-full
                                        bg-green-500/10
                                        text-green-400
                                        flex
                                        items-center
                                        gap-2
                                        "
                                    >

                                        <FaCheckCircle />

                                        {session.status}

                                    </span>

                                </div>

                            </motion.div>

                        ))

                    }

                </div>

            </div>

            {/* Save */}

            <div className="mt-10 flex justify-end">

                <motion.button

                    whileHover={{ scale: 1.05 }}

                    whileTap={{ scale: 0.95 }}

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

                    Save Security Settings

                </motion.button>

            </div>

        </motion.div>

    );

};

export default SecurityPreferences;