import React from 'react';
import { User } from '../types';
import Header from './Header';
import { COURSES } from '../constants';

type Page = 'dashboard' | 'profile' | 'settings';

interface ProfilePageProps {
  user: User;
  onNavigate: (page: Page) => void;
  onLogout: () => void;
}

const ProfilePage: React.FC<ProfilePageProps> = ({ user, onNavigate, onLogout }) => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header user={user} onLogout={onLogout} onNavigate={onNavigate} />
      <main className="container mx-auto p-6 md:p-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-lg shadow-md p-8 flex items-center space-x-6">
            <img src={user.avatarUrl} alt="User Avatar" className="h-24 w-24 rounded-full border-4 border-tcs-blue-500" />
            <div>
              <h1 className="text-3xl font-bold text-gray-800">{user.name}</h1>
              <p className="text-lg text-tcs-orange-500 font-bold mt-1">{user.points.toLocaleString()} Tan Cang Points</p>
              <p className="text-gray-500">Member since 2023</p>
            </div>
          </div>
          
          <div className="mt-8 bg-white rounded-lg shadow-md p-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-6">Course History</h2>
            <div className="space-y-4">
              {COURSES.map(course => (
                 <div key={course.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                    <div>
                        <h3 className="font-semibold text-gray-800">{course.title}</h3>
                        <p className="text-sm text-gray-500">Completed on: {(new Date(Date.now() - Math.random() * 1e10)).toLocaleDateString()}</p>
                    </div>
                    <button className="px-4 py-2 text-sm font-medium text-tcs-blue-700 bg-tcs-blue-100 rounded-full hover:bg-tcs-blue-200 transition-colors">
                        View Certificate
                    </button>
                 </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ProfilePage;