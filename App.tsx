import React, { useState, useCallback } from 'react';
import LoginPage from './components/LoginPage';
import DashboardPage from './components/DashboardPage';
import ProfilePage from './components/ProfilePage';
import SettingsPage from './components/SettingsPage';
import CourseDetailModal from './components/CourseDetailModal';
import { MOCK_USER } from './constants';
import { Course } from './types';

type Page = 'dashboard' | 'profile' | 'settings';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [currentPage, setCurrentPage] = useState<Page>('dashboard');

  const handleLogin = useCallback(() => {
    setIsLoggedIn(true);
    setCurrentPage('dashboard');
  }, []);

  const handleLogout = useCallback(() => {
    setIsLoggedIn(false);
  }, []);

  const handleSelectCourse = useCallback((course: Course) => {
    setSelectedCourse(course);
  }, []);

  const handleCloseModal = useCallback(() => {
    setSelectedCourse(null);
  }, []);
  
  const handleNavigate = useCallback((page: Page) => {
    setCurrentPage(page);
  }, []);
  
  const renderPage = () => {
      switch(currentPage) {
          case 'profile':
              return <ProfilePage user={MOCK_USER} onNavigate={handleNavigate} onLogout={handleLogout} />;
          case 'settings':
              return <SettingsPage user={MOCK_USER} onNavigate={handleNavigate} onLogout={handleLogout} />;
          case 'dashboard':
          default:
              return <DashboardPage 
                        user={MOCK_USER} 
                        onLogout={handleLogout} 
                        onSelectCourse={handleSelectCourse}
                        onNavigate={handleNavigate}
                    />;
      }
  }

  return (
    <div className="font-sans antialiased">
      {isLoggedIn ? (
        renderPage()
      ) : (
        <LoginPage onLogin={handleLogin} />
      )}
      
      {selectedCourse && (
        <CourseDetailModal 
          course={selectedCourse} 
          onClose={handleCloseModal} 
        />
      )}
    </div>
  );
}

export default App;