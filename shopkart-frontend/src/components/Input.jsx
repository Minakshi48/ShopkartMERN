import React from "react";


const Input = ({ label, type = "text", value, onChange, placeholder, required }) => {
    return (
        <div className="w-full mb-4">
            {label && (
                <label className="block text-gray-700 dark:text-gray-300 mb-1 text-sm font-medium">
                    {label}
                </label>
            )}
            <input
                type={type}
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                required={required}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-gray-800 dark:bg-gray-800 dark:text-white"
            />
        </div>
    );
};


export default Input;