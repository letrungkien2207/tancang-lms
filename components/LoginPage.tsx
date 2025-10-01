
import React from 'react';
import { LogoIcon } from './icons/LogoIcon';
import { GoogleIcon, MicrosoftIcon } from './icons/SsoIcons';

interface LoginPageProps {
  onLogin: () => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
  return (
    <div className="min-h-screen bg-tcs-blue-950 flex flex-col justify-center items-center p-4">
      <div className="w-full max-w-md mx-auto">
        <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12 text-center">
            <div className="flex justify-center mb-6 text-tcs-blue-800">
                <LogoIcon className="h-12 w-auto"/>
            </div>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">
                Tan Cang Saigon LMS
            </h1>
            <p className="text-gray-600 mb-8">
                Sign in to access your learning portal.
            </p>

            <div className="space-y-4">
                <button 
                    onClick={onLogin} 
                    className="w-full flex items-center justify-center py-3 px-4 border border-gray-300 rounded-lg shadow-sm bg-white text-gray-700 font-medium hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-tcs-blue-500 transition-all duration-200"
                >
                    <GoogleIcon className="h-6 w-6 mr-3" />
                    Sign in with Google
                </button>
                <button 
                    onClick={onLogin} 
                    className="w-full flex items-center justify-center py-3 px-4 border border-gray-300 rounded-lg shadow-sm bg-white text-gray-700 font-medium hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-tcs-blue-500 transition-all duration-200"
                >
                    <MicrosoftIcon className="h-6 w-6 mr-3" />
                    Sign in with Microsoft
                </button>
            </div>

            <p className="text-xs text-gray-400 mt-10">
                By signing in, you agree to our Terms of Service and Privacy Policy.
            </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
