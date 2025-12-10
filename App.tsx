import React, { useState } from 'react';
import { ScreenName, User, AppState } from './types';
import { ScreenWrapper } from './components/ui';
import { Home as HomeIcon, MessageCircle, User as UserIcon, ShieldCheck, Bell } from 'lucide-react';
import Onboarding from './screens/Onboarding';
import Login from './screens/Login';
import ProfileCreation from './screens/ProfileCreation';
import Verification from './screens/Verification';
import Home from './screens/Home';
import Chat from './screens/Chat';
import Profile from './screens/Profile';
import Safety from './screens/Safety';
import Settings from './screens/Settings';
import Paywall from './screens/Paywall';
import Notifications from './screens/Notifications';

const App: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<ScreenName>('ONBOARDING');
  const [matches, setMatches] = useState<User[]>([]);
  const [showVideoCall, setShowVideoCall] = useState<User | null>(null);
  
  // App State for Business Logic
  const [appState, setAppState] = useState<AppState>({
      isPremium: false,
      paymentStatus: 'NONE',
      messagedUserIds: [],
      contactedCount: 0
  });
  
  const [showPaywall, setShowPaywall] = useState(false);

  // Bottom Navigation
  const NavButton = ({ screen, icon: Icon, label }: { screen: ScreenName; icon: any; label: string }) => (
    <button 
      onClick={() => setCurrentScreen(screen)} 
      className={`flex flex-col items-center justify-center space-y-1 w-full ${currentScreen === screen ? 'text-pink-500' : 'text-gray-400'}`}
    >
      <div className="relative">
          <Icon size={currentScreen === screen ? 26 : 24} strokeWidth={currentScreen === screen ? 2.5 : 2} />
          {screen === 'NOTIFICATIONS' && <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full border-2 border-white"></div>}
      </div>
      <span className="text-[10px] font-medium">{label}</span>
    </button>
  );

  const handleMatch = (user: User) => {
    setMatches(prev => {
        if (!prev.find(u => u.id === user.id)) {
            return [...prev, user];
        }
        return prev;
    });
  };

  const handleSendMessage = (userId: string): boolean => {
      // 1. If Premium, always allow.
      if (appState.isPremium) return true;

      const hasMessagedBefore = appState.messagedUserIds.includes(userId);
      
      // 2. If already chatting with this user, allow.
      if (hasMessagedBefore) return true;

      // 3. New user check.
      // Limit is 3 *unique* contacts for free users.
      if (appState.messagedUserIds.length < 3) {
          setAppState(prev => ({
              ...prev,
              messagedUserIds: [...prev.messagedUserIds, userId]
          }));
          return true;
      } else {
          // Limit reached
          setShowPaywall(true);
          return false;
      }
  };

  const handlePaymentSubmission = () => {
      setShowPaywall(false);
      setAppState(prev => ({ ...prev, paymentStatus: 'PENDING' }));
      setCurrentScreen('PAYMENT_PENDING');
  };

  // Hidden developer tool to simulate approval
  const devApprovePayment = () => {
      setAppState(prev => ({ ...prev, paymentStatus: 'APPROVED', isPremium: true }));
      setCurrentScreen('HOME');
  };

  const renderScreen = () => {
    // Block access if payment pending
    if (appState.paymentStatus === 'PENDING' && currentScreen !== 'PAYMENT_PENDING') {
        return (
             <div className="flex flex-col items-center justify-center h-full p-8 bg-gray-50 text-center">
                <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mb-6 animate-pulse">
                    <ShieldCheck size={40} className="text-blue-500" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900">Verification Pending</h2>
                <p className="text-gray-500 mt-2 mb-8">
                    We are verifying your payment via our robotic system. This usually takes less than 24 hours.
                </p>
                <div className="p-4 bg-white rounded-xl shadow-sm border border-gray-100 text-xs text-gray-400">
                    ID: TR-8829-PENDING <br/> Status: Processing...
                </div>
                
                {/* Dev Tool */}
                <button onClick={devApprovePayment} className="mt-12 text-xs text-blue-300 underline">
                    [Dev: Simulate Robotic Approval]
                </button>
            </div>
        )
    }

    switch (currentScreen) {
      case 'ONBOARDING':
        return <Onboarding onComplete={() => setCurrentScreen('LOGIN')} />;
      case 'LOGIN':
        return <Login onLogin={() => setCurrentScreen('PROFILE_CREATION')} />;
      case 'PROFILE_CREATION':
        return <ProfileCreation onComplete={() => setCurrentScreen('VERIFICATION')} />;
      case 'VERIFICATION':
        return <Verification onComplete={() => setCurrentScreen('HOME')} />;
      case 'HOME':
        return <Home onMatch={handleMatch} />;
      case 'CHAT':
        return <Chat 
                  matches={matches} 
                  onBack={() => setCurrentScreen('HOME')} 
                  onVideoCall={(u) => setShowVideoCall(u)}
                  isPremium={appState.isPremium}
                  messagedUserIds={appState.messagedUserIds}
                  onAttemptMessage={handleSendMessage}
               />;
      case 'PROFILE':
        return <Profile isPremium={appState.isPremium} onOpenSettings={() => setCurrentScreen('SETTINGS')} onUpgrade={() => setShowPaywall(true)} />;
      case 'SETTINGS':
          return <Settings onBack={() => setCurrentScreen('PROFILE')} />;
      case 'SAFETY':
        return <Safety onBack={() => setCurrentScreen('HOME')} />;
      case 'NOTIFICATIONS':
        return <Notifications onBack={() => setCurrentScreen('HOME')} />;
      case 'PAYMENT_PENDING':
          // Redundant fall-through handled by if-check above, but keeps types happy
           return <div />; 
      default:
        return <Home onMatch={handleMatch} />;
    }
  };

  const showBottomNav = ['HOME', 'CHAT', 'PROFILE', 'NOTIFICATIONS'].includes(currentScreen) && !showVideoCall && appState.paymentStatus !== 'PENDING';

  return (
    <ScreenWrapper className="relative">
      {/* Video Call Overlay */}
      {showVideoCall && (
        <div className="absolute inset-0 z-50 bg-gray-900 flex flex-col items-center justify-between py-12">
            <div className="flex flex-col items-center space-y-4">
                <img src={showVideoCall.avatar} className="w-24 h-24 rounded-full border-4 border-white/20 animate-pulse" alt="calling" />
                <div className="text-center text-white">
                    <h2 className="text-2xl font-bold">Calling {showVideoCall.name}...</h2>
                    <p className="text-white/60">Connecting via secure server</p>
                </div>
            </div>
            
            <div className="w-full px-8">
                 <div className="aspect-[3/4] bg-gray-800 rounded-3xl overflow-hidden relative">
                    <div className="absolute inset-0 flex items-center justify-center text-gray-500">
                        Camera Feed Unavailable in Mockup
                    </div>
                     <div className="absolute top-4 right-4 w-24 h-32 bg-black/50 rounded-xl border border-white/20"></div>
                 </div>
            </div>

            <div className="flex items-center space-x-8">
                 <button onClick={() => setShowVideoCall(null)} className="p-4 bg-red-500 rounded-full text-white shadow-lg transform hover:scale-110 transition">
                     <span className="sr-only">End Call</span>
                     <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10.68 13.31a16 16 0 0 0 3.41 2.6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7 2 2 0 0 1 1.72 2v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.42 19.42 0 0 1-3.33-2.67m-2.67-3.34a19.79 19.79 0 0 1-3.07-8.63A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91"/><line x1="23" y1="1" x2="1" y2="23"/></svg>
                 </button>
            </div>
        </div>
      )}

      {/* Paywall Overlay */}
      {showPaywall && <Paywall onClose={() => setShowPaywall(false)} onPurchase={handlePaymentSubmission} />}

      {/* Main Content */}
      <div className={`flex-1 overflow-hidden ${showVideoCall ? 'blur-sm' : ''}`}>
        {renderScreen()}
      </div>

      {/* Bottom Navigation */}
      {showBottomNav && (
        <div className="h-20 bg-white border-t border-gray-100 flex items-center justify-around px-2 pb-2 shadow-[0_-5px_20px_rgba(0,0,0,0.03)] z-10">
          <NavButton screen="HOME" icon={HomeIcon} label="Match" />
          <NavButton screen="CHAT" icon={MessageCircle} label="Chat" />
          <NavButton screen="NOTIFICATIONS" icon={Bell} label="Alerts" />
          <NavButton screen="PROFILE" icon={UserIcon} label="Profile" />
        </div>
      )}
    </ScreenWrapper>
  );
};

export default App;
