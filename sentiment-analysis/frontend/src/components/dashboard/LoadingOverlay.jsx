import { FaBrain } from "react-icons/fa";
import { motion } from "framer-motion";

const LoadingOverlay = () => {
    return (

        <div
            className="
      absolute
      inset-0
      bg-slate-950/80
      backdrop-blur-sm
      z-50
      flex
      items-center
      justify-center
      rounded-2xl
      "
        >

            <div className="text-center">

                <motion.div

                    animate={{
                        rotate:360
                    }}

                    transition={{
                        repeat:Infinity,
                        duration:2,
                        ease:"linear"
                    }}

                    className="
          w-24
          h-24
          rounded-full
          border-4
          border-cyan-500
          border-t-transparent
          flex
          items-center
          justify-center
          mx-auto
          "

                >

                    <FaBrain
                        className="
            text-4xl
            text-cyan-400
            "
                    />

                </motion.div>

                <motion.h2

                    animate={{
                        opacity:[0.5,1,0.5]
                    }}

                    transition={{
                        repeat:Infinity,
                        duration:1.5
                    }}

                    className="
          text-2xl
          font-bold
          mt-8
          "

                >

                    IntelSense AI is Thinking...

                </motion.h2>

                <p
                    className="
          text-gray-400
          mt-3
          "
                >

                    Running Transformer Model

                </p>

            </div>

        </div>

    );
};

export default LoadingOverlay;