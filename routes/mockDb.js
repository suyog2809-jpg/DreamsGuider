// Mock Database State for fallback mode or simulation
const mockDb = {
  users: [
    { id: 'u1', fullName: 'Suyog Pawar', email: 'student@dreamsguider.com', mobile: '7499109845', password: 'password123', role: 'student', address: 'Loni, Rahata, Maharashtra', education: 'BE Computer Science', resumeUrl: '#' },
    { id: 'u2', fullName: 'Dr. Ramesh Patil', email: 'mentor@dreamsguider.com', mobile: '9876543210', password: 'password123', role: 'mentor', address: 'Pune, Maharashtra', education: 'PhD in AI', resumeUrl: '#' },
    { id: 'u3', fullName: 'Admin DreamsGuider', email: 'admin@dreamsguider.com', mobile: '7499109845', password: 'admin123', role: 'admin', address: 'Loni, Rahata, Maharashtra', education: 'ME Tech', resumeUrl: '#' }
  ],
  students: [
    { id: 's1', userId: 'u1', college: 'Loni Engineering College', course: 'BE CSE', semester: '7th Semester', skills: ['HTML', 'CSS', 'JavaScript', 'Python'] }
  ],
  mentors: [
    { id: 'm1', name: 'Dr. Ramesh Patil', domain: 'Artificial Intelligence & Machine Learning', experience: '10+ Years', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80' },
    { id: 'm2', name: 'Neha Deshmukh', domain: 'MERN Stack Development', experience: '6+ Years', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80' },
    { id: 'm3', name: 'Amit Sharma', domain: 'DevOps & Cloud Computing', experience: '8+ Years', avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=150&q=80' },
    { id: 'm4', name: 'Rahul Joshi', domain: 'Cyber Security', experience: '7+ Years', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80' }
  ],
  courses: [
    { id: 'c1', courseName: 'Artificial Intelligence & Machine Learning', category: 'AI & ML', duration: '6 Months', level: 'Intermediate', fees: 15000, mentor: 'Dr. Ramesh Patil', description: 'Master neural networks, deep learning, PyTorch, TensorFlow, and build production AI systems.', projectsCount: 5, certificationEligibility: true, internshipEligibility: true },
    { id: 'c2', courseName: 'MERN Stack Development', category: 'Web Development', duration: '4 Months', level: 'Beginner', fees: 12000, mentor: 'Neha Deshmukh', description: 'Build responsive, database-driven web apps with MongoDB, Express, React, and Node.js.', projectsCount: 6, certificationEligibility: true, internshipEligibility: true },
    { id: 'c3', courseName: 'DevOps & Cloud Computing', category: 'Cloud Infrastructure', duration: '3 Months', level: 'Advanced', fees: 10000, mentor: 'Amit Sharma', description: 'Master CI/CD pipelines, Docker, Kubernetes, AWS, and modern infrastructure-as-code tools.', projectsCount: 4, certificationEligibility: true, internshipEligibility: true },
    { id: 'c4', courseName: 'Cyber Security & Ethical Hacking', category: 'Cyber Security', duration: '4 Months', level: 'Intermediate', fees: 14000, mentor: 'Rahul Joshi', description: 'Understand penetration testing, network defense, threat modeling, and application security.', projectsCount: 5, certificationEligibility: true, internshipEligibility: true }
  ],
  enrollments: [
    { id: 'e1', studentId: 's1', courseId: 'c2', enrollmentDate: new Date(), status: 'enrolled', progress: 65 }
  ],
  internships: [
    { id: 'i1', domain: 'Full Stack Development (MERN)', duration: '6 Months', stipend: 'Performance-based (Up to ₹10,000/month)', eligibility: 'Basic MERN Stack knowledge, Student or Fresh Graduate', description: 'Work on active client projects, build RESTful APIs, manage production databases, and collaborate with Git/GitHub in an Agile team.' },
    { id: 'i2', domain: 'AI & ML Engineering', duration: '6 Months', stipend: 'Performance-based (Up to ₹12,000/month)', eligibility: 'Python programming, PyTorch/TensorFlow, Machine Learning foundations', description: 'Design model pipelines, train deep learning networks, tune hyperparameters, and integrate Large Language Models (LLMs) via APIs.' },
    { id: 'i3', domain: 'DevOps & Cloud Infrastructure', duration: '3 Months', stipend: 'Performance-based', eligibility: 'Linux admin basics, Cloud conceptual understanding', description: 'Automate build runs, manage containers, orchestrate with Kubernetes, deploy monitoring configurations, and write infrastructure scripts.' }
  ],
  applications: [
    { id: 'a1', studentId: 's1', internshipId: 'i1', status: 'under review', interviewDate: null, applicationDate: new Date() }
  ],
  projects: [
    { id: 'p1', studentId: 's1', projectName: 'E-Commerce Glassmorphism Dashboard', githubLink: 'https://github.com/suyogpawar/ecommerce-glassmorphism', description: 'A highly functional front-end admin dashboard utilizing Tailwind CSS and Chart.js, designed with dynamic data charts and layout adjustments.', status: 'approved', submittedAt: new Date() }
  ],
  certificates: [
    { id: 'cert1', studentId: 's1', courseId: 'c2', certificateId: 'DG-MERN-89304', issueDate: new Date('2026-05-15'), verificationUrl: '/verify/DG-MERN-89304' }
  ],
  placements: [
    { id: 'pl1', studentId: 's1', company: 'Microsoft', package: '18 LPA', joiningDate: new Date('2026-08-01') },
    { id: 'pl2', studentId: 's2', company: 'Google', package: '24 LPA', joiningDate: new Date('2026-09-01') },
    { id: 'pl3', studentId: 's3', company: 'IBM', package: '12 LPA', joiningDate: new Date('2026-07-15') }
  ],
  contactMessages: [],
  blogs: [
    { id: 'b1', title: 'Why Generative AI is Rewriting the Future of Web Development', category: 'AI', author: 'DreamsGuider Editorial', summary: 'Explore how large language models and code generation assistants are redefining modern development workflows and what you need to stay ahead.', readTime: '6 mins read', createdAt: new Date('2026-06-28'), image: 'https://images.unsplash.com/photo-1677442136019-21780efad99a?auto=format&fit=crop&w=600&q=80' },
    { id: 'b2', title: 'A Complete Roadmap to Becoming a Cloud DevOps Engineer in 2026', category: 'Cloud', author: 'Amit Sharma', summary: 'From shell scripting and networking fundamentals to Docker, Kubernetes, and Terraform: here is your step-by-step master plan.', readTime: '8 mins read', createdAt: new Date('2026-06-25'), image: 'https://images.unsplash.com/photo-1600132806370-bf17e65e942f?auto=format&fit=crop&w=600&q=80' },
    { id: 'b3', title: 'Mastering JavaScript Closures, Promises, and Async/Await Under the Hood', category: 'Programming', author: 'Neha Deshmukh', summary: 'Demystify JavaScript execution context, event loop triggers, and memory management issues so you can write high-performance client scripts.', readTime: '5 mins read', createdAt: new Date('2026-06-20'), image: 'https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?auto=format&fit=crop&w=600&q=80' }
  ],
  notifications: [
    { id: 'n1', userId: 'u1', title: 'Certificate Issued!', message: 'Your certificate for MERN Stack Development has been successfully generated and signed.', type: 'success', isRead: false, createdAt: new Date() },
    { id: 'n2', userId: 'u1', title: 'Project Evaluated', message: 'Your submission E-Commerce Glassmorphism Dashboard was approved by Mentor Ramesh.', type: 'info', isRead: true, createdAt: new Date() }
  ],
  events: [
    { id: 'ev1', title: 'AI Technical Workshop 2026', description: 'Hands-on bootcamp training student groups in LangChain and local LLM integrations.', date: new Date('2026-05-10'), imageUrl: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80' },
    { id: 'ev2', title: 'MERN Hackathon Winners', description: 'Showcasing the top 3 projects built during the 48-hour collaborative development sprint.', date: new Date('2026-06-15'), imageUrl: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=800&q=80' }
  ]
};

module.exports = mockDb;
