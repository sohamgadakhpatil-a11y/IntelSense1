import React from "react";
import { motion } from "framer-motion";

import {
    SiReact,
    SiSpringboot,
    SiFastapi,
    SiPython,
    SiPytorch,
    SiHuggingface,
    SiMysql,
    SiTailwindcss,
    SiJavascript,
    SiDocker,
} from "react-icons/si";

import { FaBrain } from "react-icons/fa";


const technologies = [
    {
        name: "React 19",
        description: "Modern frontend framework for building interactive AI dashboards.",
        icon: <SiReact />,
        category: "Frontend",
    },

    {
        name: "Tailwind CSS",
        description: "Utility-first styling for premium responsive interfaces.",
        icon: <SiTailwindcss />,
        category: "UI Design",
    },

    {
        name: "JavaScript",
        description: "Dynamic client-side logic and application interactions.",
        icon: <SiJavascript />,
        category: "Language",
    },

    {
        name: "Spring Boot",
        description: "Secure backend APIs with JWT authentication.",
        icon: <SiSpringboot />,
        category: "Backend",
    },

    {
        name: "FastAPI",
        description: "High-performance AI prediction service.",
        icon: <SiFastapi />,
        category: "AI API",
    },

    {
        name: "Python",
        description: "Core programming language for machine learning.",
        icon: <SiPython />,
        category: "AI Development",
    },

    {
        name: "PyTorch",
        description: "Deep learning framework powering AI models.",
        icon: <SiPytorch />,
        category: "Machine Learning",
    },

    {
        name: "Hugging Face",
        description: "Transformer models for advanced sentiment analysis.",
        icon: <SiHuggingface />,
        category: "AI Models",
    },

    {
        name: "RoBERTa",
        description: "Transformer-based NLP model for accurate predictions.",
        icon: <FaBrain />,
        category: "NLP",
    },

    {
        name: "MySQL",
        description: "Reliable database for storing AI insights.",
        icon: <SiMysql />,
        category: "Database",
    },

    {
        name: "Docker",
        description: "Containerization for scalable deployment.",
        icon: <SiDocker />,
        category: "Deployment",
    },
];


const TechStack = () => {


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


            {/* Background Glow */}

            <div
                className="
        absolute
        top-20
        left-1/2
        -translate-x-1/2
        w-[500px]
        h-[500px]
        bg-blue-600/20
        rounded-full
        blur-[120px]
        "
            />



            <div className="relative max-w-7xl mx-auto">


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

                    className="text-center mb-16"

                >


                    <h2
                        className="
            text-4xl
            md:text-5xl
            font-bold
            text-white
            "
                    >

                        Powered By{" "}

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
              Next Generation AI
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

                        IntelSense AI combines modern web technologies,
                        artificial intelligence and deep learning models
                        to deliver intelligent sentiment analysis.

                    </p>


                </motion.div>





                {/* Technology Cards */}


                <div
                    className="
          grid
          sm:grid-cols-2
          lg:grid-cols-3
          xl:grid-cols-4
          gap-8
          "
                >



                    {
                        technologies.map((tech,index)=>(


                            <motion.div

                                key={index}


                                initial={{
                                    opacity:0,
                                    y:50
                                }}


                                whileInView={{
                                    opacity:1,
                                    y:0
                                }}


                                transition={{
                                    delay:index*0.05,
                                    duration:0.5
                                }}


                                viewport={{
                                    once:true
                                }}


                                whileHover={{
                                    y:-10,
                                    scale:1.03
                                }}


                                className="
              group
              relative
              rounded-3xl
              p-[1px]
              bg-gradient-to-br
              from-cyan-400/40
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
              p-7
              border
              border-white/10
              "

                                >



                                    {/* Icon */}

                                    <div

                                        className="
                w-16
                h-16
                rounded-2xl
                flex
                items-center
                justify-center
                text-4xl
                text-cyan-400
                bg-cyan-400/10
                mb-5
                group-hover:scale-110
                transition
                "

                                    >

                                        {tech.icon}

                                    </div>




                                    <span
                                        className="
                text-xs
                text-cyan-400
                uppercase
                tracking-wider
                "
                                    >

                  {tech.category}

                </span>




                                    <h3

                                        className="
                mt-3
                text-xl
                font-semibold
                text-white
                "

                                    >

                                        {tech.name}

                                    </h3>




                                    <p

                                        className="
                mt-3
                text-sm
                leading-relaxed
                text-gray-400
                "

                                    >

                                        {tech.description}

                                    </p>



                                </div>



                            </motion.div>


                        ))
                    }



                </div>



            </div>



        </section>

    );
};


export default TechStack;