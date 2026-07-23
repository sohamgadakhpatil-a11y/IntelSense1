import React from "react";

import {
    Routes,
    Route,
} from "react-router-dom";


// Layout

import Layout from "../components/layout/Layout";


// Public Pages

import Home from "../pages/Home/Home";

import About from "../pages/About/About";

import Login from "../pages/Login/Login";

import Register from "../pages/Register/Register";


// Dashboard Pages

import Dashboard from "../pages/Dashboard/Dashboard";

import Analyzer from "../pages/Dashboard/Analyzer";

import Analytics from "../pages/Analytics/Analytics";

import History from "../pages/History/History";

import Prediction from "../pages/Prediction/Prediction";

import Profile from "../pages/Profile/Profile";

import Admin from "../pages/Admin/Admin";



// 404 Page

const NotFound = () => {

    return (

        <div
            className="
            min-h-screen
            flex
            items-center
            justify-center
            bg-slate-950
            text-white
            "
        >

            <h1
                className="
                text-5xl
                font-bold
                text-cyan-400
                "
            >
                404 - Page Not Found
            </h1>

        </div>

    );

};



const AppRoutes = () => {


    return (

        <Routes>


            {/*
                Global Layout
                Navbar + Footer
            */}

            <Route element={<Layout />}>



                {/* Landing Pages */}


                <Route
                    path="/"
                    element={<Home />}
                />


                <Route
                    path="/about"
                    element={<About />}
                />



                {/* AI Pages */}


                <Route
                    path="/analyzer"
                    element={<Analyzer />}
                />


                <Route
                    path="/prediction"
                    element={<Prediction />}
                />



                {/* Dashboard */}


                <Route
                    path="/dashboard"
                    element={<Dashboard />}
                />


                <Route
                    path="/analytics"
                    element={<Analytics />}
                />


                <Route
                    path="/history"
                    element={<History />}
                />


                <Route
                    path="/profile"
                    element={<Profile />}
                />


                <Route
                    path="/admin"
                    element={<Admin />}
                />


            </Route>



            {/*
                Authentication Pages
                Without Navbar/Footer
            */}



            <Route
                path="/login"
                element={<Login />}
            />


            <Route
                path="/register"
                element={<Register />}
            />



            {/* 404 */}

            <Route
                path="*"
                element={<NotFound />}
            />


        </Routes>

    );

};


export default AppRoutes;