import { motion } from "framer-motion";
import { FaChevronRight } from "react-icons/fa";

const PageHeader = ({
                        title,
                        subtitle,
                        icon,
                        breadcrumb = [],
                        action = null,
                    }) => {

    return (

        <motion.div

            initial={{
                opacity: 0,
                y: -20,
            }}

            animate={{
                opacity: 1,
                y: 0,
            }}

            transition={{
                duration: 0.5,
            }}

            className="
            flex
            flex-col
            lg:flex-row
            justify-between
            items-start
            lg:items-center
            gap-6
            "

        >

            <div>

                {/* Breadcrumb */}

                {

                    breadcrumb.length > 0 && (

                        <div className="flex items-center flex-wrap gap-2 text-sm text-gray-400 mb-4">

                            {

                                breadcrumb.map((item, index) => (

                                    <div

                                        key={index}

                                        className="flex items-center gap-2"

                                    >

                                        <span>

                                            {item}

                                        </span>

                                        {

                                            index !== breadcrumb.length - 1 && (

                                                <FaChevronRight className="text-xs"/>

                                            )

                                        }

                                    </div>

                                ))

                            }

                        </div>

                    )

                }

                {/* Title */}

                <div className="flex items-center gap-4">

                    {

                        icon && (

                            <div

                                className="
                                w-16
                                h-16
                                rounded-2xl
                                bg-cyan-500/10
                                flex
                                items-center
                                justify-center
                                text-cyan-400
                                text-3xl
                                "

                            >

                                {icon}

                            </div>

                        )

                    }

                    <div>

                        <h1 className="text-4xl font-bold">

                            {title}

                        </h1>

                        {

                            subtitle && (

                                <p className="text-gray-400 mt-2">

                                    {subtitle}

                                </p>

                            )

                        }

                    </div>

                </div>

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

export default PageHeader;