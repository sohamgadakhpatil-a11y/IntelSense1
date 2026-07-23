import React, { useState } from "react";

import { motion } from "framer-motion";

import {
    FaBrain,
    FaRobot,
    FaChartLine,
    FaPaperPlane,
    FaCheckCircle,
    FaSmile,
    FaMeh,
    FaFrown,
} from "react-icons/fa";


// UI Components

import GlassCard from "../../components/ui/GlassCard";
import Badge from "../../components/ui/Badge";
import ProgressBar from "../../components/ui/ProgressBar";
import Button from "../../components/ui/Button";
import Textarea from "../../components/ui/Textarea";
import MetricCard from "../../components/ui/MetricCard";



const Prediction = () => {


    const [text, setText] = useState("");

    const [prediction, setPrediction] = useState(null);



    const handlePrediction = () => {


        if(!text.trim()) return;



        // Temporary AI prediction simulation
        // Replace with FastAPI backend API call later

        const results = [

            {
                sentiment:"Positive",
                confidence:94,
                icon:<FaSmile />,
                variant:"success",
            },

            {
                sentiment:"Neutral",
                confidence:78,
                icon:<FaMeh />,
                variant:"warning",
            },

            {
                sentiment:"Negative",
                confidence:89,
                icon:<FaFrown />,
                variant:"danger",
            },

        ];



        const random =
            results[
                Math.floor(
                    Math.random() * results.length
                )
                ];



        setPrediction(random);


    };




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
                    y:20
                }}

                animate={{
                    opacity:1,
                    y:0
                }}

                className="
                max-w-5xl
                mx-auto
                text-center
                mb-12
                "

            >

                <FaBrain
                    className="
                    mx-auto
                    text-cyan-400
                    text-5xl
                    mb-5
                    "
                />


                <h1
                    className="
                    text-4xl
                    md:text-5xl
                    font-bold
                    "
                >

                    AI Sentiment Prediction

                </h1>


                <p
                    className="
                    mt-4
                    text-gray-400
                    "
                >

                    Analyze customer feedback using
                    advanced NLP intelligence.

                </p>


            </motion.div>





            <div
                className="
                max-w-6xl
                mx-auto
                grid
                lg:grid-cols-2
                gap-8
                "
            >



                {/* Input Section */}


                <GlassCard
                    gradient
                >

                    <div
                        className="
                        flex
                        items-center
                        gap-3
                        mb-6
                        "
                    >

                        <FaRobot
                            className="
                            text-cyan-400
                            text-2xl
                            "
                        />

                        <h2
                            className="
                            text-2xl
                            font-semibold
                            "
                        >

                            Enter Feedback

                        </h2>

                    </div>




                    <Textarea

                        value={text}

                        onChange={(e)=>
                            setText(
                                e.target.value
                            )
                        }

                        placeholder="
                        Write customer feedback here...
                        "

                    />



                    <Button

                        onClick={
                            handlePrediction
                        }

                        className="
                        mt-6
                        w-full
                        "

                    >

                        <FaPaperPlane />

                        Analyze Sentiment

                    </Button>


                </GlassCard>







                {/* Result Section */}



                <GlassCard
                    gradient
                >


                    <h2
                        className="
                        text-2xl
                        font-semibold
                        mb-6
                        "
                    >

                        Prediction Result

                    </h2>



                    {
                        prediction
                            ?

                            <div
                                className="
                            space-y-6
                            "
                            >



                                <div
                                    className="
                                flex
                                items-center
                                justify-between
                                "
                                >

                                <span
                                    className="
                                    text-gray-400
                                    "
                                >

                                    Sentiment

                                </span>



                                    <Badge

                                        variant={
                                            prediction.variant
                                        }

                                        icon={
                                            prediction.icon
                                        }

                                    >

                                        {
                                            prediction.sentiment
                                        }

                                    </Badge>


                                </div>




                                <div>

                                    <div
                                        className="
                                    flex
                                    justify-between
                                    mb-3
                                    "
                                    >

                                    <span>
                                        Confidence
                                    </span>


                                        <span>
                                        {
                                            prediction.confidence
                                        }%
                                    </span>


                                    </div>


                                    <ProgressBar

                                        value={
                                            prediction.confidence
                                        }

                                        variant="primary"

                                    />


                                </div>




                                <div
                                    className="
                                flex
                                items-center
                                gap-3
                                text-green-400
                                "
                                >

                                    <FaCheckCircle />

                                    AI analysis completed

                                </div>



                            </div>


                            :


                            <div
                                className="
                            text-center
                            text-gray-500
                            py-16
                            "
                            >

                                Submit feedback to
                                generate prediction.


                            </div>

                    }



                </GlassCard>


            </div>





            {/* Metrics */}


            <section
                className="
                max-w-6xl
                mx-auto
                mt-12
                grid
                md:grid-cols-3
                gap-6
                "
            >


                <MetricCard

                    title="AI Model"

                    value="BERT"

                    icon={
                        <FaBrain />
                    }

                    description="
                    Transformer NLP model
                    "

                />



                <MetricCard

                    title="Predictions"

                    value="25K+"

                    icon={
                        <FaRobot />
                    }

                    description="
                    Sentiment analyses completed
                    "

                />



                <MetricCard

                    title="Accuracy"

                    value="96%"

                    icon={
                        <FaChartLine />
                    }

                    description="
                    Model performance
                    "

                />


            </section>



        </main>

    );

};



export default Prediction;