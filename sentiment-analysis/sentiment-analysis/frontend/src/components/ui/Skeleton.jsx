import React from "react";


const Skeleton = ({
                      width = "100%",
                      height = "20px",
                      rounded = "md",
                      variant = "default",
                      className = "",
                  }) => {


    const roundedStyles = {

        none:
            "rounded-none",

        sm:
            "rounded-md",

        md:
            "rounded-xl",

        lg:
            "rounded-2xl",

        full:
            "rounded-full",

    };



    const variants = {


        default:
            `
        bg-slate-800
        `,


        glass:
            `
        bg-white/10
        backdrop-blur-xl
        border
        border-white/10
        `,


        gradient:
            `
        bg-gradient-to-r
        from-slate-800
        via-slate-700
        to-slate-800
        `,


    };





    return (

        <div

            className={`
            relative
            overflow-hidden

            ${roundedStyles[rounded]}

            ${variants[variant]}

            ${className}

            `}


            style={{
                width,
                height,
            }}

        >



            {/* Shimmer Animation */}


            <div

                className="
                absolute
                inset-0
                -translate-x-full
                animate-[shimmer_2s_infinite]
                bg-gradient-to-r
                from-transparent
                via-white/10
                to-transparent
                "

            />


        </div>

    );

};


export default Skeleton;