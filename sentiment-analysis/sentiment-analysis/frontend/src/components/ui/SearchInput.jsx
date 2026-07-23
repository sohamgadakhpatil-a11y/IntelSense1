import React, {
    useState
} from "react";

import {
    motion
} from "framer-motion";

import {
    FaSearch,
    FaTimes,
} from "react-icons/fa";


const SearchInput = ({
                         value = "",
                         onChange,
                         onSearch,
                         placeholder = "Search...",
                         loading = false,
                         disabled = false,
                         error = "",
                         success = "",
                         clearable = true,
                     }) => {


    const [search, setSearch] = useState(value);



    const handleChange = (event) => {

        const text = event.target.value;

        setSearch(text);

        onChange?.(text);

    };



    const handleSearch = () => {

        if(search.trim()){

            onSearch?.(search);

        }

    };



    const handleKeyDown = (event) => {

        if(event.key === "Enter"){

            handleSearch();

        }

    };



    const clearSearch = () => {

        setSearch("");

        onChange?.("");

    };




    return (

        <motion.div

            initial={{
                opacity:0,
                y:-10
            }}

            animate={{
                opacity:1,
                y:0
            }}

            className="w-full"

        >


            <div

                className={`
                relative
                flex
                items-center
                w-full
                rounded-2xl
                backdrop-blur-xl
                bg-slate-900/70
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
                            "border-slate-700 focus-within:border-cyan-400"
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



                {/* Search Icon */}


                <FaSearch

                    className="
                    absolute
                    left-4
                    text-gray-400
                    "

                />




                {/* Input */}


                <input

                    type="text"

                    value={search}

                    onChange={handleChange}

                    onKeyDown={handleKeyDown}

                    disabled={disabled}

                    placeholder={placeholder}

                    className="
                    w-full
                    bg-transparent
                    text-white
                    placeholder-gray-500
                    outline-none
                    pl-12
                    pr-20
                    py-4
                    "

                />





                {/* Clear Button */}


                {
                    clearable && search && (

                        <button

                            type="button"

                            onClick={clearSearch}

                            className="
                            absolute
                            right-12
                            text-gray-400
                            hover:text-white
                            transition
                            "

                        >

                            <FaTimes />

                        </button>

                    )
                }






                {/* Search Button */}


                <button

                    type="button"

                    onClick={handleSearch}

                    disabled={disabled || loading}

                    className="
                    absolute
                    right-3
                    flex
                    items-center
                    justify-center
                    w-8
                    h-8
                    rounded-lg
                    bg-gradient-to-r
                    from-cyan-400
                    to-blue-500
                    text-slate-950
                    font-semibold
                    hover:scale-105
                    transition
                    disabled:opacity-50
                    "

                >

                    {
                        loading
                            ?
                            "..."
                            :
                            <FaSearch />
                    }


                </button>



            </div>




            {/* Messages */}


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



        </motion.div>

    );

};


export default SearchInput;