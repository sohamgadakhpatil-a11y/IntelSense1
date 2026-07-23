import {
    FaBrain,
    FaDownload,
    FaChartBar,
} from "react-icons/fa";

const QuickActions = () => {
    return (
        <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6">

            <h2 className="text-xl font-semibold mb-6">
                Quick Actions
            </h2>

            <div className="grid gap-4">

                <button className="flex items-center gap-3 bg-cyan-600 hover:bg-cyan-500 rounded-xl p-4">
                    <FaBrain />
                    Analyze New Review
                </button>

                <button className="flex items-center gap-3 bg-blue-600 hover:bg-blue-500 rounded-xl p-4">
                    <FaChartBar />
                    Open Analytics
                </button>

                <button className="flex items-center gap-3 bg-green-600 hover:bg-green-500 rounded-xl p-4">
                    <FaDownload />
                    Export Report
                </button>

            </div>

        </div>
    );
};

export default QuickActions;