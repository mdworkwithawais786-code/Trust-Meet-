import React from 'react';
import { SAFETY_TIPS } from '../constants';
import { Shield, Lock, AlertTriangle, EyeOff } from 'lucide-react';
import { TopBar } from '../components/ui';

const Safety: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    return (
        <div className="flex flex-col h-full bg-white">
            <TopBar title="Safety Center" leftIcon={<div className='font-bold text-xl'>&times;</div>} onLeftClick={onBack} />
            <div className="p-6 overflow-y-auto pb-24">
                <div className="bg-blue-50 p-6 rounded-3xl mb-8">
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-4 text-blue-600">
                        <Shield size={24} />
                    </div>
                    <h2 className="text-2xl font-bold text-blue-900 mb-2">Your Safety First</h2>
                    <p className="text-blue-700/80">Trust Meet uses AI to detect fake profiles and harmful messages. We are committed to keeping you safe.</p>
                </div>

                <h3 className="font-bold text-lg text-gray-800 mb-4">Safety Tools</h3>
                <div className="space-y-4">
                     <div className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl">
                        <div className="flex items-center space-x-4">
                            <div className="p-2 bg-white rounded-full text-pink-500 shadow-sm"><Lock size={20} /></div>
                            <div>
                                <h4 className="font-bold text-gray-800">Incognito Mode</h4>
                                <p className="text-xs text-gray-500">Only show to people you like</p>
                            </div>
                        </div>
                        <div className="relative inline-block w-12 mr-2 align-middle select-none transition duration-200 ease-in">
                            <input type="checkbox" name="toggle" id="toggle" className="toggle-checkbox absolute block w-6 h-6 rounded-full bg-white border-4 appearance-none cursor-pointer border-gray-300"/>
                            <label htmlFor="toggle" className="toggle-label block overflow-hidden h-6 rounded-full bg-gray-300 cursor-pointer"></label>
                        </div>
                    </div>

                    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl">
                         <div className="flex items-center space-x-4">
                            <div className="p-2 bg-white rounded-full text-orange-500 shadow-sm"><AlertTriangle size={20} /></div>
                            <div>
                                <h4 className="font-bold text-gray-800">Report User</h4>
                                <p className="text-xs text-gray-500">Anonymously report behavior</p>
                            </div>
                        </div>
                        <button className="text-sm font-bold text-gray-400">View</button>
                    </div>

                     <div className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl">
                         <div className="flex items-center space-x-4">
                            <div className="p-2 bg-white rounded-full text-gray-500 shadow-sm"><EyeOff size={20} /></div>
                            <div>
                                <h4 className="font-bold text-gray-800">Blocked Contacts</h4>
                                <p className="text-xs text-gray-500">Manage blocked users</p>
                            </div>
                        </div>
                         <button className="text-sm font-bold text-gray-400">View</button>
                    </div>
                </div>

                <h3 className="font-bold text-lg text-gray-800 mt-8 mb-4">Dating Tips</h3>
                <div className="space-y-3">
                    {SAFETY_TIPS.map((tip, idx) => (
                        <div key={idx} className="flex space-x-3 items-start">
                             <div className="min-w-[24px] h-6 bg-pink-100 text-pink-500 rounded-full flex items-center justify-center text-xs font-bold mt-0.5">{idx + 1}</div>
                             <p className="text-gray-600 text-sm leading-relaxed">{tip}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Safety;
