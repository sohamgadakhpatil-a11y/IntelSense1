const predictions = [
    {
        text: "Excellent AI application",
        sentiment: "Positive",
        confidence: "98%",
    },
    {
        text: "Service needs improvement",
        sentiment: "Negative",
        confidence: "94%",
    },
    {
        text: "Average experience",
        sentiment: "Neutral",
        confidence: "87%",
    },
];

const RecentPredictions = () => {
    return (
        <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6">

            <h2 className="text-xl font-semibold mb-6">
                Recent Predictions
            </h2>

            <table className="w-full">

                <thead>

                <tr className="text-left text-gray-400 border-b border-slate-800">

                    <th className="pb-3">Review</th>
                    <th>Sentiment</th>
                    <th>Confidence</th>

                </tr>

                </thead>

                <tbody>

                {predictions.map((item, index) => (

                    <tr
                        key={index}
                        className="border-b border-slate-800"
                    >

                        <td className="py-4">{item.text}</td>

                        <td>{item.sentiment}</td>

                        <td>{item.confidence}</td>

                    </tr>

                ))}

                </tbody>

            </table>

        </div>
    );
};

export default RecentPredictions;