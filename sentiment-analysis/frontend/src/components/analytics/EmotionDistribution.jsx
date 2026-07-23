import {
    FaSmile,
    FaFrown,
    FaMeh,
    FaAngry,
    FaSurprise
} from "react-icons/fa";

const emotions = [

    {
        icon:<FaSmile/>,
        label:"Joy",
        value:"48%"
    },

    {
        icon:<FaMeh/>,
        label:"Neutral",
        value:"22%"
    },

    {
        icon:<FaFrown/>,
        label:"Sadness",
        value:"12%"
    },

    {
        icon:<FaAngry/>,
        label:"Anger",
        value:"10%"
    },

    {
        icon:<FaSurprise/>,
        label:"Surprise",
        value:"8%"
    }

];

const EmotionDistribution=()=>{

    return(

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">

            <h2 className="text-xl font-semibold mb-6">

                Emotion Distribution

            </h2>

            <div className="space-y-5">

                {emotions.map((emotion,index)=>(

                    <div

                        key={index}

                        className="flex justify-between items-center"

                    >

                        <div className="flex gap-4 items-center">

                            <div className="text-cyan-400 text-xl">

                                {emotion.icon}

                            </div>

                            <span>

                                {emotion.label}

                            </span>

                        </div>

                        <span className="font-semibold">

                            {emotion.value}

                        </span>

                    </div>

                ))}

            </div>

        </div>

    )

}

export default EmotionDistribution;