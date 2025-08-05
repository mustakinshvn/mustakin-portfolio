import React from 'react';

const Badge = ({ children }) => {
  return (
    <span className="bg-gray-700 text-cyan-400 text-sm font-medium mr-2 mb-2 px-4 py-2 rounded-full">
      {children}
    </span>
  );
};

export default Badge;