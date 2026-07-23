import { motion } from "framer-motion";
import {
    FaUserShield,
    FaEye,
    FaDatabase,
    FaDownload,
    FaTrashAlt,
    FaCookieBite,
    FaSave,
} from "react-icons/fa";

const privacyOptions = [

    {
        title: "Public Profile",
        description: "Allow other users to view your public profile.",
        icon: <FaEye />,
        enabled: false,
    },

    {
        title: "AI Training Data",
        description: "Allow anonymous data to improve AI models.",
        icon: <FaDatabase />,
        enabled: true,
    },

    {
        title: "Personalized Recommendations",
        description: "Use your activity for better AI suggestions.",
        icon: <FaUserShield />,
        enabled: true,
    },

    {
        title: "Cookie Preferences",
        description: "Allow analytics and personalization cookies.",
        icon: <FaCookieBite />,
        enabled: true,
    },

];

const PrivacySettings = () => {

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

                    <FaUserShield className="text-cyan-400"/>

                    Privacy Settings

                </h2>

                <p className="text-gray-400 mt-2">

                    Control your privacy and personal data preferences.

                </p>

            </div>

            {/* Privacy Options */}

            <div className="space-y-5">

                {

                    privacyOptions.map((item, index) => (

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

                                        <h3 className="font-semibold text-lg">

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

            {/* Data Management */}

            <div className="mt-10 grid md:grid-cols-2 gap-6">

                <motion.div

                    whileHover={{ y: -4 }}

                    className="
                    bg-slate-950
                    border
                    border-slate-800
                    rounded-2xl
                    p-6
                    "

                >

                    <div className="flex items-center gap-4">

                        <FaDownload className="text-3xl text-green-400"/>

                        <div>

                            <h3 className="text-xl font-semibold">

                                Download My Data

                            </h3>

                            <p className="text-gray-400 mt-2">

                                Export your profile, AI history,
                                predictions and account information.

                            </p>

                        </div>

                    </div>

                    <button

                        className="
                        mt-6
                        px-5
                        py-3
                        rounded-xl
                        bg-green-500
                        hover:bg-green-600
                        transition
                        "

                    >

                        Export Data

                    </button>

                </motion.div>

                <motion.div

                    whileHover={{ y: -4 }}

                    className="
                    bg-slate-950
                    border
                    border-red-500/30
                    rounded-2xl
                    p-6
                    "

                >

                    <div className="flex items-center gap-4">

                        <FaTrashAlt className="text-3xl text-red-400"/>

                        <div>

                            <h3 className="text-xl font-semibold">

                                Delete Stored Data

                            </h3>

                            <p className="text-gray-400 mt-2">

                                Remove saved AI predictions,
                                reports and analytics history.

                            </p>

                        </div>

                    </div>

                    <button

                        className="
                        mt-6
                        px-5
                        py-3
                        rounded-xl
                        bg-red-500
                        hover:bg-red-600
                        transition
                        "

                    >

                        Delete Data

                    </button>

                </motion.div>

            </div>

            {/* Summary */}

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

                    Privacy Summary

                </h3>

                <p className="mt-3 text-gray-300 leading-7">

                    IntelSense AI respects your privacy. Your personal
                    information, AI predictions, and analytics remain secure.
                    You have complete control over data sharing,
                    personalization, downloads, and stored information.

                </p>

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

                    Save Privacy Settings

                </motion.button>

            </div>

        </motion.div>

    );

};

export default PrivacySettings;