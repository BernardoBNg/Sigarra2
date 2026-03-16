import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-white flex items-center justify-between px-4 py-2 border-b">
      <div className="flex items-center">
        <button className="mr-4 text-2xl">☰</button>
        <div className="flex items-center">
          <span className="text-2xl font-bold mr-2">U.</span>
          <div className="w-8 h-8 bg-gradient-to-r from-cyan to-watermelon rounded"></div>
        </div>
      </div>
      <div className="flex items-center space-x-4">
        <span>english</span>
        <span>ajuda</span>
        <span>🔒</span>
        <span>⋮</span>
      </div>
    </header>
  );
};

export default Header;