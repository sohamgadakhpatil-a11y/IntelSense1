import React from "react";
import { motion } from "framer-motion";

import {
    FaRocket,
    FaBrain,
    FaChartLine,
    FaArrowRight,
} from "react-icons/fa";


const CTA = () => {


    return (

        <section
            className="
      relative
      py-28
      px-6
      overflow-hidden
      bg-slate-950
      "
        >


            {/* Background Glow */}


            <div
                className="
        absolute
        top-10
        left-1/2
        -translate-x-1/2
        w-[600px]
        h-[600px]
        bg-cyan-500/20
        rounded-full
        blur-[150px]
        "
            />


            <div
                className="
        absolute
        bottom-0
        right-0
        w-[400px]
        h-[400px]
        bg-purple-600/20
        rounded-full
        blur-[120px]
        "
            />




            <motion.div

                initial={{
                    opacity:0,
                    y:50
                }}

                whileInView={{
                    opacity:1,
                    y:0
                }}

                transition={{
                    duration:0.8
                }}

                viewport={{
                    once:true
                }}


                className="
        relative
        max-w-5xl
        mx-auto
        rounded-3xl
        p-[1px]
        bg-gradient-to-r
        from-cyan-400/50
        via-blue-500/40
        to-purple-500/50
        "

            >



                <div
                    className="
          rounded-3xl
          bg-slate-900/90
          backdrop-blur-xl
          border
          border-white/10
          px-8
          py-16
          text-center
          "
                >



                    {/* Badge */}


                    <motion.div

                        animate={{
                            y:[0,-8,0]
                        }}

                        transition={{
                            duration:3,
                            repeat:Infinity
                        }}

                        className="
            inline-flex
            items-center
            gap-3
            px-5
            py-2
            rounded-full
            bg-cyan-400/10
            border
            border-cyan-400/20
            text-cyan-400
            text-sm
            "

                    >

                        <FaBrain />

                        AI Powered Intelligence


                    </motion.div>






                    {/* Heading */}


                    <h2
                        className="
            mt-8
            text-4xl
            md:text-6xl
            font-bold
            text-white
            leading-tight
            "
                    >

                        Ready To Understand

                        <br />

                        <span
                            className="
              bg-gradient-to-r
              from-cyan-400
              via-blue-500
              to-purple-500
              text-transparent
              bg-clip-text
              "
                        >

              Customer Emotions?


            </span>


                    </h2>






                    {/* Description */}


                    <p
                        className="
            mt-6
            max-w-2xl
            mx-auto
            text-gray-400
            text-lg
            leading-relaxed
            "
                    >

                        Experience next-generation sentiment analysis
                        powered by transformer models, artificial intelligence
                        and real-time analytics.


                    </p>






                    {/* Feature Pills */}


                    <div
                        className="
            flex
            flex-wrap
            justify-center
            gap-4
            mt-10
            "
                    >



                        <div
                            className="
              flex
              items-center
              gap-2
              px-5
              py-3
              rounded-xl
              bg-white/5
              border
              border-white/10
              text-gray-300
              "
                        >

                            <FaRocket className="text-cyan-400"/>

                            Fast AI Prediction

                        </div>



                        <div
                            className="
              flex
              items-center
              gap-2
              px-5
              py-3
              rounded-xl
              bg-white/5
              border
              border-white/10
              text-gray-300
              "
                        >

                            <FaChartLine className="text-purple-400"/>

                            Smart Analytics

                        </div>



                        <div
                            className="
              flex
              items-center
              gap-2
              px-5
              py-3
              rounded-xl
              bg-white/5
              border
              border-white/10
              text-gray-300
              "
                        >

                            <FaBrain className="text-blue-400"/>

                            Transformer AI

                        </div>



                    </div>







                    {/* Buttons */}


                    <div
                        className="
            flex
            flex-col
            sm:flex-row
            justify-center
            gap-5
            mt-12
            "
                    >



                        <button

                            className="
              group
              flex
              items-center
              justify-center
              gap-3
              px-8
              py-4
              rounded-2xl
              bg-gradient-to-r
              from-cyan-400
              to-blue-500
              text-slate-950
              font-semibold
              hover:scale-105
              transition
              shadow-lg
              "

                        >

                            Analyze Sentiment

                            <FaArrowRight
                                className="
                group-hover:translate-x-1
                transition
                "
                            />

                        </button>





                        <button

                            className="
              px-8
              py-4
              rounded-2xl
              border
              border-white/20
              text-white
              font-semibold
              hover:bg-white/10
              transition
              "

                        >

                            Explore Dashboard

                        </button>




                    </div>




                </div>



            </motion.div>



        </section>


    );

};


export default CTA;