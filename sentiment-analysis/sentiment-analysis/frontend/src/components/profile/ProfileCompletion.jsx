import { motion } from "framer-motion";
import {
    FaUserCheck,
    FaUserCircle,
    FaEnvelope,
    FaPhoneAlt,
    FaGraduationCap,
    FaMapMarkerAlt,
    FaShieldAlt,
    FaCheckCircle,
    FaTimesCircle,
    FaStar,
    FaTrophy,
} from "react-icons/fa";

const completion = 92;

const checklist = [

    {
        title: "Profile Picture",
        completed: true,
        icon: <FaUserCircle />,
    },

    {
        title: "Personal Information",
        completed: true,
        icon: <FaUserCheck />,
    },

    {
        title: "Email Verification",
        completed: true,
        icon: <FaEnvelope />,
    },

    {
        title: "Phone Verification",
        completed: true,
        icon: <FaPhoneAlt />,
    },

    {
        title: "Academic Information",
        completed: true,
        icon: <FaGraduationCap />,
    },

    {
        title: "Location Added",
        completed: true,
        icon: <FaMapMarkerAlt />,
    },

    {
        title: "Security Enabled",
        completed: true,
        icon: <FaShieldAlt />,
    },

    {
        title: "Social Accounts",
        completed: false,
        icon: <FaStar />,
    },

];

const ProfileCompletion = () => {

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

                    <FaUserCheck className="text-cyan-400 text-3xl"/>

                </div>

                <div>

                    <h2 className="text-3xl font-bold">

                        Profile Completion

                    </h2>

                    <p className="text-gray-400 mt-2">

                        Complete your profile to unlock all IntelSense AI features.

                    </p>

                </div>

            </div>

            {/* Circular Progress */}

            <div className="flex flex-col lg:flex-row gap-10 items-center">

                <div className="relative w-56 h-56">

                    <svg
                        className="w-full h-full -rotate-90"
                        viewBox="0 0 200 200"
                    >

                        <circle
                            cx="100"
                            cy="100"
                            r="85"
                            stroke="#1E293B"
                            strokeWidth="14"
                            fill="none"
                        />

                        <motion.circle

                            cx="100"

                            cy="100"

                            r="85"

                            stroke="#06B6D4"

                            strokeWidth="14"

                            fill="none"

                            strokeLinecap="round"

                            strokeDasharray={534}

                            initial={{
                                strokeDashoffset: 534,
                            }}

                            whileInView={{
                                strokeDashoffset:
                                    534 - (534 * completion) / 100,
                            }}

                            transition={{
                                duration: 1.5,
                            }}

                        />

                    </svg>

                    <div
                        className="
                        absolute
                        inset-0
                        flex
                        flex-col
                        items-center
                        justify-center
                        "
                    >

                        <h2 className="text-5xl font-bold text-cyan-400">

                            {completion}%

                        </h2>

                        <p className="text-gray-400 mt-2">

                            Completed

                        </p>

                    </div>

                </div>

                <div className="flex-1">

                    <div className="space-y-5">

                        {

                            checklist.map((item, index) => (

                                <motion.div

                                    key={index}

                                    whileHover={{
                                        x: 6,
                                    }}

                                    className="
                                    flex
                                    justify-between
                                    items-center
                                    bg-slate-950
                                    border
                                    border-slate-800
                                    rounded-2xl
                                    p-5
                                    "

                                >

                                    <div className="flex items-center gap-4">

                                        <div
                                            className="
                                            w-12
                                            h-12
                                            rounded-xl
                                            bg-cyan-500/10
                                            flex
                                            items-center
                                            justify-center
                                            text-cyan-400
                                            "
                                        >

                                            {item.icon}

                                        </div>

                                        <span className="font-medium">

                                            {item.title}

                                        </span>

                                    </div>

                                    {

                                        item.completed ? (

                                            <FaCheckCircle className="text-2xl text-green-400"/>

                                        ) : (

                                            <FaTimesCircle className="text-2xl text-red-400"/>

                                        )

                                    }

                                </motion.div>

                            ))

                        }

                    </div>

                </div>

            </div>

            {/* Achievement */}

            <motion.div

                whileHover={{
                    scale: 1.01,
                }}

                className="
                mt-10
                bg-gradient-to-r
                from-cyan-600
                via-blue-600
                to-purple-700
                rounded-3xl
                p-8
                "

            >

                <div className="flex items-center gap-5">

                    <FaTrophy className="text-6xl text-yellow-300"/>

                    <div>

                        <h3 className="text-3xl font-bold">

                            Almost Complete!

                        </h3>

                        <p className="mt-3 text-cyan-100 leading-7">

                            Your IntelSense AI profile is 92% complete.

                            Connect your social account to reach 100% and
                            unlock additional AI personalization features,
                            enhanced analytics, and priority support.

                        </p>

                    </div>

                </div>

            </motion.div>

        </motion.div>

    );

};

export default ProfileCompletion;