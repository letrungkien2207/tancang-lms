import React, { useState, useCallback } from 'react';
import { Course } from '../types';
import { askAboutCourse } from '../services/geminiService';

interface CourseDetailModalProps {
  course: Course | null;
  onClose: () => void;
}

type Tab = 'details' | 'video';

const LoadingSpinner: React.FC = () => (
    <div className="flex justify-center items-center space-x-2">
        <div className="w-2 h-2 rounded-full bg-tcs-blue-500 animate-bounce" style={{ animationDelay: '0s' }}></div>
        <div className="w-2 h-2 rounded-full bg-tcs-blue-500 animate-bounce" style={{ animationDelay: '0.2s' }}></div>
        <div className="w-2 h-2 rounded-full bg-tcs-blue-500 animate-bounce" style={{ animationDelay: '0.4s' }}></div>
    </div>
);


const CourseDetailModal: React.FC<CourseDetailModalProps> = ({ course, onClose }) => {
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState<Tab>('details');

  const handleAskAI = useCallback(async () => {
    if (!question || !course) return;

    setIsLoading(true);
    setError('');
    setAnswer('');
    try {
      const response = await askAboutCourse(course.title, question);
      setAnswer(response);
    } catch (err) {
      setError('An unexpected error occurred.');
    } finally {
      setIsLoading(false);
    }
  }, [question, course]);
  
  const handleClose = () => {
    setQuestion('');
    setAnswer('');
    setError('');
    setIsLoading(false);
    setActiveTab('details');
    onClose();
  }


  if (!course) return null;

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center z-50 p-4"
      onClick={handleClose}
    >
      <div 
        className="bg-white rounded-xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col md:flex-row overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-full md:w-1/3 flex-shrink-0">
           <img src={course.imageUrl} alt={course.title} className="w-full h-48 md:h-full object-cover" />
        </div>
        <div className="w-full md:w-2/3 p-6 md:p-8 flex flex-col overflow-y-auto">
            <div className="flex justify-between items-start">
                <div>
                    <span className="text-sm font-semibold text-tcs-blue-700">{course.category}</span>
                    <h2 className="text-3xl font-bold text-gray-900 mt-1">{course.title}</h2>
                    <p className="text-sm text-gray-500 mt-2">By {course.instructor} • {course.duration}</p>
                </div>
                <button onClick={handleClose} className="text-gray-400 hover:text-gray-700 transition-colors">
                    <svg xmlns="http://www.w.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
            </div>
            
            <div className="mt-4 border-b border-gray-200">
                <nav className="-mb-px flex space-x-6">
                    <button 
                        onClick={() => setActiveTab('details')}
                        className={`py-3 px-1 border-b-2 font-medium text-sm ${activeTab === 'details' ? 'border-tcs-blue-500 text-tcs-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}
                    >
                        Details
                    </button>
                    {course.videoUrl && (
                         <button 
                            onClick={() => setActiveTab('video')}
                            className={`py-3 px-1 border-b-2 font-medium text-sm ${activeTab === 'video' ? 'border-tcs-blue-500 text-tcs-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}
                        >
                            Course Video
                        </button>
                    )}
                </nav>
            </div>

            {activeTab === 'details' && (
                <div className="mt-6">
                    <p className="text-gray-700">{course.longDescription}</p>

                    <div className="mt-6 pt-6 border-t border-gray-200">
                        <h3 className="text-lg font-semibold text-gray-800">Ask AI Assistant</h3>
                        <p className="text-sm text-gray-500">Have a question about {course.category.toLowerCase()}? Ask Gemini.</p>
                        <div className="mt-3">
                            <textarea
                                value={question}
                                onChange={(e) => setQuestion(e.target.value)}
                                placeholder={`e.g., "What are the key principles of Just-In-Time inventory?"`}
                                className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-tcs-blue-500 focus:border-tcs-blue-500 transition"
                                rows={3}
                                disabled={isLoading}
                            />
                            <button
                                onClick={handleAskAI}
                                disabled={isLoading || !question}
                                className="mt-2 w-full bg-tcs-blue-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-tcs-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
                            >
                                {isLoading ? 'Thinking...' : 'Ask Question'}
                            </button>
                        </div>
                        { (isLoading || error || answer) && (
                            <div className="mt-4 p-4 bg-gray-50 rounded-md border border-gray-200">
                                {isLoading && <LoadingSpinner />}
                                {error && <p className="text-red-600">{error}</p>}
                                {answer && <p className="text-gray-800 whitespace-pre-wrap">{answer}</p>}
                            </div>
                        )}
                    </div>
                </div>
            )}
            
            {activeTab === 'video' && course.videoUrl && (
                <div className="mt-6">
                    <div className="aspect-w-16 aspect-h-9 bg-gray-200 rounded-lg overflow-hidden">
                         <video controls src={course.videoUrl} className="w-full h-full">
                            Your browser does not support the video tag.
                        </video>
                    </div>
                </div>
            )}

        </div>
      </div>
    </div>
  );
};

export default CourseDetailModal;