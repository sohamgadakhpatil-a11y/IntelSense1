import React, { useState } from "react";

import {
    FaBrain,
    FaBars,
    FaTimes,
    FaSignInAlt,
    FaUserPlus,
    FaSignOutAlt,
} from "react-icons/fa";

import {
    motion,
    AnimatePresence,
} from "framer-motion";

import {
    Link,
    NavLink,
} from "react-router-dom";
import "../../styles/navbar.css"
import { useAuth } from "../../context/AuthContext";

const Navbar = () => {

    const { isAuthenticated, user, logout } = useAuth();
    const [open, setOpen] = useState(false);



    const navLinks = [

        {
            name:"Home",
            path:"/"
        },

        {
            name:"Analyzer",
            path:"/analyzer"
        },

        {
            name:"Dashboard",
            path:"/dashboard"
        },

        {
            name:"Analytics",
            path:"/analytics"
        },

        {
            name:"History",
            path:"/history"
        },

        {
            name:"About",
            path:"/about"
        },

    ];



    const closeMenu = () => {

        setOpen(false);

    };



    return (

        <nav
            className="
            fixed
            top-0
            left-0
            w-full
            z-50
            bg-slate-950/80
            backdrop-blur-xl
            border-b
            border-white/10
            "
        >


            <div
                className="
                max-w-7xl
                mx-auto
                px-6
                py-4
                flex
                items-center
                justify-between
                "
            >



                {/* Logo */}


                <Link
                    to="/"
                    className="
                    flex
                    items-center
                    gap-3
                    "
                >

                    <motion.div

                        whileHover={{
                            rotate:360
                        }}

                        transition={{
                            duration:0.6
                        }}

                        className="
                        w-11
                        h-11
                        rounded-2xl
                        flex
                        items-center
                        justify-center
                        bg-gradient-to-r
                        from-cyan-400
                        to-blue-500
                        text-slate-950
                        shadow-lg
                        shadow-cyan-500/30
                        "
                    >

                        <FaBrain
                            className="
                            text-xl
                            "
                        />

                    </motion.div>



                    <div>

                        <h1
                            className="
                            text-xl
                            font-bold
                            text-white
                            "
                        >

                            IntelSense

                        </h1>


                        <p
                            className="
                            text-xs
                            text-cyan-400
                            "
                        >

                            AI Intelligence

                        </p>

                    </div>


                </Link>





                {/* Desktop Navigation */}


                <div
                    className="
                    hidden
                    lg:flex
                    items-center
                    gap-8
                    "
                >


                    {
                        navLinks.map((link)=>(

                            <NavLink

                                key={link.path}

                                to={link.path}

                                className={({isActive})=>

                                    `
                                    text-sm
                                    transition-all
                                    ${
                                        isActive
                                            ?
                                            "text-cyan-400 font-semibold"
                                            :
                                            "text-gray-300 hover:text-cyan-400"
                                    }
                                    `

                                }

                            >

                                {link.name}

                            </NavLink>

                        ))
                    }


                </div>





                {/* Desktop Buttons */}


                <div
                    className="
                    hidden
                    lg:flex
                    items-center
                    gap-4
                    "
                >
                    {isAuthenticated ? (
                        <>
                            <span className="text-sm text-gray-300">
                                {user?.name || user?.email}
                            </span>

                            <button
                                onClick={logout}
                                className="
                                flex
                                items-center
                                gap-2
                                px-5
                                py-2.5
                                rounded-xl
                                border
                                border-red-400/40
                                text-red-300
                                hover:bg-red-500/10
                                transition
                                "
                            >
                                <FaSignOutAlt />
                                Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <Link
                                to="/login"
                                className="
                                flex
                                items-center
                                gap-2
                                px-5
                                py-2.5
                                rounded-xl
                                border
                                border-cyan-400/40
                                text-cyan-400
                                hover:bg-cyan-400/10
                                transition
                                "
                            >
                                <FaSignInAlt />
                                Login
                            </Link>

                            <Link
                                to="/register"
                                className="
                                flex
                                items-center
                                gap-2
                                px-5
                                py-2.5
                                rounded-xl
                                bg-gradient-to-r
                                from-cyan-400
                                to-blue-500
                                text-slate-950
                                font-semibold
                                hover:scale-105
                                transition
                                "
                            >
                                <FaUserPlus />
                                Register
                            </Link>
                        </>
                    )}

                </div>





                {/* Mobile Button */}


                <button

                    onClick={()=>setOpen(!open)}

                    className="
                    lg:hidden
                    text-white
                    text-2xl
                    "

                >

                    {
                        open
                            ?
                            <FaTimes />
                            :
                            <FaBars />
                    }


                </button>



            </div>





            {/* Mobile Menu */}


            <AnimatePresence>


                {
                    open && (


                        <motion.div

                            initial={{
                                opacity:0,
                                height:0
                            }}

                            animate={{
                                opacity:1,
                                height:"auto"
                            }}

                            exit={{
                                opacity:0,
                                height:0
                            }}

                            className="
                            lg:hidden
                            bg-slate-950
                            border-t
                            border-white/10
                            px-6
                            py-6
                            "

                        >


                            <div
                                className="
                                flex
                                flex-col
                                gap-5
                                "
                            >


                                {
                                    navLinks.map((link)=>(

                                        <NavLink

                                            key={link.path}

                                            to={link.path}

                                            onClick={closeMenu}

                                            className="
                                            text-gray-300
                                            hover:text-cyan-400
                                            "

                                        >

                                            {link.name}

                                        </NavLink>

                                    ))
                                }



                                <Link

                                    to="/login"

                                    onClick={closeMenu}

                                    className="
                                    flex
                                    items-center
                                    gap-2
                                    text-cyan-400
                                    "

                                >

                                    <FaSignInAlt />

                                    Login

                                </Link>



                                <Link

                                    to="/register"

                                    onClick={closeMenu}

                                    className="
                                    flex
                                    items-center
                                    gap-2
                                    px-5
                                    py-3
                                    rounded-xl
                                    bg-gradient-to-r
                                    from-cyan-400
                                    to-blue-500
                                    text-slate-950
                                    font-semibold
                                    justify-center
                                    "

                                >

                                    <FaUserPlus />

                                    Register

                                </Link>


                            </div>


                        </motion.div>


                    )
                }


            </AnimatePresence>



        </nav>

    );

};


export default Navbar;