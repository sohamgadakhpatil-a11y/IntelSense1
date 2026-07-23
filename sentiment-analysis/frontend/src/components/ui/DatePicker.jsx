import React, {
    useState,
    useRef,
    useEffect
} from "react";

import {
    motion,
    AnimatePresence
} from "framer-motion";

import {
    FaCalendarAlt,
    FaTimes,
} from "react-icons/fa";


const DatePicker = ({
                        label,
                        value = null,
                        onChange,
                        placeholder = "Select date",
                        minDate,
                        maxDate,
                        error = "",
                        success = "",
                        disabled = false,
                        required = false,
                    }) => {


    const [open, setOpen] = useState(false);

    const pickerRef = useRef(null);



    // Close outside click

    useEffect(() => {


        const handleClick = (event) => {


            if (
                pickerRef.current &&
                !pickerRef.current.contains(event.target)
            ) {

                setOpen(false);

            }


        };


        document.addEventListener(
            "mousedown",
            handleClick
        );


        return () => {

            document.removeEventListener(
                "mousedown",
                handleClick
            );

        };


    }, []);




    const formatDate = (date) => {

        if (!date) return "";

        return new Date(date)
            .toLocaleDateString(
                "en-IN",
                {
                    day:"2-digit",
                    month:"short",
                    year:"numeric"
                }
            );

    };




    const handleChange = (event) => {


        const selected =
            event.target.value;


        onChange?.(
            selected
        );


        setOpen(false);

    };




    const clearDate = () => {

        onChange?.("");

    };




    return (

        <div
            ref={pickerRef}
            className="
            relative
            w-full
            "
        >



            {
                label && (

                    <label
                        className="
                        block
                        mb-2
                        text-sm
                        font-medium
                        text-gray-300
                        "
                    >

                        {label}

                        {
                            required && (

                                <span
                                    className="
                                    text-red-400
                                    ml-1
                                    "
                                >
                                    *
                                </span>

                            )
                        }

                    </label>

                )
            }




            {/* Input */}


            <motion.button

                type="button"

                whileTap={{
                    scale:0.98
                }}

                disabled={disabled}

                onClick={() =>
                    setOpen(!open)
                }

                className={`
                w-full
                flex
                items-center
                justify-between
                px-5
                py-4
                rounded-2xl
                bg-slate-900/80
                backdrop-blur-xl
                border
                transition-all

                ${
                    error
                        ?
                        "border-red-500"
                        :
                        success
                            ?
                            "border-green-500"
                            :
                            "border-slate-700 hover:border-cyan-400"
                }

                ${
                    disabled
                        ?
                        "opacity-50 cursor-not-allowed"
                        :
                        ""
                }

                `}
            >


                <span
                    className={
                        value
                            ?
                            "text-white"
                            :
                            "text-gray-500"
                    }
                >

                    {
                        value
                            ?
                            formatDate(value)
                            :
                            placeholder
                    }

                </span>




                <div
                    className="
                    flex
                    items-center
                    gap-3
                    "
                >

                    {
                        value && (

                            <FaTimes

                                onClick={(e)=>{

                                    e.stopPropagation();

                                    clearDate();

                                }}

                                className="
                                text-gray-400
                                hover:text-red-400
                                "
                            />

                        )
                    }


                    <FaCalendarAlt
                        className="
                        text-cyan-400
                        "
                    />

                </div>


            </motion.button>






            {/* Calendar */}


            <AnimatePresence>


                {
                    open && (

                        <motion.div

                            initial={{
                                opacity:0,
                                y:-10
                            }}

                            animate={{
                                opacity:1,
                                y:0
                            }}

                            exit={{
                                opacity:0,
                                y:-10
                            }}

                            className="
                        absolute
                        z-50
                        mt-3
                        w-full
                        rounded-2xl
                        bg-slate-900
                        border
                        border-white/10
                        shadow-2xl
                        p-4
                        "

                        >


                            <input

                                type="date"

                                value={
                                    value || ""
                                }

                                min={
                                    minDate
                                        ?
                                        minDate
                                        :
                                        undefined
                                }

                                max={
                                    maxDate
                                        ?
                                        maxDate
                                        :
                                        undefined
                                }

                                onChange={handleChange}

                                className="
                            w-full
                            bg-slate-800
                            text-white
                            rounded-xl
                            px-4
                            py-3
                            border
                            border-slate-700
                            outline-none
                            focus:border-cyan-400
                            "

                            />


                        </motion.div>

                    )
                }


            </AnimatePresence>





            {
                error && (

                    <p
                        className="
                        mt-2
                        text-sm
                        text-red-400
                        "
                    >

                        {error}

                    </p>

                )
            }



            {
                success && (

                    <p
                        className="
                        mt-2
                        text-sm
                        text-green-400
                        "
                    >

                        {success}

                    </p>

                )
            }



        </div>

    );

};


export default DatePicker;