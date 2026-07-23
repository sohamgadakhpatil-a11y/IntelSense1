import React, { useState } from "react";

import { motion } from "framer-motion";

import {
    FaHistory,
    FaSearch,
    FaRobot,
    FaDownload,
    FaEye,
    FaSmile,
    FaMeh,
    FaFrown,
} from "react-icons/fa";


// UI Components

import GlassCard from "../../components/ui/GlassCard";
import Badge from "../../components/ui/Badge";
import SearchInput from "../../components/ui/SearchInput";
import Dropdown from "../../components/ui/Dropdown";
import Pagination from "../../components/ui/Pagination";
import Modal from "../../components/ui/Modal";
import ProgressBar from "../../components/ui/ProgressBar";



const History = () => {


    const [search, setSearch] = useState("");

    const [filter, setFilter] = useState("All");

    const [selectedItem, setSelectedItem] = useState(null);

    const [page, setPage] = useState(1);



    const predictions = [

        {
            id:1,
            text:
                "The product quality is excellent and delivery was very fast.",
            sentiment:"Positive",
            confidence:96,
            date:"22 July 2026",
        },


        {
            id:2,
            text:
                "Customer service was disappointing and response was slow.",
            sentiment:"Negative",
            confidence:91,
            date:"21 July 2026",
        },


        {
            id:3,
            text:
                "The application experience was average.",
            sentiment:"Neutral",
            confidence:82,
            date:"20 July 2026",
        },


        {
            id:4,
            text:
                "Amazing experience. Highly recommended.",
            sentiment:"Positive",
            confidence:98,
            date:"19 July 2026",
        },


    ];



    const filteredData =
        predictions.filter((item)=>{


            const matchesSearch =
                item.text
                    .toLowerCase()
                    .includes(
                        search.toLowerCase()
                    );


            const matchesFilter =
                filter==="All"
                ||
                item.sentiment===filter;


            return matchesSearch && matchesFilter;


        });




    const sentimentIcon = (type)=>{


        if(type==="Positive")
        {
            return <FaSmile />;
        }


        if(type==="Negative")
        {
            return <FaFrown />;
        }


        return <FaMeh />;


    };




    const sentimentVariant = (type)=>{


        if(type==="Positive")
            return "success";


        if(type==="Negative")
            return "danger";


        return "warning";


    };




    return (

        <main
            className="
            min-h-screen
            bg-slate-950
            text-white
            p-6
            md:p-10
            "
        >



            {/* Header */}


            <motion.div

                initial={{
                    opacity:0,
                    y:-20
                }}

                animate={{
                    opacity:1,
                    y:0
                }}

                className="mb-10"

            >

                <div
                    className="
                    flex
                    items-center
                    gap-3
                    "
                >

                    <div
                        className="
                        p-4
                        rounded-2xl
                        bg-gradient-to-r
                        from-cyan-400
                        to-blue-500
                        text-slate-950
                        "
                    >

                        <FaHistory size={28}/>

                    </div>


                    <div>

                        <h1
                            className="
                            text-3xl
                            font-bold
                            "
                        >
                            Prediction History
                        </h1>


                        <p
                            className="
                            text-gray-400
                            "
                        >
                            Review previous AI sentiment analysis results.
                        </p>


                    </div>


                </div>


            </motion.div>





            {/* Controls */}


            <GlassCard
                className="mb-8"
            >

                <div
                    className="
                    grid
                    md:grid-cols-2
                    gap-5
                    "
                >


                    <SearchInput

                        value={search}

                        onChange={setSearch}

                        placeholder="Search feedback..."

                    />



                    <Dropdown

                        value={filter}

                        onChange={setFilter}

                        options={[
                            "All",
                            "Positive",
                            "Negative",
                            "Neutral"
                        ]}

                        placeholder="Filter sentiment"

                    />


                </div>


            </GlassCard>





            {/* History Cards */}


            <div
                className="
                space-y-5
                "
            >


                {
                    filteredData.map((item)=>(


                        <motion.div

                            key={item.id}

                            initial={{
                                opacity:0,
                                y:20
                            }}

                            animate={{
                                opacity:1,
                                y:0
                            }}

                        >


                            <GlassCard>


                                <div
                                    className="
                                    flex
                                    flex-col
                                    md:flex-row
                                    justify-between
                                    gap-5
                                    "
                                >


                                    <div
                                        className="
                                        flex-1
                                        "
                                    >

                                        <div
                                            className="
                                            flex
                                            items-center
                                            gap-3
                                            mb-3
                                            "
                                        >

                                            <FaRobot
                                                className="
                                                text-cyan-400
                                                "
                                            />


                                            <Badge
                                                variant={
                                                    sentimentVariant(
                                                        item.sentiment
                                                    )
                                                }
                                            >

                                                <span
                                                    className="
                                                    flex
                                                    items-center
                                                    gap-2
                                                    "
                                                >

                                                    {
                                                        sentimentIcon(
                                                            item.sentiment
                                                        )
                                                    }

                                                    {item.sentiment}

                                                </span>

                                            </Badge>


                                        </div>



                                        <p
                                            className="
                                            text-gray-300
                                            "
                                        >
                                            {item.text}
                                        </p>



                                        <p
                                            className="
                                            mt-3
                                            text-sm
                                            text-gray-500
                                            "
                                        >

                                            {item.date}

                                        </p>


                                    </div>




                                    <div
                                        className="
                                        w-full
                                        md:w-64
                                        "
                                    >

                                        <ProgressBar

                                            value={
                                                item.confidence
                                            }

                                            label="Confidence"

                                        />



                                        <button

                                            onClick={()=>
                                                setSelectedItem(item)
                                            }

                                            className="
                                            mt-5
                                            flex
                                            items-center
                                            gap-2
                                            text-cyan-400
                                            hover:text-cyan-300
                                            "

                                        >

                                            <FaEye/>

                                            View Details

                                        </button>


                                    </div>


                                </div>


                            </GlassCard>


                        </motion.div>


                    ))
                }


            </div>





            {/* Pagination */}


            <div
                className="
                mt-10
                flex
                justify-center
                "
            >

                <Pagination

                    currentPage={page}

                    totalPages={5}

                    onPageChange={setPage}

                />

            </div>





            {/* Details Modal */}


            <Modal

                isOpen={
                    Boolean(selectedItem)
                }

                onClose={()=>
                    setSelectedItem(null)
                }

                title="Prediction Details"

            >

                {

                    selectedItem && (

                        <div
                            className="
                            space-y-5
                            "
                        >

                            <p
                                className="
                                text-gray-300
                                "
                            >

                                {selectedItem.text}

                            </p>



                            <Badge

                                variant={
                                    sentimentVariant(
                                        selectedItem.sentiment
                                    )
                                }

                            >

                                {selectedItem.sentiment}

                            </Badge>



                            <ProgressBar

                                value={
                                    selectedItem.confidence
                                }

                                label="AI Confidence"

                            />


                        </div>

                    )

                }


            </Modal>



        </main>

    );

};


export default History;