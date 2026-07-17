export default function HeroSection() {
  return (
    <section className="relative min-h-[500px] flex items-center justify-center overflow-hidden py-16">
      {/* Background gradient elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-secondary/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="animate-fadeInUp">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-6">
              <span className="gradient-text">Unlock Your</span>
              <br />
              <span>Learning Potential</span>
            </h1>
            <p className="text-lg text-text-muted mb-8 leading-relaxed">
              Master cutting-edge skills with our comprehensive courses. Learn from industry experts and transform your career today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="px-8 py-3 bg-gradient-to-r from-primary to-secondary rounded-lg text-white font-semibold hover:shadow-lg hover:shadow-primary/50 transition-all duration-300 hover:-translate-y-1">
                Explore Courses
              </button>
              <button className="px-8 py-3 glass-sm text-white font-semibold hover:bg-white/20 transition-all duration-300">
                Learn More
              </button>
            </div>
          </div>

          {/* Right Content - Illustration */}
          <div className="relative h-96 hidden md:flex items-center justify-center animate-slideInRight">
            <div className="relative w-full h-full flex items-center justify-center">
              {/* Gradient box */}
              <div className="absolute w-64 h-64 bg-gradient-to-br from-primary/30 to-secondary/30 rounded-2xl blur-2xl"></div>
              
              {/* Animated cards */}
              <div className="absolute animate-float">
                <div className="glass-sm p-4 rounded-xl backdrop-blur-xl">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-3 h-3 bg-success rounded-full"></div>
                    <span className="text-sm text-text font-semibold">Completed</span>
                  </div>
                  <p className="text-2xl font-display font-bold gradient-text">5 Courses</p>
                </div>
              </div>

              <div className="absolute top-12 right-10 animate-float" style={{ animationDelay: '0.5s' }}>
                <div className="glass-sm p-4 rounded-xl backdrop-blur-xl">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-3 h-3 bg-warning rounded-full"></div>
                    <span className="text-sm text-text font-semibold">In Progress</span>
                  </div>
                  <p className="text-2xl font-display font-bold text-primary">58% Progress</p>
                </div>
              </div>

              <div className="absolute bottom-0 left-5 animate-float" style={{ animationDelay: '1s' }}>
                <div className="glass-sm p-4 rounded-xl backdrop-blur-xl">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-3 h-3 bg-secondary rounded-full"></div>
                    <span className="text-sm text-text font-semibold">Certificates</span>
                  </div>
                  <p className="text-2xl font-display font-bold">3 Earned</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
