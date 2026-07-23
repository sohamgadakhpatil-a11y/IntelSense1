import React from "react";

import {
    motion,
} from "framer-motion";

import {
    FaBrain,
    FaRobot,
    FaChartLine,
    FaDatabase,
    FaUsers,
    FaLightbulb,
} from "react-icons/fa";



const About = () => {


    const features = [

        {
            icon:<FaBrain />,
            title:"Advanced AI Intelligence",
            description:
                "IntelSense AI uses modern Natural Language Processing and transformer-based models to understand customer emotions."
        },


        {
            icon:<FaRobot />,
            title:"Smart Sentiment Detection",
            description:
                "The platform automatically classifies feedback into Positive, Negative, and Neutral sentiments."
        },


        {
            icon:<FaChartLine />,
            title:"Actionable Analytics",
            description:
                "Convert customer opinions into meaningful insights using interactive AI dashboards."
        },


        {
            icon:<FaDatabase />,
            title:"Data Driven Decisions",
            description:
                "Analyze large amounts of customer feedback and identify important business patterns."
        },


        {
            icon:<FaUsers />,
            title:"Customer Understanding",
            description:
                "Help organizations understand customer satisfaction and improve user experience."
        },


        {
            icon:<FaLightbulb />,
            title:"Future Ready AI",
            description:
                "Built with scalable AI architecture for future machine learning improvements."
        },

    ];



    return (

        <main
            className="
            min-h-screen
            bg-slate-950
            text-white
            pt-24
            overflow-hidden
            "
        >



            {/* Hero Section */}


            <section
                className="
                relative
                py-24
                px-6
                "
            >


                {/* Glow */}

                <div
                    className="
                    absolute
                    top-10
                    left-1/2
                    -translate-x-1/2
                    w-[500px]
                    h-[500px]
                    bg-cyan-500/20
                    rounded-full
                    blur-[150px]
                    "
                />



                <motion.div

                    initial={{
                        opacity:0,
                        y:40
                    }}

                    animate={{
                        opacity:1,
                        y:0
                    }}

                    transition={{
                        duration:0.6
                    }}

                    className="
                    relative
                    max-w-5xl
                    mx-auto
                    text-center
                    "
                >


                    <div
                        className="
                        mx-auto
                        w-20
                        h-20
                        flex
                        items-center
                        justify-center
                        rounded-3xl
                        bg-gradient-to-r
                        from-cyan-400
                        to-blue-500
                        text-slate-950
                        text-4xl
                        shadow-lg
                        "
                    >

                        <FaBrain />

                    </div>



                    <h1
                        className="
                        mt-8
                        text-5xl
                        md:text-6xl
                        font-bold
                        "
                    >

                        About
                        <span
                            className="
                            text-cyan-400
                            "
                        >
                            {" "}IntelSense AI
                        </span>

                    </h1>



                    <p
                        className="
                        mt-6
                        text-gray-400
                        text-lg
                        max-w-3xl
                        mx-auto
                        leading-relaxed
                        "
                    >

                        IntelSense AI is an intelligent sentiment analysis
                        platform designed to transform customer feedback into
                        valuable insights using Artificial Intelligence,
                        Machine Learning, and Natural Language Processing.

                    </p>


                </motion.div>


            </section>





            {/* Mission Section */}


            <section
                className="
                px-6
                py-16
                "
            >

                <div
                    className="
                    max-w-6xl
                    mx-auto
                    grid
                    md:grid-cols-2
                    gap-10
                    "
                >



                    <motion.div

                        initial={{
                            opacity:0,
                            x:-40
                        }}

                        whileInView={{
                            opacity:1,
                            x:0
                        }}

                        viewport={{
                            once:true
                        }}

                        className="
                        rounded-3xl
                        bg-slate-900/70
                        backdrop-blur-xl
                        border
                        border-white/10
                        p-8
                        "
                    >

                        <h2
                            className="
                            text-3xl
                            font-bold
                            mb-4
                            "
                        >

                            Our Mission

                        </h2>


                        <p
                            className="
                            text-gray-400
                            leading-relaxed
                            "
                        >

                            Our mission is to make customer sentiment
                            analysis simple, accurate, and accessible.
                            IntelSense AI helps businesses discover what
                            customers truly feel and make smarter decisions
                            using AI powered insights.

                        </p>


                    </motion.div>





                    <motion.div

                        initial={{
                            opacity:0,
                            x:40
                        }}

                        whileInView={{
                            opacity:1,
                            x:0
                        }}

                        viewport={{
                            once:true
                        }}

                        className="
                        rounded-3xl
                        bg-gradient-to-br
                        from-cyan-500/20
                        to-blue-500/10
                        border
                        border-cyan-400/20
                        p-8
                        "
                    >

                        <h2
                            className="
                            text-3xl
                            font-bold
                            mb-4
                            "
                        >

                            Our Vision

                        </h2>


                        <p
                            className="
                            text-gray-300
                            leading-relaxed
                            "
                        >

                            To build an intelligent ecosystem where
                            Artificial Intelligence understands human
                            emotions and helps organizations create better
                            customer experiences.

                        </p>


                    </motion.div>



                </div>


            </section>






            {/* Features */}


            <section
                className="
                px-6
                py-20
                "
            >

                <div
                    className="
                    max-w-6xl
                    mx-auto
                    "
                >


                    <h2
                        className="
                        text-center
                        text-4xl
                        font-bold
                        mb-12
                        "
                    >

                        Why IntelSense AI?

                    </h2>



                    <div
                        className="
                        grid
                        md:grid-cols-3
                        gap-6
                        "
                    >


                        {
                            features.map((item,index)=>(


                                <motion.div

                                    key={index}

                                    whileHover={{
                                        y:-8
                                    }}

                                    className="
                                    rounded-3xl
                                    bg-slate-900/70
                                    border
                                    border-white/10
                                    p-6
                                    backdrop-blur-xl
                                    "
                                >


                                    <div
                                        className="
                                        w-14
                                        h-14
                                        rounded-2xl
                                        flex
                                        items-center
                                        justify-center
                                        bg-cyan-400/10
                                        text-cyan-400
                                        text-2xl
                                        "
                                    >

                                        {item.icon}

                                    </div>


                                    <h3
                                        className="
                                        mt-5
                                        text-xl
                                        font-semibold
                                        "
                                    >

                                        {item.title}

                                    </h3>


                                    <p
                                        className="
                                        mt-3
                                        text-gray-400
                                        text-sm
                                        leading-relaxed
                                        "
                                    >

                                        {item.description}

                                    </p>


                                </motion.div>


                            ))
                        }


                    </div>


                </div>


            </section>




        </main>

    );

};


export default About;