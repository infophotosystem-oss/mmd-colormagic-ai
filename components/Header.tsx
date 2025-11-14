
import React from 'react';
import { HelpCircleIcon, SettingsIcon } from './icons';

export const Header: React.FC = () => {
  return (
    <header className="bg-white/80 backdrop-blur-lg shadow-sm sticky top-0 z-50">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-500 to-pink-500"></div>
            <h1 className="text-xl font-bold text-dark tracking-tight">
              ColorMagic <span className="text-gray-500 font-normal">– AI Colorizer</span>
            </h1>
          </div>
          <div className="flex items-center space-x-4">
            <button className="text-gray-500 hover:text-primary transition-colors">
              <SettingsIcon className="w-6 h-6" />
            </button>
            <button className="text-gray-500 hover:text-primary transition-colors">
              <HelpCircleIcon className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
