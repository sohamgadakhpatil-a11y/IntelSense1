import { motion } from "framer-motion";
import {
    ResponsiveContainer,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    Cell,
} from "recharts";
import { FaChartBar } from "react-icons/fa";

const data = [
    {
        sentiment: "Positive",
        actual: 1245,
        predicted: 1228,
    },
    {
        sentiment: "Neutral",
        actual: 468,
        predicted: 451,
    },
    {
        sentiment: "Negative",
        actual: 587,
        predicted: 604,
    },
];

const actualColors = [
    "#06B6D4",
    "#06B6D4",
    "#06B6D4",
];

const predictedColors = [
    "#8B5CF6",
    "#8B5CF6",
    "#8B5CF6",
];

const ClassificationChart = () => {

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
            rounded-2xl
            p-8
            "

        >

            <div className="flex items-center gap-3 mb-8">

                <FaChartBar className="text-cyan-400 text-2xl"/>

                <div>

                    <h2 className="text-2xl font-bold">

                        Classification Performance

                    </h2>

                    <p className="text-gray-400">

                        Actual vs Predicted Sentiment Distribution

                    </p>

                </div>

            </div>

            <div className="h-[420px]">

                <ResponsiveContainer
                    width="100%"
                    height="100%"
                >

                    <BarChart
                        data={data}
                    >

                        <CartesianGrid
                            strokeDasharray="3 3"
                            stroke="#334155"
                        />

                        <XAxis
                            dataKey="sentiment"
                            stroke="#CBD5E1"
                        />

                        <YAxis
                            stroke="#CBD5E1"
                        />

                        <Tooltip
                            contentStyle={{
                                background: "#0F172A",
                                border: "1px solid #334155",
                                borderRadius: "12px",
                                color: "#fff",
                            }}
                        />

                        <Legend />

                        <Bar
                            dataKey="actual"
                            radius={[8,8,0,0]}
                            name="Actual"
                        >

                            {

                                data.map((entry,index)=>(

                                    <Cell
                                        key={index}
                                        fill={actualColors[index]}
                                    />

                                ))

                            }

                        </Bar>

                        <Bar
                            dataKey="predicted"
                            radius={[8,8,0,0]}
                            name="Predicted"
                        >

                            {

                                data.map((entry,index)=>(

                                    <Cell
                                        key={index}
                                        fill={predictedColors[index]}
                                    />

                                ))

                            }

                        </Bar>

                    </BarChart>

                </ResponsiveContainer>

            </div>

            <div className="grid md:grid-cols-3 gap-5 mt-8">

                <div className="bg-slate-950 rounded-xl p-5 text-center">

                    <h3 className="text-gray-400">

                        Positive Accuracy

                    </h3>

                    <p className="text-3xl font-bold text-green-400 mt-2">

                        98.6%

                    </p>

                </div>

                <div className="bg-slate-950 rounded-xl p-5 text-center">

                    <h3 className="text-gray-400">

                        Neutral Accuracy

                    </h3>

                    <p className="text-3xl font-bold text-yellow-400 mt-2">

                        96.4%

                    </p>

                </div>

                <div className="bg-slate-950 rounded-xl p-5 text-center">

                    <h3 className="text-gray-400">

                        Negative Accuracy

                    </h3>

                    <p className="text-3xl font-bold text-red-400 mt-2">

                        97.8%

                    </p>

                </div>

            </div>

        </motion.div>

    );

};

export default ClassificationChart;