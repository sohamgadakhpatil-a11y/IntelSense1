import React from "react";
import { motion } from "framer-motion";


const GlassCard = ({
                       children,
                       className = "",
                       hover = true,
                       glow = false,
                       gradient = false,
                       padding = "p-6",
                       animate = true,
                   }) => {


    const Component = animate
        ? motion.div
        : "div";



    return (

        <Component


            initial={
                animate
                    ?
                    {
                        opacity: 0,
                        y: 20
                    }
                    :
                    undefined
            }


            animate={
                animate
                    ?
                    {
                        opacity: 1,
                        y: 0
                    }
                    :
                    undefined
            }


            transition={{
                duration: 0.4,
                ease: "easeOut"
            }}


            whileHover={
                hover
                    ?
                    {
                        y: -6,
                        scale: 1.01
                    }
                    :
                    undefined
            }



            className={`
            
            relative
            overflow-hidden

            rounded-3xl

            bg-slate-900/60

            backdrop-blur-xl

            border
            border-white/10

            shadow-xl

            transition-all
            duration-300


            ${padding}


            ${
                gradient
                    ?
                    `
                before:absolute
                before:inset-0
                before:rounded-3xl
                before:p-[1px]
                before:bg-gradient-to-r
                before:from-cyan-400/40
                before:via-blue-500/30
                before:to-purple-500/40
                before:pointer-events-none
                `
                    :
                    ""
            }



            ${
                glow
                    ?
                    `
                hover:shadow-cyan-500/20
                hover:shadow-2xl
                `
                    :
                    ""
            }



            ${className}

            `}

        >


            {/* Glow Effect */}


            {
                glow && (

                    <div

                        className="
                        absolute
                        -top-20
                        -right-20
                        w-44
                        h-44
                        rounded-full
                        bg-cyan-500/20
                        blur-3xl
                        pointer-events-none
                        "

                    />

                )
            }





            {/* Content */}


            <div
                className="
                relative
                z-10
                "
            >

                {children}

            </div>



        </Component>

    );

};


export default GlassCard;