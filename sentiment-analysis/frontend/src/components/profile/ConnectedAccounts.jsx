import { motion } from "framer-motion";
import {
    FaGoogle,
    FaGithub,
    FaLinkedin,
    FaMicrosoft,
    FaTwitter,
    FaCheckCircle,
    FaLink,
    FaUnlink,
} from "react-icons/fa";

const accounts = [

    {
        name: "Google",

        email: "tanish@gmail.com",

        icon: <FaGoogle />,

        connected: true,

        color: "text-red-400",

    },

    {
        name: "GitHub",

        email: "github.com/tanish",

        icon: <FaGithub />,

        connected: true,

        color: "text-white",

    },

    {
        name: "LinkedIn",

        email: "linkedin.com/in/tanish",

        icon: <FaLinkedin />,

        connected: false,

        color: "text-blue-400",

    },

    {
        name: "Microsoft",

        email: "Not Connected",

        icon: <FaMicrosoft />,

        connected: false,

        color: "text-cyan-400",

    },

    {
        name: "X (Twitter)",

        email: "@tanish",

        icon: <FaTwitter />,

        connected: false,

        color: "text-sky-400",

    },

];

const ConnectedAccounts = () => {

    return (

        <motion.div

            initial={{
                opacity: 0,
                y: 20,
            }}

            whileInView={{
                opacity: 1,
                y: 0,
            }}

            viewport={{
                once: true,
            }}

            className="
            bg-slate-900
            border
            border-slate-800
            rounded-3xl
            p-8
            "

        >

            {/* Header */}

            <div className="flex items-center gap-4 mb-10">

                <div
                    className="
                    w-16
                    h-16
                    rounded-2xl
                    bg-cyan-500/10
                    flex
                    items-center
                    justify-center
                    "
                >

                    <FaLink className="text-cyan-400 text-3xl"/>

                </div>

                <div>

                    <h2 className="text-3xl font-bold">

                        Connected Accounts

                    </h2>

                    <p className="text-gray-400 mt-2">

                        Manage third-party connected services

                    </p>

                </div>

            </div>

            {/* Accounts */}

            <div className="space-y-6">

                {

                    accounts.map((account, index) => (

                        <motion.div

                            key={index}

                            whileHover={{

                                y: -3,

                                scale: 1.01,

                            }}

                            className="
                            bg-slate-950
                            border
                            border-slate-800
                            rounded-2xl
                            p-6
                            "

                        >

                            <div className="flex justify-between items-center flex-wrap gap-4">

                                <div className="flex items-center gap-5">

                                    <div
                                        className="
                                        w-16
                                        h-16
                                        rounded-2xl
                                        bg-slate-800
                                        flex
                                        items-center
                                        justify-center
                                        text-3xl
                                        "
                                    >

                                        <span className={account.color}>

                                            {account.icon}

                                        </span>

                                    </div>

                                    <div>

                                        <h3 className="text-xl font-semibold">

                                            {account.name}

                                        </h3>

                                        <p className="text-gray-400 mt-2">

                                            {account.email}

                                        </p>

                                    </div>

                                </div>

                                <div className="flex items-center gap-4">

                                    {

                                        account.connected ? (

                                            <span
                                                className="
                                                px-4
                                                py-2
                                                rounded-full
                                                bg-green-500/10
                                                text-green-400
                                                flex
                                                items-center
                                                gap-2
                                                "
                                            >

                                                <FaCheckCircle />

                                                Connected

                                            </span>

                                        ) : (

                                            <span
                                                className="
                                                px-4
                                                py-2
                                                rounded-full
                                                bg-red-500/10
                                                text-red-400
                                                "
                                            >

                                                Not Connected

                                            </span>

                                        )

                                    }

                                    <button

                                        className={`
                                        px-5
                                        py-3
                                        rounded-xl
                                        transition
                                        flex
                                        items-center
                                        gap-2
                                        ${
                                            account.connected
                                                ? "bg-red-500 hover:bg-red-600"
                                                : "bg-cyan-500 hover:bg-cyan-600"
                                        }
                                        `}

                                    >

                                        {

                                            account.connected

                                                ? <FaUnlink />

                                                : <FaLink />

                                        }

                                        {

                                            account.connected

                                                ? "Disconnect"

                                                : "Connect"

                                        }

                                    </button>

                                </div>

                            </div>

                        </motion.div>

                    ))

                }

            </div>

            {/* Footer */}

            <div
                className="
                mt-10
                bg-cyan-500/10
                border
                border-cyan-500/30
                rounded-2xl
                p-6
                "
            >

                <h3 className="text-xl font-semibold text-cyan-400">

                    Why connect your accounts?

                </h3>

                <ul className="mt-4 space-y-2 text-gray-300 list-disc list-inside">

                    <li>Secure one-click authentication.</li>

                    <li>Sync your profile across platforms.</li>

                    <li>Import AI projects and repositories.</li>

                    <li>Receive personalized recommendations.</li>

                    <li>Enhanced account recovery options.</li>

                </ul>

            </div>

        </motion.div>

    );

};

export default ConnectedAccounts;