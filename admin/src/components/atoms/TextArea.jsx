import React from 'react';

export default function TextArea({ label, ...props }) {
  return (
    <div className="form-group">
      {label && <label>{label}</label>}
      <textarea {...props} />
    </div>
  );
}
