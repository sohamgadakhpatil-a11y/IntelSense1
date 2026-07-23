import { motion } from "framer-motion";
import {
    ResponsiveContainer,
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ReferenceLine,
} from "recharts";
import {
    FaChartLine,
    FaAward,
} from "react-icons/fa";

const rocData = [
    { fpr: 0.00, tpr: 0.00 },
    { fpr: 0.02, tpr: 0.34 },
    { fpr: 0.05, tpr: 0.58 },
    { fpr: 0.08, tpr: 0.71 },
    { fpr: 0.12, tpr: 0.82 },
    { fpr: 0.18, tpr: 0.90 },
    { fpr: 0.25, tpr: 0.95 },
    { fpr: 0.40, tpr: 0.98 },
    { fpr: 0.60, tpr: 0.995 },
    { fpr: 1.00, tpr: 1.00 },
];

const ROCCurve = () => {

    return (

        <motion.div

            initial={{ opacity: 0, y: 20 }}

            whileInView={{ opacity: 1, y: 0 }}

            viewport={{ once: true }}

            className="
            bg-slate-900
            border
            border-slate-800
            rounded-2xl
            p-8
            "

        >

            <div className="flex items-center justify-between mb-8">

                <div className="flex items-center gap-3">

                    <FaChartLine className="text-cyan-400 text-2xl"/>

                    <div>

                        <h2 className="text-2xl font-bold">

                            ROC Curve

                        </h2>

                        <p className="text-gray-400">

                            Receiver Operating Characteristic

                        </p>

                    </div>

                </div>

                <div
                    className="
                    flex
                    items-center
                    gap-2
                    bg-cyan-500/10
                    border
                    border-cyan-500/30
                    px-4
                    py-2
                    rounded-xl
                    "
                >

                    <FaAward className="text-cyan-400"/>

                    <span className="font-semibold">

                        AUC = 0.982

                    </span>

                </div>

            </div>

            <div className="h-[420px]">

                <ResponsiveContainer
                    width="100%"
                    height="100%"
                >

                    <LineChart data={rocData}>

                        <CartesianGrid
                            stroke="#334155"
                            strokeDasharray="3 3"
                        />

                        <XAxis
                            dataKey="fpr"
                            type="number"
                            domain={[0,1]}
                            label={{
                                value:"False Positive Rate",
                                position:"insideBottom",
                                offset:-5,
                                fill:"#CBD5E1",
                            }}
                            stroke="#CBD5E1"
                        />

                        <YAxis
                            type="number"
                            domain={[0,1]}
                            label={{
                                value:"True Positive Rate",
                                angle:-90,
                                position:"insideLeft",
                                fill:"#CBD5E1",
                            }}
                            stroke="#CBD5E1"
                        />

                        <Tooltip
                            contentStyle={{
                                background:"#0F172A",
                                border:"1px solid #334155",
                                borderRadius:"12px",
                            }}
                        />

                        <Legend/>

                        <ReferenceLine
                            segment={[
                                { x:0, y:0 },
                                { x:1, y:1 },
                            ]}
                            stroke="#64748B"
                            strokeDasharray="5 5"
                            name="Random Classifier"
                        />

                        <Line
                            type="monotone"
                            dataKey="tpr"
                            stroke="#06B6D4"
                            strokeWidth={4}
                            dot={{
                                r:4,
                                fill:"#06B6D4",
                            }}
                            activeDot={{
                                r:7,
                            }}
                            name="RoBERTa Model"
                        />

                    </LineChart>

                </ResponsiveContainer>

            </div>

            <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-5 mt-8">

                <div className="bg-slate-950 rounded-xl p-5 text-center">

                    <h3 className="text-gray-400">

                        AUC Score

                    </h3>

                    <p className="text-3xl font-bold text-cyan-400 mt-2">

                        0.982

                    </p>

                </div>

                <div className="bg-slate-950 rounded-xl p-5 text-center">

                    <h3 className="text-gray-400">

                        Best Threshold

                    </h3>

                    <p className="text-3xl font-bold text-green-400 mt-2">

                        0.51

                    </p>

                </div>

                <div className="bg-slate-950 rounded-xl p-5 text-center">

                    <h3 className="text-gray-400">

                        Sensitivity

                    </h3>

                    <p className="text-3xl font-bold text-yellow-400 mt-2">

                        96.4%

                    </p>

                </div>

                <div className="bg-slate-950 rounded-xl p-5 text-center">

                    <h3 className="text-gray-400">

                        Specificity

                    </h3>

                    <p className="text-3xl font-bold text-purple-400 mt-2">

                        97.8%

                    </p>

                </div>

            </div>

        </motion.div>

    );

};

export default ROCCurve;