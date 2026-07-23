import React from "react";
import { motion } from "framer-motion";


const ToggleSwitch = ({
                          label,
                          description,
                          checked = false,
                          onChange,
                          disabled = false,
                          size = "md",
                      }) => {


    const sizes = {

        sm: {
            wrapper:"w-12 h-6",
            circle:"w-5 h-5",
            translate:"translate-x-6"
        },

        md:{
            wrapper:"w-16 h-8",
            circle:"w-7 h-7",
            translate:"translate-x-8"
        },

        lg:{
            wrapper:"w-20 h-10",
            circle:"w-9 h-9",
            translate:"translate-x-10"
        }

    };



    const currentSize = sizes[size];



    const handleToggle = () => {

        if(!disabled){

            onChange?.(!checked);

        }

    };



    return (

        <div
            className="
            flex
            items-center
            justify-between
            gap-5
            w-full
            "
        >


            {/* Text Section */}


            <div
                className="
                flex-1
                "
            >

                {

                    label && (

                        <h3
                            className="
                            text-white
                            font-medium
                            "
                        >

                            {label}

                        </h3>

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


            </div>





            {/* Toggle Button */}


            <motion.button

                type="button"

                disabled={disabled}

                onClick={handleToggle}


                whileTap={{
                    scale:0.92
                }}


                className={`
                relative
                flex
                items-center
                rounded-full
                p-1
                transition-all
                duration-300

                ${currentSize.wrapper}

                ${
                    checked
                        ?
                        "bg-gradient-to-r from-cyan-400 to-blue-500"
                        :
                        "bg-slate-700"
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



                {/* Glow */}


                {
                    checked && (

                        <motion.div

                            initial={{
                                opacity:0
                            }}

                            animate={{
                                opacity:1
                            }}

                            className="
                            absolute
                            inset-0
                            rounded-full
                            bg-cyan-400/30
                            blur-md
                            "

                        />

                    )
                }





                {/* Circle */}


                <motion.div

                    animate={{

                        x: checked
                            ?
                            size==="sm"
                                ?24
                                :
                                size==="lg"
                                    ?40
                                    :
                                    32
                            :
                            0

                    }}


                    transition={{
                        type:"spring",
                        stiffness:500,
                        damping:30
                    }}


                    className={`
                    relative
                    rounded-full
                    bg-white
                    shadow-lg

                    ${currentSize.circle}

                    `}

                />



            </motion.button>



        </div>

    );

};


export default ToggleSwitch;