import React from "react";
import { motion } from "framer-motion";
import { FaUser } from "react-icons/fa";


const Avatar = ({
                    src,
                    name = "User",
                    size = "md",
                    status,
                    showStatus = false,
                    animate = true,
                    fallbackIcon = false,
                }) => {


    const sizes = {

        xs: {
            wrapper:"w-8 h-8",
            text:"text-xs",
            status:"w-2 h-2"
        },

        sm:{
            wrapper:"w-10 h-10",
            text:"text-sm",
            status:"w-2.5 h-2.5"
        },

        md:{
            wrapper:"w-14 h-14",
            text:"text-lg",
            status:"w-3 h-3"
        },

        lg:{
            wrapper:"w-20 h-20",
            text:"text-2xl",
            status:"w-4 h-4"
        },

        xl:{
            wrapper:"w-28 h-28",
            text:"text-4xl",
            status:"w-5 h-5"
        }

    };



    const currentSize = sizes[size];



    const getInitials = (value)=>{

        return value
            .split(" ")
            .map(word=>word[0])
            .join("")
            .slice(0,2)
            .toUpperCase();

    };




    const statusColors = {

        online:
            "bg-green-400",

        offline:
            "bg-gray-500",

        busy:
            "bg-red-400",

        away:
            "bg-yellow-400"

    };



    const Component = animate
        ? motion.div
        : "div";



    return (


        <Component

            initial={
                animate
                    ?
                    {
                        opacity:0,
                        scale:0.8
                    }
                    :
                    undefined
            }


            animate={
                animate
                    ?
                    {
                        opacity:1,
                        scale:1
                    }
                    :
                    undefined
            }


            transition={{
                duration:0.3
            }}


            className="
            relative
            inline-flex
            "
        >



            {/* Avatar Circle */}


            <div

                className={`
                ${currentSize.wrapper}

                rounded-full

                overflow-hidden

                flex
                items-center
                justify-center

                border
                border-white/10

                bg-gradient-to-br
                from-cyan-400
                via-blue-500
                to-purple-500

                text-slate-950

                font-bold

                shadow-lg
                `}

            >


                {

                    src ?

                        (

                            <img

                                src={src}

                                alt={name}

                                className="
                            w-full
                            h-full
                            object-cover
                            "

                            />

                        )

                        :

                        (

                            fallbackIcon

                                ?

                                <FaUser
                                    className={currentSize.text}
                                />

                                :

                                <span
                                    className={currentSize.text}
                                >
                            {getInitials(name)}
                        </span>

                        )

                }


            </div>





            {/* Status Indicator */}


            {

                showStatus && status && (

                    <span

                        className={`
                        absolute
                        bottom-0
                        right-0

                        ${currentSize.status}

                        rounded-full

                        border-2
                        border-slate-950

                        ${statusColors[status]}
                        `}

                    />

                )

            }



        </Component>


    );

};


export default Avatar;