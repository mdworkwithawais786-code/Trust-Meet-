import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { GradientButton } from '../components/ui';
import { Camera, CheckCircle, ShieldCheck } from 'lucide-react';

const Verification: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
    const [step, setStep] = useState(1);
    const [image, setImage] = useState<string | null>(null);

    const handleCapture = () => {
        // Mock capture
        setImage("https://picsum.photos/seed/verification/300/300");
        setTimeout(() => setStep(2), 1000);
    };

    return (
        <div className="flex flex-col h-full bg-white p-8 pt-12">
            <div className="flex-1 flex flex-col items-center text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-6 text-blue-600">
                    <ShieldCheck size={32} />
                </div>
                <h1 className="text-2xl font-extrabold text-gray-900 mb-2">Get Verified</h1>
                <p className="text-gray-500 mb-8">
                    To ensure Trust Meet stays safe, we ask everyone to verify their profile. This badge will be shown on your profile.
                </p>

                {step === 1 ? (
                    <div className="w-full max-w-xs aspect-[3/4] bg-gray-100 rounded-3xl border-4 border-dashed border-gray-300 flex flex-col items-center justify-center relative overflow-hidden">
                        {image ? (
                            <img src={image} className="w-full h-full object-cover" />
                        ) : (
                            <>
                                <Camera size={48} className="text-gray-300 mb-4" />
                                <span className="text-gray-400 font-medium">Take a Selfie</span>
                            </>
                        )}
                    </div>
                ) : (
                    <motion.div 
                        initial={{ scale: 0.5, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="flex flex-col items-center"
                    >
                        <div className="w-32 h-32 bg-green-100 rounded-full flex items-center justify-center mb-4">
                            <CheckCircle size={64} className="text-green-500" />
                        </div>
                        <h3 className="text-xl font-bold text-gray-800">Photo Uploaded!</h3>
                        <p className="text-gray-500 mt-2">Our AI is checking your photo...</p>
                    </motion.div>
                )}
            </div>

            <div className="mt-auto">
                {step === 1 ? (
                    <GradientButton onClick={handleCapture}>Take Photo</GradientButton>
                ) : (
                    <GradientButton onClick={onComplete}>Finish Setup</GradientButton>
                )}
                <p className="text-center text-[10px] text-gray-400 mt-4">
                    Your photo is used for verification purposes only and will not be shared.
                </p>
            </div>
        </div>
    );
};

export default Verification;
