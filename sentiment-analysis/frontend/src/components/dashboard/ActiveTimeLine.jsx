const activities = [
    "New prediction completed",
    "AI model updated",
    "Analytics exported",
    "User logged in",
];

const ActivityTimeline = () => {
    return (
        <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6">

            <h2 className="text-xl font-semibold mb-6">
                Recent Activity
            </h2>

            <div className="space-y-6">

                {activities.map((activity, index) => (

                    <div
                        key={index}
                        className="flex gap-4 items-center"
                    >

                        <div className="w-3 h-3 rounded-full bg-cyan-400"></div>

                        <p>{activity}</p>

                    </div>

                ))}

            </div>

        </div>
    );
};

export default ActivityTimeline;