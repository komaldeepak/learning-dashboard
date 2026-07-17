import { useNavigate } from 'react-router-dom';
import { useProgress } from '../context/ProgressContext';

export default function CourseCard({ course }) {
  const navigate = useNavigate();
  const { getCourseProgress } = useProgress();
  const progress = getCourseProgress(course.id);

  const getStatusColor = (status) => {
    switch (status) {
      case 'Completed':
        return 'bg-green-500/20 text-green-300 border-green-500/30';
      case 'In Progress':
        return 'bg-blue-500/20 text-blue-300 border-blue-500/30';
      case 'Not Started':
        return 'bg-gray-500/20 text-gray-300 border-gray-500/30';
      default:
        return 'bg-purple-500/20 text-purple-300 border-purple-500/30';
    }
  };

  const getProgressBarColor = (status) => {
    switch (status) {
      case 'Completed':
        return 'bg-gradient-to-r from-green-500 to-green-400';
      case 'In Progress':
        return 'bg-gradient-to-r from-purple-500 to-pink-500';
      default:
        return 'bg-gradient-to-r from-gray-500 to-gray-400';
    }
  };

  return (
    <div 
      onClick={() => navigate(`/course/${course.id}`)}
      className="backdrop-blur-3xl overflow-hidden group cursor-pointer transition-all duration-300 hover:scale-105 rounded-2xl border border-white/[0.1] hover:border-white/[0.2] shadow-xl hover:shadow-2xl"
    >
      {/* Course Image */}
      <div className="relative h-48 overflow-hidden bg-white/[0.05]">
        <img 
          src={course.image} 
          alt={course.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300"></div>
        
        {/* Category Badge */}
        <div className="absolute top-4 left-4">
          <span className="inline-block px-3 py-1 bg-purple-500/80 text-white text-xs font-semibold rounded-full backdrop-blur-sm">
            {course.category}
          </span>
        </div>

        {/* Status Badge */}
        <div className="absolute top-4 right-4">
          <span className={`inline-block px-3 py-1 text-xs font-semibold rounded-full border backdrop-blur-sm ${getStatusColor(course.status)}`}>
            {course.status}
          </span>
        </div>
      </div>

      {/* Course Content */}
      <div className="p-6">
        <h3 className="text-lg font-bold mb-2 text-white group-hover:text-purple-300 transition-colors">
          {course.title}
        </h3>
        <p className="text-gray-400 text-sm mb-4 line-clamp-2">
          {course.description}
        </p>

        {/* Progress Bar */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-gray-400 font-semibold">Progress</span>
            <span className="text-sm font-bold text-purple-400">{progress}%</span>
          </div>
          <div className="h-2 bg-white/[0.1] rounded-full overflow-hidden">
            <div
              className={`h-full ${getProgressBarColor(course.status)} transition-all duration-500`}
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-4 border-t border-white/[0.1]">
          <span className="text-xs text-gray-400">{course.duration}</span>
          <button 
            onClick={(e) => {
              e.stopPropagation();
              navigate(`/course/${course.id}`);
            }}
            className="px-4 py-2 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 text-white text-sm font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all opacity-0 group-hover:opacity-100"
          >
            View
          </button>
        </div>
      </div>
    </div>
  );
}
