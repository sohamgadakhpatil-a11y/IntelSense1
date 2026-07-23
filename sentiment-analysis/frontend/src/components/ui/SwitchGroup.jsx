import React from "react";
import { motion } from "framer-motion";


const SwitchGroup = ({
                         title,
                         description,
                         options = [],
                         values = {},
                         onChange,
                     }) => {



    const handleToggle = (key) => {

        onChange?.(
            key,
            !values[key]
        );

    };



    return (

        <div
            className="
            w-full
            rounded-3xl
            bg-slate-900/70
            backdrop-blur-xl
            border
            border-white/10
            p-6
            shadow-xl
            "
        >



            {/* Header */}


            {
                title && (

                    <div
                        className="
                        mb-6
                        "
                    >

                        <h2
                            className="
                            text-white
                            font-semibold
                            text-lg
                            "
                        >

                            {title}

                        </h2>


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

                )
            }





            {/* Switch Items */}


            <div
                className="
                space-y-5
                "
            >


                {
                    options.map((item,index)=>(


                        <motion.div

                            key={item.key || index}

                            initial={{
                                opacity:0,
                                y:10
                            }}

                            animate={{
                                opacity:1,
                                y:0
                            }}

                            transition={{
                                duration:0.3,
                                delay:index*0.05
                            }}


                            className="
                            flex
                            items-center
                            justify-between
                            gap-5
                            "
                        >



                            {/* Text */}


                            <div
                                className="
                                flex-1
                                "
                            >


                                <h3
                                    className="
                                    text-white
                                    font-medium
                                    "
                                >

                                    {item.label}

                                </h3>


                                {
                                    item.description && (

                                        <p
                                            className="
                                            text-sm
                                            text-gray-400
                                            mt-1
                                            "
                                        >

                                            {item.description}

                                        </p>

                                    )
                                }


                            </div>






                            {/* Switch */}


                            <button

                                type="button"

                                disabled={item.disabled}

                                onClick={() =>
                                    handleToggle(item.key)
                                }


                                className={`
                                relative
                                w-14
                                h-7
                                rounded-full
                                p-1
                                transition-all
                                duration-300

                                ${
                                    values[item.key]
                                        ?
                                        "bg-gradient-to-r from-cyan-400 to-blue-500"
                                        :
                                        "bg-slate-700"
                                }


                                ${
                                    item.disabled
                                        ?
                                        "opacity-50 cursor-not-allowed"
                                        :
                                        "cursor-pointer"
                                }

                                `}

                            >



                                <motion.div

                                    animate={{
                                        x:
                                            values[item.key]
                                                ?
                                                28
                                                :
                                                0
                                    }}

                                    transition={{
                                        type:"spring",
                                        stiffness:400,
                                        damping:25
                                    }}


                                    className="
                                    w-5
                                    h-5
                                    rounded-full
                                    bg-white
                                    shadow-md
                                    "
                                />


                            </button>



                        </motion.div>


                    ))
                }


            </div>



        </div>

    );

};


export default SwitchGroup;