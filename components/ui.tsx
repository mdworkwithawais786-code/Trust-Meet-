import React from 'react';
import { motion } from 'framer-motion';

export const GradientButton: React.FC<{ children: React.ReactNode; onClick?: () => void; className?: string }> = ({ children, onClick, className = '' }) => (
  <motion.button
    whileTap={{ scale: 0.95 }}
    onClick={onClick}
    className={`w-full py-4 rounded-full bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500 text-white font-bold shadow-lg text-lg ${className}`}
  >
    {children}
  </motion.button>
);

export const OutlineButton: React.FC<{ children: React.ReactNode; onClick?: () => void; className?: string }> = ({ children, onClick, className = '' }) => (
  <motion.button
    whileTap={{ scale: 0.95 }}
    onClick={onClick}
    className={`w-full py-4 rounded-full border-2 border-gray-300 text-gray-700 font-bold text-lg bg-white ${className}`}
  >
    {children}
  </motion.button>
);

export const ScreenWrapper: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => (
  <div className={`w-full h-screen bg-gray-50 flex flex-col overflow-hidden max-w-md mx-auto shadow-2xl relative ${className}`}>
    {children}
  </div>
);

export const TopBar: React.FC<{ title: string; leftIcon?: React.ReactNode; rightIcon?: React.ReactNode; onLeftClick?: () => void; onRightClick?: () => void }> = ({ title, leftIcon, rightIcon, onLeftClick, onRightClick }) => (
  <div className="h-16 px-4 flex items-center justify-between bg-white/80 backdrop-blur-md sticky top-0 z-20 shadow-sm">
    <button onClick={onLeftClick} className="p-2 text-gray-600">
      {leftIcon}
    </button>
    <h2 className="text-xl font-bold bg-gradient-to-r from-pink-600 to-yellow-500 bg-clip-text text-transparent">
      {title}
    </h2>
    <button onClick={onRightClick} className="p-2 text-gray-600">
      {rightIcon}
    </button>
  </div>
);
