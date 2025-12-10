import React from 'react';
import { motion } from 'framer-motion';
import { GradientButton } from '../components/ui';
import { Heart, ShieldCheck, Zap } from 'lucide-react';

interface OnboardingProps {
  onComplete: () => void;
}

const Onboarding: React.FC<OnboardingProps> = ({ onComplete }) => {
  return (
    <div className="flex flex-col h-full bg-white p-6 justify-between pt-20">
      <div className="flex flex-col items-center text-center space-y-8">
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', damping: 10 }}
          className="relative"
        >
          <div className="w-40 h-40 bg-gradient-to-tr from-pink-400 to-yellow-400 rounded-full flex items-center justify-center shadow-2xl">
             <Heart className="text-white w-20 h-20 fill-white" />
          </div>
          <div className="absolute -bottom-2 -right-2 bg-blue-500 p-3 rounded-full border-4 border-white">
             <ShieldCheck className="text-white w-8 h-8" />
          </div>
        </motion.div>

        <div className="space-y-4">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-extrabold text-gray-800"
          >
            Trust Meet
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-gray-500 text-lg leading-relaxed"
          >
            The safe space for genuine connections. <br/>
            <span className="text-pink-500 font-semibold">Verified profiles only.</span>
          </motion.p>
        </div>

        <div className="grid grid-cols-3 gap-4 w-full mt-8">
            <div className="flex flex-col items-center space-y-2">
                <div className="p-3 bg-pink-100 rounded-2xl text-pink-500">
                    <Heart size={24} />
                </div>
                <span className="text-xs font-semibold text-gray-600">Match</span>
            </div>
             <div className="flex flex-col items-center space-y-2">
                <div className="p-3 bg-yellow-100 rounded-2xl text-yellow-600">
                    <Zap size={24} />
                </div>
                <span className="text-xs font-semibold text-gray-600">Fast</span>
            </div>
             <div className="flex flex-col items-center space-y-2">
                <div className="p-3 bg-blue-100 rounded-2xl text-blue-500">
                    <ShieldCheck size={24} />
                </div>
                <span className="text-xs font-semibold text-gray-600">Safe</span>
            </div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <GradientButton onClick={onComplete}>Get Started</GradientButton>
      </motion.div>
    </div>
  );
};

export default Onboarding;
