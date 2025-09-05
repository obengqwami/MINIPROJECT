import React from 'react';
export default function Spinner({ label }) {
  return (
    <span className="spinner-wrap">
      <span className="spinner"></span>
      {label && <span>{label}</span>}
    </span>
  );
}