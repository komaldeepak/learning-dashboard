import CourseCard from './CourseCard';

export default function CourseGrid({ courses }) {
  if (courses.length === 0) {
    return (
      <div className="py-16 text-center">
        <div className="inline-block mb-4">
          <svg className="w-16 h-16 text-text-muted opacity-50 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <h3 className="text-xl font-display font-bold mb-2">No courses found</h3>
        <p className="text-text-muted">Try adjusting your search or filter criteria</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {courses.map((course, index) => (
        <div key={course.id} className="animate-fadeInUp" style={{ animationDelay: `${index * 50}ms` }}>
          <CourseCard course={course} />
        </div>
      ))}
    </div>
  );
}
