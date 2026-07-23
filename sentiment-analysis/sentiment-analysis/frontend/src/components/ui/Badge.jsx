import React from "react";
import { motion } from "framer-motion";


const Badge = ({
                   children,
                   variant = "default",
                   icon,
                   size = "md",
                   rounded = true,
                   animate = true,
               }) => {


    const variants = {

        default:
            "bg-slate-800/70 text-gray-300 border-slate-700",

        primary:
            "bg-cyan-500/10 text-cyan-400 border-cyan-400/30",

        success:
            "bg-green-500/10 text-green-400 border-green-400/30",

        danger:
            "bg-red-500/10 text-red-400 border-red-400/30",

        warning:
            "bg-yellow-500/10 text-yellow-400 border-yellow-400/30",

        purple:
            "bg-purple-500/10 text-purple-400 border-purple-400/30",

        info:
            "bg-blue-500/10 text-blue-400 border-blue-400/30",

    };



    const sizes = {

        sm:
            "px-2.5 py-1 text-xs",

        md:
            "px-4 py-2 text-sm",

        lg:
            "px-5 py-2.5 text-base",

    };



    return (

        <motion.span

            initial={
                animate
                    ?
                    {
                        opacity:0,
                        scale:0.8
                    }
                    :
                    false
            }


            animate={
                animate
                    ?
                    {
                        opacity:1,
                        scale:1
                    }
                    :
                    false
            }


            transition={{
                duration:0.25
            }}


            className={`
            inline-flex
            items-center
            gap-2
            border
            backdrop-blur-xl
            font-medium
            transition-all

            ${variants[variant]}

            ${sizes[size]}

            ${
                rounded
                    ?
                    "rounded-full"
                    :
                    "rounded-xl"
            }

            `}

        >

            {
                icon && (

                    <span
                        className="
                        flex
                        items-center
                        "
                    >

                        {icon}

                    </span>

                )
            }


            {children}


        </motion.span>

    );

};


export default Badge;