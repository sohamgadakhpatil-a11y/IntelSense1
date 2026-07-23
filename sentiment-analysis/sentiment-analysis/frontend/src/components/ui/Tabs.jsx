import React, { useState } from "react";
import { motion } from "framer-motion";


const Tabs = ({
                  tabs = [],
                  defaultTab = 0,
                  activeTab,
                  onChange,
                  variant = "default",
              }) => {


    const [internalTab, setInternalTab] = useState(defaultTab);


    const currentTab =
        activeTab !== undefined
            ? activeTab
            : internalTab;



    const handleChange = (index) => {

        if(activeTab === undefined){

            setInternalTab(index);

        }

        onChange?.(index);

    };



    const variants = {


        default:
            `
        bg-slate-900/70
        border
        border-white/10
        `,


        glass:
            `
        bg-white/5
        backdrop-blur-xl
        border
        border-white/10
        `,


        solid:
            `
        bg-slate-800
        border
        border-slate-700
        `,

    };



    return (

        <div
            className={`
            w-full
            rounded-2xl
            p-2
            ${variants[variant]}
            `}
        >


            <div
                className="
                flex
                items-center
                gap-2
                overflow-x-auto
                "
            >


                {
                    tabs.map((tab,index)=>(


                        <button

                            key={index}

                            onClick={() => handleChange(index)}

                            className="
                            relative
                            flex
                            items-center
                            gap-2
                            px-5
                            py-3
                            rounded-xl
                            text-sm
                            font-medium
                            transition-all
                            whitespace-nowrap
                            "

                        >



                            {/* Active Background */}


                            {
                                currentTab === index && (

                                    <motion.div

                                        layoutId="activeTab"

                                        className="
                                        absolute
                                        inset-0
                                        rounded-xl
                                        bg-gradient-to-r
                                        from-cyan-400
                                        to-blue-500
                                        "

                                        transition={{
                                            type:"spring",
                                            stiffness:300,
                                            damping:25
                                        }}

                                    />

                                )
                            }





                            {/* Content */}


                            <span
                                className={`
                                relative
                                z-10
                                flex
                                items-center
                                gap-2

                                ${
                                    currentTab === index
                                        ?
                                        "text-slate-950"
                                        :
                                        "text-gray-400 hover:text-white"
                                }

                                `}
                            >


                                {
                                    tab.icon && (

                                        <span>

                                            {tab.icon}

                                        </span>

                                    )
                                }


                                {tab.label}



                            </span>



                        </button>


                    ))
                }



            </div>


        </div>

    );

};


export default Tabs;