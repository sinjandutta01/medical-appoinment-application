import React from 'react';
import './Loader.css';

export default function Loader() {
  return (
    <div className="loader-overlay">
      <div className="multi-spinner">
        <div className="spinner red"></div>
        <div className="spinner green"></div>
        <div className="spinner blue"></div>
      </div>
    </div>
  );
}
