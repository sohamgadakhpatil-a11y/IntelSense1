import React, { useState } from "react";

import { motion } from "framer-motion";

import {
    FaBrain,
    FaRobot,
    FaChartLine,
    FaCheckCircle,
    FaPaperPlane,
} from "react-icons/fa";


// UI Components

import GlassCard from "../../components/ui/GlassCard";
import Badge from "../../components/ui/Badge";
import ProgressBar from "../../components/ui/ProgressBar";
import Button from "../../components/ui/Button";



const Analyzer = () => {


    const [feedback, setFeedback] = useState("");

    const [result, setResult] = useState(null);



    const analyzeSentiment = () => {


        if(!feedback.trim()) return;



        // Temporary AI response
        // Replace later with FastAPI model API

        const predictions = [

            {
                sentiment:"Positive",
                confidence:92,
                color:"success",
            },

            {
                sentiment:"Neutral",
                confidence:76,
                color:"warning",
            },

            {
                sentiment:"Negative",
                confidence:88,
                color:"danger",
            },

        ];



        const random =
            predictions[
                Math.floor(
                    Math.random() *
                    predictions.length
                )
                ];



        setResult(random);

    };



    return (

        <div
            className="
            min-h-screen
            bg-slate-950
            text-white
            p-6
            md:p-10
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
                    text-3xl
                    md:text-5xl
                    font-bold
                    flex
                    items-center
                    gap-3
                    "
                >

                    <FaBrain
                        className="
                        text-cyan-400
                        "
                    />

                    Sentiment Analyzer

                </h1>



                <p
                    className="
                    text-gray-400
                    mt-3
                    "
                >

                    Analyze customer emotions using
                    AI powered Natural Language Processing.

                </p>


            </motion.div>




            <div
                className="
                grid
                lg:grid-cols-2
                gap-8
                "
            >



                {/* Input Section */}


                <GlassCard
                    glow
                >


                    <div
                        className="
                        flex
                        items-center
                        gap-3
                        mb-5
                        "
                    >

                        <FaRobot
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

                            Customer Feedback

                        </h2>


                    </div>



                    <textarea

                        value={feedback}

                        onChange={(e)=>
                            setFeedback(e.target.value)
                        }

                        placeholder="
                        Enter customer review or feedback...
                        "

                        rows="8"

                        className="
                        w-full
                        rounded-2xl
                        bg-slate-900
                        border
                        border-white/10
                        p-5
                        text-white
                        outline-none
                        focus:border-cyan-400
                        "

                    />




                    <div
                        className="
                        mt-5
                        "
                    >

                        <Button
                            onClick={analyzeSentiment}
                        >

                            <span
                                className="
                                flex
                                items-center
                                gap-2
                                "
                            >

                                <FaPaperPlane />

                                Analyze Sentiment

                            </span>

                        </Button>


                    </div>



                </GlassCard>





                {/* Result Section */}


                <GlassCard
                    glow
                >


                    <div
                        className="
                        flex
                        items-center
                        gap-3
                        mb-6
                        "
                    >

                        <FaChartLine
                            className="
                            text-purple-400
                            "
                        />


                        <h2
                            className="
                            text-xl
                            font-semibold
                            "
                        >

                            AI Prediction Result

                        </h2>


                    </div>





                    {
                        result
                            ?

                            <motion.div

                                initial={{
                                    opacity:0,
                                    scale:0.9
                                }}

                                animate={{
                                    opacity:1,
                                    scale:1
                                }}

                            >


                                <div
                                    className="
                                flex
                                justify-between
                                items-center
                                mb-6
                                "
                                >

                                    <Badge
                                        variant={
                                            result.color
                                        }
                                    >

                                        {result.sentiment}

                                    </Badge>


                                    <FaCheckCircle
                                        className="
                                    text-green-400
                                    text-2xl
                                    "
                                    />


                                </div>



                                <h3
                                    className="
                                text-gray-400
                                mb-3
                                "
                                >

                                    Confidence Score

                                </h3>



                                <ProgressBar

                                    value={
                                        result.confidence
                                    }

                                    variant={
                                        result.color
                                    }

                                />



                                <div
                                    className="
                                mt-8
                                p-5
                                rounded-2xl
                                bg-slate-900/70
                                border
                                border-white/10
                                "
                                >

                                    <p
                                        className="
                                    text-gray-400
                                    "
                                    >

                                        AI Model

                                    </p>


                                    <h3
                                        className="
                                    text-lg
                                    font-semibold
                                    mt-2
                                    "
                                    >

                                        Transformer NLP Model

                                    </h3>


                                </div>


                            </motion.div>


                            :


                            <div
                                className="
                            h-full
                            flex
                            items-center
                            justify-center
                            text-gray-500
                            "
                            >

                                Enter feedback to generate AI prediction

                            </div>


                    }



                </GlassCard>



            </div>



        </div>

    );

};


export default Analyzer;