import {
    ResponsiveContainer,
    BarChart,
    Bar,
    CartesianGrid,
    XAxis,
    YAxis,
    Tooltip,
} from "recharts";

const data = [
    { month: "Jan", reviews: 1200 },
    { month: "Feb", reviews: 1800 },
    { month: "Mar", reviews: 2400 },
    { month: "Apr", reviews: 2100 },
    { month: "May", reviews: 2900 },
    { month: "Jun", reviews: 3100 },
    { month: "Jul", reviews: 3700 },
];

const MonthlyBarChart = () => {
    return (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 h-[420px]">

            <h2 className="text-xl font-semibold mb-6">
                Monthly Analysis
            </h2>

            <ResponsiveContainer width="100%" height="90%">

                <BarChart data={data}>

                    <CartesianGrid
                        strokeDasharray="3 3"
                        stroke="#334155"
                    />

                    <XAxis
                        dataKey="month"
                        stroke="#94a3b8"
                    />

                    <YAxis
                        stroke="#94a3b8"
                    />

                    <Tooltip />

                    <Bar
                        dataKey="reviews"
                        fill="#06b6d4"
                        radius={[8,8,0,0]}
                    />

                </BarChart>

            </ResponsiveContainer>

        </div>
    );
};

export default MonthlyBarChart;