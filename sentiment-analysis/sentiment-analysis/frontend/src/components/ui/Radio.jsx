import React from "react";
import { motion } from "framer-motion";


const Radio = ({
                   name = "radio",
                   value,
                   checked = false,
                   onChange,
                   label,
                   description,
                   disabled = false,
                   error = "",
                   success = "",
                   required = false,
               }) => {


    const handleChange = () => {

        if(disabled) return;

        onChange?.(value);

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



                {/* Custom Radio Button */}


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
                    rounded-full
                    border
                    transition-all
                    mt-1


                    ${
                        checked
                            ?
                            "border-cyan-400 bg-cyan-400/20"
                            :
                            "border-slate-600 bg-slate-900 hover:border-cyan-400"
                    }


                    ${
                        error
                            ?
                            "border-red-500"
                            :
                            ""
                    }


                    ${
                        success
                            ?
                            "border-green-500"
                            :
                            ""
                    }


                    ${
                        disabled
                            ?
                            "opacity-50 cursor-not-allowed"
                            :
                            "cursor-pointer"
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

                        className="
                        w-3
                        h-3
                        rounded-full
                        bg-cyan-400
                        "

                    />



                </motion.button>






                {/* Label Content */}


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
                                "
                            >

                                {description}

                            </p>

                        )
                    }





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
                        success && (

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



            </div>



        </div>

    );

};


export default Radio;