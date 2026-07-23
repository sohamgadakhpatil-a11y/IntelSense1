import { motion } from "framer-motion";

const ConfidenceBar = ({
                           value = 97.6,
                       }) => {

    return (

        <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6">

            <div className="flex justify-between mb-4">

                <h3 className="font-semibold">
                    Confidence Score
                </h3>

                <span className="text-cyan-400 font-bold">
          {value}%
        </span>

            </div>

            <div className="h-5 bg-slate-800 rounded-full overflow-hidden">

                <motion.div

                    initial={{ width:0 }}

                    animate={{
                        width:`${value}%`
                    }}

                    transition={{
                        duration:1
                    }}

                    className="
          h-full
          rounded-full
          bg-gradient-to-r
          from-cyan-500
          to-blue-600
          "

                />

            </div>

        </div>

    );

};

export default ConfidenceBar;