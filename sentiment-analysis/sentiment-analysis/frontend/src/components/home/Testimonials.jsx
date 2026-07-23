import React from "react";
import { motion } from "framer-motion";
import {
    FaQuoteLeft,
    FaStar,
    FaBrain,
} from "react-icons/fa";


const testimonials = [

    {
        name: "Dr. Ananya Sharma",
        role: "AI Research Mentor",
        feedback:
            "IntelSense AI demonstrates how transformer-based NLP models can be integrated with modern applications to analyze customer emotions intelligently.",
        rating: 5,
    },


    {
        name: "Rahul Mehta",
        role: "Software Engineer",
        feedback:
            "The combination of React, FastAPI and deep learning creates a powerful real-time sentiment analysis platform with a professional user experience.",
        rating: 5,
    },


    {
        name: "Priya Kulkarni",
        role: "Data Science Student",
        feedback:
            "A great implementation of AI, machine learning and visualization. The dashboard makes complex sentiment insights easy to understand.",
        rating: 5,
    },


];


const Testimonials = () => {


    return (

        <section
            className="
      relative
      py-24
      px-6
      overflow-hidden
      bg-slate-950
      "
        >


            {/* Background Effects */}

            <div
                className="
        absolute
        right-0
        top-20
        w-[400px]
        h-[400px]
        bg-purple-600/20
        rounded-full
        blur-[120px]
        "
            />


            <div
                className="
        absolute
        left-0
        bottom-10
        w-[300px]
        h-[300px]
        bg-cyan-500/20
        rounded-full
        blur-[100px]
        "
            />




            <div
                className="
        relative
        max-w-7xl
        mx-auto
        "
            >



                {/* Heading */}


                <motion.div

                    initial={{
                        opacity:0,
                        y:40
                    }}

                    whileInView={{
                        opacity:1,
                        y:0
                    }}

                    transition={{
                        duration:0.7
                    }}

                    viewport={{
                        once:true
                    }}

                    className="
          text-center
          mb-16
          "

                >


                    <div
                        className="
            inline-flex
            items-center
            gap-2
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

                        AI Innovation Reviews

                    </div>




                    <h2
                        className="
            mt-6
            text-4xl
            md:text-5xl
            font-bold
            text-white
            "
                    >

                        What Experts Say About{" "}

                        <span
                            className="
              bg-gradient-to-r
              from-cyan-400
              via-blue-500
              to-purple-500
              bg-clip-text
              text-transparent
              "
                        >

              IntelSense AI

            </span>


                    </h2>



                    <p
                        className="
            mt-5
            text-gray-400
            max-w-2xl
            mx-auto
            text-lg
            "
                    >

                        Trusted by AI enthusiasts, developers and researchers
                        exploring intelligent sentiment analytics.

                    </p>


                </motion.div>






                {/* Cards */}


                <div
                    className="
          grid
          md:grid-cols-3
          gap-8
          "
                >



                    {
                        testimonials.map((item,index)=>(


                            <motion.div

                                key={index}


                                initial={{
                                    opacity:0,
                                    y:60
                                }}


                                whileInView={{
                                    opacity:1,
                                    y:0
                                }}


                                transition={{
                                    delay:index*0.15,
                                    duration:0.6
                                }}


                                viewport={{
                                    once:true
                                }}



                                whileHover={{
                                    y:-12
                                }}


                                className="
              relative
              rounded-3xl
              p-[1px]
              bg-gradient-to-br
              from-cyan-400/30
              via-blue-500/20
              to-purple-500/40
              "

                            >



                                <div
                                    className="
                h-full
                rounded-3xl
                bg-slate-900/90
                backdrop-blur-xl
                border
                border-white/10
                p-8
                "
                                >



                                    {/* Quote Icon */}


                                    <div
                                        className="
                  text-cyan-400
                  text-3xl
                  mb-5
                  "
                                    >

                                        <FaQuoteLeft />

                                    </div>





                                    {/* Feedback */}


                                    <p
                                        className="
                  text-gray-300
                  leading-relaxed
                  "
                                    >

                                        {item.feedback}

                                    </p>





                                    {/* Rating */}


                                    <div
                                        className="
                  flex
                  gap-1
                  mt-6
                  "
                                    >

                                        {
                                            Array(item.rating)
                                                .fill()
                                                .map((_,i)=>(

                                                    <FaStar
                                                        key={i}
                                                        className="
                      text-yellow-400
                      "
                                                    />

                                                ))
                                        }

                                    </div>






                                    {/* User */}


                                    <div
                                        className="
                  flex
                  items-center
                  gap-4
                  mt-8
                  "
                                    >


                                        <div
                                            className="
                    w-14
                    h-14
                    rounded-full
                    flex
                    items-center
                    justify-center
                    bg-gradient-to-br
                    from-cyan-400
                    to-purple-500
                    text-white
                    font-bold
                    text-xl
                    "
                                        >

                                            {item.name.charAt(0)}

                                        </div>



                                        <div>


                                            <h3
                                                className="
                      text-white
                      font-semibold
                      "
                                            >

                                                {item.name}

                                            </h3>


                                            <p
                                                className="
                      text-sm
                      text-gray-400
                      "
                                            >

                                                {item.role}

                                            </p>


                                        </div>


                                    </div>




                                </div>



                            </motion.div>


                        ))
                    }


                </div>



            </div>


        </section>


    );

};


export default Testimonials;