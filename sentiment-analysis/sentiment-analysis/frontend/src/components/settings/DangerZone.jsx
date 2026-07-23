import { motion } from "framer-motion";
import {
    FaExclamationTriangle,
    FaTrashAlt,
    FaSignOutAlt,
    FaUndo,
    FaHistory,
    FaShieldAlt,
} from "react-icons/fa";

const actions = [

    {
        title: "Delete AI History",

        description:
            "Permanently delete all AI predictions, reports, analytics and history.",

        icon: <FaHistory />,

        button: "Delete History",

        color: "bg-orange-600 hover:bg-orange-700",

    },

    {
        title: "Reset Application Settings",

        description:
            "Restore IntelSense AI settings back to their default values.",

        icon: <FaUndo />,

        button: "Reset Settings",

        color: "bg-yellow-600 hover:bg-yellow-700",

    },

    {
        title: "Logout From All Devices",

        description:
            "Immediately terminate every active login session across devices.",

        icon: <FaSignOutAlt />,

        button: "Logout All",

        color: "bg-red-500 hover:bg-red-600",

    },

    {
        title: "Delete Account",

        description:
            "This action permanently removes your IntelSense AI account and all associated data.",

        icon: <FaTrashAlt />,

        button: "Delete Account",

        color: "bg-red-700 hover:bg-red-800",

    },

];

const DangerZone = () => {

    return (

        <motion.div

            initial={{
                opacity:0,
                y:20
            }}

            whileInView={{
                opacity:1,
                y:0
            }}

            viewport={{
                once:true
            }}

            className="
            bg-slate-900
            border
            border-red-500/30
            rounded-3xl
            p-8
            "

        >

            {/* Header */}

            <div className="flex items-center gap-5 mb-10">

                <div

                    className="
                    w-16
                    h-16
                    rounded-2xl
                    bg-red-500/10
                    flex
                    items-center
                    justify-center
                    "

                >

                    <FaExclamationTriangle className="text-red-400 text-3xl"/>

                </div>

                <div>

                    <h2 className="text-3xl font-bold text-red-400">

                        Danger Zone

                    </h2>

                    <p className="text-gray-400 mt-2">

                        These actions are permanent and should be used carefully.

                    </p>

                </div>

            </div>
            <div className="space-y-6">

                {

                    actions.map((item,index)=>(

                        <motion.div

                            key={index}

                            whileHover={{
                                y:-4
                            }}

                            className="
                            bg-slate-950
                            border
                            border-slate-800
                            rounded-2xl
                            p-6
                            "

                        >

                            <div className="flex justify-between items-center flex-wrap gap-6">

                                <div className="flex items-center gap-5">

                                    <div

                                        className="
                                        w-16
                                        h-16
                                        rounded-2xl
                                        bg-red-500/10
                                        flex
                                        items-center
                                        justify-center
                                        text-red-400
                                        text-3xl
                                        "

                                    >

                                        {item.icon}

                                    </div>

                                    <div>

                                        <h3 className="text-xl font-semibold">

                                            {item.title}

                                        </h3>

                                        <p className="text-gray-400 mt-2 leading-6">

                                            {item.description}

                                        </p>

                                    </div>

                                </div>

                                <button

                                    className={`
                                    px-6
                                    py-3
                                    rounded-xl
                                    transition
                                    ${item.color}
                                    `}

                                >

                                    {item.button}

                                </button>

                            </div>

                        </motion.div>

                    ))

                }

            </div>
            {/* Warning */}

            <div

                className="
                mt-10
                bg-red-500/10
                border
                border-red-500/30
                rounded-2xl
                p-6
                "

            >

                <div className="flex items-start gap-5">

                    <FaShieldAlt className="text-red-400 text-5xl"/>

                    <div>

                        <h3 className="text-2xl font-bold text-red-400">

                            Important Warning

                        </h3>

                        <p className="text-gray-300 mt-4 leading-8">

                            Actions performed in this section cannot be undone.
                            Before deleting your account or removing AI data,
                            ensure that you have exported your reports,
                            downloaded your analytics and created a secure backup.

                        </p>

                    </div>

                </div>

            </div>

            {/* Confirmation */}

            <div

                className="
                mt-8
                bg-slate-950
                border
                border-slate-800
                rounded-2xl
                p-6
                "

            >

                <label className="flex items-center gap-4 cursor-pointer">

                    <input

                        type="checkbox"

                        className="w-5 h-5 accent-red-500"

                    />

                    <span className="text-gray-300">

                        I understand that these actions are permanent and cannot be reversed.

                    </span>

                </label>

            </div>

        </motion.div>

    );

};

export default DangerZone;