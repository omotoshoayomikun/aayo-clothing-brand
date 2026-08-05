import React, { InputHTMLAttributes, useId } from 'react'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
}

function Input({ label, error, className = '', id, ...rest }: InputProps) {
    // Generate a unique ID if one isn't passed in to keep the label and input properly linked
    // const generatedId = useId();
    // const inputId = id || generatedId;

    return (
        <div className="flex flex-col gap-1.5 w-full">
            {label && (
                <label
                    htmlFor={id}
                    className="text-sm font-medium text-gray-700"
                >
                    {label}
                </label>
            )}

            <input
                id={id}
                className={`w-full h-[45px] px-4 border border-[#D9D9D9] focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed ${error ? 'border-red-500' : ''
                    } ${className}`}
                {...rest}
            />

            {error && (
                <span className="text-xs text-red-500">
                    {error}
                </span>
            )}
        </div>
    )
}

export default Input