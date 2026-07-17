import { useState, useMemo } from 'react';
import { studentStats, courses, categories } from '../data/mockData';
import { useProgress } from '../context/ProgressContext';
import { useAuth } from '../context/AuthContext';
import HeroSection from './HeroSection';
import { LearningStatsSection } from './StatsCard';
import SearchBar from './SearchBar';
import CategoryFilter from './CategoryFilter';
import CourseGrid from './CourseGrid';
import Footer from './Footer';

export default function Dashboard() {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const { user } = useAuth();
  const { getCourseProgress } = useProgress();

  // Calculate updated stats
  const updatedStats = useMemo(() => {
    const completedCourses = courses.filter(course => getCourseProgress(course.id) === 100).length;
    const inProgressCourses = courses.filter(course => {
      const progress = getCourseProgress(course.id);
      return progress > 0 && progress < 100;
    }).length;

    const totalProgress = Math.round(
      courses.reduce((sum, course) => sum + getCourseProgress(course.id), 0) / courses.length
    );

    return {
      totalCourses: courses.length,
      completedCourses,
      inProgressCourses,
      certificatesEarned: completedCourses,
      overallProgress: totalProgress
    };
  }, []);

  // Filter courses based on search and category
  const filteredCourses = useMemo(() => {
    return courses.filter(course => {
      const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           course.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = activeCategory === 'all' || course.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, activeCategory]);

  // Get in-progress courses
  const inProgressCourses = courses.filter(course => {
    const progress = getCourseProgress(course.id);
    return progress > 0 && progress < 100;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0a0a] to-[#1a1a2e]">
      {/* Hero Section */}
      <div className="pt-20 pb-12 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Welcome back, {user?.name}!
            </span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Continue your learning journey and master new skills
          </p>
        </div>
      </div>

      {/* Learning Statistics */}
      <LearningStatsSection stats={updatedStats} />

      {/* Continue Learning Section */}
      {inProgressCourses.length > 0 && (
        <section className="py-16 border-t border-white/[0.1]">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-3xl font-bold text-white mb-2">Continue Learning</h2>
                <p className="text-gray-400">Pick up where you left off</p>
              </div>
            </div>
            <CourseGrid courses={inProgressCourses.slice(0, 3)} />
          </div>
        </section>
      )}

      {/* Main Course Section */}
      <section className="py-16 border-t border-white/[0.1]">
        <div className="max-w-7xl mx-auto px-6">
          {/* Header */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-white mb-2">Explore All Courses</h2>
            <p className="text-gray-400 mb-8">Discover our complete catalog of professional courses</p>

            {/* Search Bar */}
            <div className="mb-8">
              <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />
            </div>

            {/* Category Filters */}
            <CategoryFilter 
              categories={categories} 
              activeCategory={activeCategory}
              onCategoryChange={setActiveCategory}
            />
          </div>

          {/* Course Grid */}
          <CourseGrid courses={filteredCourses} />
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}
