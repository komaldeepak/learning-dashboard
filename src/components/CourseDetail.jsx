import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { courses } from '../data/mockData';
import { useProgress } from '../context/ProgressContext';

export default function CourseDetail() {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const course = courses.find(c => c.id === parseInt(courseId));
  const { getModuleStatus, toggleModuleCompletion, getCourseProgress } = useProgress();

  if (!course) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#0a0a0a] to-[#1a1a2e] flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-400 text-xl mb-4">Course not found</p>
          <button
            onClick={() => navigate('/dashboard')}
            className="px-6 py-2 bg-purple-500 hover:bg-purple-600 text-white rounded-lg transition"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  const courseProgress = getCourseProgress(parseInt(courseId));
  const completedModules = course.modules.filter(m => getModuleStatus(parseInt(courseId), m.id)).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0a0a] to-[#1a1a2e] pt-24 pb-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <button
          onClick={() => navigate('/dashboard')}
          className="mb-6 text-gray-400 hover:text-gray-200 flex items-center gap-2 transition"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to Courses
        </button>

        {/* Course Header Card */}
        <div className="backdrop-blur-3xl bg-white/[0.05] rounded-2xl border border-white/[0.1] overflow-hidden mb-8 shadow-2xl">
          <img
            src={course.image}
            alt={course.title}
            className="w-full h-48 object-cover opacity-50"
          />
          <div className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="text-sm text-purple-400 font-semibold mb-2">{course.category}</p>
                <h1 className="text-3xl font-bold text-white mb-2">{course.title}</h1>
                <p className="text-gray-400">{course.description}</p>
              </div>
              <span className={`px-4 py-2 rounded-lg font-semibold whitespace-nowrap ${
                course.status === 'Completed'
                  ? 'bg-green-500/20 text-green-300'
                  : course.status === 'In Progress'
                  ? 'bg-blue-500/20 text-blue-300'
                  : 'bg-gray-500/20 text-gray-300'
              }`}>
                {course.status}
              </span>
            </div>

            {/* Progress Bar */}
            <div className="mt-6">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-gray-300 font-medium">Overall Progress</p>
                <p className="text-sm font-bold text-purple-400">{courseProgress}%</p>
              </div>
              <div className="w-full h-2 bg-white/[0.1] rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-purple-500 to-pink-500 transition-all duration-500"
                  style={{ width: `${courseProgress}%` }}
                />
              </div>
              <p className="text-xs text-gray-500 mt-2">
                {completedModules} of {course.modules.length} modules completed
              </p>
            </div>
          </div>
        </div>

        {/* Modules Section */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-6">Course Modules</h2>
          <div className="space-y-4">
            {course.modules.map((module, index) => {
              const isCompleted = getModuleStatus(parseInt(courseId), module.id);
              return (
                <div
                  key={module.id}
                  className={`backdrop-blur-3xl rounded-xl border transition transform hover:scale-102 ${
                    isCompleted
                      ? 'bg-green-500/[0.08] border-green-500/20'
                      : 'bg-white/[0.05] border-white/[0.1] hover:bg-white/[0.08]'
                  } p-5 cursor-pointer`}
                  onClick={() => toggleModuleCompletion(parseInt(courseId), module.id)}
                >
                  <div className="flex items-start gap-4">
                    {/* Checkbox */}
                    <div className="pt-1 flex-shrink-0">
                      <div className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center transition ${
                        isCompleted
                          ? 'bg-gradient-to-r from-purple-500 to-pink-500 border-purple-500'
                          : 'border-gray-400 hover:border-purple-500'
                      }`}>
                        {isCompleted && (
                          <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                          </svg>
                        )}
                      </div>
                    </div>

                    {/* Module Info */}
                    <div className="flex-grow">
                      <div className="flex items-center justify-between mb-1">
                        <h3 className={`font-semibold transition ${
                          isCompleted ? 'text-green-300 line-through' : 'text-white'
                        }`}>
                          <span className="text-sm text-gray-400 mr-3">Module {index + 1}</span>
                          {module.title}
                        </h3>
                        {isCompleted && (
                          <span className="text-xs bg-green-500/20 text-green-300 px-3 py-1 rounded-full">
                            Completed
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-gray-400">{module.duration}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Summary Card */}
        <div className="mt-8 backdrop-blur-3xl bg-gradient-to-r from-purple-500/[0.1] to-pink-500/[0.1] rounded-xl border border-purple-500/20 p-6">
          <div className="flex items-center gap-4">
            <div className="text-3xl">🎉</div>
            <div>
              <h3 className="font-semibold text-white mb-1">Keep Learning!</h3>
              <p className="text-sm text-gray-400">
                {courseProgress === 100
                  ? "You've completed this course! Great job!"
                  : `Complete ${course.modules.length - completedModules} more module${course.modules.length - completedModules > 1 ? 's' : ''} to finish this course.`}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
