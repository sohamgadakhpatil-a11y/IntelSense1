import { motion, AnimatePresence } from "framer-motion";
import {
    FaExclamationTriangle,
    FaTimes,
    FaCheck,
} from "react-icons/fa";

const ConfirmDialog = ({
                           open,
                           title = "Confirm Action",
                           message = "Are you sure you want to continue?",
                           confirmText = "Confirm",
                           cancelText = "Cancel",
                           danger = false,
                           loading = false,
                           onConfirm,
                           onCancel,
                       }) => {

    return (

        <AnimatePresence>

            {

                open && (

                    <motion.div

                        initial={{
                            opacity: 0,
                        }}

                        animate={{
                            opacity: 1,
                        }}

                        exit={{
                            opacity: 0,
                        }}

                        className="
                        fixed
                        inset-0
                        z-50
                        flex
                        items-center
                        justify-center
                        bg-black/70
                        backdrop-blur-md
                        p-4
                        "

                    >

                        <motion.div

                            initial={{
                                opacity: 0,
                                scale: 0.8,
                                y: 40,
                            }}

                            animate={{
                                opacity: 1,
                                scale: 1,
                                y: 0,
                            }}

                            exit={{
                                opacity: 0,
                                scale: 0.9,
                                y: 40,
                            }}

                            transition={{
                                duration: 0.25,
                            }}

                            className="
                            w-full
                            max-w-lg
                            bg-slate-900
                            border
                            border-slate-800
                            rounded-3xl
                            overflow-hidden
                            shadow-2xl
                            "

                        >

                            {/* Header */}

                            <div

                                className={`
                                flex
                                items-center
                                gap-4
                                p-6
                                border-b
                                ${
                                    danger
                                        ? "border-red-500/30 bg-red-500/10"
                                        : "border-slate-800 bg-cyan-500/10"
                                }
                                `}

                            >

                                <div

                                    className={`
                                    w-16
                                    h-16
                                    rounded-2xl
                                    flex
                                    items-center
                                    justify-center
                                    text-3xl
                                    ${
                                        danger
                                            ? "bg-red-500/20 text-red-400"
                                            : "bg-cyan-500/20 text-cyan-400"
                                    }
                                    `}

                                >

                                    <FaExclamationTriangle />

                                </div>

                                <div>

                                    <h2 className="text-2xl font-bold">

                                        {title}

                                    </h2>

                                    <p className="text-gray-400 mt-2">

                                        Confirmation Required

                                    </p>

                                </div>

                            </div>
                            {/* Body */}

                            <div className="p-6">

                                <p className="text-gray-300 leading-8">

                                    {message}

                                </p>

                                <div

                                    className="
                                    mt-8
                                    bg-slate-950
                                    border
                                    border-slate-800
                                    rounded-2xl
                                    p-5
                                    "

                                >

                                    <h4 className="font-semibold mb-3">

                                        Before continuing

                                    </h4>

                                    <ul className="space-y-2 text-gray-400">

                                        <li>

                                            • Please verify this action.

                                        </li>

                                        <li>

                                            • Some changes may not be reversible.

                                        </li>

                                        <li>

                                            • Ensure your work has been saved.

                                        </li>

                                    </ul>

                                </div>

                            </div>

                            {/* Footer */}

                            <div

                                className="
                                border-t
                                border-slate-800
                                p-6
                                flex
                                justify-end
                                gap-4
                                "

                            >

                                <motion.button

                                    whileHover={{
                                        scale: 1.05,
                                    }}

                                    whileTap={{
                                        scale: 0.95,
                                    }}

                                    onClick={onCancel}

                                    className="
                                    px-6
                                    py-3
                                    rounded-xl
                                    bg-slate-800
                                    hover:bg-slate-700
                                    transition
                                    flex
                                    items-center
                                    gap-3
                                    "

                                >

                                    <FaTimes />

                                    {cancelText}

                                </motion.button>
                                <motion.button

                                    whileHover={{
                                        scale: 1.05,
                                    }}

                                    whileTap={{
                                        scale: 0.95,
                                    }}

                                    disabled={loading}

                                    onClick={onConfirm}

                                    className={`
                                    px-6
                                    py-3
                                    rounded-xl
                                    transition
                                    flex
                                    items-center
                                    gap-3
                                    ${
                                        danger
                                            ? "bg-red-500 hover:bg-red-600"
                                            : "bg-cyan-500 hover:bg-cyan-600"
                                    }
                                    disabled:opacity-60
                                    disabled:cursor-not-allowed
                                    `}

                                >

                                    <FaCheck />

                                    {

                                        loading

                                            ? "Processing..."

                                            : confirmText

                                    }

                                </motion.button>

                            </div>

                        </motion.div>

                    </motion.div>

                )

            }

        </AnimatePresence>

    );

};

export default ConfirmDialog;