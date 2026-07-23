import React from "react";

import {
    Outlet
} from "react-router-dom";


import Navbar from "./Navbar";
import Footer from "./Footer";

const Layout = () => {


    return (

        <div
            className="
            min-h-screen
            flex
            flex-col
            bg-slate-950
            text-white
            "
        >


            {/* Global Navbar */}

            <Navbar />



            {/* Page Content */}

            <main
                className="
                flex-1
                "
            >

                <Outlet />

            </main>



            {/* Global Footer */}

            <Footer />


        </div>

    );

};


export default Layout;