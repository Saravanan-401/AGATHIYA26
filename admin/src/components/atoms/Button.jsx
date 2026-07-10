import React from 'react';

export default function Button({ children, variant = 'primary', className = '', ...props }) {
  const btnClass = `btn btn-${variant} ${className}`;
  return (
    <button className={btnClass} {...props}>
      {children}
    </button>
  );
}
