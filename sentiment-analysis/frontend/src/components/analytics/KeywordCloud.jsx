const keywords = [
    "Excellent",
    "Delivery",
    "Quality",
    "Amazing",
    "Support",
    "Packaging",
    "Service",
    "Refund",
    "Fast",
    "Price",
    "Performance",
    "Recommended",
];

const KeywordCloud = () => {

    return (

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">

            <h2 className="text-xl font-semibold mb-6">

                Trending Keywords

            </h2>

            <div className="flex flex-wrap gap-4">

                {keywords.map((word,index)=>(

                    <span

                        key={index}

                        className="
            px-5
            py-2
            rounded-full
            bg-cyan-500/10
            border
            border-cyan-500/30
            text-cyan-300
            hover:bg-cyan-500
            hover:text-black
            transition
            cursor-pointer
            "

                    >

            {word}

          </span>

                ))}

            </div>

        </div>

    );

};

export default KeywordCloud;