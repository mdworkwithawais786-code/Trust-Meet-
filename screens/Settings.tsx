import React, { useState } from 'react';
import { TopBar, GradientButton } from '../components/ui';
import { ChevronRight, Bell, Lock, HelpCircle, LogOut, Download, ShieldCheck, Smartphone, Moon, FileText } from 'lucide-react';

const Settings: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const [privacyMode, setPrivacyMode] = useState(false);
    const [downloading, setDownloading] = useState(false);
    
    const SettingItem = ({ icon: Icon, label, value, color = "text-gray-600", onClick }: any) => (
        <button onClick={onClick} className="w-full flex items-center justify-between p-4 bg-white rounded-2xl shadow-sm mb-3 active:scale-95 transition-transform">
            <div className="flex items-center space-x-4">
                <div className={`p-2 rounded-full bg-gray-50 ${color}`}>
                    <Icon size={20} />
                </div>
                <span className="font-medium text-gray-800">{label}</span>
            </div>
            <div className="flex items-center space-x-2">
                {value && <span className="text-sm text-gray-400">{value}</span>}
                <ChevronRight size={18} className="text-gray-300" />
            </div>
        </button>
    );

    const handleDownload = () => {
        setDownloading(true);
        setTimeout(() => {
            alert("TrustMeet_v1.0.apk downloaded to your device!");
            setDownloading(false);
        }, 2000);
    };

    return (
        <div className="flex flex-col h-full bg-gray-50">
             <TopBar title="Settings" leftIcon={<div className='font-bold text-xl'>&times;</div>} onLeftClick={onBack} />
             
             <div className="flex-1 overflow-y-auto p-6 pb-24">
                {/* App Info Card */}
                <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl p-6 shadow-lg mb-6 text-white relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-10 -mt-10 blur-2xl"></div>
                    <div className="flex items-center space-x-4 mb-4">
                        <div className="w-16 h-16 bg-gradient-to-tr from-pink-500 to-yellow-500 rounded-2xl flex items-center justify-center shadow-lg">
                            <span className="text-white font-bold text-2xl">TM</span>
                        </div>
                        <div>
                            <h4 className="font-bold text-xl">Trust Meet</h4>
                            <p className="text-white/60 text-sm">v1.0.0 (Latest)</p>
                        </div>
                    </div>
                    <p className="text-sm text-white/80 leading-relaxed mb-4">
                        The safest place to meet genuine people. Verified profiles, secure payments, and AI-driven safety.
                    </p>
                    <button 
                        onClick={handleDownload}
                        className="w-full py-3 bg-white/10 hover:bg-white/20 backdrop-blur rounded-xl flex items-center justify-center space-x-2 transition border border-white/10"
                    >
                        {downloading ? (
                            <span className="text-sm font-bold animate-pulse">Downloading...</span>
                        ) : (
                            <>
                                <Download size={18} />
                                <span className="text-sm font-bold">Download Android APK</span>
                            </>
                        )}
                    </button>
                </div>

                <div className="mb-6">
                    <h3 className="text-sm font-bold text-gray-400 uppercase mb-3 ml-2">Preferences</h3>
                    <SettingItem icon={Bell} label="Notifications" value="On" color="text-pink-500" />
                    <SettingItem icon={Moon} label="Dark Mode" value="Off" color="text-purple-500" onClick={() => alert("Dark mode coming in v1.1 update!")} />
                    
                    <div className="flex items-center justify-between p-4 bg-