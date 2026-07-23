import React from "react";
import { motion } from "framer-motion";

import {
    FaBrain,
    FaGithub,
    FaLinkedin,
    FaTwitter,
    FaArrowRight,
} from "react-icons/fa";

import { Link } from "react-router-dom";


const Footer = () => {


    const productLinks = [
        {
            name: "Sentiment Analyzer",
            path: "/analyzer",
        },
        {
            name: "AI Dashboard",
            path: "/dashboard",
        },
        {
            name: "Analytics",
            path: "/analytics",
        },
        {
            name: "Prediction History",
            path: "/history",
        },
        {
            name: "Model Performance",
            path: "/model",
        },
    ];



    const companyLinks = [
        {
            name: "About IntelSense",
            path: "/about",
        },
        {
            name: "Technology",
            path: "/technology",
        },
        {
            name: "Research",
            path: "/research",
        },
        {
            name: "Contact",
            path: "/contact",
        },
        {
            name: "Documentation",
            path: "/docs",
        },
    ];



    const resources = [
        {
            name:"Machine Learning",
            path:"/ml"
        },
        {
            name:"NLP Models",
            path:"/nlp"
        },
        {
            name:"Transformer AI",
            path:"/transformers"
        },
        {
            name:"API Integration",
            path:"/api"
        },
        {
            name:"Developer Guide",
            path:"/developer"
        },
    ];



    const FooterColumn = ({
                              title,
                              items
                          }) => (

        <div>

            <h3
                className="
                text-white
                font-semibold
                mb-5
                "
            >
                {title}
            </h3>


            <ul
                className="
                space-y-3
                "
            >

                {
                    items.map((item,index)=>(

                        <li
                            key={index}
                        >

                            <Link

                                to={item.path}

                                className="
                                text-gray-400
                                hover:text-cyan-400
                                transition
                                text-sm
                                "

                            >

                                {item.name}

                            </Link>

                        </li>

                    ))
                }

            </ul>


        </div>

    );



    return (

        <footer
            className="
            relative
            overflow-hidden
            bg-slate-950
            border-t
            border-white/10
            pt-20
            px-6
            "
        >


            {/* Glow Background */}


            <div
                className="
                absolute
                top-0
                left-1/2
                -translate-x-1/2
                w-[500px]
                h-[300px]
                bg-cyan-500/20
                blur-[120px]
                rounded-full
                "
            />



            <div
                className="
                relative
                max-w-7xl
                mx-auto
                "
            >



                {/* Main Footer */}


                <div
                    className="
                    grid
                    grid-cols-1
                    md:grid-cols-2
                    lg:grid-cols-5
                    gap-10
                    "
                >



                    {/* Brand */}


                    <motion.div

                        initial={{
                            opacity:0,
                            y:20
                        }}

                        whileInView={{
                            opacity:1,
                            y:0
                        }}

                        className="
                        lg:col-span-2
                        "

                    >


                        <Link
                            to="/"
                            className="
                            flex
                            items-center
                            gap-3
                            "
                        >

                            <div
                                className="
                                w-12
                                h-12
                                rounded-2xl
                                bg-gradient-to-r
                                from-cyan-400
                                to-blue-500
                                flex
                                items-center
                                justify-center
                                text-slate-950
                                "
                            >

                                <FaBrain
                                    size={25}
                                />

                            </div>


                            <span
                                className="
                                text-2xl
                                font-bold
                                text-white
                                "
                            >
                                IntelSense AI
                            </span>


                        </Link>



                        <p
                            className="
                            mt-5
                            text-gray-400
                            max-w-md
                            leading-relaxed
                            "
                        >

                            AI powered sentiment analysis platform
                            using NLP, deep learning and transformer
                            models to understand customer emotions.

                        </p>




                        {/* Social Icons */}


                        <div
                            className="
                            flex
                            gap-4
                            mt-6
                            "
                        >


                            {
                                [
                                    {
                                        icon:<FaGithub/>,
                                        link:"#"
                                    },
                                    {
                                        icon:<FaLinkedin/>,
                                        link:"#"
                                    },
                                    {
                                        icon:<FaTwitter/>,
                                        link:"#"
                                    }
                                ]
                                    .map((social,index)=>(

                                        <a

                                            key={index}

                                            href={social.link}

                                            target="_blank"

                                            rel="noreferrer"

                                            className="
                                        w-10
                                        h-10
                                        rounded-xl
                                        bg-slate-900
                                        border
                                        border-white/10
                                        flex
                                        items-center
                                        justify-center
                                        text-gray-400
                                        hover:text-cyan-400
                                        hover:border-cyan-400
                                        transition
                                        "

                                        >

                                            {social.icon}

                                        </a>

                                    ))
                            }


                        </div>


                    </motion.div>




                    <FooterColumn
                        title="Product"
                        items={productLinks}
                    />



                    <FooterColumn
                        title="Company"
                        items={companyLinks}
                    />



                    <FooterColumn
                        title="Resources"
                        items={resources}
                    />



                </div>





                {/* Newsletter */}


                <div
                    className="
                    mt-16
                    p-8
                    rounded-3xl
                    bg-slate-900/70
                    backdrop-blur-xl
                    border
                    border-white/10
                    flex
                    flex-col
                    md:flex-row
                    justify-between
                    items-center
                    gap-6
                    "
                >


                    <div>

                        <h3
                            className="
                            text-xl
                            font-semibold
                            text-white
                            "
                        >
                            Stay updated with AI trends
                        </h3>


                        <p
                            className="
                            text-gray-400
                            mt-2
                            "
                        >
                            Get latest updates about NLP and AI technology.
                        </p>


                    </div>



                    <button

                        className="
                        flex
                        items-center
                        gap-3
                        px-6
                        py-3
                        rounded-xl
                        bg-gradient-to-r
                        from-cyan-400
                        to-blue-500
                        text-slate-950
                        font-semibold
                        hover:scale-105
                        transition
                        "

                    >

                        Subscribe

                        <FaArrowRight/>

                    </button>


                </div>





                {/* Bottom */}


                <div
                    className="
                    mt-12
                    py-6
                    border-t
                    border-white/10
                    text-center
                    text-gray-500
                    text-sm
                    "
                >

                    © {new Date().getFullYear()} IntelSense AI.
                    All rights reserved.

                </div>



            </div>


        </footer>

    );

};


export default Footer;