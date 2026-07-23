const emotionColors = {

    Joy:"bg-green-500",

    Sadness:"bg-blue-500",

    Anger:"bg-red-500",

    Fear:"bg-purple-500",

    Surprise:"bg-pink-500",

    Neutral:"bg-gray-500"

};

const EmotionBadge = ({

                          emotion="Joy"

                      })=>{

    return(

        <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6">

            <h3 className="font-semibold mb-5">

                Emotion

            </h3>

            <span

                className={`

            px-5

            py-2

            rounded-full

            text-white

            ${emotionColors[emotion]}

            `}

            >

                {emotion}

            </span>

        </div>

    )

}

export default EmotionBadge;