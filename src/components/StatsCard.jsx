export default function StatsCard({ icon: Icon, title, value, color }) {
  return (
    <div className={`glass-sm p-6 hover-glow cursor-pointer group`}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-text-muted text-sm font-semibold uppercase tracking-wide">{title}</h3>
        <div className={`p-3 rounded-lg bg-gradient-to-br ${color} opacity-20 group-hover:opacity-30 transition-opacity`}>
          <Icon className="w-5 h-5" />
        </div>
      </div>
      <p className="text-4xl font-display font-bold gradient-text">{value}</p>
    </div>
  );
}

export function LearningStatsSection({ stats }) {
  const icons = {
    courses: (
      <svg className="w-5 h-5 text-primary" fill="currentColor" viewBox="0 0 20 20">
        <path d="M10.5 1.5H4.75A2.25 2.25 0 0 0 2.5 3.75v12.5A2.25 2.25 0 0 0 4.75 18.5h10.5a2.25 2.25 0 0 0 2.25-2.25V6m-12-4l5-3 5 3m0 4v6m-5-6v10" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    completed: (
      <svg className="w-5 h-5 text-success" fill="currentColor" viewBox="0 0 20 20">
        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
      </svg>
    ),
    inProgress: (
      <svg className="w-5 h-5 text-warning" fill="currentColor" viewBox="0 0 20 20">
        <path d="M10 2a8 8 0 100 16 8 8 0 000-16zM9 6h2v6H9V6zm0 8h2v2H9v-2z" />
      </svg>
    ),
    certificates: (
      <svg className="w-5 h-5 text-secondary" fill="currentColor" viewBox="0 0 20 20">
        <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
      </svg>
    )
  };

  const statColors = [
    'from-primary to-primary-light',
    'from-success to-primary',
    'from-warning to-secondary',
    'from-secondary to-primary'
  ];

  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl font-display font-bold mb-12">Your Learning Journey</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatsCard icon={() => icons.courses} title="Total Courses" value={stats.totalCourses} color={statColors[0]} />
          <StatsCard icon={() => icons.completed} title="Completed" value={stats.completedCourses} color={statColors[1]} />
          <StatsCard icon={() => icons.inProgress} title="In Progress" value={stats.inProgressCourses} color={statColors[2]} />
          <StatsCard icon={() => icons.certificates} title="Certificates" value={stats.certificatesEarned} color={statColors[3]} />
        </div>
      </div>
    </section>
  );
}
