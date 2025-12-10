import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { GradientButton } from '../components/ui';
import { Camera, User, Edit3 } from 'lucide-react';

interface ProfileCreationProps {
  onComplete: () => void;
}

const ProfileCreation: React.FC<ProfileCreationProps> = ({ onComplete }) => {
  const [step, setStep] = useState(1);
  const [name, setName] = useState('');
  const [bio, setBio] = useState('');

  const nextStep = () => {
      if (step === 1 && name) setStep(2);
      else if (step === 2 && bio) onComplete();
  };

  return (
    <div className="flex flex-col h-full bg-white p-8 pt-12">
      <div className="flex-1">
        <div className="mb-8">
            <div className="flex space-x-2 mb-4">
                <div className={`h-1 flex-1 rounded-full ${step >= 1 ? 'bg-pink-500' : 'bg-gray-200'}`}></div>
                <div className={`h-1 flex-1 rounded-full ${step >= 2 ? 'bg-pink-500' : 'bg-gray-200'}`}></div>
            </div>
            <h1 className="text-3xl font-extrabold text-gray-900">
                {step === 1 ? "What's your name?" : "Describe your vibe"}
            </h1>
            <p className="text-gray-500 mt-2">
                {step === 1 ? "This is how you'll appear on Trust Meet." : "Short and sweet works best."}
            </p>
        </div>

        {step === 1 && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-8">
                <div className="flex justify-center">
                    <div className="w-32 h-32 bg-gray-100 rounded-full flex items-center justify-center border-4 border-dashed border-gray-300 relative">
                        <Camera className="text-gray-400" size={32} />
                        <div className="absolute bottom-0 right-0 bg-pink-500 p-2 rounded-full text-white">
                            <Edit3 size={16} />
                        </div>
                    </div>
                </div>
                <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700 ml-1">First Name</label>
                    <div className="relative">
                        <User className="absolute left-4 top-3.5 text-gray-400" size={20} />
                        <input 
                            type="text" 
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 focus:border-pink-500 focus:ring-2 focus:ring-pink-200 outline-none transition bg-gray-50"
                            placeholder="e.g. Alex"
                        />
                    </div>
                </div>
            </motion.div>
        )}

        {step === 2 && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
                 <div className="space-y-2">
                    <textarea 
                        value={bio}
                        onChange={(e) => setBio(e.target.value)}
                        className="w-full p-4 rounded-xl border border-gray-200 focus:border-pink-500 focus:ring-2 focus:ring-pink-200 outline-none transition bg-gray-50 h-32 resize-none"
                        placeholder="I love hiking, anime, and good coffee..."
                    />
                    <div className="flex justify-between text-xs text-gray-400 px-1">
                        <span>Min 10 characters</span>
                        <span>{bio.length}/150</span>
                    </div>
                </div>
                 <div className="p-4 bg-pink-50 rounded-xl">
                     <h4 className="font-bold text-pink-600 text-sm mb-1">💡 Gen-Z Tip</h4>
                     <p className="text-xs text-pink-500">Add an emoji to make your profile pop! ⚡️</p>
                 </div>
            </motion.div>
        )}
      </div>

      <div className="mt-auto">
        <GradientButton onClick={nextStep} className={(!name && step === 1) || (!bio && step === 2) ? 'opacity-50' : ''}>
            {step === 1 ? 'Continue' : "Let's Go!"}
        </GradientButton>
      </div>
    </div>
  );
};

export default ProfileCreation;
