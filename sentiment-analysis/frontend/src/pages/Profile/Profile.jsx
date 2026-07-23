import React, { useState } from "react";

import { motion } from "framer-motion";

import {
    FaUser,
    FaEnvelope,
    FaCalendarAlt,
    FaBrain,
    FaChartLine,
    FaRobot,
    FaEdit,
    FaShieldAlt,
} from "react-icons/fa";


// UI Components

import GlassCard from "../../components/ui/GlassCard";
import Avatar from "../../components/ui/Avatar";
import Badge from "../../components/ui/Badge";
import Button from "../../components/ui/Button";
import MetricCard from "../../components/ui/MetricCard";
import ToggleSwitch from "../../components/ui/ToggleSwitch";



const Profile = () => {


    const [notifications,setNotifications] = useState(true);

    const [darkMode,setDarkMode] = useState(true);



    const user = {

        name:"Tanish Gadakh",

        email:"user@intelsense.ai",

        role:"AI Analyst",

        joined:"July 2026",

    };



    const metrics = [

        {
            title:"Total Predictions",
            value:"1,248",
            icon:<FaRobot />,
            change:"+15%",
            changeType:"up",
            color:"cyan",
        },


        {
            title:"Accuracy Score",
            value:"94.8%",
            icon:<FaChartLine />,
            change:"+4%",
            changeType:"up",
            color:"green",
        },


        {
            title:"AI Models Used",
            value:"8",
            icon:<FaBrain />,
            change:"+2",
            changeType:"up",
            color:"purple",
        },

    ];




    return (

        <main
            className="
            min-h-screen
            bg-slate-950
            text-white
            px-6
            py-24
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
                max-w-7xl
                mx-auto
                mb-10
                "
            >


                <h1
                    className="
                    text-4xl
                    font-bold
                    flex
                    items-center
                    gap-3
                    "
                >

                    <FaUser
                        className="
                        text-cyan-400
                        "
                    />

                    Profile

                </h1>


                <p
                    className="
                    text-gray-400
                    mt-2
                    "
                >

                    Manage your IntelSense AI account and preferences.

                </p>


            </motion.div>





            <div
                className="
                max-w-7xl
                mx-auto
                grid
                lg:grid-cols-3
                gap-8
                "
            >



                {/* Profile Card */}


                <GlassCard
                    className="
                    lg:col-span-1
                    "
                >


                    <div
                        className="
                        flex
                        flex-col
                        items-center
                        text-center
                        "
                    >


                        <Avatar

                            name={user.name}

                            size="xl"

                            showStatus={true}

                            status="online"

                        />



                        <h2
                            className="
                            mt-5
                            text-2xl
                            font-bold
                            "
                        >

                            {user.name}

                        </h2>



                        <Badge
                            variant="primary"
                            className="mt-3"
                        >

                            {user.role}

                        </Badge>



                        <div
                            className="
                            mt-6
                            space-y-3
                            text-gray-300
                            text-sm
                            "
                        >


                            <p
                                className="
                                flex
                                items-center
                                gap-3
                                "
                            >

                                <FaEnvelope
                                    className="text-cyan-400"
                                />

                                {user.email}

                            </p>



                            <p
                                className="
                                flex
                                items-center
                                gap-3
                                "
                            >

                                <FaCalendarAlt
                                    className="text-cyan-400"
                                />

                                Joined {user.joined}

                            </p>


                        </div>



                        <Button

                            className="
                            mt-6
                            w-full
                            "

                        >

                            <FaEdit />

                            Edit Profile

                        </Button>


                    </div>


                </GlassCard>






                {/* Right Section */}


                <div
                    className="
                    lg:col-span-2
                    space-y-8
                    "
                >



                    {/* Metrics */}


                    <div
                        className="
                        grid
                        md:grid-cols-3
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

                    </div>






                    {/* Settings */}


                    <GlassCard>


                        <h2
                            className="
                            text-xl
                            font-bold
                            mb-6
                            flex
                            items-center
                            gap-3
                            "
                        >

                            <FaShieldAlt
                                className="
                                text-cyan-400
                                "
                            />

                            Account Settings

                        </h2>




                        <div
                            className="
                            space-y-6
                            "
                        >



                            <ToggleSwitch

                                label="Notifications"

                                description="Receive AI analysis and account alerts."

                                checked={notifications}

                                onChange={setNotifications}

                            />



                            <ToggleSwitch

                                label="Dark Mode"

                                description="Use IntelSense AI dark interface."

                                checked={darkMode}

                                onChange={setDarkMode}

                            />


                        </div>


                    </GlassCard>






                    {/* AI Profile Summary */}


                    <GlassCard>


                        <h2
                            className="
                            text-xl
                            font-bold
                            mb-4
                            "
                        >

                            AI Activity Summary

                        </h2>



                        <p
                            className="
                            text-gray-400
                            leading-relaxed
                            "
                        >

                            Your profile has generated multiple sentiment
                            predictions using IntelSense AI transformer-based
                            NLP models. Continue analyzing customer feedback
                            to improve business intelligence.

                        </p>



                    </GlassCard>



                </div>


            </div>


        </main>

    );

};


export default Profile;