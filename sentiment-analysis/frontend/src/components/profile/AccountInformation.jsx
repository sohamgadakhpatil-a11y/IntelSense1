import { motion } from "framer-motion";
import {
    FaUser,
    FaEnvelope,
    FaPhone,
    FaGraduationCap,
    FaMapMarkerAlt,
    FaCalendarAlt,
    FaIdBadge,
    FaShieldAlt,
    FaEdit,
} from "react-icons/fa";

const AccountInformation = () => {

    const account = {

        fullName: "Tanish Gadakh",

        username: "@tanishgadakh",

        email: "tanish@example.com",

        phone: "+91 9876543210",

        college: "AISSMS Polytechnic, Pune",

        location: "Pune, Maharashtra",

        accountType: "Premium",

        joined: "21 July 2026",

        verified: "Verified",

    };

    const details = [

        {
            label: "Full Name",
            value: account.fullName,
            icon: <FaUser />,
        },

        {
            label: "Username",
            value: account.username,
            icon: <FaIdBadge />,
        },

        {
            label: "Email Address",
            value: account.email,
            icon: <FaEnvelope />,
        },

        {
            label: "Phone Number",
            value: account.phone,
            icon: <FaPhone />,
        },

        {
            label: "College",
            value: account.college,
            icon: <FaGraduationCap />,
        },

        {
            label: "Location",
            value: account.location,
            icon: <FaMapMarkerAlt />,
        },

        {
            label: "Member Since",
            value: account.joined,
            icon: <FaCalendarAlt />,
        },

        {
            label: "Account Type",
            value: account.accountType,
            icon: <FaShieldAlt />,
        },

    ];

    return (

        <motion.div

            initial={{
                opacity: 0,
                y: 20,
            }}

            whileInView={{
                opacity: 1,
                y: 0,
            }}

            viewport={{
                once: true,
            }}

            className="
            bg-slate-900
            border
            border-slate-800
            rounded-3xl
            p-8
            "

        >

            {/* Header */}

            <div className="flex justify-between items-center mb-8">

                <div>

                    <h2 className="text-2xl font-bold">

                        Account Information

                    </h2>

                    <p className="text-gray-400 mt-2">

                        Manage your personal information

                    </p>

                </div>

                <button

                    className="
                    flex
                    items-center
                    gap-2
                    px-5
                    py-3
                    rounded-xl
                    bg-cyan-500
                    hover:bg-cyan-600
                    transition
                    "

                >

                    <FaEdit />

                    Edit

                </button>

            </div>

            {/* Information */}

            <div className="grid lg:grid-cols-2 gap-6">

                {

                    details.map((item, index) => (

                        <motion.div

                            key={index}

                            whileHover={{
                                scale: 1.02,
                            }}

                            className="
                            bg-slate-950
                            border
                            border-slate-800
                            rounded-2xl
                            p-6
                            "

                        >

                            <div className="flex items-center gap-4">

                                <div
                                    className="
                                    w-14
                                    h-14
                                    rounded-xl
                                    bg-cyan-500/10
                                    text-cyan-400
                                    flex
                                    items-center
                                    justify-center
                                    text-xl
                                    "
                                >

                                    {item.icon}

                                </div>

                                <div>

                                    <p className="text-gray-400 text-sm">

                                        {item.label}

                                    </p>

                                    <h3 className="font-semibold text-lg mt-1">

                                        {item.value}

                                    </h3>

                                </div>

                            </div>

                        </motion.div>

                    ))

                }

            </div>

            {/* Verification */}

            <motion.div

                whileHover={{
                    scale: 1.01,
                }}

                className="
                mt-8
                bg-green-500/10
                border
                border-green-500/30
                rounded-2xl
                p-6
                "

            >

                <div className="flex items-center gap-4">

                    <FaShieldAlt className="text-3xl text-green-400" />

                    <div>

                        <h3 className="text-xl font-semibold">

                            Account Verification

                        </h3>

                        <p className="text-gray-300 mt-2">

                            Your account has been successfully verified.
                            You have access to all IntelSense AI Premium
                            features.

                        </p>

                    </div>

                </div>

            </motion.div>

        </motion.div>

    );

};

export default AccountInformation;