import { motion } from "framer-motion";
import {
    FaCog,
    FaRobot,
    FaSlidersH,
} from "react-icons/fa";

const SettingsHeader = () => {

    return (

        <motion.div

            initial={{
                opacity: 0,
                y: -20,
            }}

            animate={{
                opacity: 1,
                y: 0,
            }}

            className="
            flex
            justify-between
            items-center
            flex-wrap
            gap-6
            "

        >

            <div>

                <div className="flex items-center gap-4">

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

                        <FaCog className="text-cyan-400 text-3xl"/>

                    </div>

                    <div>

                        <h1 className="text-4xl font-bold">

                            Settings

                        </h1>

                        <p className="text-gray-400 mt-2">

                            Configure your IntelSense AI experience.

                        </p>

                    </div>

                </div>

            </div>

            <motion.div

                whileHover={{
                    scale: 1.05,
                }}

                className="
                bg-slate-900
                border
                border-slate-800
                rounded-2xl
                px-6
                py-5
                flex
                items-center
                gap-4
                "

            >

                <div
                    className="
                    w-12
                    h-12
                    rounded-xl
                    bg-cyan-500/10
                    flex
                    items-center
                    justify-center
                    "
                >

                    <FaRobot className="text-cyan-400 text-xl"/>

                </div>

                <div>

                    <h3 className="font-semibold">

                        IntelSense AI

                    </h3>

                    <p className="text-sm text-gray-400">

                        Version 1.0.0

                    </p>

                </div>

                <FaSlidersH className="text-cyan-400 text-xl"/>

            </motion.div>

        </motion.div>

    );

};

export default SettingsHeader;