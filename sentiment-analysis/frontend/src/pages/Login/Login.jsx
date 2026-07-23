import React, { useState } from "react";

import { motion } from "framer-motion";

import {
    FaBrain,
    FaEnvelope,
    FaLock,
    FaEye,
    FaEyeSlash,
} from "react-icons/fa";

import {
    Link,
    useNavigate,
    useLocation,
} from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const Login = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { login, loading } = useAuth();

    const [showPassword, setShowPassword] = useState(false);
    const [message, setMessage] = useState("");

    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage("");

        const result = await login(formData);
        if (result.success) {
            const redirectPath = location.state?.from?.pathname || "/dashboard";
            navigate(redirectPath, { replace: true });
        } else {
            setMessage(result.message);
        }
    };



    return (

        <main
            className="
            min-h-screen
            flex
            items-center
            justify-center
            bg-slate-950
            text-white
            px-6
            relative
            overflow-hidden
            "
        >


            {/* Background Glow */}

            <div
                className="
                absolute
                top-20
                left-1/2
                -translate-x-1/2
                w-96
                h-96
                bg-cyan-500/20
                rounded-full
                blur-3xl
                "
            />



            <motion.div

                initial={{
                    opacity:0,
                    y:40
                }}

                animate={{
                    opacity:1,
                    y:0
                }}

                transition={{
                    duration:0.6
                }}

                className="
                relative
                w-full
                max-w-md
                bg-slate-900/70
                backdrop-blur-xl
                border
                border-white/10
                rounded-3xl
                p-8
                shadow-2xl
                "

            >



                {/* Logo */}


                <div
                    className="
                    flex
                    justify-center
                    mb-6
                    "
                >

                    <div
                        className="
                        w-16
                        h-16
                        rounded-2xl
                        flex
                        items-center
                        justify-center
                        bg-gradient-to-r
                        from-cyan-400
                        to-blue-500
                        text-slate-950
                        text-3xl
                        "
                    >

                        <FaBrain />

                    </div>


                </div>




                <h1
                    className="
                    text-3xl
                    font-bold
                    text-center
                    mb-2
                    "
                >

                    Welcome Back

                </h1>


                <p
                    className="
                    text-gray-400
                    text-center
                    mb-8
                    "
                >

                    Login to IntelSense AI Dashboard

                </p>





                {message && (
                    <div className="mb-5 rounded-xl border border-red-400/30 bg-red-500/10 p-3 text-sm text-red-300">
                        {message}
                    </div>
                )}

                <form
                    onSubmit={handleSubmit}
                    className="
                    space-y-5
                    "
                >



                    {/* Email */}


                    <div
                        className="
                        relative
                        "
                    >

                        <FaEnvelope
                            className="
                            absolute
                            left-4
                            top-1/2
                            -translate-y-1/2
                            text-cyan-400
                            "
                        />


                        <input

                            type="email"

                            name="email"

                            value={formData.email}

                            onChange={handleChange}

                            placeholder="Email address"

                            required

                            className="
                            w-full
                            pl-12
                            pr-4
                            py-3
                            rounded-xl
                            bg-slate-800
                            border
                            border-slate-700
                            text-white
                            outline-none
                            focus:border-cyan-400
                            transition
                            "

                        />


                    </div>





                    {/* Password */}


                    <div
                        className="
                        relative
                        "
                    >

                        <FaLock
                            className="
                            absolute
                            left-4
                            top-1/2
                            -translate-y-1/2
                            text-cyan-400
                            "
                        />


                        <input


                            type={
                                showPassword
                                    ?
                                    "text"
                                    :
                                    "password"
                            }


                            name="password"


                            value={formData.password}


                            onChange={handleChange}


                            placeholder="Password"


                            required


                            className="
                            w-full
                            pl-12
                            pr-12
                            py-3
                            rounded-xl
                            bg-slate-800
                            border
                            border-slate-700
                            text-white
                            outline-none
                            focus:border-cyan-400
                            transition
                            "


                        />



                        <button

                            type="button"

                            onClick={() =>
                                setShowPassword(!showPassword)
                            }

                            className="
                            absolute
                            right-4
                            top-1/2
                            -translate-y-1/2
                            text-gray-400
                            hover:text-cyan-400
                            "

                        >

                            {
                                showPassword
                                    ?
                                    <FaEyeSlash />
                                    :
                                    <FaEye />
                            }


                        </button>


                    </div>






                    {/* Remember + Forgot */}


                    <div
                        className="
                        flex
                        justify-between
                        items-center
                        text-sm
                        "
                    >

                        <label
                            className="
                            flex
                            items-center
                            gap-2
                            text-gray-400
                            "
                        >

                            <input
                                type="checkbox"
                                className="accent-cyan-400"
                            />

                            Remember me

                        </label>


                        <Link

                            to="/forgot-password"

                            className="
                            text-cyan-400
                            hover:text-cyan-300
                            "

                        >

                            Forgot password?

                        </Link>


                    </div>







                    {/* Login Button */}


                    <motion.button

                        whileTap={{
                            scale:0.97
                        }}

                        type="submit"

                        className="
                        w-full
                        py-3
                        rounded-xl
                        bg-gradient-to-r
                        from-cyan-400
                        to-blue-500
                        text-slate-950
                        font-semibold
                        hover:shadow-lg
                        hover:shadow-cyan-500/30
                        transition
                        "

                    >

                        Login

                    </motion.button>




                </form>





                <p
                    className="
                    text-center
                    text-gray-400
                    mt-6
                    "
                >

                    Don't have an account?

                    {" "}

                    <Link

                        to="/register"

                        className="
                        text-cyan-400
                        hover:text-cyan-300
                        font-medium
                        "

                    >

                        Create Account

                    </Link>


                </p>




            </motion.div>


        </main>

    );

};


export default Login;