import { motion } from "framer-motion";
import {
    FaStar,
    FaArrowUp,
    FaArrowDown,
} from "react-icons/fa";

const products = [
    {
        id: 1,
        name: "Wireless Earbuds",
        category: "Electronics",
        reviews: 2845,
        positive: 94,
        rating: 4.9,
        confidence: 98.2,
        trend: "up",
    },
    {
        id: 2,
        name: "Smart Watch",
        category: "Wearables",
        reviews: 1932,
        positive: 91,
        rating: 4.8,
        confidence: 97.5,
        trend: "up",
    },
    {
        id: 3,
        name: "Bluetooth Speaker",
        category: "Audio",
        reviews: 1643,
        positive: 89,
        rating: 4.7,
        confidence: 96.8,
        trend: "up",
    },
    {
        id: 4,
        name: "Gaming Mouse",
        category: "Accessories",
        reviews: 1285,
        positive: 84,
        rating: 4.5,
        confidence: 95.3,
        trend: "down",
    },
    {
        id: 5,
        name: "Laptop Backpack",
        category: "Bags",
        reviews: 1026,
        positive: 87,
        rating: 4.6,
        confidence: 96.4,
        trend: "up",
    },
];

const TopProductsTable = () => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-slate-900 border border-slate-800 rounded-2xl p-6"
        >
            <div className="flex items-center justify-between mb-8">

                <div>

                    <h2 className="text-2xl font-bold">

                        Top Performing Products

                    </h2>

                    <p className="text-gray-400 mt-2">

                        AI sentiment ranking

                    </p>

                </div>

                <button
                    className="
          px-5
          py-2
          rounded-lg
          bg-cyan-500
          hover:bg-cyan-600
          transition
          "
                >
                    View All
                </button>

            </div>

            <div className="overflow-x-auto">

                <table className="w-full">

                    <thead>

                    <tr className="border-b border-slate-700 text-gray-400">

                        <th className="text-left py-4">Product</th>

                        <th className="text-center py-4">Reviews</th>

                        <th className="text-center py-4">Positive</th>

                        <th className="text-center py-4">Rating</th>

                        <th className="text-center py-4">AI Confidence</th>

                        <th className="text-center py-4">Trend</th>

                    </tr>

                    </thead>

                    <tbody>

                    {products.map((item) => (

                        <tr
                            key={item.id}
                            className="border-b border-slate-800 hover:bg-slate-800/40 transition"
                        >

                            <td className="py-5">

                                <div className="flex items-center gap-4">

                                    <div
                                        className="
                      w-12
                      h-12
                      rounded-xl
                      bg-cyan-500/20
                      flex
                      items-center
                      justify-center
                      text-cyan-400
                      font-bold
                      "
                                    >
                                        {item.name.charAt(0)}
                                    </div>

                                    <div>

                                        <h3 className="font-semibold">

                                            {item.name}

                                        </h3>

                                        <p className="text-sm text-gray-400">

                                            {item.category}

                                        </p>

                                    </div>

                                </div>

                            </td>

                            <td className="text-center">

                                {item.reviews.toLocaleString()}

                            </td>

                            <td className="text-center">

                  <span
                      className="
                    px-4
                    py-1
                    rounded-full
                    bg-green-500/10
                    text-green-400
                    "
                  >
                    {item.positive}%
                  </span>

                            </td>

                            <td className="text-center">

                                <div className="flex justify-center items-center gap-2">

                                    <FaStar className="text-yellow-400" />

                                    {item.rating}

                                </div>

                            </td>

                            <td className="text-center">

                  <span className="text-cyan-400 font-semibold">

                    {item.confidence}%

                  </span>

                            </td>

                            <td className="text-center">

                                {item.trend === "up" ? (

                                    <FaArrowUp className="mx-auto text-green-400" />

                                ) : (

                                    <FaArrowDown className="mx-auto text-red-400" />

                                )}

                            </td>

                        </tr>

                    ))}

                    </tbody>

                </table>

            </div>

        </motion.div>
    );
};

export default TopProductsTable;