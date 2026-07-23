import React, { useState } from "react";

import { motion } from "framer-motion";

import {
    FaChartLine,
    FaSmile,
    FaFrown,
    FaMeh,
    FaRobot,
    FaDatabase,
    FaArrowUp,
} from "react-icons/fa";


// UI Components

import GlassCard from "../../components/ui/GlassCard";
import MetricCard from "../../components/ui/MetricCard";
import StatsCard from "../../components/ui/StatsCard";
import Badge from "../../components/ui/Badge";
import ProgressBar from "../../components/ui/ProgressBar";
import Dropdown from "../../components/ui/Dropdown";
import SearchInput from "../../components/ui/SearchInput";
import DatePicker from "../../components/ui/DatePicker";



const Analytics = () => {


    const [filter,setFilter] = useState("All");

    const [search,setSearch] = useState("");

    const [date,setDate] = useState(null);



    const sentimentData = [

        {
            title:"Positive Sentiment",
            value:"72%",
            icon:<FaSmile />,
            color:"green",
            change:"+8%"
        },

        {
            title:"Neutral Sentiment",
            value:"18%",
            icon:<FaMeh />,
            color:"cyan",
            change:"+2%"
        },

        {
            title:"Negative Sentiment",
            value:"10%",
            icon:<FaFrown />,
            color:"orange",
            change:"-4%"
        },

    ];



    const metrics = [

        {
            title:"Total Predictions",
            value:"24,560",
            icon:<FaRobot />,
            change:"+12%",
            color:"cyan",
            description:"AI sentiment predictions processed"
        },


        {
            title:"Model Accuracy",
            value:"96.8%",
            icon:<FaChartLine />,
            change:"+3%",
            color:"green",
            description:"Transformer model performance"
        },


        {
            title:"Dataset Size",
            value:"1.2M",
            icon:<FaDatabase />,
            change:"+15%",
            color:"purple",
            description:"Training and analysis records"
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

                    Analyze customer emotions and AI sentiment performance.

                </p>


            </motion.div>




            {/* Filters */}


            <GlassCard
                className="mb-10"
            >

                <div
                    className="
                    grid
                    md:grid-cols-3
                    gap-5
                    "
                >


                    <SearchInput

                        value={search}

                        onChange={setSearch}

                        placeholder="Search predictions..."

                    />



                    <Dropdown

                        label="Sentiment Filter"

                        options={[
                            "All",
                            "Positive",
                            "Negative",
                            "Neutral"
                        ]}

                        value={filter}

                        onChange={setFilter}

                    />



                    <DatePicker

                        value={date}

                        onChange={setDate}

                        placeholder="Select Date"

                    />


                </div>


            </GlassCard>





            {/* Metrics */}


            <section
                className="
                grid
                md:grid-cols-3
                gap-6
                mb-10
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
                grid
                md:grid-cols-3
                gap-6
                mb-10
                "
            >


                {
                    sentimentData.map(
                        (item,index)=>(


                            <StatsCard

                                key={index}

                                {...item}

                            />


                        )
                    )
                }


            </section>







            {/* AI Confidence */}


            <GlassCard
                className="
                mb-10
                "
            >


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

                        AI Model Confidence

                    </h2>


                    <Badge
                        variant="success"
                    >

                        Stable Model

                    </Badge>


                </div>



                <ProgressBar

                    value={96}

                    label="Transformer Accuracy"

                    variant="gradient"

                    showValue

                />


            </GlassCard>






            {/* Analytics Chart Area */}


            <div
                className="
                grid
                lg:grid-cols-2
                gap-6
                "
            >


                <GlassCard>


                    <h2
                        className="
                        text-xl
                        font-semibold
                        mb-6
                        "
                    >

                        Sentiment Distribution

                    </h2>



                    <div
                        className="
                        h-64
                        flex
                        items-center
                        justify-center
                        text-gray-400
                        "
                    >

                        Chart Component Integration Ready

                    </div>


                </GlassCard>





                <GlassCard>


                    <h2
                        className="
                        text-xl
                        font-semibold
                        mb-6
                        "
                    >

                        Prediction Growth

                    </h2>



                    <div
                        className="
                        h-64
                        flex
                        items-center
                        justify-center
                        text-gray-400
                        "
                    >

                        Analytics Graph Integration Ready

                    </div>


                </GlassCard>


            </div>




        </main>

    );

};


export default Analytics;