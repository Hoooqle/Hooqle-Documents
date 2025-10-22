import React from 'react';
import { HooqleLogoIcon } from './icons/HooqleLogoIcon';

const SplashScreen: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-white dark:bg-gray-900">
      <div className="animate-pulse">
        <HooqleLogoIcon width="120" height="120" />
      </div>
      <h1 className="mt-6 text-4xl font-bold text-gray-700 dark:text-gray-200 animate-fadeIn">
        Hooqle Documents
      </h1>
      <p className="mt-4 text-sm text-gray-500 dark:text-gray-400 animate-fadeIn delay-500">
        Hooqle Company Private Limited
      </p>
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 1s ease-out forwards;
        }
        .delay-500 {
          animation-delay: 0.5s;
          opacity: 0;
        }
      `}</style>
    </div>
  );
};

export default SplashScreen;