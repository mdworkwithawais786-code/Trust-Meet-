import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MOCK_USERS } from '../constants';
import { User } from '../types';
import { X, Heart, MapPin, BadgeCheck, Info, Filter } from 'lucide-react';

interface HomeProps {
  onMatch: (user: User) => void;
}

const Home: React.FC<HomeProps> = ({ onMatch }) => {
  const [users, setUsers] = useState(MOCK_USERS);
  const [currentIndex, setCurrentIndex] = useState(0);

  const currentUser = users[currentIndex];

  const handleSwipe = (direction: 'left' | 'right') => {
    if (direction === 'right') {
        onMatch(currentUser);
    }
    setTimeout(() => {
        setCurrentIndex((prev) => prev + 1);
    }, 200);
  };

  if (currentIndex >= users.length) {
      return (
          <div className="flex flex-col items-center justify-center h-full p-8 text-center bg-white">
              <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-6 animate-pulse">
                 <Heart className="text-pink-300 w-12 h-12" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800">No more profiles!</h3>
              <p className="text-gray-500 mt-2">You've seen everyone nearby.</p>
              <button onClick={() => setCurrentIndex(0)} className="mt-8 px-6 py-3 bg-pink-500 text-white rounded-full font-bold shadow-lg shadow-pink-200">Start Over</button>
          </div>
      )
  }

  return (
    <div className="flex-1 relative overflow-hidden p-4 bg-gray-50 flex flex-col">
      {/* Header */}
      <div className="flex justify-between items-center mb-4 px-2">
          <div className="flex items-center space-x-1">
              <MapPin size={16} className="text-pink-500" />
              <span className="text-sm font-bold text-gray-700">Lahore, Pakistan</span>
          </div>
          <button className="p-2 bg-white rounded-full shadow-sm text-gray-600">
              <Filter size={18} />
          </button>
      </div>

      <AnimatePresence mode='wait'>
        <motion.div
          key={currentUser.id}
          initial={{ scale: 0.95, opacity: 0, y: 10 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 1.05, opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="w-full flex-1 relative rounded-3xl overflow-hidden shadow-2xl bg-white mb-20"
        >
            {/* Image */}
            <div className="h-full w-full relative">
                <img src={currentUser.images[0]} alt={currentUser.name} className="w-full h-full object-cover" />
                <div className="absolute top-0 w-full h-24 bg-gradient-to-b from-black/40 to-transparent"></div>
                <div className="absolute top-4 right-4 bg-black/40 backdrop-blur-md px-3 py-1 rounded-full text-white text-xs font-bold border border-white/10 flex items-center">
                    <MapPin size={10} className="mr-1" />
                    {currentUser.distance}
                </div>
            </div>

            {/* Info */}
            <div className="absolute bottom-0 w-full h-1/2 bg-gradient-to-t from-black/90 via-black/50 to-transparent flex flex-col justify-end p-6 text-white pb-8">
                 <div className="flex items-center space-x-2">
                     <h2 className="text-3xl font-extrabold">{currentUser.name}, {currentUser.age}</h2>
                     {currentUser.verified && <BadgeCheck className="text-blue-400 fill-blue-400/20" />}
                 </div>
                 
                 <div className="flex flex-wrap gap-2 mt-3">
                     {currentUser.interests.map(i => (
                         <span key={i} className="px-3 py-1 bg-white/20 rounded-full text-xs font-medium backdrop-blur-md border border-white/10">{i}</span>
                     ))}
                 </div>

                 <p className="mt-4 text-white/90 line-clamp-2 text-sm leading-relaxed">{currentUser.bio}</p>
            </div>
        </motion.div>
      </AnimatePresence>

      {/* Controls */}
      <div className="absolute bottom-6 left-0 w-full flex justify-center items-center space-x-6 z-20">
          <button 
            onClick={() => handleSwipe('left')}
            className="w-16 h-16 bg-white rounded-full shadow-xl flex items-center justify-center text-red-500 hover:scale-110 transition active:scale-95 border border-red-50"
          >
              <X size={32} strokeWidth={3} />
          </button>
          
           <button 
             className="w-12 h-12 bg-white/80 backdrop-blur rounded-full shadow-lg flex items-center justify-center text-blue-500 hover:scale-110 transition active:scale-95"
          >
              <Info size={24} strokeWidth={2.5} />
          </button>

          <button 
            onClick={() => handleSwipe('right')}
            className="w-16 h-16 bg-gradient-to-tr from-pink-500 to-red-500 rounded-full shadow-xl shadow-pink-500/30 flex items-center justify-center text-white hover:scale-110 transition active:scale-95"
          >
              <Heart size={32} fill="currentColor" />
          </button>
      </div>
    </div>
  );
};

export default Home;
