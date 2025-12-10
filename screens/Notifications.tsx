import React from 'react';
import { TopBar } from '../components/ui';
import { MOCK_NOTIFICATIONS } from '../constants';
import { Heart, MessageCircle, Shield, Bell } from 'lucide-react';

const Notifications: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    
    const getIcon = (type: string) => {
        switch(type) {
            case 'LIKE': return <Heart size={20} className="text-white" />;
            case 'MATCH': return <Heart size={20} className="text-white fill-white" />;
            case 'MESSAGE': return <MessageCircle size={20} className="text-white" />;
            case 'SYSTEM': return <Shield size={20} className="text-white" />;
            default: return <Bell size={20} className="text-white" />;
        }
    };

    const getBgColor = (type: string) => {
        switch(type) {
            case 'LIKE': return 'bg-pink-500';
            case 'MATCH': return 'bg-gradient-to-r from-pink-500 to-yellow-500';
            case 'MESSAGE': return 'bg-blue-500';
            case 'SYSTEM': return 'bg-gray-800';
            default: return 'bg-gray-500';
        }
    };

    return (
        <div className="flex flex-col h-full bg-white">
            <TopBar title="Notifications" leftIcon={<div className='font-bold text-xl'>&times;</div>} onLeftClick={onBack} />
            
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {MOCK_NOTIFICATIONS.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-full text-gray-400">
                        <Bell size={48} className="mb-4 opacity-50" />
                        <p>No notifications yet</p>
                    </div>
                ) : (
                    MOCK_NOTIFICATIONS.map(notif => (
                        <div key={notif.id} className={`flex items-start space-x-4 p-4 rounded-2xl ${notif.read ? 'bg-white' : 'bg-blue-50'} border border-gray-100 shadow-sm`}>
                            <div className={`p-3 rounded-full shadow-md ${getBgColor(notif.type)}`}>
                                {getIcon(notif.type)}
                            </div>
                            <div className="flex-1">
                                <h4 className="font-bold text-gray-900 text-sm">{notif.title}</h4>
                                <p className="text-gray-600 text-sm mt-1">{notif.message}</p>
                                <span className="text-xs text-gray-400 mt-2 block">{notif.timestamp}</span>
                            </div>
                            {!notif.read && <div className="w-2 h-2 bg-pink-500 rounded-full mt-2"></div>}
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default Notifications;
