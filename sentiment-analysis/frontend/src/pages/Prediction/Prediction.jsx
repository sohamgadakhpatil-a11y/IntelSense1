import React, { useState } from "react";

import { motion } from "framer-motion";

import { predictSentiment, submitFeedback } from "../../services/api";
import { useAuth } from "../../context/AuthContext";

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
import Textarea from "../../components/ui/TextArea";
import MetricCard from "../../components/ui/MetricCard";



const Prediction = () => {


    const [text, setText] = useState("");

    const [prediction, setPrediction] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [saved, setSaved] = useState(false);
    const [saving, setSaving] = useState(false);
    const [saveMessage, setSaveMessage] = useState("");

    const { isAuthenticated } = useAuth();

    const mapPrediction = (response) => {
        const sentiment = response?.sentiment || "Neutral";
        const confidence = Math.round((response?.confidence || 0) * 100);

        const normalized = sentiment.toLowerCase();

        if (normalized === "negative") {
            return {
                sentiment,
                confidence,
                icon: <FaFrown />,
                variant: "danger",
            };
        }

        if (normalized === "positive") {
            return {
                sentiment,
                confidence,
                icon: <FaSmile />,
                variant: "success",
            };
        }

        return {
            sentiment: sentiment || "Neutral",
            confidence,
            icon: <FaMeh />,
            variant: "warning",
        };
    };

    const handlePrediction = async () => {
        if (!text.trim()) return;

        setLoading(true);
        setError("");
        setPrediction(null);

        try {
            const response = await predictSentiment(text.trim());
            setPrediction(mapPrediction(response));
            setSaved(false);
            setSaveMessage("");
        } catch (err) {
            console.error(err);
            setError(err?.response?.data?.message || "Unable to connect to the AI backend right now.");
        } finally {
            setLoading(false);
        }
    };

    const handleSavePrediction = async () => {
        if (!prediction || !text.trim()) return;

        setSaving(true);
        setSaveMessage("");

        try {
            await submitFeedback({
                feedbackText: text.trim(),
                rating: 5,
                language: "English",
                source: "Web",
            });
            setSaved(true);
            setSaveMessage("Prediction saved to your history.");
        } catch (err) {
            console.error(err);
            setSaveMessage(err?.response?.data?.message || "Unable to save prediction to history.");
        } finally {
            setSaving(false);
        }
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
                        loading={loading}
                        disabled={loading || !text.trim()}

                        className="
                        mt-6
                        w-full
                        "

                    >

                        <FaPaperPlane />

                        Analyze Sentiment

                    </Button>

                    {prediction && (
                        <div className="mt-4 space-y-3">
                            <Button
                                onClick={handleSavePrediction}
                                loading={saving}
                                disabled={saving || !isAuthenticated}
                                className="w-full"
                            >
                                {isAuthenticated ? "Save Prediction" : "Login to Save"}
                            </Button>

                            {saveMessage && (
                                <div className="text-sm text-gray-300">
                                    {saveMessage}
                                </div>
                            )}
                        </div>
                    )}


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



                    {error ? (
                        <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-300">
                            {error}
                        </div>
                    ) : prediction ? (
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


                    ) : (
                        <div
                            className="
                            text-center
                            text-gray-500
                            py-16
                            "
                        >
                            Submit feedback to generate prediction.
                        </div>
                    )}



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