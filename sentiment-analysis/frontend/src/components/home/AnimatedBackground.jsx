import { motion } from "framer-motion";

const AnimatedBackground = () => {

    const particles = Array.from({ length: 25 });

    return (

        <div className="absolute inset-0 overflow-hidden">

            {/* Main Gradient */}

            <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-black" />

            {/* Top Left Glow */}

            <motion.div

                animate={{
                    x: [0, 120, 0],
                    y: [0, 80, 0],
                    scale: [1, 1.2, 1],
                }}

                transition={{
                    duration: 18,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}

                className="absolute -top-40 -left-40 h-[500px] w-[500px] rounded-full bg-cyan-500/20 blur-[140px]"

            />

            {/* Bottom Right Glow */}

            <motion.div

                animate={{
                    x: [0, -120, 0],
                    y: [0, -70, 0],
                    scale: [1, 1.15, 1],
                }}

                transition={{
                    duration: 22,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}

                className="absolute -bottom-52 -right-52 h-[600px] w-[600px] rounded-full bg-purple-600/20 blur-[180px]"

            />

            {/* Center Glow */}

            <motion.div

                animate={{
                    scale: [1, 1.4, 1],
                    opacity: [0.3, 0.7, 0.3],
                }}

                transition={{
                    duration: 10,
                    repeat: Infinity,
                }}

                className="absolute left-1/2 top-1/2 h-[350px] w-[350px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/10 blur-[120px]"

            />

            {/* Floating Particles */}

            {

                particles.map((_, index) => (

                    <motion.div

                        key={index}

                        className="absolute rounded-full bg-cyan-400"

                        style={{

                            width: Math.random() * 6 + 2,

                            height: Math.random() * 6 + 2,

                            left: `${Math.random() * 100}%`,

                            top: `${Math.random() * 100}%`,

                        }}

                        animate={{

                            y: [0, -120, 0],

                            opacity: [0.2, 1, 0.2],

                            scale: [1, 1.6, 1],

                        }}

                        transition={{

                            duration: 6 + Math.random() * 6,

                            repeat: Infinity,

                            delay: Math.random() * 5,

                        }}

                    />

                ))

            }

            {/* Grid Overlay */}

            <div

                className="absolute inset-0 opacity-[0.06]"

                style={{

                    backgroundImage: `
                        linear-gradient(rgba(255,255,255,.15) 1px, transparent 1px),
                        linear-gradient(90deg, rgba(255,255,255,.15) 1px, transparent 1px)
                    `,

                    backgroundSize: "60px 60px",

                }}

            />
            {/* Orbit Ring */}

            <motion.div

                animate={{
                    rotate: 360,
                }}

                transition={{
                    duration: 35,
                    repeat: Infinity,
                    ease: "linear",
                }}

                className="absolute left-1/2 top-1/2 h-[650px] w-[650px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-500/10"

            >

                <motion.div

                    animate={{
                        scale: [1, 1.3, 1],
                    }}

                    transition={{
                        duration: 3,
                        repeat: Infinity,
                    }}

                    className="absolute -top-3 left-1/2 h-6 w-6 rounded-full bg-cyan-400 shadow-[0_0_30px_#22d3ee]"

                />

            </motion.div>

            {/* Second Orbit */}

            <motion.div

                animate={{
                    rotate: -360,
                }}

                transition={{
                    duration: 45,
                    repeat: Infinity,
                    ease: "linear",
                }}

                className="absolute left-1/2 top-1/2 h-[480px] w-[480px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-purple-500/10"

            >

                <div

                    className="absolute bottom-0 left-1/2 h-5 w-5 rounded-full bg-purple-400 shadow-[0_0_25px_#a855f7]"

                />

            </motion.div>

            {/* Floating Glass Panel */}

            <motion.div

                animate={{
                    y: [0, -20, 0],
                }}

                transition={{
                    duration: 7,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}

                className="absolute top-32 right-24 h-32 w-32 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-2xl"

            />

            {/* Bottom Glass */}

            <motion.div

                animate={{
                    y: [0, 20, 0],
                }}

                transition={{
                    duration: 8,
                    repeat: Infinity,
                }}

                className="absolute bottom-24 left-20 h-40 w-40 rounded-[40px] border border-cyan-500/10 bg-cyan-500/5 backdrop-blur-xl"

            />

            {/* Neural Network Lines */}

            <svg

                className="absolute inset-0 h-full w-full opacity-20"

                xmlns="http://www.w3.org/2000/svg"

            >

                <line
                    x1="15%"
                    y1="25%"
                    x2="35%"
                    y2="45%"
                    stroke="#22d3ee"
                    strokeWidth="1"
                />

                <line
                    x1="35%"
                    y1="45%"
                    x2="55%"
                    y2="28%"
                    stroke="#22d3ee"
                    strokeWidth="1"
                />

                <line
                    x1="55%"
                    y1="28%"
                    x2="78%"
                    y2="40%"
                    stroke="#22d3ee"
                    strokeWidth="1"
                />

                <line
                    x1="40%"
                    y1="70%"
                    x2="65%"
                    y2="55%"
                    stroke="#8b5cf6"
                    strokeWidth="1"
                />

                <line
                    x1="20%"
                    y1="60%"
                    x2="40%"
                    y2="70%"
                    stroke="#8b5cf6"
                    strokeWidth="1"
                />

            </svg>

            {/* Network Nodes */}

            <div className="absolute left-[15%] top-[25%] h-3 w-3 rounded-full bg-cyan-400 shadow-[0_0_18px_#22d3ee]" />

            <div className="absolute left-[35%] top-[45%] h-3 w-3 rounded-full bg-cyan-400 shadow-[0_0_18px_#22d3ee]" />

            <div className="absolute left-[55%] top-[28%] h-3 w-3 rounded-full bg-cyan-400 shadow-[0_0_18px_#22d3ee]" />

            <div className="absolute left-[78%] top-[40%] h-3 w-3 rounded-full bg-cyan-400 shadow-[0_0_18px_#22d3ee]" />

            <div className="absolute left-[40%] top-[70%] h-3 w-3 rounded-full bg-purple-400 shadow-[0_0_18px_#a855f7]" />

            <div className="absolute left-[65%] top-[55%] h-3 w-3 rounded-full bg-purple-400 shadow-[0_0_18px_#a855f7]" />

        </div>

    );

};

export default AnimatedBackground;