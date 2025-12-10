import React from 'react';
import { motion } from 'framer-motion';
import { User } from '../types';
import { Settings, Edit2, Shield, Camera, Crown } from 'lucide-react';
import { GradientButton } from '../components/ui';

interface ProfileProps {
    isPremium: boolean;
    onOpenSettings: () => void;
    onUpgrade: () => void;
}

const Profile: React.FC<ProfileProps> = ({ isPremium, onOpenSettings, onUpgrade }) => {
    const user: User = {
        id: 'me',
        name: 'Alex',
        age: 24,
        bio: 'Creating vibes ✨',
        avatar: 'https://picsum.photos/seed/alex/200/200',
        images: [],
        distance: '',
        verified: true,
        interests: ['Design', 'AI', 'Music']
    };

    return (
        <div className="flex flex-col h-full bg-gray-50 overflow-y-auto">
            <div className="relative h-64 bg-gray-200">
                 <img src="https://picsum.photos/seed/cover/600/400" className="w-full h-full object-cover" alt="Cover" />
                 <div className="absolute top-4 right-4 bg-white/30 backdrop-blur rounded-full p-2 text-white cursor-pointer" onClick={onOpenSettings}>
                     <Settings size={24} />
                 </div>
            </div>
            
            <div className="px-6 -mt-16 relative z-10">
                <div className="flex justify-between items-end">
                    <div className="relative">
                        <img src={user.avatar} className="w-32 h-32 rounded-full border-4 border-white shadow-lg" alt="Avatar" />
                        <div className="absolute bottom-1 right-1 bg-pink-500 p-2 rounded-full border-2 border-white text-white cursor-pointer">
                            <Camera size={16} />
                        </div>
                    </div>
                    <div className="pb-4">
                         <button className="px-4 py-2 bg-white rounded-full text-gray-700 font-semibold shadow-sm border border-gray-200 flex items-center space-x-2 text-sm">
                             <Edit2 size={14} /> <span>Edit Profile</span>
                         </button>
                    </div>
                </div>

                <div className="mt-4">
                    <div className="flex items-center space-x-2">
                        <h1 className="text-3xl font-bold text-gray-900">{user.name}, {user.age}</h1>
                        {isPremium && (
                            <div className="bg-yellow-100 text-yellow-600 px-2 py-0.5 rounded-full flex items-center space-x-1 text-xs font-bold">
                                <Crown size={12} fill="currentColor" />
                                <span>PREMIUM</span>
                            </div>
                        )}
                        {!isPremium && <Shield className="text-blue-500 fill-blue-100" />}
                    </div>
                    <p className="text-gray-500 mt-1">{user.bio}</p>
                </div>

                {!isPremium && (
                    <motion.div 
                        whileTap={{ scale: 0.98 }}
                        onClick={onUpgrade}
                        className="mt-6 p-4 bg-gradient-to-r from-gray-900 to-gray-800 rounded-2xl shadow-lg flex items-center justify-between cursor-pointer"
                    >
                        <div className="text-white">
                            <h3 className="font-bold flex items-center"><Crown size={16} className="text-yellow-400 mr-2" /> Upgrade to Premium</h3>
                            <p className="text-xs text-gray-400">Unlock unlimited messages & more!</p>
                        </div>
                        <div className="bg-white/20 px-3 py-1 rounded-full text-white text-xs font-bold">
                            View Plans
                        </div>
                    </motion.div>
                )}

                {/* Dashboard Stats */}
                <div className="grid grid-cols-3 gap-4 mt-8">
                    <div className="bg-white p-4 rounded-2xl shadow-sm text-center">
                        <span className="block text-2xl font-bold text-gray-800">128</span>
                        <span className="text-xs text-gray-400 font-medium uppercase">Likes</span>
                    </div>
                    <div className="bg-white p-4 rounded-2xl shadow-sm text-center">
                        <span className="block text-2xl font-bold text-pink-500">42</span>
                        <span className="text-xs text-gray-400 font-medium uppercase">Matches</span>
                    </div>
                     <div className="bg-white p-4 rounded-2xl shadow-sm text-center border border-pink-100">
                        <span className="block text-2xl font-bold text-gray-800">95%</span>
                        <span className="text-xs text-gray-400 font-medium uppercase">Trust</span>
                    </div>
                </div>
                
                {/* Trust & Safety Section */}
                <div className="mt-8 bg-white rounded-3xl p-6 shadow-sm mb-24">
                    <h3 className="font-bold text-lg mb-4 flex items-center">
                        <Shield className="text-green-500 mr-2" /> Trust Score
                    </h3>
                    <div className="w-full bg-gray-100 rounded-full h-3 mb-2">
                        <div className="bg-green-500 h-3 rounded-full" style={{width: '85%'}}></div>
                    </div>
                    <p className="text-xs text-gray-500">Your profile is highly trusted. Verify your phone number to reach 100%.</p>
                </div>
            </div>
        </div>
    );
};

export default Profile;