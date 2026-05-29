import React from 'react';
import { Outlet } from 'react-router-dom';

const PublicLayout = () => {
  return (
    <div className="min-h-screen bg-dark-900 text-gray-100 font-sans">
      <header className="border-b border-dark-800 bg-dark-900/50 backdrop-blur-md fixed top-0 w-full z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center font-bold text-white">
              C
            </div>
            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
              NexusCRM
            </span>
          </div>
        </div>
      </header>
      <main className="pt-16 min-h-screen flex items-center justify-center p-4">
        <Outlet />
      </main>
    </div>
  );
};

export default PublicLayout;
