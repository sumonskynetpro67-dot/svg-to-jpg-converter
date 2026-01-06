
import React from 'react';
import Spinner from './Spinner';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    children: React.ReactNode;
    isLoading?: boolean;
    variant?: 'primary' | 'secondary';
    icon?: React.ReactNode;
}

const Button: React.FC<ButtonProps> = ({ children, isLoading = false, variant = 'primary', icon, ...props }) => {
    const baseClasses = "flex items-center justify-center gap-2 px-6 py-3 font-semibold rounded-lg shadow-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 transition-all duration-200 ease-in-out disabled:opacity-50 disabled:cursor-not-allowed text-base";

    const variantClasses = {
        primary: 'bg-teal-500 hover:bg-teal-600 text-white focus:ring-teal-500',
        secondary: 'bg-slate-600 hover:bg-slate-700 text-slate-100 focus:ring-slate-500',
    };

    return (
        <button
            className={`${baseClasses} ${variantClasses[variant]} ${props.className || ''}`}
            disabled={isLoading || props.disabled}
            {...props}
        >
            {isLoading ? (
                <>
                    <Spinner className="w-5 h-5" />
                    <span>Processing...</span>
                </>
            ) : (
                <>
                    {icon && <span className="w-5 h-5">{icon}</span>}
                    {children}
                </>
            )}
        </button>
    );
};

export default Button;
