import { motion } from "framer-motion";
import {
    FaUserCircle,
    FaEnvelope,
    FaPhoneAlt,
    FaGraduationCap,
    FaCalendarAlt,
    FaRobot,
    FaMapMarkerAlt,
    FaAward,
} from "react-icons/fa";

const ProfileCard = () => {

    const profile = {

        name: "Tanish Gadakh",

        role: "AI & Machine Learning Student",

        email: "tanish@example.com",

        phone: "+91 9876543210",

        college: "AISSMS Polytechnic, Pune",

        location: "Pune, Maharashtra",

        joined: "July 2026",

        predictions: "18,542",

        accuracy: "96.82%",

    };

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

            whileHover={{
                y: -5,
            }}

            viewport={{
                once: true,
            }}

            className="
            bg-slate-900
            border
            border-slate-800
            rounded-3xl
            overflow-hidden
            shadow-xl
            "

        >

            {/* Cover */}

            <div
                className="
                h-36
                bg-gradient-to-r
                from-cyan-500
                via-blue-600
                to-purple-700
                "
            />

            {/* Avatar */}

            <div className="relative px-8">

                <div
                    className="
                    absolute
                    -top-16
                    left-8
                    w-32
                    h-32
                    rounded-full
                    border-4
                    border-slate-900
                    bg-slate-800
                    flex
                    items-center
                    justify-center
                    "
                >

                    <FaUserCircle className="text-8xl text-cyan-400" />

                </div>

            </div>

            <div className="pt-20 px-8 pb-8">

                <div className="flex justify-between items-start flex-wrap gap-4">

                    <div>

                        <h2 className="text-3xl font-bold">

                            {profile.name}

                        </h2>

                        <p className="text-cyan-400 mt-2">

                            {profile.role}

                        </p>

                    </div>

                    <span
                        className="
                        bg-green-500/10
                        text-green-400
                        px-4
                        py-2
                        rounded-full
                        text-sm
                        "
                    >

                        Active

                    </span>

                </div>

                <div className="grid md:grid-cols-2 gap-5 mt-8">

                    <div className="flex items-center gap-3">

                        <FaEnvelope className="text-cyan-400"/>

                        <span>{profile.email}</span>

                    </div>

                    <div className="flex items-center gap-3">

                        <FaPhoneAlt className="text-cyan-400"/>

                        <span>{profile.phone}</span>

                    </div>

                    <div className="flex items-center gap-3">

                        <FaGraduationCap className="text-cyan-400"/>

                        <span>{profile.college}</span>

                    </div>

                    <div className="flex items-center gap-3">

                        <FaMapMarkerAlt className="text-cyan-400"/>

                        <span>{profile.location}</span>

                    </div>

                    <div className="flex items-center gap-3">

                        <FaCalendarAlt className="text-cyan-400"/>

                        <span>Joined {profile.joined}</span>

                    </div>

                    <div className="flex items-center gap-3">

                        <FaRobot className="text-cyan-400"/>

                        <span>

                            {profile.predictions} Predictions

                        </span>

                    </div>

                </div>

                {/* AI Stats */}

                <div className="grid md:grid-cols-2 gap-5 mt-10">

                    <div
                        className="
                        bg-slate-950
                        border
                        border-slate-800
                        rounded-2xl
                        p-6
                        text-center
                        "
                    >

                        <FaRobot className="text-cyan-400 text-4xl mx-auto"/>

                        <h3 className="mt-4 text-gray-400">

                            Total Predictions

                        </h3>

                        <p className="text-4xl font-bold mt-3">

                            {profile.predictions}

                        </p>

                    </div>

                    <div
                        className="
                        bg-slate-950
                        border
                        border-slate-800
                        rounded-2xl
                        p-6
                        text-center
                        "
                    >

                        <FaAward className="text-yellow-400 text-4xl mx-auto"/>

                        <h3 className="mt-4 text-gray-400">

                            Best Accuracy

                        </h3>

                        <p className="text-4xl font-bold mt-3 text-green-400">

                            {profile.accuracy}

                        </p>

                    </div>

                </div>

            </div>

        </motion.div>

    );

};

export default ProfileCard;