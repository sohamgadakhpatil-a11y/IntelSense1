import { motion } from "framer-motion";
import {
    FaDownload,
    FaFileCsv,
    FaFilePdf,
    FaFileExcel,
    FaPrint,
} from "react-icons/fa";

const ExportHistory = () => {

    const exportCSV = () => {

        console.log("Export CSV");

    };

    const exportExcel = () => {

        console.log("Export Excel");

    };

    const exportPDF = () => {

        console.log("Export PDF");

    };

    const printHistory = () => {

        window.print();

    };

    const exportOptions = [

        {
            title: "CSV",
            description: "Download history as CSV",
            icon: <FaFileCsv />,
            color:
                "bg-green-500/10 border-green-500/30 text-green-400 hover:bg-green-500 hover:text-white",
            action: exportCSV,
        },

        {
            title: "Excel",
            description: "Export to Microsoft Excel",
            icon: <FaFileExcel />,
            color:
                "bg-emerald-500/10 border-emerald-500/30 text-emerald-400 hover:bg-emerald-500 hover:text-white",
            action: exportExcel,
        },

        {
            title: "PDF",
            description: "Generate PDF Report",
            icon: <FaFilePdf />,
            color:
                "bg-red-500/10 border-red-500/30 text-red-400 hover:bg-red-500 hover:text-white",
            action: exportPDF,
        },

        {
            title: "Print",
            description: "Print Prediction History",
            icon: <FaPrint />,
            color:
                "bg-cyan-500/10 border-cyan-500/30 text-cyan-400 hover:bg-cyan-500 hover:text-white",
            action: printHistory,
        },

    ];

    return (

        <motion.div

            initial={{ opacity: 0, y: 20 }}

            animate={{ opacity: 1, y: 0 }}

            className="
            bg-slate-900
            border
            border-slate-800
            rounded-2xl
            p-6
            "

        >

            <div className="flex items-center gap-3 mb-8">

                <FaDownload className="text-cyan-400 text-xl" />

                <h2 className="text-2xl font-bold">

                    Export Prediction History

                </h2>

            </div>

            <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-6">

                {exportOptions.map((option, index) => (

                    <motion.button

                        key={index}

                        whileHover={{
                            scale: 1.04,
                            y: -5,
                        }}

                        whileTap={{
                            scale: 0.96,
                        }}

                        onClick={option.action}

                        className={`
                        rounded-2xl
                        border
                        p-6
                        transition-all
                        duration-300
                        ${option.color}
                        `}

                    >

                        <div className="text-5xl mb-5 flex justify-center">

                            {option.icon}

                        </div>

                        <h3 className="font-bold text-lg">

                            {option.title}

                        </h3>

                        <p className="text-sm mt-3 opacity-80 leading-6">

                            {option.description}

                        </p>

                    </motion.button>

                ))}

            </div>

        </motion.div>

    );

};

export default ExportHistory;