import { FaBell, FaSearch, FaMoon } from "react-icons/fa";
import { HiOutlineMenuAlt2 } from "react-icons/hi";

const Topbar = () => {
    return (
        <header className="h-20 bg-slate-900 border-b border-slate-800 flex items-center justify-between px-8">

            {/* Left */}

            <div className="flex items-center gap-5">

                <button className="lg:hidden text-2xl text-gray-300">
                    <HiOutlineMenuAlt2 />
                </button>

                <div>

                    <h1 className="text-2xl font-bold">
                        Dashboard
                    </h1>

                    <p className="text-gray-400 text-sm">
                        Welcome back 👋
                    </p>

                </div>

            </div>

            {/* Search */}

            <div className="hidden md:flex items-center bg-slate-800 rounded-xl px-4 py-3 w-[350px]">

                <FaSearch className="text-gray-400" />

                <input
                    type="text"
                    placeholder="Search..."
                    className="bg-transparent outline-none px-3 w-full text-white"
                />

            </div>

            {/* Right */}

            <div className="flex items-center gap-4">

                <button className="w-11 h-11 rounded-xl bg-slate-800 hover:bg-slate-700 flex items-center justify-center">
                    <FaMoon />
                </button>

                <button className="relative w-11 h-11 rounded-xl bg-slate-800 hover:bg-slate-700 flex items-center justify-center">

                    <FaBell />

                    <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full"></span>

                </button>

                <div className="flex items-center gap-3">

                    <img
                        src="https://ui-avatars.com/api/?name=User&background=06b6d4&color=fff"
                        alt="profile"
                        className="w-11 h-11 rounded-full"
                    />

                    <div className="hidden lg:block">

                        <h3 className="font-semibold">
                            User
                        </h3>

                        <p className="text-xs text-gray-400">
                            AI Analyst
                        </p>

                    </div>

                </div>

            </div>

        </header>
    );
};

export default Topbar;