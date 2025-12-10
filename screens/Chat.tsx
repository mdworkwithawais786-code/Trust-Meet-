import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { User, Message } from '../types';
import { ChevronLeft, Video, Send, ShieldAlert, Sparkles, Lock } from 'lucide-react';
import { TopBar, GradientButton } from '../components/ui';
import { generateIcebreaker, checkMessageSafety } from '../services/geminiService';

interface ChatProps {
  matches: User[];
  onBack: () => void;
  onVideoCall: (user: User) => void;
  isPremium: boolean;
  messagedUserIds: string[];
  onAttemptMessage: (userId: string) => boolean;
}

const Chat: React.FC<ChatProps> = ({ matches, onBack, onVideoCall, isPremium, messagedUserIds, onAttemptMessage }) => {
  const [activeUser, setActiveUser] = useState<User | null>(null);
  
  if (activeUser) {
    return (
        <ChatDetail 
            user={activeUser} 
            onBack={() => setActiveUser(null)} 
            onVideoCall={() => onVideoCall(activeUser)}
            canSendMessage={() => onAttemptMessage(activeUser.id)}
            hasMessagedBefore={messagedUserIds.includes(activeUser.id)}
        />
    );
  }

  return (
    <div className="flex flex-col h-full bg-white">
      <div className="px-6 pt-6 pb-2">
        <h1 className="text-3xl font-bold bg-gradient-to-r from-pink-600 to-yellow-500 bg-clip-text text-transparent">Messages</h1>
      </div>
      
      <div className="flex-1 overflow-y-auto no-scrollbar">
         {/* New Matches Row */}
         <div className="px-6 py-4">
            <h3 className="text-sm font-bold text-gray-400 mb-3 uppercase tracking-wider">New Matches</h3>
            <div className="flex space-x-4 overflow-x-auto pb-2 no-scrollbar">
                {matches.length === 0 && <p className="text-gray-400 text-sm italic">No matches yet. Go swipe!</p>}
                {matches.map(user => (
                    <div key={user.id} onClick={() => setActiveUser(user)} className="flex flex-col items-center space-y-1 min-w-[70px] cursor-pointer">
                        <div className="w-16 h-16 rounded-full p-0.5 bg-gradient-to-tr from-pink-500 to-yellow-500">
                             <img src={user.avatar} className="w-full h-full rounded-full object-cover border-2 border-white" alt={user.name} />
                        </div>
                        <span className="text-xs font-semibold text-gray-700">{user.name}</span>
                    </div>
                ))}
            </div>
         </div>

         <div className="h-px bg-gray-100 mx-6"></div>

         {/* Messages List */}
         <div className="px-6 py-4 space-y-4">
             <h3 className="text-sm font-bold text-gray-400 mb-1 uppercase tracking-wider">Conversations</h3>
             {matches.map(user => {
                 const isChatStarted = messagedUserIds.includes(user.id);
                 return (
                    <div key={user.id} onClick={() => setActiveUser(user)} className="flex items-center space-x-4 p-2 hover:bg-gray-50 rounded-2xl cursor-pointer transition">
                        <div className="relative">
                            <img src={user.avatar} className="w-14 h-14 rounded-full object-cover" alt={user.name} />
                            {user.verified && <div className="absolute bottom-0 right-0 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></div>}
                        </div>
                        <div className="flex-1">
                            <div className="flex justify-between items-center">
                                <h4 className="font-bold text-gray-800">{user.name}</h4>
                                <span className="text-xs text-gray-400">{isChatStarted ? 'Active' : 'New Match'}</span>
                            </div>
                            <p className={`text-sm truncate ${isChatStarted ? 'text-gray-500' : 'text-pink-500 font-medium'}`}>
                                {isChatStarted ? "Keep the convo going!" : "Say Hello to start chatting 👋"}
                            </p>
                        </div>
                    </div>
                 );
             })}
         </div>
      </div>
    </div>
  );
};

interface ChatDetailProps { 
    user: User; 
    onBack: () => void; 
    onVideoCall: () => void;
    canSendMessage: () => boolean;
    hasMessagedBefore: boolean;
}

const ChatDetail: React.FC<ChatDetailProps> = ({ user, onBack, onVideoCall, canSendMessage, hasMessagedBefore }) => {
    const [messages, setMessages] = useState<Message[]>([]);
    const [input, setInput] = useState('');
    const [icebreaker, setIcebreaker] = useState<string>('');
    const [isTyping, setIsTyping] = useState(false);
    const scrollRef = useRef<HTMLDivElement>(null);

    // If we haven't messaged before, the only allowed first message is "Hello" (or AI icebreaker)
    // Actually, prompt says "Users can send only 'Hello' messages initially".
    // I will enforce this by replacing the input with a "Say Hello" button if !hasMessagedBefore.

    useEffect(() => {
        const load = async () => {
             const ib = await generateIcebreaker(user.interests);
             setIcebreaker(ib);
        }
        if (hasMessagedBefore) {
            // Load dummy history if "has messaged before" (mock logic)
             setMessages([{
                 id: 'initial',
                 senderId: 'me',
                 text: 'Hello!',
                 timestamp: Date.now() - 100000
             }]);
        }
        load();
    }, [user, hasMessagedBefore]);

    const handleSend = async (textOverride?: string) => {
        const textToSend = textOverride || input;
        if (!textToSend.trim()) return;

        // CHECK LIMITS
        const allowed = canSendMessage();
        if (!allowed) return;
        
        const newMessage: Message = {
            id: Date.now().toString(),
            senderId: 'me',
            text: textToSend,
            timestamp: Date.now(),
        };
        
        setMessages(prev => [...prev, newMessage]);
        setInput('');

        setTimeout(() => scrollRef.current?.scrollIntoView({ behavior: 'smooth' }), 100);

        setIsTyping(true);
        await checkMessageSafety(textToSend);

        setTimeout(() => {
            setIsTyping(false);
            const reply: Message = {
                id: (Date.now() + 1).toString(),
                senderId: user.id,
                text: "Hey! Thanks for connecting :)",
                timestamp: Date.now(),
            };
            setMessages(prev => [...prev, reply]);
            setTimeout(() => scrollRef.current?.scrollIntoView({ behavior: 'smooth' }), 100);
        }, 2000);
    };

    return (
        <div className="flex flex-col h-full bg-white">
            <TopBar 
                title={user.name} 
                leftIcon={<ChevronLeft />} 
                onLeftClick={onBack}
                rightIcon={<Video className="text-pink-500" />}
                onRightClick={onVideoCall}
            />

            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
                <div className="flex flex-col items-center py-6">
                    <img src={user.avatar} className="w-20 h-20 rounded-full mb-2 border-4 border-white shadow-md" alt={user.name} />
                    <h3 className="text-lg font-bold text-gray-800">You matched with {user.name}</h3>
                    <p className="text-xs text-gray-500">{user.distance} • {user.interests.join(', ')}</p>
                </div>

                <div className="flex flex-col space-y-3">
                    {messages.map(msg => (
                        <div key={msg.id} className={`flex ${msg.senderId === 'me' ? 'justify-end' : 'justify-start'}`}>
                            <div className={`max-w-[75%] px-4 py-3 rounded-2xl shadow-sm text-sm ${msg.senderId === 'me' ? 'bg-gradient-to-br from-pink-500 to-orange-500 text-white rounded-tr-none' : 'bg-white text-gray-800 rounded-tl-none border border-gray-100'}`}>
                                {msg.text}
                            </div>
                        </div>
                    ))}
                    {isTyping && (
                        <div className="flex justify-start">
                             <div className="bg-gray-200 rounded-full px-4 py-2 flex space-x-1">
                                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                             </div>
                        </div>
                    )}
                    <div ref={scrollRef} />
                </div>
            </div>

            <div className="p-4 bg-white border-t border-gray-100">
                 {!hasMessagedBefore && messages.length === 0 ? (
                     <div className="flex flex-col space-y-3">
                         <div className="bg-blue-50 p-3 rounded-xl flex items-start space-x-2">
                             <Lock size={16} className="text-blue-500 mt-0.5" />
                             <p className="text-xs text-blue-600">
                                 For safety, your first message must be a simple greeting.
                             </p>
                         </div>
                         <GradientButton onClick={() => handleSend("Hello! 👋")} className="py-3 flex items-center justify-center space-x-2">
                             <span>Say "Hello! 👋"</span>
                             <Send size={18} />
                         </GradientButton>
                     </div>
                 ) : (
                    <div className="flex items-center space-x-3">
                        <button className="p-2 bg-gray-100 rounded-full text-gray-500">
                            <ShieldAlert size={20} />
                        </button>
                        <div className="flex-1 relative">
                            <input 
                                type="text" 
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                placeholder="Type a message..." 
                                className="w-full pl-4 pr-10 py-3 bg-gray-100 rounded-full text-sm focus:ring-2 focus:ring-pink-200 outline-none transition"
                                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                            />
                        </div>
                        <button 
                            onClick={() => handleSend()}
                            disabled={!input.trim()}
                            className={`p-3 rounded-full text-white transition ${input.trim() ? 'bg-pink-500 shadow-lg' : 'bg-gray-300'}`}
                        >
                            <Send size={20} />
                        </button>
                    </div>
                 )}
            </div>
        </div>
    )
}

export default Chat;
