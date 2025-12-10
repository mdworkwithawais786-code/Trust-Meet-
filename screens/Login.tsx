import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { GradientButton, OutlineButton } from '../components/ui';
import { Mail, Smartphone } from 'lucide-react';

interface LoginProps {
  onLogin: () => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [loading, setLoading] = useState(false);

  const handleLogin = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onLogin();
    }, 1500);
  };

  return (
    <div className="flex flex-col h-full bg-white p-8 justify-center space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold text-gray-900">Welcome Back!</h2>
        <p className="text-gray-500">Sign in to find your perfect match.</p>
      </div>

      <div className="space-y-4">
        <OutlineButton onClick={handleLogin} className="flex items-center justify-center space-x-3">
          <svg className="w-6 h-6" viewBox="0 0 24 24">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
          </svg>
          <span>Continue with Google</span>
        </OutlineButton>

         <OutlineButton onClick={handleLogin} className="flex items-center justify-center space-x-3">
          <svg className="w-6 h-6 text-blue-600 fill-current" viewBox="0 0 24 24">
             <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
          </svg>
          <span>Continue with Facebook</span>
        </OutlineButton>
      </div>

      <div className="flex items-center justify-between">
        <div className="h-px bg-gray-200 w-full"></div>
        <span className="px-4 text-gray-400 text-sm">OR</span>
        <div className="h-px bg-gray-200 w-full"></div>
      </div>

      <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); handleLogin(); }}>
         <div className="relative">
             <Mail className="absolute left-4 top-4 text-gray-400" size={20} />
             <input 
                type="email" 
                placeholder="Email Address" 
                className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 focus:border-pink-500 focus:ring-2 focus:ring-pink-200 outline-none transition"
             />
         </div>
         <div className="relative">
             <Smartphone className="absolute left-4 top-4 text-gray-400" size={20} />
             <input 
                type="password" 
                placeholder="Password" 
                className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 focus:border-pink-500 focus:ring-2 focus:ring-pink-200 outline-none transition"
             />
         </div>
         <GradientButton className="mt-4">{loading ? "Logging in..." : "Login"}</GradientButton>
      </form>
      
      <p className="text-center text-sm text-gray-500">
          By signing up, you agree to our <span className="text-pink-500 underline cursor-pointer">Terms</span> and <span className="text-pink-500 underline cursor-pointer">Privacy Policy</span>.
      </p>
    </div>
  );
};

export default Login;
