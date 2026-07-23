import { motion } from "framer-motion";

const DashboardCard = ({
                           title,
                           value,
                           icon,
                           color,
                           change
                       }) => {

    return (

        <motion.div

            whileHover={{
                y: -8,
                scale: 1.02
            }}

            className="bg-slate-900 border border-slate-800 rounded-2xl p-6"

        >

            <div className="flex justify-between items-center">

                <div>

                    <p className="text-gray-400 text-sm">
                        {title}
                    </p>

                    <h2 className="text-3xl font-bold mt-2">
                        {value}
                    </h2>

                    <p className="text-green-400 mt-3 text-sm">
                        {change}
                    </p>

                </div>

                <div
                    className={`w-16 h-16 rounded-2xl flex items-center justify-center text-3xl ${color}`}
                >
                    {icon}
                </div>

            </div>

        </motion.div>

    );

};

export default DashboardCard;