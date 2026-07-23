import React from "react";

import { motion } from "framer-motion";

import {
    FaUsers,
    FaRobot,
    FaChartLine,
    FaDatabase,
    FaShieldAlt,
    FaUserCheck,
    FaExclamationTriangle,
    FaServer,
} from "react-icons/fa";


import MetricCard from "../../components/ui/MetricCard";
import GlassCard from "../../components/ui/GlassCard";
import Badge from "../../components/ui/Badge";



const Admin = () => {


    const metrics = [

        {
            title:"Total Users",
            value:"12,540",
            icon:<FaUsers />,
            change:"+12%",
            changeType:"up",
            color:"cyan",
        },


        {
            title:"AI Predictions",
            value:"84,920",
            icon:<FaRobot />,
            change:"+18%",
            changeType:"up",
            color:"purple",
        },


        {
            title:"Model Accuracy",
            value:"96.8%",
            icon:<FaChartLine />,
            change:"+2.4%",
            changeType:"up",
            color:"green",
        },


        {
            title:"Database Records",
            value:"1.2M",
            icon:<FaDatabase />,
            change:"+8%",
            changeType:"up",
            color:"orange",
        },

    ];



    const users = [

        {
            name:"Rahul Sharma",
            email:"rahul@example.com",
            role:"User",
            status:"Active",
        },


        {
            name:"Admin Account",
            email:"admin@intelsense.ai",
            role:"Admin",
            status:"Active",
        },


        {
            name:"Priya Mehta",
            email:"priya@example.com",
            role:"Analyst",
            status:"Pending",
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
                    bg-gradient-to-r
                    from-cyan-400
                    to-blue-500
                    bg-clip-text
                    text-transparent
                    "
                >
                    Admin Dashboard
                </h1>


                <p
                    className="
                    text-gray-400
                    mt-3
                    "
                >
                    Manage IntelSense AI users, models, analytics and system activity.
                </p>


            </motion.div>





            {/* Metrics */}


            <section
                className="
                grid
                md:grid-cols-2
                xl:grid-cols-4
                gap-6
                mb-10
                "
            >

                {
                    metrics.map((item,index)=>(

                        <MetricCard

                            key={index}

                            {...item}

                        />

                    ))
                }


            </section>





            {/* Main Content */}


            <section
                className="
                grid
                lg:grid-cols-3
                gap-6
                "
            >



                {/* User Management */}


                <GlassCard
                    className="
                    lg:col-span-2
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
                            User Management
                        </h2>


                        <Badge
                            variant="primary"
                        >
                            Admin Control
                        </Badge>


                    </div>





                    <div
                        className="
                        space-y-4
                        "
                    >


                        {
                            users.map((user,index)=>(


                                <div
                                    key={index}

                                    className="
                                flex
                                justify-between
                                items-center
                                p-4
                                rounded-xl
                                bg-slate-900/70
                                border
                                border-white/10
                                "
                                >


                                    <div>

                                        <h3
                                            className="
                                        font-medium
                                        "
                                        >
                                            {user.name}
                                        </h3>


                                        <p
                                            className="
                                        text-sm
                                        text-gray-400
                                        "
                                        >
                                            {user.email}
                                        </p>

                                    </div>




                                    <div
                                        className="
                                    flex
                                    gap-3
                                    items-center
                                    "
                                    >


                                        <Badge
                                            variant={
                                                user.status==="Active"
                                                    ?
                                                    "success"
                                                    :
                                                    "warning"
                                            }
                                        >

                                            {user.status}

                                        </Badge>


                                        <span
                                            className="
                                        text-sm
                                        text-cyan-400
                                        "
                                        >

                                        {user.role}

                                    </span>


                                    </div>


                                </div>


                            ))
                        }


                    </div>


                </GlassCard>







                {/* System Status */}


                <GlassCard>


                    <h2
                        className="
                        text-xl
                        font-semibold
                        mb-6
                        "
                    >
                        System Status
                    </h2>



                    <div
                        className="
                        space-y-5
                        "
                    >


                        <StatusItem
                            icon={<FaServer />}
                            title="Server"
                            status="Online"
                        />


                        <StatusItem
                            icon={<FaRobot />}
                            title="AI Model"
                            status="Running"
                        />


                        <StatusItem
                            icon={<FaShieldAlt />}
                            title="Security"
                            status="Protected"
                        />


                        <StatusItem
                            icon={<FaExclamationTriangle />}
                            title="Alerts"
                            status="2 Pending"
                        />



                    </div>


                </GlassCard>



            </section>


        </main>

    );

};





const StatusItem = ({
                        icon,
                        title,
                        status
                    }) => {


    return (

        <div
            className="
            flex
            items-center
            justify-between
            p-4
            rounded-xl
            bg-slate-900
            border
            border-white/10
            "
        >


            <div
                className="
                flex
                items-center
                gap-3
                "
            >

                <span
                    className="
                    text-cyan-400
                    "
                >

                    {icon}

                </span>


                <span>
                    {title}
                </span>


            </div>


            <span
                className="
                text-green-400
                text-sm
                "
            >

                {status}

            </span>


        </div>

    );

};



export default Admin;