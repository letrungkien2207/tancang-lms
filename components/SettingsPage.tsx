import React, { useState } from 'react';
import { User } from '../types';
import Header from './Header';

type Page = 'dashboard' | 'profile' | 'settings';

interface SettingsPageProps {
  user: User;
  onNavigate: (page: Page) => void;
  onLogout: () => void;
}

const Toggle: React.FC<{ label: string; description: string; enabled: boolean; setEnabled: (e: boolean) => void }> = ({ label, description, enabled, setEnabled }) => (
    <div className="flex items-center justify-between">
        <div>
            <h4 className="font-semibold text-gray-800">{label}</h4>
            <p className="text-sm text-gray-500">{description}</p>
        </div>
        <button
            type="button"
            className={`${enabled ? 'bg-tcs-blue-600' : 'bg-gray-200'} relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-tcs-blue-500 focus:ring-offset-2`}
            onClick={() => setEnabled(!enabled)}
        >
            <span className={`${enabled ? 'translate-x-5' : 'translate-x-0'} inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out`}/>
        </button>
    </div>
);


const SettingsPage: React.FC<SettingsPageProps> = ({ user, onNavigate, onLogout }) => {
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [courseAlerts, setCourseAlerts] = useState(true);
  const [pushNotifications, setPushNotifications] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header user={user} onLogout={onLogout} onNavigate={onNavigate} />
      <main className="container mx-auto p-6 md:p-8">
        <div className="max-w-3xl mx-auto">
            <h1 className="text-3xl font-bold text-gray-800 mb-8">Settings</h1>

            {/* Notification Settings */}
            <div className="bg-white rounded-lg shadow-md p-8">
                <h2 className="text-2xl font-semibold text-gray-800 mb-6 border-b pb-4">Notifications</h2>
                <div className="space-y-6">
                    <Toggle label="Email Notifications" description="Receive summaries of your activity." enabled={emailNotifications} setEnabled={setEmailNotifications} />
                    <Toggle label="New Course Alerts" description="Get notified when new courses are available." enabled={courseAlerts} setEnabled={setCourseAlerts} />
                    <Toggle label="Push Notifications" description="Receive real-time alerts on your device." enabled={pushNotifications} setEnabled={setPushNotifications} />
                </div>
            </div>

            {/* Account Settings */}
            <div className="mt-8 bg-white rounded-lg shadow-md p-8">
                <h2 className="text-2xl font-semibold text-gray-800 mb-6 border-b pb-4">Account</h2>
                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Email Address</label>
                        <input type="email" disabled value="alex.tran@example.com" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm bg-gray-100 cursor-not-allowed sm:text-sm" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Current Password</label>
                        <input type="password" placeholder="••••••••" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-tcs-blue-500 focus:ring-tcs-blue-500 sm:text-sm" />
                    </div>
                     <div>
                        <label className="block text-sm font-medium text-gray-700">New Password</label>
                        <input type="password" placeholder="••••••••" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-tcs-blue-500 focus:ring-tcs-blue-500 sm:text-sm" />
                    </div>
                </div>
            </div>
            
            <div className="mt-8 flex justify-end">
                <button 
                    onClick={() => alert('Settings saved!')}
                    className="bg-tcs-blue-600 text-white font-semibold py-2 px-6 rounded-md hover:bg-tcs-blue-700 transition-colors">
                    Save Changes
                </button>
            </div>
        </div>
      </main>
    </div>
  );
};

export default SettingsPage;