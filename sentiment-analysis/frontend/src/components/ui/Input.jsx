import { useState } from "react";
import { motion } from "framer-motion";
import {
    FaEye,
    FaEyeSlash,
    FaCheckCircle,
    FaExclamationCircle,
    FaSearch,
} from "react-icons/fa";

const Input = ({
                   label,
                   placeholder = "",
                   type = "text",
                   value,
                   onChange,
                   error = "",
                   success = "",
                   disabled = false,
                   required = false,
                   icon,
                   search = false,
               }) => {

    const [showPassword, setShowPassword] = useState(false);

    const inputType =
        type === "password"
            ? (showPassword ? "text" : "password")
            : type;

    return (

        <div className="w-full">

            {

                label && (

                    <label

                        className="
                        block
                        mb-2
                        text-sm
                        font-medium
                        text-gray-300
                        "

                    >

                        {label}

                        {

                            required && (

                                <span className="text-red-400 ml-1">

                                    *

                                </span>

                            )

                        }

                    </label>

                )

            }

            <motion.div

                whileFocus={{
                    scale: 1.01,
                }}

                className={`
                relative
                flex
                items-center
                rounded-2xl
                border
                bg-slate-900/80
                backdrop-blur-xl
                transition-all
                duration-300

                ${
                    error
                        ? "border-red-500"
                        : success
                            ? "border-green-500"
                            : "border-slate-700 focus-within:border-cyan-500"
                }
                `}
            >
                {

                    search ? (

                        <FaSearch className="ml-5 text-cyan-400" />

                    ) : (

                        icon && (

                            <span className="ml-5 text-cyan-400">

                                {icon}

                            </span>

                        )

                    )

                }

                <input

                    type={inputType}

                    value={value}

                    onChange={onChange}

                    disabled={disabled}

                    placeholder={placeholder}

                    className="
                    flex-1
                    bg-transparent
                    outline-none
                    px-4
                    py-4
                    text-white
                    placeholder:text-gray-500
                    disabled:opacity-60
                    "

                />
                {

                    type === "password" && (

                        <button

                            type="button"

                            onClick={() => setShowPassword(!showPassword)}

                            className="
                            mr-4
                            text-gray-400
                            hover:text-cyan-400
                            transition
                            "

                        >

                            {

                                showPassword

                                    ? <FaEyeSlash />

                                    : <FaEye />

                            }

                        </button>

                    )

                }

                {

                    success && (

                        <FaCheckCircle className="mr-4 text-green-400"/>

                    )

                }

                {

                    error && (

                        <FaExclamationCircle className="mr-4 text-red-400"/>

                    )

                }

            </motion.div>

            {

                error && (

                    <p className="mt-2 text-sm text-red-400">

                        {error}

                    </p>

                )

            }

            {

                success && (

                    <p className="mt-2 text-sm text-green-400">

                        {success}

                    </p>

                )

            }

        </div>

    );

};

export default Input;