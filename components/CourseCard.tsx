
import React from 'react';
import { Course } from '../types';

interface CourseCardProps {
  course: Course;
  onSelectCourse: (course: Course) => void;
}

const CourseCard: React.FC<CourseCardProps> = ({ course, onSelectCourse }) => {
  return (
    <div 
      className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 cursor-pointer group flex flex-col"
      onClick={() => onSelectCourse(course)}
    >
      <div className="relative overflow-hidden">
        <img 
          src={course.imageUrl} 
          alt={course.title}
          className="w-full h-40 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-0 right-0 bg-tcs-blue-800 text-white px-2 py-1 text-xs font-semibold rounded-bl-lg">
          {course.category}
        </div>
      </div>
      <div className="p-4 flex flex-col flex-grow">
        <h3 className="text-lg font-bold text-gray-800 mb-2 group-hover:text-tcs-blue-700 transition-colors duration-300">
          {course.title}
        </h3>
        <p className="text-sm text-gray-600 flex-grow">{course.description}</p>
        <div className="mt-4 pt-4 border-t border-gray-200">
          <p className="text-xs text-gray-500">Instructor: {course.instructor}</p>
          <p className="text-xs text-gray-500">Duration: {course.duration}</p>
        </div>
      </div>
    </div>
  );
};

export default CourseCard;
