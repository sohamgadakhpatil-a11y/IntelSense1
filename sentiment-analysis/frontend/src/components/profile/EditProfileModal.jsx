import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    FaTimes,
    FaSave,
    FaUser,
    FaEnvelope,
    FaPhone,
    FaGraduationCap,
    FaMapMarkerAlt,
    FaCamera,
} from "react-icons/fa";

const EditProfileModal = ({

                              isOpen,

                              onClose,

                              user,

                              onSave,

                          }) => {

    const [formData, setFormData] = useState({

        fullName: "",

        email: "",

        phone: "",

        college: "",

        location: "",

    });

    useEffect(() => {

        if (user) {

            setFormData({

                fullName: user.fullName || "",

                email: user.email || "",

                phone: user.phone || "",

                college: user.college || "",

                location: user.location || "",

            });

        }

    }, [user]);

    const handleChange = (e) => {

        setFormData({

            ...formData,

            [e.target.name]: e.target.value,

        });

    };

    const handleSubmit = (e) => {

        e.preventDefault();

        if (onSave) {

            onSave(formData);

        }

    };

    if (!isOpen) return null;

    return (

        <AnimatePresence>

            <motion.div

                initial={{ opacity: 0 }}

                animate={{ opacity: 1 }}

                exit={{ opacity: 0 }}

                className="
                fixed
                inset-0
                z-50
                bg-black/60
                backdrop-blur-sm
                flex
                items-center
                justify-center
                p-4
                "

            >

                <motion.div

                    initial={{
                        scale: 0.9,
                        opacity: 0,
                    }}

                    animate={{
                        scale: 1,
                        opacity: 1,
                    }}

                    exit={{
                        scale: 0.9,
                        opacity: 0,
                    }}

                    className="
                    w-full
                    max-w-3xl
                    bg-slate-900
                    border
                    border-slate-700
                    rounded-3xl
                    overflow-hidden
                    "

                >

                    {/* Header */}

                    <div
                        className="
                        bg-gradient-to-r
                        from-cyan-600
                        to-blue-700
                        p-6
                        flex
                        justify-between
                        items-center
                        "
                    >

                        <div>

                            <h2 className="text-2xl font-bold">

                                Edit Profile

                            </h2>

                            <p className="text-cyan-100 mt-1">

                                Update your personal information

                            </p>

                        </div>

                        <button

                            onClick={onClose}

                            className="text-2xl"

                        >

                            <FaTimes />

                        </button>

                    </div>

                    {/* Body */}

                    <form

                        onSubmit={handleSubmit}

                        className="p-8"

                    >

                        {/* Avatar */}

                        <div className="flex justify-center mb-8">

                            <div className="relative">

                                <img

                                    src="https://ui-avatars.com/api/?name=User"

                                    alt="profile"

                                    className="
                                    w-28
                                    h-28
                                    rounded-full
                                    border-4
                                    border-cyan-500
                                    "

                                />

                                <button

                                    type="button"

                                    className="
                                    absolute
                                    bottom-0
                                    right-0
                                    w-10
                                    h-10
                                    rounded-full
                                    bg-cyan-500
                                    flex
                                    items-center
                                    justify-center
                                    "

                                >

                                    <FaCamera />

                                </button>

                            </div>

                        </div>

                        <div className="grid md:grid-cols-2 gap-6">
                            {/* Full Name */}

                            <div>

                                <label className="block mb-2 text-gray-300">

                                    Full Name

                                </label>

                                <div className="relative">

                                    <FaUser
                                        className="
                                        absolute
                                        left-4
                                        top-1/2
                                        -translate-y-1/2
                                        text-cyan-400
                                        "
                                    />

                                    <input

                                        type="text"

                                        name="fullName"

                                        value={formData.fullName}

                                        onChange={handleChange}

                                        className="
                                        w-full
                                        pl-12
                                        pr-4
                                        py-3
                                        rounded-xl
                                        bg-slate-950
                                        border
                                        border-slate-700
                                        outline-none
                                        focus:border-cyan-500
                                        "

                                    />

                                </div>

                            </div>

                            {/* Email */}

                            <div>

                                <label className="block mb-2 text-gray-300">

                                    Email Address

                                </label>

                                <div className="relative">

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

                                        className="
                                        w-full
                                        pl-12
                                        pr-4
                                        py-3
                                        rounded-xl
                                        bg-slate-950
                                        border
                                        border-slate-700
                                        outline-none
                                        focus:border-cyan-500
                                        "

                                    />

                                </div>

                            </div>

                            {/* Phone */}

                            <div>

                                <label className="block mb-2 text-gray-300">

                                    Phone Number

                                </label>

                                <div className="relative">

                                    <FaPhone
                                        className="
                                        absolute
                                        left-4
                                        top-1/2
                                        -translate-y-1/2
                                        text-cyan-400
                                        "
                                    />

                                    <input

                                        type="text"

                                        name="phone"

                                        value={formData.phone}

                                        onChange={handleChange}

                                        className="
                                        w-full
                                        pl-12
                                        pr-4
                                        py-3
                                        rounded-xl
                                        bg-slate-950
                                        border
                                        border-slate-700
                                        outline-none
                                        focus:border-cyan-500
                                        "

                                    />

                                </div>

                            </div>

                            {/* College */}

                            <div>

                                <label className="block mb-2 text-gray-300">

                                    College

                                </label>

                                <div className="relative">

                                    <FaGraduationCap
                                        className="
                                        absolute
                                        left-4
                                        top-1/2
                                        -translate-y-1/2
                                        text-cyan-400
                                        "
                                    />

                                    <input

                                        type="text"

                                        name="college"

                                        value={formData.college}

                                        onChange={handleChange}

                                        className="
                                        w-full
                                        pl-12
                                        pr-4
                                        py-3
                                        rounded-xl
                                        bg-slate-950
                                        border
                                        border-slate-700
                                        outline-none
                                        focus:border-cyan-500
                                        "

                                    />

                                </div>

                            </div>

                            {/* Location */}

                            <div className="md:col-span-2">

                                <label className="block mb-2 text-gray-300">

                                    Location

                                </label>

                                <div className="relative">

                                    <FaMapMarkerAlt
                                        className="
                                        absolute
                                        left-4
                                        top-1/2
                                        -translate-y-1/2
                                        text-cyan-400
                                        "
                                    />

                                    <input

                                        type="text"

                                        name="location"

                                        value={formData.location}

                                        onChange={handleChange}

                                        className="
                                        w-full
                                        pl-12
                                        pr-4
                                        py-3
                                        rounded-xl
                                        bg-slate-950
                                        border
                                        border-slate-700
                                        outline-none
                                        focus:border-cyan-500
                                        "

                                    />

                                </div>

                            </div>

                        </div>

                        {/* Buttons */}

                        <div className="flex justify-end gap-4 mt-10">

                            <button

                                type="button"

                                onClick={onClose}

                                className="
                                px-6
                                py-3
                                rounded-xl
                                border
                                border-slate-700
                                hover:bg-slate-800
                                transition
                                "

                            >

                                Cancel

                            </button>

                            <button

                                type="submit"

                                className="
                                flex
                                items-center
                                gap-2
                                px-6
                                py-3
                                rounded-xl
                                bg-cyan-500
                                hover:bg-cyan-600
                                transition
                                font-semibold
                                "

                            >

                                <FaSave />

                                Save Changes

                            </button>

                        </div>

                    </form>

                </motion.div>

            </motion.div>

        </AnimatePresence>

    );

};

export default EditProfileModal;