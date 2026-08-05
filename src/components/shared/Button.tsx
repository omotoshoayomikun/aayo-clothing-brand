import React from "react";
import { LoaderCircle } from "lucide-react";

interface BtnProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  loading?: boolean;
}

export const Btn = ({
  children,
  loading = false,
  disabled = false,
  className = "",
  type = "button",
  ...props
}: BtnProps) => {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      className={`inline-flex items-center justify-center gap-2 bg-black text-white cursor-pointer px-3 py-2 text-[13px] w-full h-[40px] font-semibold border border-transparent hover:border-[#D9D9D9] transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
      // style={{letterSpacing: "0.7px"}}
      {...props}
    >
      {loading && <LoaderCircle className="h-4 w-4 animate-spin" />}
      {children}
    </button>
  );
};