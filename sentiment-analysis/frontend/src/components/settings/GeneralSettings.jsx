import { motion } from "framer-motion";
import {
    FaGlobe,
    FaClock,
    FaCalendarAlt,
    FaDesktop,
    FaLanguage,
    FaSave,
} from "react-icons/fa";

const GeneralSettings = () => {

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

                <h2 className="text-2xl font-bold">

                    General Settings

                </h2>

                <p className="text-gray-400 mt-2">

                    Configure your application preferences.

                </p>

            </div>

            <div className="grid lg:grid-cols-2 gap-8">

                {/* Language */}

                <div>

                    <label className="flex items-center gap-3 mb-3">

                        <FaLanguage className="text-cyan-400"/>

                        Language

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

                    </select>

                </div>

                {/* Timezone */}

                <div>

                    <label className="flex items-center gap-3 mb-3">

                        <FaClock className="text-cyan-400"/>

                        Time Zone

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

                        <option>(UTC +05:30) India Standard Time</option>

                        <option>UTC</option>

                        <option>GMT</option>

                        <option>EST</option>

                    </select>

                </div>

                {/* Date Format */}

                <div>

                    <label className="flex items-center gap-3 mb-3">

                        <FaCalendarAlt className="text-cyan-400"/>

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
                        outline-none
                        focus:border-cyan-500
                        "

                    >

                        <option>DD/MM/YYYY</option>

                        <option>MM/DD/YYYY</option>

                        <option>YYYY/MM/DD</option>

                    </select>

                </div>

                {/* Region */}

                <div>

                    <label className="flex items-center gap-3 mb-3">

                        <FaGlobe className="text-cyan-400"/>

                        Region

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

                        <option>India</option>

                        <option>United States</option>

                        <option>United Kingdom</option>

                        <option>Canada</option>

                    </select>

                </div>

            </div>

            {/* Startup */}

            <div className="mt-10">

                <h3 className="text-xl font-semibold mb-6">

                    Startup Preferences

                </h3>

                <div className="space-y-5">

                    <div className="flex justify-between items-center bg-slate-950 rounded-xl p-5 border border-slate-800">

                        <div>

                            <h4 className="font-semibold">

                                Open Dashboard on Login

                            </h4>

                            <p className="text-gray-400 text-sm mt-1">

                                Automatically navigate to Dashboard after login.

                            </p>

                        </div>

                        <input

                            type="checkbox"

                            defaultChecked

                            className="w-5 h-5 accent-cyan-500"

                        />

                    </div>

                    <div className="flex justify-between items-center bg-slate-950 rounded-xl p-5 border border-slate-800">

                        <div>

                            <h4 className="font-semibold">

                                Remember Last Session

                            </h4>

                            <p className="text-gray-400 text-sm mt-1">

                                Restore your previous workspace automatically.

                            </p>

                        </div>

                        <input

                            type="checkbox"

                            defaultChecked

                            className="w-5 h-5 accent-cyan-500"

                        />

                    </div>

                    <div className="flex justify-between items-center bg-slate-950 rounded-xl p-5 border border-slate-800">

                        <div>

                            <h4 className="font-semibold">

                                Desktop Notifications

                            </h4>

                            <p className="text-gray-400 text-sm mt-1">

                                Receive browser notifications for AI events.

                            </p>

                        </div>

                        <input

                            type="checkbox"

                            className="w-5 h-5 accent-cyan-500"

                        />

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

                    Save Changes

                </motion.button>

            </div>

        </motion.div>

    );

};

export default GeneralSettings;