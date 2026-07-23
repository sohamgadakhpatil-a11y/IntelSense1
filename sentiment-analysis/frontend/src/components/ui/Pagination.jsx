import React from "react";
import { motion } from "framer-motion";

import {
    FaChevronLeft,
    FaChevronRight,
    FaEllipsisH,
} from "react-icons/fa";


const Pagination = ({
                        currentPage = 1,
                        totalPages = 1,
                        onPageChange,
                        siblingCount = 1,
                        disabled = false,
                    }) => {


    const generatePages = () => {

        const pages = [];


        if (totalPages <= 1) {
            return [1];
        }



        const startPage = Math.max(
            2,
            currentPage - siblingCount
        );


        const endPage = Math.min(
            totalPages - 1,
            currentPage + siblingCount
        );



        pages.push(1);



        if (startPage > 2) {

            pages.push("left-ellipsis");

        }



        for (
            let i = startPage;
            i <= endPage;
            i++
        ) {

            pages.push(i);

        }



        if (endPage < totalPages - 1) {

            pages.push("right-ellipsis");

        }



        pages.push(totalPages);


        return pages;

    };



    const pages = generatePages();



    const handleChange = (page) => {


        if (
            disabled ||
            page === currentPage ||
            page < 1 ||
            page > totalPages
        ) {

            return;

        }


        onPageChange?.(page);

    };




    return (

        <div
            className="
            flex
            items-center
            justify-center
            gap-2
            "
        >



            {/* Previous Button */}


            <motion.button

                type="button"

                whileTap={{
                    scale: 0.9
                }}

                disabled={
                    disabled ||
                    currentPage === 1
                }

                onClick={() =>
                    handleChange(currentPage - 1)
                }


                className={`
                flex
                items-center
                justify-center
                w-10
                h-10
                rounded-xl
                border
                transition-all

                ${
                    disabled || currentPage === 1
                        ?
                        `
                    bg-slate-900
                    text-gray-500
                    border-slate-700
                    cursor-not-allowed
                    `
                        :
                        `
                    bg-slate-900
                    text-gray-300
                    border-slate-700
                    hover:border-cyan-400
                    hover:text-cyan-400
                    `
                }

                `}

            >

                <FaChevronLeft />

            </motion.button>





            {/* Page Buttons */}


            {
                pages.map((page, index) => {


                    if (
                        page === "left-ellipsis" ||
                        page === "right-ellipsis"
                    ) {


                        return (

                            <span
                                key={index}
                                className="
                                flex
                                items-center
                                justify-center
                                w-10
                                h-10
                                text-gray-400
                                "
                            >

                                <FaEllipsisH />

                            </span>

                        );

                    }



                    return (

                        <motion.button

                            key={index}

                            type="button"

                            whileTap={{
                                scale:0.9
                            }}

                            disabled={disabled}

                            onClick={() =>
                                handleChange(page)
                            }


                            className={`
                            flex
                            items-center
                            justify-center
                            w-10
                            h-10
                            rounded-xl
                            border
                            transition-all

                            ${
                                currentPage === page
                                    ?
                                    `
                                bg-gradient-to-r
                                from-cyan-400
                                to-blue-500
                                text-slate-950
                                border-cyan-400
                                font-semibold
                                `
                                    :
                                    `
                                bg-slate-900
                                text-gray-300
                                border-slate-700
                                hover:border-cyan-400
                                hover:text-cyan-400
                                `
                            }

                            `}

                        >

                            {page}

                        </motion.button>

                    );


                })
            }






            {/* Next Button */}


            <motion.button

                type="button"

                whileTap={{
                    scale:0.9
                }}

                disabled={
                    disabled ||
                    currentPage === totalPages
                }


                onClick={() =>
                    handleChange(currentPage + 1)
                }


                className={`
                flex
                items-center
                justify-center
                w-10
                h-10
                rounded-xl
                border
                transition-all

                ${
                    disabled || currentPage === totalPages
                        ?
                        `
                    bg-slate-900
                    text-gray-500
                    border-slate-700
                    cursor-not-allowed
                    `
                        :
                        `
                    bg-slate-900
                    text-gray-300
                    border-slate-700
                    hover:border-cyan-400
                    hover:text-cyan-400
                    `
                }

                `}

            >

                <FaChevronRight />

            </motion.button>



        </div>

    );

};


export default Pagination;