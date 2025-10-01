import React from 'react';
import { Course, User } from '../types';
import { UPCOMING_COURSES, COURSES } from '../constants';
import Header from './Header';
import CourseCard from './CourseCard';

type Page = 'dashboard' | 'profile' | 'settings';

interface DashboardPageProps {
  user: User;
  onLogout: () => void;
  onSelectCourse: (course: Course) => void;
  onNavigate: (page: Page) => void;
}

const DashboardPage: React.FC<DashboardPageProps> = ({ user, onLogout, onSelectCourse, onNavigate }) => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header user={user} onLogout={onLogout} onNavigate={onNavigate} />
      <main className="container mx-auto p-6 md:p-8">
        <h1 className="text-3xl font-bold text-gray-800">Welcome back, {user.name.split(' ')[0]}!</h1>
        <p className="text-gray-600 mt-1">Ready to learn something new today?</p>

        <section className="mt-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">My Upcoming Courses</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {UPCOMING_COURSES.map(course => (
              <CourseCard key={course.id} course={course} onSelectCourse={onSelectCourse} />
            ))}
          </div>
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">Explore Courses</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {COURSES.map(course => (
              <CourseCard key={course.id} course={course} onSelectCourse={onSelectCourse} />
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};

export default DashboardPage;