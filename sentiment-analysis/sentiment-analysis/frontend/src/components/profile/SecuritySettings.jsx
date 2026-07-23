import { motion } from "framer-motion";
import {
    FaShieldAlt,
    FaLock,
    FaKey,
    FaMobileAlt,
    FaBell,
    FaLaptop,
    FaCheckCircle,
    FaArrowRight,
} from "react-icons/fa";

const securityOptions = [

    {
        title: "Change Password",
        description: "Update your account password regularly for better security.",
        icon: <FaLock />,
        color: "text-cyan-400",
    },

    {
        title: "Two-Factor Authentication",
        description: "Enable 2FA to add an extra layer of account protection.",
        icon: <FaMobileAlt />,
        color: "text-green-400",
    },

    {
        title: "Recovery Keys",
        description: "Generate recovery codes for emergency account access.",
        icon: <FaKey />,
        color: "text-yellow-400",
    },

    {
        title: "Login Notifications",
        description: "Receive email alerts whenever a new login is detected.",
        icon: <FaBell />,
        color: "text-purple-400",
    },

];

const activeSessions = [

    {
        device: "Windows 11 • Chrome",
        location: "Pune, Maharashtra",
        status: "Current Session",
    },

    {
        device: "Android • Chrome",
        location: "Pune, Maharashtra",
        status: "Last Active 3 Hours Ago",
    },

];

const SecuritySettings = () => {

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

                    <FaShieldAlt className="text-cyan-400 text-3xl"/>

                </div>

                <div>

                    <h2 className="text-3xl font-bold">

                        Security Settings

                    </h2>

                    <p className="text-gray-400 mt-2">

                        Protect your IntelSense AI account

                    </p>

                </div>

            </div>

            {/* Security Options */}

            <div className="grid lg:grid-cols-2 gap-6">

                {

                    securityOptions.map((item, index) => (

                        <motion.div

                            key={index}

                            whileHover={{

                                scale: 1.02,

                                y: -4,

                            }}

                            className="
                            bg-slate-950
                            border
                            border-slate-800
                            rounded-2xl
                            p-6
                            "

                        >

                            <div className="flex justify-between items-start">

                                <div className="flex gap-4">

                                    <div className={`text-3xl ${item.color}`}>

                                        {item.icon}

                                    </div>

                                    <div>

                                        <h3 className="text-xl font-semibold">

                                            {item.title}

                                        </h3>

                                        <p className="text-gray-400 mt-2 leading-7">

                                            {item.description}

                                        </p>

                                    </div>

                                </div>

                                <button>

                                    <FaArrowRight className="text-cyan-400"/>

                                </button>

                            </div>

                        </motion.div>

                    ))

                }

            </div>

            {/* Active Sessions */}

            <div className="mt-10">

                <h3 className="text-2xl font-bold mb-6">

                    Active Sessions

                </h3>

                <div className="space-y-5">

                    {

                        activeSessions.map((session, index) => (

                            <motion.div

                                key={index}

                                whileHover={{

                                    x: 5,

                                }}

                                className="
                                bg-slate-950
                                border
                                border-slate-800
                                rounded-2xl
                                p-5
                                "

                            >

                                <div className="flex justify-between items-center flex-wrap gap-4">

                                    <div className="flex items-center gap-4">

                                        <div
                                            className="
                                            w-14
                                            h-14
                                            rounded-xl
                                            bg-cyan-500/10
                                            flex
                                            items-center
                                            justify-center
                                            "
                                        >

                                            <FaLaptop className="text-cyan-400 text-xl"/>

                                        </div>

                                        <div>

                                            <h4 className="font-semibold">

                                                {session.device}

                                            </h4>

                                            <p className="text-gray-400 mt-1">

                                                {session.location}

                                            </p>

                                        </div>

                                    </div>

                                    <span
                                        className="
                                        px-4
                                        py-2
                                        rounded-full
                                        bg-green-500/10
                                        text-green-400
                                        text-sm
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

                <div className="flex items-center gap-4">

                    <FaShieldAlt className="text-cyan-400 text-3xl"/>

                    <div>

                        <h3 className="text-xl font-semibold">

                            Security Status

                        </h3>

                        <p className="text-gray-300 mt-2">

                            Your account is protected with secure authentication.
                            No suspicious login activity has been detected.

                        </p>

                    </div>

                </div>

            </div>

        </motion.div>

    );

};

export default SecuritySettings;