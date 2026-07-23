import { NavLink } from "react-router-dom";
import {
    FaBrain,
    FaChartPie,
    FaHistory,
    FaRobot,
    FaUser,
    FaCog,
    FaSignOutAlt,
    FaHome,
} from "react-icons/fa";

const menuItems = [
    {
        title: "Dashboard",
        path: "/dashboard",
        icon: <FaHome />,
    },
    {
        title: "Sentiment Analyzer",
        path: "/dashboard/analyzer",
        icon: <FaBrain />,
    },
    {
        title: "Analytics",
        path: "/dashboard/analytics",
        icon: <FaChartPie />,
    },
    {
        title: "Prediction History",
        path: "/dashboard/history",
        icon: <FaHistory />,
    },
    {
        title: "Model Performance",
        path: "/dashboard/model",
        icon: <FaRobot />,
    },
    {
        title: "Profile",
        path: "/dashboard/profile",
        icon: <FaUser />,
    },
    {
        title: "Settings",
        path: "/dashboard/settings",
        icon: <FaCog />,
    },
];

const Sidebar = () => {
    return (
        <aside className="fixed left-0 top-0 h-screen w-72 bg-slate-900 border-r border-slate-800 flex flex-col">
            {/* Logo */}
            <div className="h-20 flex items-center justify-center border-b border-slate-800">
                <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 flex items-center justify-center text-xl">
                        <FaBrain />
                    </div>

                    <div>
                        <h2 className="font-bold text-xl">IntelSense AI</h2>
                        <p className="text-xs text-gray-400">AI Dashboard</p>
                    </div>
                </div>
            </div>

            {/* Navigation */}
            <nav className="flex-1 px-5 py-6">
                {menuItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        end={item.path === "/dashboard"}
                        className={({ isActive }) =>
                            `flex items-center gap-4 px-4 py-3 rounded-xl mb-2 transition-all ${
                                isActive
                                    ? "bg-cyan-500 text-black font-semibold"
                                    : "text-gray-300 hover:bg-slate-800 hover:text-cyan-400"
                            }`
                        }
                    >
                        <span className="text-lg">{item.icon}</span>
                        <span>{item.title}</span>
                    </NavLink>
                ))}
            </nav>

            {/* Logout */}
            <div className="p-5 border-t border-slate-800">
                <button className="w-full flex items-center justify-center gap-3 bg-red-500 hover:bg-red-600 transition rounded-xl py-3 font-semibold">
                    <FaSignOutAlt />
                    Logout
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;