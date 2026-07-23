import React from "react";

import { motion } from "framer-motion";

import {
    FaBrain,
    FaChartLine,
    FaUsers,
    FaRobot,
    FaDatabase,
    FaArrowUp,
    FaSmile,
    FaMeh,
    FaFrown,
} from "react-icons/fa";


import MetricCard from "../../components/ui/MetricCard";
import StatsCard from "../../components/ui/StatsCard";
import GlassCard from "../../components/ui/GlassCard";
import Badge from "../../components/ui/Badge";
import ProgressBar from "../../components/ui/ProgressBar";



const Dashboard = () => {


    const metrics = [

        {
            title:"Total Predictions",
            value:"25,840",
            icon:<FaRobot />,
            change:"+18%",
            changeType:"up",
            color:"cyan",
        },


        {
            title:"Model Accuracy",
            value:"96.8%",
            icon:<FaBrain />,
            change:"+2.4%",
            changeType:"up",
            color:"purple",
        },


        {
            title:"Active Users",
            value:"8,420",
            icon:<FaUsers />,
            change:"+12%",
            changeType:"up",
            color:"green",
        },


        {
            title:"Data Processed",
            value:"1.4M",
            icon:<FaDatabase />,
            change:"+9%",
            changeType:"up",
            color:"orange",
        },

    ];



    const sentimentData = [

        {
            title:"Positive",
            value:"72%",
            icon:<FaSmile />,
            variant:"success",
        },

        {
            title:"Neutral",
            value:"18%",
            icon:<FaMeh />,
            variant:"warning",
        },


        {
            title:"Negative",
            value:"10%",
            icon:<FaFrown />,
            variant:"danger",
        },

    ];



    return (

        <main
            className="
            min-h-screen
            bg-slate-950
            text-white
            px-6
            py-28
            "
        >


            {/* Header */}


            <motion.div

                initial={{
                    opacity:0,
                    y:-20
                }}

                animate={{
                    opacity:1,
                    y:0
                }}

                className="
                mb-10
                "
            >

                <h1
                    className="
                    text-4xl
                    font-bold
                    "
                >

                    AI Analytics Dashboard

                </h1>


                <p
                    className="
                    text-gray-400
                    mt-3
                    "
                >

                    Real-time sentiment intelligence and model insights.

                </p>


            </motion.div>





            {/* Metric Cards */}


            <section
                className="
                grid
                md:grid-cols-2
                xl:grid-cols-4
                gap-6
                "
            >

                {
                    metrics.map(
                        (item,index)=>(

                            <MetricCard

                                key={index}

                                {...item}

                            />

                        )
                    )
                }

            </section>





            {/* Sentiment Overview */}


            <section
                className="
                mt-10
                grid
                lg:grid-cols-3
                gap-6
                "
            >

                {
                    sentimentData.map(
                        (item,index)=>(

                            <GlassCard

                                key={index}

                            >

                                <div
                                    className="
                                    flex
                                    items-center
                                    justify-between
                                    "
                                >

                                    <div>

                                        <h3
                                            className="
                                            text-gray-400
                                            "
                                        >

                                            {item.title}

                                        </h3>


                                        <p
                                            className="
                                            text-3xl
                                            font-bold
                                            mt-2
                                            "
                                        >

                                            {item.value}

                                        </p>


                                    </div>



                                    <div
                                        className="
                                        text-3xl
                                        text-cyan-400
                                        "
                                    >

                                        {item.icon}

                                    </div>


                                </div>


                                <div
                                    className="
                                    mt-5
                                    "
                                >

                                    <Badge
                                        variant={item.variant}
                                    >

                                        Sentiment

                                    </Badge>


                                </div>


                            </GlassCard>

                        )
                    )
                }

            </section>







            {/* AI Model Performance */}


            <section
                className="
                mt-10
                "
            >


                <GlassCard>


                    <div
                        className="
                        flex
                        justify-between
                        items-center
                        mb-6
                        "
                    >

                        <h2
                            className="
                            text-xl
                            font-semibold
                            "
                        >

                            Transformer Model Performance

                        </h2>


                        <Badge variant="primary">

                            Live

                        </Badge>


                    </div>



                    <div
                        className="
                        space-y-6
                        "
                    >


                        <ProgressBar

                            label="Accuracy"

                            value={96}

                            variant="primary"

                        />


                        <ProgressBar

                            label="Precision"

                            value={94}

                            variant="success"

                        />


                        <ProgressBar

                            label="Recall"

                            value={92}

                            variant="purple"

                        />


                    </div>



                </GlassCard>


            </section>






            {/* Recent Activity */}


            <section
                className="
                mt-10
                "
            >

                <GlassCard>


                    <div
                        className="
                        flex
                        items-center
                        gap-3
                        "
                    >

                        <FaChartLine
                            className="
                            text-cyan-400
                            text-xl
                            "
                        />


                        <h2
                            className="
                            text-xl
                            font-semibold
                            "
                        >

                            Recent AI Activity

                        </h2>


                    </div>



                    <div
                        className="
                        mt-6
                        space-y-4
                        "
                    >

                        <p className="text-gray-300">

                            ✓ 1,250 customer reviews analyzed today

                        </p>


                        <p className="text-gray-300">

                            ✓ Sentiment model retrained successfully

                        </p>


                        <p className="text-gray-300">

                            ✓ New NLP insights generated

                        </p>


                    </div>


                </GlassCard>


            </section>



        </main>

    );

};


export default Dashboard;