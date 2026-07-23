import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    Tooltip,
    CartesianGrid,
    ResponsiveContainer,
} from "recharts";

const data = [
    { day: "Mon", reviews: 120 },
    { day: "Tue", reviews: 180 },
    { day: "Wed", reviews: 250 },
    { day: "Thu", reviews: 210 },
    { day: "Fri", reviews: 320 },
    { day: "Sat", reviews: 290 },
    { day: "Sun", reviews: 360 },
];

const WeeklyTrendChart = () => {
    return (
        <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 h-[400px]">

            <h2 className="text-xl font-semibold mb-6">
                Weekly Predictions
            </h2>

            <ResponsiveContainer width="100%" height="90%">
                <LineChart data={data}>

                    <CartesianGrid strokeDasharray="3 3" stroke="#334155" />

                    <XAxis dataKey="day" stroke="#94a3b8" />

                    <YAxis stroke="#94a3b8" />

                    <Tooltip />

                    <Line
                        type="monotone"
                        dataKey="reviews"
                        stroke="#06b6d4"
                        strokeWidth={4}
                    />

                </LineChart>
            </ResponsiveContainer>

        </div>
    );
};

export default WeeklyTrendChart;