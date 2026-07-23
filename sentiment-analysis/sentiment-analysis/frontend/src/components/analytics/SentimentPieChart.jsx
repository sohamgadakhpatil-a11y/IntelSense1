import {
    PieChart,
    Pie,
    Cell,
    ResponsiveContainer,
    Tooltip,
    Legend,
} from "recharts";

const data = [
    { name: "Positive", value: 68 },
    { name: "Negative", value: 17 },
    { name: "Neutral", value: 15 },
];

const COLORS = [
    "#22c55e",
    "#ef4444",
    "#facc15",
];

const SentimentPieChart = () => {
    return (
        <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 h-[400px]">

            <h2 className="text-xl font-semibold mb-6">
                Sentiment Distribution
            </h2>

            <ResponsiveContainer width="100%" height="90%">
                <PieChart>

                    <Pie
                        data={data}
                        dataKey="value"
                        outerRadius={120}
                        innerRadius={70}
                    >

                        {data.map((entry, index) => (
                            <Cell
                                key={index}
                                fill={COLORS[index]}
                            />
                        ))}

                    </Pie>

                    <Tooltip />

                    <Legend />

                </PieChart>
            </ResponsiveContainer>

        </div>
    );
};

export default SentimentPieChart;