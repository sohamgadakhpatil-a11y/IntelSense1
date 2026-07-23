import { motion } from "framer-motion";
import {
    FaLanguage,
    FaGlobe,
    FaRobot,
    FaMicrophone,
    FaTranslate,
    FaSave,
} from "react-icons/fa";

const LanguageSettings = () => {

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

                    <FaLanguage className="text-cyan-400"/>

                    Language & Localization

                </h2>

                <p className="text-gray-400 mt-2">

                    Configure languages used throughout IntelSense AI.

                </p>

            </div>

            {/* Application Language */}

            <div className="space-y-8">

                <div>

                    <label className="font-semibold flex items-center gap-3 mb-3">

                        <FaGlobe className="text-cyan-400"/>

                        Application Language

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

                        <option>English (US)</option>

                        <option>English (UK)</option>

                        <option>Hindi</option>

                        <option>Marathi</option>

                        <option>French</option>

                        <option>German</option>

                        <option>Spanish</option>

                    </select>

                </div>

                {/* AI Response Language */}

                <div>

                    <label className="font-semibold flex items-center gap-3 mb-3">

                        <FaRobot className="text-cyan-400"/>

                        AI Response Language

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

                        <option>English</option>

                        <option>Hindi</option>

                        <option>Marathi</option>

                        <option>Auto Detect</option>

                    </select>

                </div>

                {/* Voice Recognition */}

                <div>

                    <label className="font-semibold flex items-center gap-3 mb-3">

                        <FaMicrophone className="text-cyan-400"/>

                        Voice Recognition Language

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

                        <option>English (India)</option>

                        <option>Hindi (India)</option>

                        <option>Marathi (India)</option>

                        <option>Auto Detect</option>

                    </select>

                </div>

                {/* Translation */}

                <div>

                    <label className="font-semibold flex items-center gap-3 mb-3">

                        <FaTranslate className="text-cyan-400"/>

                        Translation Preference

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

                        <option>Never Translate</option>

                        <option>Translate Automatically</option>

                        <option>Ask Before Translating</option>

                    </select>

                </div>

            </div>

            {/* Regional Settings */}

            <div className="mt-10">

                <h3 className="text-xl font-semibold mb-5">

                    Regional Format

                </h3>

                <div className="grid md:grid-cols-2 gap-6">

                    <div>

                        <label className="block mb-2">

                            Date Format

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
                            "

                        >

                            <option>DD/MM/YYYY</option>

                            <option>MM/DD/YYYY</option>

                            <option>YYYY-MM-DD</option>

                        </select>

                    </div>

                    <div>

                        <label className="block mb-2">

                            Number Format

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
                            "

                        >

                            <option>1,23,456.78 (India)</option>

                            <option>123,456.78 (US)</option>

                            <option>123 456,78 (EU)</option>

                        </select>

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

                    Save Language Settings

                </motion.button>

            </div>

        </motion.div>

    );

};

export default LanguageSettings;