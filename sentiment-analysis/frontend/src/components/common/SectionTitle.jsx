import { motion } from "framer-motion";

const SectionTitle = ({
                          title,
                          subtitle,
                          icon,
                          action = null,
                          center = false,
                      }) => {

    return (

        <motion.div

            initial={{
                opacity: 0,
                y: -20,
            }}

            whileInView={{
                opacity: 1,
                y: 0,
            }}

            viewport={{
                once: true,
            }}

            transition={{
                duration: 0.5,
            }}

            className={`
            flex
            ${center ? "justify-center text-center" : "justify-between"}
            items-center
            flex-wrap
            gap-6
            `}

        >

            <div>

                <div
                    className={`
                    flex
                    items-center
                    gap-4
                    ${center ? "justify-center" : ""}
                    `}
                >

                    {

                        icon && (

                            <div

                                className="
                                w-14
                                h-14
                                rounded-2xl
                                bg-cyan-500/10
                                flex
                                items-center
                                justify-center
                                text-cyan-400
                                text-2xl
                                "

                            >

                                {icon}

                            </div>

                        )

                    }

                    <div>

                        <h2 className="text-3xl font-bold">

                            {title}

                        </h2>

                        {

                            subtitle && (

                                <p className="text-gray-400 mt-2">

                                    {subtitle}

                                </p>

                            )

                        }

                    </div>

                </div>

                {/* Animated Underline */}

                <motion.div

                    initial={{
                        width: 0,
                    }}

                    whileInView={{
                        width: center ? "180px" : "120px",
                    }}

                    viewport={{
                        once: true,
                    }}

                    transition={{
                        duration: 0.8,
                    }}

                    className={`
                    h-1
                    rounded-full
                    bg-gradient-to-r
                    from-cyan-400
                    via-blue-500
                    to-purple-500
                    mt-4
                    ${center ? "mx-auto" : ""}
                    `}

                />

            </div>

            {/* Right Action */}

            {

                action && (

                    <div>

                        {action}

                    </div>

                )

            }

        </motion.div>

    );

};

export default SectionTitle;