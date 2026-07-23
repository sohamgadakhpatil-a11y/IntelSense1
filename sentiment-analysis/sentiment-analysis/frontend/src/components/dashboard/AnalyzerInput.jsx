import { FaKeyboard } from "react-icons/fa";

const AnalyzerInput = ({
                           value,
                           onChange,
                       }) => {
    return (
        <div>

            <label className="flex items-center gap-2 text-lg font-semibold mb-4">

                <FaKeyboard className="text-cyan-400" />

                Customer Review

            </label>

            <textarea
                rows={10}
                value={value}
                onChange={onChange}
                placeholder="Type or paste the customer review here...

Example:

The product quality is amazing. Delivery was fast and the packaging was excellent. I would definitely recommend it to my friends."
                className="
        w-full
        rounded-2xl
        bg-slate-950
        border
        border-slate-700
        focus:border-cyan-500
        outline-none
        resize-none
        p-6
        text-gray-200
        placeholder:text-gray-500
        transition-all
        duration-300
        "
            />

            <div className="flex justify-between mt-3">

        <span className="text-gray-500 text-sm">

          {value.length} Characters

        </span>

                <span className="text-gray-500 text-sm">

          AI Ready

        </span>

            </div>

        </div>
    );
};

export default AnalyzerInput;