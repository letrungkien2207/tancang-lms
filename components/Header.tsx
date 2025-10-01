import React, { useState } from 'react';
import { User } from '../types';
import { LogoIcon } from './icons/LogoIcon';

type Page = 'dashboard' | 'profile' | 'settings';

interface HeaderProps {
  user: User;
  onLogout: () => void;
  onNavigate: (page: Page) => void;
}

const Header: React.FC<HeaderProps> = ({ user, onLogout, onNavigate }) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const handleNavigationClick = (page: Page) => {
    onNavigate(page);
    setIsDropdownOpen(false);
  };

  return (
    <header className="bg-white shadow-md">
      <div className="container mx-auto px-6 py-3 flex justify-between items-center">
        <button onClick={() => handleNavigationClick('dashboard')} className="flex items-center space-x-3 text-tcs-blue-800">
          <LogoIcon className="h-8 w-auto"/>
          <span className="text-xl font-bold tracking-tight">Tan Cang Saigon LMS</span>
        </button>
        
        <div className="relative">
          <button onClick={() => setIsDropdownOpen(!isDropdownOpen)} className="flex items-center space-x-3 focus:outline-none">
            <div className="text-right hidden sm:block">
              <p className="font-semibold text-gray-800">{user.name}</p>
              <p className="text-xs text-tcs-orange-500 font-bold">{user.points.toLocaleString()} Tan Cang Points</p>
            </div>
            <img src={user.avatarUrl} alt="User Avatar" className="h-10 w-10 rounded-full border-2 border-tcs-blue-500" />
          </button>

          {isDropdownOpen && (
            <div 
              className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-xl z-20 py-1"
              onMouseLeave={() => setIsDropdownOpen(false)}
            >
              <button onClick={() => handleNavigationClick('profile')} className="w-full text-left block px-4 py-2 text-sm text-gray-700 hover:bg-tcs-blue-50">Profile</button>
              <button onClick={() => handleNavigationClick('settings')} className="w-full text-left block px-4 py-2 text-sm text-gray-700 hover:bg-tcs-blue-50">Settings</button>
              <div className="border-t border-gray-100 my-1"></div>
              <button onClick={onLogout} className="w-full text-left block px-4 py-2 text-sm text-red-600 hover:bg-red-50">
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;