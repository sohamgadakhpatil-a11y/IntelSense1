import React, { useState } from "react";

import { motion } from "framer-motion";

import {
    FaBrain,
    FaUser,
    FaEnvelope,
    FaLock,
    FaEye,
    FaEyeSlash,
    FaUserPlus,
    FaCheck,
} from "react-icons/fa";

import {
    Link,
    useNavigate,
} from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const Register = () => {


    const navigate = useNavigate();
    const { register, loading } = useAuth();

    const [showPassword, setShowPassword] = useState(false);

    const [showConfirmPassword, setShowConfirmPassword] = useState(false);



    const [accepted, setAccepted] = useState(false);



    const [formData, setFormData] = useState({

        name:"",
        email:"",
        password:"",
        confirmPassword:"",

    });



    const [error,setError] = useState("");



    const handleChange = (e)=>{


        setFormData({

            ...formData,

            [e.target.name]: e.target.value,

        });


    };




    const handleSubmit = async (e)=>{


        e.preventDefault();



        if(
            formData.password !==
            formData.confirmPassword
        ){

            setError(
                "Passwords do not match"
            );

            return;

        }



        if(!accepted){

            setError(
                "Please accept terms and conditions"
            );

            return;

        }



        setError("");

        const result = await register({
            fullName: formData.name,
            email: formData.email,
            password: formData.password,
        });

        if (result.success) {
            navigate("/dashboard", { replace: true });
        } else {
            setError(result.message);
        }


    };




    return (

        <section
            className="
            min-h-screen
            flex
            items-center
            justify-center
            bg-slate-950
            px-6
            py-20
            "
        >



            {/* Background Glow */}


            <div
                className="
                absolute
                w-96
                h-96
                bg-cyan-500/20
                blur-3xl
                rounded-full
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
                shadow-2xl
                p-8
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
                        bg-gradient-to-r
                        from-cyan-400
                        to-blue-500
                        flex
                        items-center
                        justify-center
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
                    text-white
                    "
                >

                    Create Account

                </h1>



                <p
                    className="
                    text-gray-400
                    text-center
                    mt-2
                    mb-8
                    "
                >

                    Join IntelSense AI and analyze customer emotions intelligently.

                </p>





                {
                    error && (

                        <div
                            className="
                            mb-5
                            text-red-400
                            bg-red-500/10
                            border
                            border-red-400/30
                            rounded-xl
                            p-3
                            text-sm
                            "
                        >

                            {error}

                        </div>

                    )
                }





                <form
                    onSubmit={handleSubmit}
                    className="
                    space-y-5
                    "
                >



                    {/* Name */}


                    <div
                        className="
                        relative
                        "
                    >

                        <FaUser
                            className="
                            absolute
                            left-4
                            top-4
                            text-gray-400
                            "
                        />


                        <input

                            type="text"

                            name="name"

                            placeholder="Full Name"

                            value={formData.name}

                            onChange={handleChange}

                            required

                            className="
                            w-full
                            bg-slate-800
                            border
                            border-slate-700
                            rounded-xl
                            py-3
                            pl-12
                            text-white
                            outline-none
                            focus:border-cyan-400
                            "

                        />

                    </div>





                    {/* Email */}


                    <div className="relative">

                        <FaEnvelope
                            className="
                            absolute
                            left-4
                            top-4
                            text-gray-400
                            "
                        />


                        <input

                            type="email"

                            name="email"

                            placeholder="Email Address"

                            value={formData.email}

                            onChange={handleChange}

                            required

                            className="
                            w-full
                            bg-slate-800
                            border
                            border-slate-700
                            rounded-xl
                            py-3
                            pl-12
                            text-white
                            outline-none
                            focus:border-cyan-400
                            "

                        />

                    </div>





                    {/* Password */}


                    <div className="relative">


                        <FaLock
                            className="
                            absolute
                            left-4
                            top-4
                            text-gray-400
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

                            placeholder="Password"

                            value={formData.password}

                            onChange={handleChange}

                            required

                            className="
                            w-full
                            bg-slate-800
                            border
                            border-slate-700
                            rounded-xl
                            py-3
                            pl-12
                            pr-12
                            text-white
                            outline-none
                            focus:border-cyan-400
                            "

                        />


                        <button

                            type="button"

                            onClick={()=>setShowPassword(!showPassword)}

                            className="
                            absolute
                            right-4
                            top-4
                            text-gray-400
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







                    {/* Confirm Password */}



                    <div className="relative">


                        <FaLock
                            className="
                            absolute
                            left-4
                            top-4
                            text-gray-400
                            "
                        />


                        <input

                            type={
                                showConfirmPassword
                                    ?
                                    "text"
                                    :
                                    "password"
                            }

                            name="confirmPassword"

                            placeholder="Confirm Password"

                            value={formData.confirmPassword}

                            onChange={handleChange}

                            required

                            className="
                            w-full
                            bg-slate-800
                            border
                            border-slate-700
                            rounded-xl
                            py-3
                            pl-12
                            pr-12
                            text-white
                            outline-none
                            focus:border-cyan-400
                            "

                        />


                        <button

                            type="button"

                            onClick={()=>
                                setShowConfirmPassword(
                                    !showConfirmPassword
                                )
                            }

                            className="
                            absolute
                            right-4
                            top-4
                            text-gray-400
                            "

                        >

                            {
                                showConfirmPassword
                                    ?
                                    <FaEyeSlash />
                                    :
                                    <FaEye />
                            }


                        </button>


                    </div>







                    {/* Terms */}


                    <label
                        className="
                        flex
                        items-center
                        gap-3
                        text-sm
                        text-gray-400
                        cursor-pointer
                        "
                    >


                        <button

                            type="button"

                            onClick={()=>
                                setAccepted(!accepted)
                            }

                            className={`
                            w-5
                            h-5
                            rounded
                            border
                            flex
                            items-center
                            justify-center

                            ${
                                accepted
                                    ?
                                    "bg-cyan-400 border-cyan-400 text-slate-950"
                                    :
                                    "border-gray-500"
                            }

                            `}

                        >

                            {
                                accepted &&
                                <FaCheck size={12}/>
                            }


                        </button>



                        I agree to terms and privacy policy.


                    </label>







                    {/* Button */}



                    <motion.button

                        whileHover={{
                            scale:1.03
                        }}

                        whileTap={{
                            scale:0.97
                        }}

                        type="submit"

                        disabled={loading}

                        className="
                        w-full
                        py-3
                        rounded-xl
                        bg-gradient-to-r
                        from-cyan-400
                        to-blue-500
                        text-slate-950
                        font-semibold
                        flex
                        items-center
                        justify-center
                        gap-2
                        disabled:opacity-70
                        "

                    >

                        <FaUserPlus />

                        {loading ? "Creating account..." : "Create Account"}


                    </motion.button>



                </form>






                <p
                    className="
                    text-center
                    text-gray-400
                    mt-6
                    "
                >

                    Already have an account?


                    <Link

                        to="/login"

                        className="
                        text-cyan-400
                        ml-2
                        hover:underline
                        "

                    >

                        Login

                    </Link>


                </p>



            </motion.div>



        </section>

    );


};



export default Register;