import { motion } from "framer-motion";
import {
    FaUserCircle,
    FaPen,
    FaShieldAlt,
    FaCheckCircle,
} from "react-icons/fa";

const ProfileHeader = () => {

    return (

        <motion.div

            initial={{ opacity: 0, y: -20 }}

            animate={{ opacity: 1, y: 0 }}

            className="
            bg-gradient-to-r
            from-cyan-600
            via-blue-600
            to-purple-700
            rounded-3xl
            overflow-hidden
            shadow-2xl
            "

        >

            <div className="p-10">

                <div className="flex flex-col lg:flex-row items-center justify-between gap-8">

                    <div className="flex items-center gap-6">

                        <div className="relative">

                            <FaUserCircle className="text-8xl text-white" />

                            <span
                                className="
                                absolute
                                bottom-1
                                right-1
                                w-5
                                h-5
                                rounded-full
                                bg-green-400
                                border-4
                                border-white
                                "
                            />

                        </div>

                        <div>

                            <h1 className="text-4xl font-bold text-white">

                                Tanish Gadakh

                            </h1>

                            <p className="text-cyan-100 mt-2">

                                AI & Machine Learning Student

                            </p>

                            <div className="flex flex-wrap gap-3 mt-5">

                                <span
                                    className="
                                    px-4
                                    py-2
                                    rounded-full
                                    bg-white/20
                                    backdrop-blur
                                    flex
                                    items-center
                                    gap-2
                                    "
                                >

                                    <FaShieldAlt />

                                    Verified Account

                                </span>

                                <span
                                    className="
                                    px-4
                                    py-2
                                    rounded-full
                                    bg-green-500/30
                                    flex
                                    items-center
                                    gap-2
                                    "
                                >

                                    <FaCheckCircle />

                                    Premium User

                                </span>

                            </div>

                        </div>

                    </div>

                    <button
                        className="
                        px-6
                        py-3
                        rounded-xl
                        bg-white
                        text-slate-900
                        hover:scale-105
                        transition
                        flex
                        items-center
                        gap-2
                        font-semibold
                        "
                    >

                        <FaPen />

                        Edit Profile

                    </button>

                </div>

            </div>

        </motion.div>

    );

};

export default ProfileHeader;