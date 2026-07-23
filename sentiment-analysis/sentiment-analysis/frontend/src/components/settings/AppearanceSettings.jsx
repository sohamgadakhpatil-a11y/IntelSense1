import { motion } from "framer-motion";
import {
    FaPalette,
    FaMoon,
    FaSun,
    FaDesktop,
    FaFont,
    FaColumns,
    FaSave,
} from "react-icons/fa";

const themes = [

    {
        name: "Dark",
        icon: <FaMoon />,
        active: true,
    },

    {
        name: "Light",
        icon: <FaSun />,
        active: false,
    },

    {
        name: "System",
        icon: <FaDesktop />,
        active: false,
    },

];

const colors = [

    "#06B6D4",

    "#3B82F6",

    "#8B5CF6",

    "#10B981",

    "#F59E0B",

    "#EF4444",

];

const AppearanceSettings = () => {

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

            <div className="mb-8">

                <h2 className="text-2xl font-bold flex items-center gap-3">

                    <FaPalette className="text-cyan-400"/>

                    Appearance Settings

                </h2>

                <p className="text-gray-400 mt-2">

                    Customize the look and feel of IntelSense AI.

                </p>

            </div>

            {/* Theme Selection */}

            <div>

                <h3 className="text-xl font-semibold mb-5">

                    Theme

                </h3>

                <div className="grid md:grid-cols-3 gap-5">

                    {

                        themes.map((theme, index) => (

                            <motion.div

                                key={index}

                                whileHover={{

                                    y: -5,

                                    scale: 1.02,

                                }}

                                className={`
                                border
                                rounded-2xl
                                p-6
                                cursor-pointer
                                transition
                                ${
                                    theme.active

                                        ? "border-cyan-500 bg-cyan-500/10"

                                        : "border-slate-700 bg-slate-950"
                                }
                                `}

                            >

                                <div className="text-4xl text-cyan-400 mb-4">

                                    {theme.icon}

                                </div>

                                <h4 className="text-lg font-semibold">

                                    {theme.name}

                                </h4>

                            </motion.div>

                        ))

                    }

                </div>

            </div>

            {/* Accent Colors */}

            <div className="mt-10">

                <h3 className="text-xl font-semibold mb-5">

                    Accent Color

                </h3>

                <div className="flex flex-wrap gap-5">

                    {

                        colors.map((color, index) => (

                            <motion.div

                                key={index}

                                whileHover={{

                                    scale: 1.15,

                                }}

                                className="
                                w-14
                                h-14
                                rounded-full
                                cursor-pointer
                                border-4
                                border-white/20
                                "

                                style={{

                                    background: color,

                                }}

                            />

                        ))

                    }

                </div>

            </div>

            {/* Font Size */}

            <div className="mt-10">

                <label className="flex items-center gap-3 mb-4">

                    <FaFont className="text-cyan-400"/>

                    Font Size

                </label>

                <input

                    type="range"

                    min="12"

                    max="22"

                    defaultValue="16"

                    className="w-full accent-cyan-500"

                />

                <div className="flex justify-between text-sm text-gray-400 mt-2">

                    <span>Small</span>

                    <span>Medium</span>

                    <span>Large</span>

                </div>

            </div>

            {/* Layout */}

            <div className="mt-10">

                <label className="flex items-center gap-3 mb-4">

                    <FaColumns className="text-cyan-400"/>

                    Dashboard Layout

                </label>

                <select

                    className="
                    w-full
                    bg-slate-950
                    border
                    border-slate-700
                    rounded-xl
                    px-5
                    py-3
                    outline-none
                    focus:border-cyan-500
                    "

                >

                    <option>Comfortable</option>

                    <option>Compact</option>

                    <option>Spacious</option>

                </select>

            </div>

            {/* Live Preview */}

            <div className="mt-10">

                <h3 className="text-xl font-semibold mb-5">

                    Live Preview

                </h3>

                <div
                    className="
                    bg-slate-950
                    border
                    border-slate-700
                    rounded-2xl
                    p-6
                    "
                >

                    <div className="flex justify-between items-center">

                        <h4 className="font-semibold">

                            IntelSense AI Dashboard

                        </h4>

                        <span
                            className="
                            bg-cyan-500
                            px-3
                            py-1
                            rounded-full
                            text-sm
                            "
                        >

                            AI Active

                        </span>

                    </div>

                    <div className="grid grid-cols-3 gap-4 mt-6">

                        <div className="bg-slate-800 rounded-xl h-24"/>

                        <div className="bg-slate-800 rounded-xl h-24"/>

                        <div className="bg-slate-800 rounded-xl h-24"/>

                    </div>

                </div>

            </div>

            {/* Save Button */}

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

                    Save Appearance

                </motion.button>

            </div>

        </motion.div>

    );

};

export default AppearanceSettings;