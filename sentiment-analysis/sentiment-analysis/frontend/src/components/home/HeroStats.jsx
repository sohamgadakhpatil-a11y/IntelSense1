import { motion } from "framer-motion";

const stats = [

    {
        number: "250K+",
        title: "Predictions",
        color: "text-cyan-400"
    },

    {
        number: "98.7%",
        title: "Accuracy",
        color: "text-green-400"
    },

    {
        number: "< 0.5s",
        title: "Response Time",
        color: "text-yellow-400"
    },

    {
        number: "24/7",
        title: "AI Online",
        color: "text-purple-400"
    }

];

const HeroStats = () => {

    return (

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">

            {

                stats.map((item, index) => (

                    <motion.div

                        key={index}

                        initial={{
                            opacity:0,
                            y:40
                        }}

                        whileInView={{
                            opacity:1,
                            y:0
                        }}

                        transition={{
                            duration:.5,
                            delay:index*.15
                        }}

                        viewport={{
                            once:true
                        }}

                        whileHover={{
                            y:-10,
                            scale:1.05
                        }}

                        className="glass rounded-3xl p-6 text-center border border-white/10"

                    >

                        <h2 className={`text-4xl font-black ${item.color}`}>

                            {item.number}

                        </h2>

                        <p className="mt-3 text-slate-400">

                            {item.title}

                        </p>

                    </motion.div>

                ))

            }

        </div>

    );

};

export default HeroStats;