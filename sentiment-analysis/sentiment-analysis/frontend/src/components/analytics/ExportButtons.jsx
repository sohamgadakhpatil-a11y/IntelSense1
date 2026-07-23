import { motion } from "framer-motion";
import {
    FaFileCsv,
    FaFilePdf,
    FaFileExcel,
    FaDownload,
} from "react-icons/fa";

const ExportButtons = () => {

    const exportCSV = () => {
        console.log("Export CSV");
    };

    const exportPDF = () => {
        console.log("Export PDF");
    };

    const exportExcel = () => {
        console.log("Export Excel");
    };

    return (

        <motion.div

            initial={{ opacity: 0, y: 20 }}

            whileInView={{ opacity: 1, y: 0 }}

            viewport={{ once: true }}

            transition={{ duration: 0.4 }}

            className="
      bg-slate-900
      border
      border-slate-800
      rounded-2xl
      p-6
      "

        >

            <div className="flex items-center gap-3 mb-6">

                <FaDownload className="text-cyan-400 text-xl"/>

                <h2 className="text-xl font-semibold">

                    Export Reports

                </h2>

            </div>

            <div className="grid lg:grid-cols-3 gap-5">

                {/* CSV */}

                <button

                    onClick={exportCSV}

                    className="
          group
          flex
          flex-col
          items-center
          justify-center
          rounded-xl
          border
          border-green-500/30
          bg-green-500/10
          p-8
          hover:bg-green-500
          hover:text-black
          transition-all
          duration-300
          "

                >

                    <FaFileCsv

                        className="
            text-5xl
            mb-4
            text-green-400
            group-hover:text-black
            "

                    />

                    <h3 className="font-semibold text-lg">

                        Export CSV

                    </h3>

                    <p className="text-sm mt-2 opacity-70">

                        Download analytics data as CSV.

                    </p>

                </button>

                {/* PDF */}

                <button

                    onClick={exportPDF}

                    className="
          group
          flex
          flex-col
          items-center
          justify-center
          rounded-xl
          border
          border-red-500/30
          bg-red-500/10
          p-8
          hover:bg-red-500
          hover:text-white
          transition-all
          duration-300
          "

                >

                    <FaFilePdf

                        className="
            text-5xl
            mb-4
            text-red-400
            group-hover:text-white
            "

                    />

                    <h3 className="font-semibold text-lg">

                        Export PDF

                    </h3>

                    <p className="text-sm mt-2 opacity-70">

                        Generate professional PDF report.

                    </p>

                </button>

                {/* Excel */}

                <button

                    onClick={exportExcel}

                    className="
          group
          flex
          flex-col
          items-center
          justify-center
          rounded-xl
          border
          border-emerald-500/30
          bg-emerald-500/10
          p-8
          hover:bg-emerald-500
          hover:text-black
          transition-all
          duration-300
          "

                >

                    <FaFileExcel

                        className="
            text-5xl
            mb-4
            text-emerald-400
            group-hover:text-black
            "

                    />

                    <h3 className="font-semibold text-lg">

                        Export Excel

                    </h3>

                    <p className="text-sm mt-2 opacity-70">

                        Export analytics into Excel.

                    </p>

                </button>

            </div>

        </motion.div>

    );

};

export default ExportButtons;