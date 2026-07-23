import React from "react";
import { motion } from "framer-motion";

import {
    FaCheck,
} from "react-icons/fa";


const Checkbox = ({
                      label,
                      description,
                      checked = false,
                      onChange,
                      error = "",
                      success = "",
                      disabled = false,
                      required = false,
                  }) => {


    const handleChange = () => {

        if(disabled) return;

        onChange?.(!checked);

    };



    return (

        <div className="w-full">


            <div
                className="
                flex
                items-start
                gap-4
                "
            >



                {/* Custom Checkbox */}


                <motion.button

                    type="button"

                    whileTap={{
                        scale:0.9
                    }}

                    onClick={handleChange}

                    disabled={disabled}

                    className={`
                    relative
                    flex
                    items-center
                    justify-center
                    w-6
                    h-6
                    rounded-lg
                    border
                    transition-all
                    mt-1

                    ${
                        checked
                            ?
                            "bg-gradient-to-br from-cyan-400 to-blue-500 border-cyan-400"
                            :
                            "bg-slate-900 border-slate-700 hover:border-cyan-400"
                    }

                    ${
                        disabled
                            ?
                            "opacity-50 cursor-not-allowed"
                            :
                            "cursor-pointer"
                    }

                    ${
                        error
                            ?
                            "border-red-500"
                            :
                            ""
                    }

                    `}
                >


                    <motion.div

                        initial={{
                            scale:0
                        }}

                        animate={{
                            scale:checked ? 1 : 0
                        }}

                        transition={{
                            duration:0.2
                        }}

                    >

                        <FaCheck
                            className="
                            text-slate-950
                            text-sm
                            "
                        />


                    </motion.div>



                </motion.button>







                {/* Content */}


                <div
                    className="
                    flex-1
                    "
                >



                    {

                        label && (

                            <label

                                onClick={handleChange}

                                className="
                                text-white
                                font-medium
                                cursor-pointer
                                select-none
                                "

                            >

                                {label}


                                {

                                    required && (

                                        <span
                                            className="
                                            text-red-400
                                            ml-1
                                            "
                                        >
                                            *
                                        </span>

                                    )

                                }


                            </label>

                        )

                    }





                    {

                        description && (

                            <p
                                className="
                                mt-1
                                text-sm
                                text-gray-400
                                leading-relaxed
                                "
                            >

                                {description}

                            </p>

                        )

                    }



                </div>



            </div>







            {/* Messages */}



            {

                error && (

                    <p
                        className="
                        mt-2
                        text-sm
                        text-red-400
                        "
                    >

                        {error}

                    </p>

                )

            }




            {

                !error && success && (

                    <p
                        className="
                        mt-2
                        text-sm
                        text-green-400
                        "
                    >

                        {success}

                    </p>

                )

            }



        </div>

    );

};


export default Checkbox;