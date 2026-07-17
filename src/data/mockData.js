export const studentStats = {
  totalCourses: 12,
  completedCourses: 5,
  inProgressCourses: 4,
  certificatesEarned: 3,
  overallProgress: 58
};

export const courses = [
  {
    id: 1,
    title: "React Fundamentals",
    description: "Learn the basics of React including components, hooks, and state management.",
    category: "Development",
    image: "https://images.unsplash.com/photo-1633356122544-f134ef2e00dc?w=500&h=300&fit=crop",
    progress: 75,
    status: "In Progress",
    duration: "4 weeks",
    modules: [
      { id: 1, title: "JSX Basics", duration: "45 min", completed: true },
      { id: 2, title: "Components & Props", duration: "60 min", completed: true },
      { id: 3, title: "State & Lifecycle", duration: "75 min", completed: true },
      { id: 4, title: "Hooks Essentials", duration: "90 min", completed: false },
      { id: 5, title: "Context API", duration: "60 min", completed: false },
      { id: 6, title: "Building Projects", duration: "120 min", completed: false }
    ]
  },
  {
    id: 2,
    title: "Advanced JavaScript",
    description: "Master advanced JavaScript concepts like closures, prototypes, and async programming.",
    category: "Development",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500&h=300&fit=crop",
    progress: 45,
    status: "In Progress",
    duration: "6 weeks",
    modules: [
      { id: 1, title: "Closures & Scopes", duration: "50 min", completed: true },
      { id: 2, title: "Prototypes", duration: "60 min", completed: true },
      { id: 3, title: "This & Bind", duration: "55 min", completed: false },
      { id: 4, title: "Promises & Async/Await", duration: "90 min", completed: false },
      { id: 5, title: "Error Handling", duration: "45 min", completed: false }
    ]
  },
  {
    id: 3,
    title: "Cloud Architecture with AWS",
    description: "Design and deploy scalable applications on AWS cloud infrastructure.",
    category: "Cloud",
    image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=500&h=300&fit=crop",
    progress: 60,
    status: "In Progress",
    duration: "8 weeks",
    modules: [
      { id: 1, title: "AWS Fundamentals", duration: "75 min", completed: true },
      { id: 2, title: "EC2 & Networking", duration: "90 min", completed: true },
      { id: 3, title: "S3 & Storage", duration: "60 min", completed: true },
      { id: 4, title: "Databases on AWS", duration: "85 min", completed: false },
      { id: 5, title: "Lambda & Serverless", duration: "80 min", completed: false },
      { id: 6, title: "Security Best Practices", duration: "70 min", completed: false }
    ]
  },
  {
    id: 4,
    title: "UI/UX Design Principles",
    description: "Create beautiful and user-friendly interfaces with modern design principles.",
    category: "Design",
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=500&h=300&fit=crop",
    progress: 30,
    status: "In Progress",
    duration: "5 weeks",
    modules: [
      { id: 1, title: "Design Fundamentals", duration: "60 min", completed: true },
      { id: 2, title: "Color & Typography", duration: "55 min", completed: false },
      { id: 3, title: "User Research", duration: "70 min", completed: false },
      { id: 4, title: "Wireframing", duration: "65 min", completed: false },
      { id: 5, title: "Prototyping", duration: "80 min", completed: false }
    ]
  },
  {
    id: 5,
    title: "Docker & Kubernetes",
    description: "Containerize and orchestrate your applications with Docker and Kubernetes.",
    category: "DevOps",
    image: "https://images.unsplash.com/photo-1516321318423-f06f70d504f0?w=500&h=300&fit=crop",
    progress: 100,
    status: "Completed",
    duration: "6 weeks",
    modules: [
      { id: 1, title: "Docker Basics", duration: "65 min", completed: true },
      { id: 2, title: "Docker Compose", duration: "55 min", completed: true },
      { id: 3, title: "Kubernetes Intro", duration: "75 min", completed: true },
      { id: 4, title: "Deployments & Services", duration: "85 min", completed: true },
      { id: 5, title: "Scaling & Monitoring", duration: "90 min", completed: true }
    ]
  },
  {
    id: 6,
    title: "Web Design Masterclass",
    description: "Build responsive websites with HTML, CSS, and modern design techniques.",
    category: "Design",
    image: "https://images.unsplash.com/photo-1550439062-361f15d3de6f?w=500&h=300&fit=crop",
    progress: 100,
    status: "Completed",
    duration: "4 weeks",
    modules: [
      { id: 1, title: "HTML Essentials", duration: "50 min", completed: true },
      { id: 2, title: "CSS Styling", duration: "60 min", completed: true },
      { id: 3, title: "Responsive Design", duration: "70 min", completed: true },
      { id: 4, title: "Modern Layouts", duration: "65 min", completed: true }
    ]
  },
  {
    id: 7,
    title: "Python for Data Science",
    description: "Learn Python programming and data analysis with pandas, numpy, and matplotlib.",
    category: "Development",
    image: "https://images.unsplash.com/photo-1526374965328-7f5ae4e8e90b?w=500&h=300&fit=crop",
    progress: 100,
    status: "Completed",
    duration: "7 weeks",
    modules: [
      { id: 1, title: "Python Basics", duration: "55 min", completed: true },
      { id: 2, title: "NumPy & Pandas", duration: "80 min", completed: true },
      { id: 3, title: "Data Visualization", duration: "70 min", completed: true },
      { id: 4, title: "Statistical Analysis", duration: "85 min", completed: true },
      { id: 5, title: "Projects & Practice", duration: "100 min", completed: true }
    ]
  },
  {
    id: 8,
    title: "Kubernetes Advanced",
    description: "Deep dive into Kubernetes advanced features and production deployments.",
    category: "Cloud",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=500&h=300&fit=crop",
    progress: 100,
    status: "Completed",
    duration: "8 weeks",
    modules: [
      { id: 1, title: "Advanced Networking", duration: "75 min", completed: true },
      { id: 2, title: "StatefulSets", duration: "65 min", completed: true },
      { id: 3, title: "Helm Charts", duration: "70 min", completed: true },
      { id: 4, title: "Security Policies", duration: "80 min", completed: true },
      { id: 5, title: "Production Ops", duration: "90 min", completed: true }
    ]
  },
  {
    id: 9,
    title: "DevOps Best Practices",
    description: "Implement CI/CD pipelines and DevOps practices for production applications.",
    category: "DevOps",
    image: "https://images.unsplash.com/photo-1633356122544-f134ef2e00dc?w=500&h=300&fit=crop",
    progress: 88,
    status: "In Progress",
    duration: "6 weeks",
    modules: [
      { id: 1, title: "CI/CD Fundamentals", duration: "70 min", completed: true },
      { id: 2, title: "GitHub Actions", duration: "65 min", completed: true },
      { id: 3, title: "Infrastructure as Code", duration: "80 min", completed: true },
      { id: 4, title: "Monitoring & Logging", duration: "75 min", completed: true },
      { id: 5, title: "Disaster Recovery", duration: "85 min", completed: false },
      { id: 6, title: "Best Practices", duration: "60 min", completed: false }
    ]
  },
  {
    id: 10,
    title: "Full Stack Development",
    description: "Build complete web applications with frontend and backend technologies.",
    category: "Development",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500&h=300&fit=crop",
    progress: 0,
    status: "Not Started",
    duration: "12 weeks",
    modules: [
      { id: 1, title: "Frontend Fundamentals", duration: "90 min", completed: false },
      { id: 2, title: "Backend Development", duration: "100 min", completed: false },
      { id: 3, title: "Database Design", duration: "80 min", completed: false },
      { id: 4, title: "API Development", duration: "90 min", completed: false },
      { id: 5, title: "Authentication", duration: "75 min", completed: false },
      { id: 6, title: "Deployment", duration: "70 min", completed: false },
      { id: 7, title: "Capstone Project", duration: "200 min", completed: false }
    ]
  }
];

export const categories = [
  { id: 1, name: "All", value: "all" },
  { id: 2, name: "Development", value: "Development" },
  { id: 3, name: "Cloud", value: "Cloud" },
  { id: 4, name: "Design", value: "Design" },
  { id: 5, name: "DevOps", value: "DevOps" }
];

export const userProfile = {
  name: "Alex Johnson",
  email: "alex@learnsphere.com",
  avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop",
  joinDate: "January 2024",
  level: "Intermediate"
};
