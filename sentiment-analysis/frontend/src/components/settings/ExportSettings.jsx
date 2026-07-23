import { motion } from "framer-motion";
import {
    FaFilePdf,
    FaFileExcel,
    FaFileCsv,
    FaCloudUploadAlt,
    FaDownload,
    FaArchive,
    FaHistory,
    FaDatabase,
} from "react-icons/fa";

const exportOptions = [

    {
        title: "Export PDF Report",
        description: "Download complete AI sentiment analysis reports in PDF format.",
        icon: <FaFilePdf />,
        color: "text-red-400",
        button: "Download PDF",
    },

    {
        title: "Export Excel Report",
        description: "Export analytics, charts and prediction results to Excel.",
        icon: <FaFileExcel />,
        color: "text-green-400",
        button: "Export Excel",
    },

    {
        title: "Export CSV Dataset",
        description: "Download prediction history as a CSV dataset.",
        icon: <FaFileCsv />,
        color: "text-blue-400",
        button: "Export CSV",
    },

    {
        title: "Download Full Backup",
        description: "Backup your complete IntelSense AI account data.",
        icon: <FaArchive />,
        color: "text-purple-400",
        button: "Create Backup",
    },

];
const ExportSettings = () => {

    return (

        <motion.div

            initial={{
                opacity:0,
                y:20
            }}

            whileInView={{
                opacity:1,
                y:0
            }}

            viewport={{
                once:true
            }}

            className="
            bg-slate-900
            border
            border-slate-800
            rounded-3xl
            p-8
            "

        >

            {/* Header */}

            <div className="mb-10">

                <h2 className="text-2xl font-bold flex items-center gap-3">

                    <FaDownload className="text-cyan-400"/>

                    Export & Backup

                </h2>

                <p className="text-gray-400 mt-2">

                    Export reports, analytics and backup your IntelSense AI data.

                </p>

            </div>

            {/* Export Cards */}

            <div className="grid lg:grid-cols-2 gap-6">

                {

                    exportOptions.map((item,index)=>(

                        <motion.div

                            key={index}

                            whileHover={{
                                y:-6
                            }}

                            className="
                            bg-slate-950
                            border
                            border-slate-800
                            rounded-2xl
                            p-6
                            "

                        >

                            <div className="flex items-center gap-5">

                                <div
                                    className="
                                    w-16
                                    h-16
                                    rounded-2xl
                                    bg-slate-800
                                    flex
                                    items-center
                                    justify-center
                                    text-3xl
                                    "
                                >

                                    <span className={item.color}>

                                        {item.icon}

                                    </span>

                                </div>

                                <div>

                                    <h3 className="text-xl font-semibold">

                                        {item.title}

                                    </h3>

                                    <p className="text-gray-400 mt-2 leading-6">

                                        {item.description}

                                    </p>

                                </div>

                            </div>

                            <button

                                className="
                                mt-6
                                w-full
                                py-3
                                rounded-xl
                                bg-cyan-500
                                hover:bg-cyan-600
                                transition
                                "

                            >

                                {item.button}

                            </button>

                        </motion.div>

                    ))

                }

            </div>
            {/* Cloud Backup */}

            <div

                className="
                mt-10
                bg-slate-950
                border
                border-slate-800
                rounded-2xl
                p-6
                "

            >

                <div className="flex justify-between items-center flex-wrap gap-6">

                    <div className="flex items-center gap-5">

                        <div
                            className="
                            w-16
                            h-16
                            rounded-2xl
                            bg-cyan-500/10
                            flex
                            items-center
                            justify-center
                            "
                        >

                            <FaCloudUploadAlt className="text-cyan-400 text-3xl"/>

                        </div>

                        <div>

                            <h3 className="text-xl font-semibold">

                                Cloud Backup

                            </h3>

                            <p className="text-gray-400 mt-2">

                                Automatically backup your projects and reports securely.

                            </p>

                        </div>

                    </div>

                    <label className="relative inline-flex cursor-pointer">

                        <input

                            type="checkbox"

                            defaultChecked

                            className="sr-only peer"

                        />

                        <div
                            className="
                            w-14
                            h-8
                            bg-slate-700
                            rounded-full
                            peer
                            peer-checked:bg-cyan-500
                            after:absolute
                            after:top-1
                            after:left-1
                            after:bg-white
                            after:w-6
                            after:h-6
                            after:rounded-full
                            after:transition-all
                            peer-checked:after:translate-x-6
                            "
                        />

                    </label>

                </div>

            </div>

            {/* Export History */}

            <div

                className="
                mt-10
                bg-slate-950
                border
                border-slate-800
                rounded-2xl
                p-6
                "

            >

                <div className="flex items-center gap-4 mb-6">

                    <FaHistory className="text-cyan-400 text-2xl"/>

                    <h3 className="text-xl font-semibold">

                        Recent Exports

                    </h3>

                </div>

                <div className="space-y-4">

                    <div className="flex justify-between">

                        <span>Sentiment_Report_July.pdf</span>

                        <span className="text-gray-400">2 hours ago</span>

                    </div>

                    <div className="flex justify-between">

                        <span>Analytics.xlsx</span>

                        <span className="text-gray-400">Yesterday</span>

                    </div>

                    <div className="flex justify-between">

                        <span>Predictions.csv</span>

                        <span className="text-gray-400">3 days ago</span>

                    </div>

                </div>

            </div>

            {/* Storage */}

            <div

                className="
                mt-10
                bg-cyan-500/10
                border
                border-cyan-500/30
                rounded-2xl
                p-6
                "

            >

                <div className="flex items-center gap-5">

                    <FaDatabase className="text-5xl text-cyan-400"/>

                    <div className="flex-1">

                        <div className="flex justify-between">

                            <span className="font-semibold">

                                Cloud Storage Usage

                            </span>

                            <span>

                                2.4 GB / 10 GB

                            </span>

                        </div>

                        <div className="mt-4 h-3 rounded-full bg-slate-800 overflow-hidden">

                            <motion.div

                                initial={{
                                    width:0
                                }}

                                whileInView={{
                                    width:"24%"
                                }}

                                transition={{
                                    duration:1.2
                                }}

                                className="h-full bg-cyan-500"

                            />

                        </div>

                    </div>

                </div>

            </div>

        </motion.div>

    );

};

export default ExportSettings;