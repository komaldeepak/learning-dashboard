export default function Footer() {
  return (
    <footer className="border-t border-border mt-24 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                <span className="text-white font-display font-bold">LS</span>
              </div>
              <span className="gradient-text font-display font-bold text-lg">LearnSphere</span>
            </div>
            <p className="text-text-muted text-sm leading-relaxed">
              Unlock your learning potential with our comprehensive online courses and expert instructors.
            </p>
          </div>

          {/* Courses */}
          <div>
            <h4 className="font-display font-bold mb-4 text-text">Courses</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-text-muted hover:text-primary transition-colors text-sm">Development</a></li>
              <li><a href="#" className="text-text-muted hover:text-primary transition-colors text-sm">Cloud</a></li>
              <li><a href="#" className="text-text-muted hover:text-primary transition-colors text-sm">Design</a></li>
              <li><a href="#" className="text-text-muted hover:text-primary transition-colors text-sm">DevOps</a></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-display font-bold mb-4 text-text">Company</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-text-muted hover:text-primary transition-colors text-sm">About</a></li>
              <li><a href="#" className="text-text-muted hover:text-primary transition-colors text-sm">Blog</a></li>
              <li><a href="#" className="text-text-muted hover:text-primary transition-colors text-sm">Careers</a></li>
              <li><a href="#" className="text-text-muted hover:text-primary transition-colors text-sm">Contact</a></li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-display font-bold mb-4 text-text">Follow Us</h4>
            <div className="flex gap-3">
              <a href="#" className="w-10 h-10 glass-sm rounded-lg flex items-center justify-center hover:bg-white/20 transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
              <a href="#" className="w-10 h-10 glass-sm rounded-lg flex items-center justify-center hover:bg-white/20 transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8.29 20v-7.21H5.5V9.25h2.79V7.69c0-2.76 1.693-4.26 4.148-4.26 1.178 0 2.191.088 2.488.127v2.885h-1.707c-1.34 0-1.601.637-1.601 1.571v2.06h3.203l-.418 3.54h-2.785V20"/>
                </svg>
              </a>
              <a href="#" className="w-10 h-10 glass-sm rounded-lg flex items-center justify-center hover:bg-white/20 transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2s9 5 20 5a9.5 9.5 0 00-9-5.5c4.75 2.25 7-7 7-7"/>
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-border pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center text-text-muted text-sm">
            <p>&copy; 2024 LearnSphere. All rights reserved.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-primary transition-colors">Cookie Settings</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
