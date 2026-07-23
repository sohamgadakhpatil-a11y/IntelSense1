import { motion } from "framer-motion";

const Button = ({
                    children,
                    type = "button",
                    variant = "primary",
                    size = "md",
                    fullWidth = false,
                    rounded = "xl",
                    loading = false,
                    disabled = false,
                    leftIcon,
                    rightIcon,
                    onClick,
                }) => {

    const variants = {

        primary:
            "bg-cyan-500 hover:bg-cyan-600 text-white",

        secondary:
            "bg-slate-800 hover:bg-slate-700 text-white",

        success:
            "bg-green-500 hover:bg-green-600 text-white",

        danger:
            "bg-red-500 hover:bg-red-600 text-white",

        warning:
            "bg-yellow-500 hover:bg-yellow-600 text-black",

        outline:
            "border border-cyan-500 text-cyan-400 hover:bg-cyan-500/10",

        ghost:
            "hover:bg-slate-800 text-white",

        gradient:
            "bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 text-white",

    };

    const sizes = {

        sm: "px-4 py-2 text-sm",

        md: "px-6 py-3",

        lg: "px-8 py-4 text-lg",

        xl: "px-10 py-5 text-xl",

    };

    const radius = {

        sm: "rounded",

        md: "rounded-lg",

        lg: "rounded-xl",

        xl: "rounded-2xl",

        full: "rounded-full",

    };

    return (

        <motion.button

            whileHover={{
                scale: disabled ? 1 : 1.03,
            }}

            whileTap={{
                scale: disabled ? 1 : 0.97,
            }}

            type={type}

            disabled={disabled || loading}

            onClick={onClick}

            className={`
            inline-flex
            items-center
            justify-center
            gap-3
            font-semibold
            transition-all
            duration-300
            shadow-lg

            ${variants[variant]}

            ${sizes[size]}

            ${radius[rounded]}

            ${fullWidth ? "w-full" : ""}

            ${
                disabled
                    ? "opacity-50 cursor-not-allowed"
                    : ""
            }
            `}
        >
            {

                loading && (

                    <motion.div

                        animate={{
                            rotate:360
                        }}

                        transition={{
                            repeat:Infinity,
                            duration:1,
                            ease:"linear"
                        }}

                        className="
                        w-5
                        h-5
                        border-2
                        border-white
                        border-t-transparent
                        rounded-full
                        "

                    />

                )

            }

            {

                leftIcon && !loading && (

                    <span>

                        {leftIcon}

                    </span>

                )

            }

            <span>

                {children}

            </span>

            {

                rightIcon && !loading && (

                    <span>

                        {rightIcon}

                    </span>

                )

            }

        </motion.button>

    );

};

export default Button;