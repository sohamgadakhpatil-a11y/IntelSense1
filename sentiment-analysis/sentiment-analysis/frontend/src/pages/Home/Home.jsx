import React from "react";


// Home Components

import Hero from "../../components/home/Hero";
import Features from "../../components/home/Features";
import HowItWorks from "../../components/home/HowItWorks";
import AIModel from "../../components/home/AIModel";
import TechStack from "../../components/home/TechStack";
import Testimonials from "../../components/home/Testimonials";
import CTA from "../../components/home/CTA";
import "../../styles/Home.css";
import "../../styles/hero.css";
import "../../styles/AIModel.css";
import "../../styles/Testimonial.css";
import "../../styles/TechStacks.css";
import "../../styles/feature.css";


const Home = () => {


    return (

        <main
            className="
            min-h-screen
            bg-slate-950
            text-white
            overflow-hidden
            "
        >


            {/* Hero Section */}

            <Hero />



            {/* Features Section */}

            <Features />



            {/* How IntelSense Works */}

            <HowItWorks />



            {/* AI Model Information */}

            <AIModel />



            {/* Technology Stack */}

            <TechStack />



            {/* Testimonials */}

            <Testimonials />



            {/* Call To Action */}

            <CTA />


        </main>

    );

};


export default Home;