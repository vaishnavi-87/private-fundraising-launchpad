import React from 'react';

export default function ModranButton({ children, className = '', ...props }) {
  return (
    <button
      type={props.type || 'button'}
      className={`inline-flex items-center justify-center gap-2 rounded-lg bg-teal-300 px-5 py-3 text-sm font-black text-slate-950 shadow-[0_18px_55px_-28px_rgba(45,212,191,0.95)] transition duration-200 hover:-translate-y-0.5 hover:bg-teal-200 focus:outline-none focus:ring-4 focus:ring-teal-300/25 ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
