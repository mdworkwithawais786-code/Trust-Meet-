import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { GradientButton } from '../components/ui';
import { Check, Star, Lock, Smartphone, CreditCard, Copy, Clock, ShieldCheck } from 'lucide-react';

interface PaywallProps {
  onClose: () => void;
  onPurchase: () => void;
}

const Paywall: React.FC<PaywallProps> = ({ onClose, onPurchase }) => {
  const [selectedPlan, setSelectedPlan] = useState<'WEEKLY' | 'MONTHLY'>('MONTHLY');
  const [paymentMethod, setPaymentMethod] = useState<'EASYPAISA' | 'JAZZCASH' | null>(null);
  const [step, setStep] = useState(1); 

  const handleNext = () => {
      if (step === 1) setStep(2);
      else if (step === 2 && paymentMethod) setStep(3);
      else if (step === 3) onPurchase();
  };

  return (
    <div className="absolute inset-0 z-50 bg-black/90 backdrop-blur-md flex items-end sm:items-center justify-center">
      <motion.div 
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        className="bg-white w-full max-w-md h-[95vh] sm:h-[85vh] rounded-t-3xl sm:rounded-3xl p-6 pb-8 overflow-y-auto relative flex flex-col shadow-2xl"
      >
        <button 
            onClick={onClose}
            className="absolute top-4 right-4 w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center text-gray-500 z-10 hover:bg-gray-200 transition"
        >
            &times;
        </button>

        <div className="text-center space-y-3 pt-2 mb-6">
            <div className="w-16 h-16 bg-gradient-to-tr from-yellow-400 to-orange-500 rounded-full mx-auto flex items-center justify-center shadow-lg shadow-orange-200 animate-pulse">
                <Star className="text-white w-8 h-8 fill-white" />
            </div>
            <div>
                <h2 className="text-2xl font-extrabold text-gray-900">Unlock Full Access</h2>
                <div className="flex items-center justify-center space-x-2 mt-1">
                    <span className={`h-2 w-2 rounded-full ${step >= 1 ? 'bg-pink-500' : 'bg-gray-200'}`}></span>
                    <span className={`h-2 w-2 rounded-full ${step >= 2 ? 'bg-pink-500' : 'bg-gray-200'}`}></span>
                    <span className={`h-2 w-2 rounded-full ${step >= 3 ? 'bg-pink-500' : 'bg-gray-200'}`}></span>
                </div>
            </div>
        </div>

        {/* Step 1: Select Plan */}
        {step === 1 && (
            <div className="space-y-4 flex-1">
                <p className="text-center text-gray-500 text-sm mb-4">Choose a plan to continue messaging your matches.</p>
                
                <div 
                    onClick={() => setSelectedPlan('MONTHLY')}
                    className={`p-5 rounded-3xl border-2 cursor-pointer transition relative overflow-hidden ${selectedPlan === 'MONTHLY' ? 'border-pink-500 bg-pink-50 shadow-md' : 'border-gray-100 bg-white'}`}
                >
                     <div className="absolute top-0 right-0 bg-pink-500 text-white text-[10px] font-bold px-3 py-1 rounded-bl-xl uppercase shadow-sm">
                        Best Value
                    </div>
                    <div className="flex justify-between items-center">
                        <div>
                            <span className="block font-bold text-gray-900 text-lg">Monthly Access</span>
                            <span className="text-xs text-pink-600 font-bold bg-pink-100 px-2 py-0.5 rounded-full mt-1 inline-block">PKR 130 / month</span>
                        </div>
                        <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${selectedPlan === 'MONTHLY' ? 'border-pink-500 bg-pink-500' : 'border-gray-300'}`}>
                            {selectedPlan === 'MONTHLY' && <Check size={14} className="text-white" />}
                        </div>
                    </div>
                </div>

                <div 
                    onClick={() => setSelectedPlan('WEEKLY')}
                    className={`p-5 rounded-3xl border-2 cursor-pointer transition ${selectedPlan === 'WEEKLY' ? 'border-pink-500 bg-pink-50 shadow-md' : 'border-gray-100 bg-white'}`}
                >
                    <div className="flex justify-between items-center">
                        <div>
                            <span className="block font-bold text-gray-900 text-lg">1 Week Trial</span>
                            <span className="text-xs text-gray-500 font-medium mt-1 inline-block">PKR 60 / week</span>
                        </div>
                        <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${selectedPlan === 'WEEKLY' ? 'border-pink-500 bg-pink-500' : 'border-gray-300'}`}>
                            {selectedPlan === 'WEEKLY' && <Check size={14} className="text-white" />}
                        </div>
                    </div>
                </div>

                <div className="mt-6 bg-gray-50 p-4 rounded-2xl space-y-3">
                    <div className="flex items-center space-x-3 text-sm font-medium text-gray-700"><div className="bg-green-100 p-1 rounded-full"><Check size={14} className="text-green-600" /></div> <span>Unlimited Chats</span></div>
                    <div className="flex items-center space-x-3 text-sm font-medium text-gray-700"><div className="bg-green-100 p-1 rounded-full"><Check size={14} className="text-green-600" /></div> <span>Video Calls</span></div>
                    <div className="flex items-center space-x-3 text-sm font-medium text-gray-700"><div className="bg-green-100 p-1 rounded-full"><Check size={14} className="text-green-600" /></div> <span>Verified Badge</span></div>
                </div>
            </div>
        )}

        {/* Step 2: Select Method */}
        {step === 2 && (
             <div className="space-y-4 flex-1">
                <p className="text-center text-gray-500 text-sm mb-4">Select your mobile wallet for instant payment.</p>

                <button 
                    onClick={() => setPaymentMethod('EASYPAISA')}
                    className={`w-full p-4 rounded-2xl border-2 flex items-center justify-between transition active:scale-95 ${paymentMethod === 'EASYPAISA' ? 'border-green-500 bg-green-50 shadow-sm' : 'border-gray-100'}`}
                >
                    <div className="flex items-center space-x-4">
                         <div className="w-12 h-12 bg-[#009146] rounded-xl flex items-center justify-center text-white font-bold text-xs shadow-sm">ep</div>
                         <div className="text-left">
                             <span className="block font-bold text-gray-800">Easypaisa</span>
                             <span className="text-xs text-gray-400">0300-XXXXXXX</span>
                         </div>
                    </div>
                    {paymentMethod === 'EASYPAISA' && <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center"><Check size={14} className="text-white" /></div>}
                </button>

                 <button 
                    onClick={() => setPaymentMethod('JAZZCASH')}
                    className={`w-full p-4 rounded-2xl border-2 flex items-center justify-between transition active:scale-95 ${paymentMethod === 'JAZZCASH' ? 'border-red-500 bg-red-50 shadow-sm' : 'border-gray-100'}`}
                >
                    <div className="flex items-center space-x-4">
                         <div className="w-12 h-12 bg-[#BD0000] rounded-xl flex items-center justify-center text-white font-bold text-xs shadow-sm">JC</div>
                         <div className="text-left">
                             <span className="block font-bold text-gray-800">JazzCash</span>
                             <span className="text-xs text-gray-400">0301-XXXXXXX</span>
                         </div>
                    </div>
                    {paymentMethod === 'JAZZCASH' && <div className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center"><Check size={14} className="text-white" /></div>}
                </button>

                <div className="bg-blue-50 p-4 rounded-2xl mt-8 flex items-start space-x-3">
                    <ShieldCheck size={20} className="text-blue-500 mt-0.5 flex-shrink-0" />
                    <p className="text-xs text-blue-700 leading-relaxed">
                        <strong>Robotic Approval:</strong> Payments are verified automatically. 
                        Please ensure the Transaction ID is correct to avoid delays.
                    </p>
                </div>
             </div>
        )}

        {/* Step 3: Payment Details */}
        {step === 3 && (
            <div className="space-y-6 flex-1">
                <div className="bg-gray-50 p-5 rounded-2xl border border-gray-200">
                    <div className="flex items-center justify-between mb-4 pb-4 border-b border-gray-200">
                        <span className="text-sm font-medium text-gray-500">Amount to Pay</span>
                        <span className="text-xl font-bold text-pink-600">PKR {selectedPlan === 'MONTHLY' ? '130' : '60'}</span>
                    </div>

                    <h4 className="text-xs font-bold text-gray-400 uppercase mb-3">Merchant Details</h4>
                    <div className="flex items-center justify-between mb-3">
                        <span className="text-sm font-medium text-gray-600">Account No:</span>
                        <div className="flex items-center space-x-2 bg-white px-2 py-1 rounded-lg border border-gray-100">
                             <span className="font-mono font-bold text-gray-900 tracking-wide">0300-1234567</span>
                             <Copy size={14} className="text-pink-500 cursor-pointer hover:scale-110 transition" onClick={() => alert("Copied!")} />
                        </div>
                    </div>
                     <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-gray-600">Title:</span>
                        <span className="font-bold text-gray-900">Trust Meet Official</span>
                    </div>
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700 flex items-center">
                        Enter Transaction ID (TID) <span className="text-red-500 ml-1">*</span>
                    </label>
                    <input 
                        type="tel" 
                        placeholder="e.g. 8273648192" 
                        className="w-full p-4 rounded-2xl border-2 border-gray-200 focus:border-pink-500 focus:ring-4 focus:ring-pink-100 outline-none font-mono text-lg transition tracking-widest placeholder-gray-300" 
                    />
                    <p className="text-[10px] text-gray-400">
                        Check SMS from {paymentMethod === 'EASYPAISA' ? '3737' : '8558'}. TID is typically 10-12 digits.
                    </p>
                </div>

                <div className="flex items-center justify-center space-x-2 text-gray-400">
                    <Clock size={14} />
                    <span className="text-xs">Approval time: Instant - 24 Hours</span>
                </div>
            </div>
        )}

        <div className="mt-6">
            <GradientButton onClick={handleNext}>
                {step === 3 ? "Submit for Verification" : "Continue"}
            </GradientButton>
            {step > 1 && (
                <button onClick={() => setStep(step - 1)} className="w-full text-center text-gray-400 text-sm mt-4 font-medium hover:text-gray-600">Back</button>
            )}
        </div>

      </motion.div>
    </div>
  );
};

export default Paywall;
