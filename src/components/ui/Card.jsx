import React from 'react';

const Card = ({ children, className }) => {
  return (
    <div className={`bg-gray-800 p-6 rounded-lg shadow-lg hover:shadow-cyan-500/50 transition-shadow duration-300 ${className}`}>
      {children}
    </div>
  );
};

export default Card;