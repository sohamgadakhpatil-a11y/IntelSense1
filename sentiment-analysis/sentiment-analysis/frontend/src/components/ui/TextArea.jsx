import { useState } from "react";
import { motion } from "framer-motion";
import {
    FaCheckCircle,
    FaExclamationCircle,
} from "react-icons/fa";

const Textarea = ({
                      label,
                      placeholder = "",
                      value = "",
                      onChange,
                      rows = 6,
                      maxLength = 500,
                      error = "",
                      success = "",
                      required = false,
                      disabled = false,
                  }) => {

    const [focused, setFocused] = useState(false);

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
                            : focused
                                ? "border-cyan-500"
                                : "border-slate-700"
                }
                `}
            >
                        <textarea

                            rows={rows}

                            value={value}

                            onChange={onChange}

                            placeholder={placeholder}

                            disabled={disabled}

                            maxLength={maxLength}

                            onFocus={() => setFocused(true)}

                            onBlur={() => setFocused(false)}

                            className="
                    w-full
                    bg-transparent
                    resize-none
                    outline-none
                    px-5
                    py-4
                    text-white
                    placeholder:text-gray-500
                    disabled:opacity-60
                    "

                        />

                {/* Status Icon */}

                <div className="absolute top-4 right-4">

                    {

                        success && (

                            <FaCheckCircle className="text-green-400 text-lg"/>

                        )

                    }

                    {

                        error && (

                            <FaExclamationCircle className="text-red-400 text-lg"/>

                        )

                    }

                </div>

            </motion.div>
            {/* Footer */}

            <div className="flex justify-between items-center mt-2">

                <div>

                    {

                        error && (

                            <p className="text-red-400 text-sm">

                                {error}

                            </p>

                        )

                    }

                    {

                        !error && success && (

                            <p className="text-green-400 text-sm">

                                {success}

                            </p>

                        )

                    }

                </div>

                <span

                    className={`
                    text-sm
                    ${
                        value.length > maxLength * 0.9
                            ? "text-yellow-400"
                            : "text-gray-500"
                    }
                    `}

                >

                    {value.length}/{maxLength}

                </span>

            </div>

        </div>

    );

};

export default Textarea;