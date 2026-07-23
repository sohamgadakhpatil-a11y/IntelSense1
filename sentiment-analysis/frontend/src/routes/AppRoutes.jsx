import React from "react";

import {
    Routes,
    Route,
} from "react-router-dom";


// Layout

import Layout from "../components/layout/Layout";
import ProtectedRoute from "../components/routes/ProtectedRoute";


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
import ComingSoon from "../pages/ComingSoon/ComingSoon";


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
                    element={
                        <ProtectedRoute>
                            <Dashboard />
                        </ProtectedRoute>
                    }
                />


                <Route
                    path="/analytics"
                    element={
                        <ProtectedRoute>
                            <Analytics />
                        </ProtectedRoute>
                    }
                />


                <Route
                    path="/history"
                    element={
                        <ProtectedRoute>
                            <History />
                        </ProtectedRoute>
                    }
                />


                <Route
                    path="/profile"
                    element={
                        <ProtectedRoute>
                            <Profile />
                        </ProtectedRoute>
                    }
                />


                <Route
                    path="/admin"
                    element={
                        <ProtectedRoute>
                            <Admin />
                        </ProtectedRoute>
                    }
                />

                <Route path="/technology" element={<ComingSoon />} />
                <Route path="/research" element={<ComingSoon />} />
                <Route path="/contact" element={<ComingSoon />} />
                <Route path="/docs" element={<ComingSoon />} />
                <Route path="/ml" element={<ComingSoon />} />
                <Route path="/nlp" element={<ComingSoon />} />
                <Route path="/transformers" element={<ComingSoon />} />
                <Route path="/api" element={<ComingSoon />} />
                <Route path="/developer" element={<ComingSoon />} />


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