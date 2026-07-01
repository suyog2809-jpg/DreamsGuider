# DreamsGuider Website

## Transforming Students into Industry Professionals

A premium-quality, futuristic IT company website with glassmorphism design, dynamic animations, student/mentor/admin dashboards, and Node.js backend.

---

## Project Structure

```
DreamsGuider/
├── config/
│   └── database.js          # MongoDB connection config
├── models/
│   ├── User.js              # User, Student, Mentor schemas
│   ├── Course.js            # Course, Enrollment schemas
│   ├── Internship.js        # Internship, Application schemas
│   ├── Project.js           # Project, Certificate, Placement schemas
│   └── Marketing.js         # Blog, Contact, Notification schemas
├── routes/
│   ├── auth.js              # Login & Signup API
│   ├── api.js               # Courses, Chat, Contact, Verify APIs
│   ├── portal.js            # Dashboard, Enroll, Apply APIs
│   ├── index.js             # HTML view routing
│   └── mockDb.js            # In-memory mock database
├── public/
│   ├── index.html           # Main landing page
│   ├── portal.html          # Unified dashboards portal
│   ├── css/
│   │   ├── style.css        # Core glassmorphism design system
│   │   └── portal.css       # Dashboard & portal UI styles
│   └── js/
│       ├── main.js          # Landing page logic (particles, chat, forms)
│       └── portal.js        # Dashboard logic (auth, enrollments, reviews)
├── server.js                # Express server entrypoint
├── package.json             # Dependencies & scripts
├── .env                     # Environment configuration
└── README.md                # This documentation file
```

---

## Quick Start

### Prerequisites
- Node.js v18+ installed
- npm v9+ installed
- MongoDB (optional; falls back to in-memory mock data)

### Installation & Launch

```bash
# Navigate into the project directory
cd DreamsGuider

# Install all dependencies
npm install

# Start the server
npm start
```

The server will start at: **http://localhost:3000**

---

## Demo Login Credentials

| Role    | Email                        | Password    |
|---------|------------------------------|-------------|
| Student | student@dreamsguider.com     | password123 |
| Mentor  | mentor@dreamsguider.com      | password123 |
| Admin   | admin@dreamsguider.com       | admin123    |

---

## Certificate Verification

Test certificate verification with: **DG-MERN-89304**

Visit: http://localhost:3000/verify/DG-MERN-89304

Or use the Portal → Verify Certificate panel.

---

## Features

- Futuristic glassmorphism UI with dark/light mode
- Custom animated cursor + particle background
- Live typing animation hero section
- AI Chat Assistant (keyword-based career guide)
- Dynamic course catalog with search & filters
- Student, Mentor, Admin dashboards
- Internship application system
- Project submission & mentor review workflow
- Certificate verification registry
- FAQ accordion, testimonials slider
- Animated workflow timeline
- Contact form with API submission
- Responsive layout for all screen sizes
- Back-to-top button + scroll progress bar
- Premium loading screen

---

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/login | User login |
| POST | /api/auth/signup | Student registration |
| GET | /api/courses | Get all course listings |
| GET | /api/internships | Get all internships |
| POST | /api/contact | Submit contact form |
| GET | /api/verify-certificate/:id | Verify certificate |
| POST | /api/chat-assistant | AI chat response |
| POST | /api/newsletter | Newsletter signup |
| GET | /api/portal/dashboard-summary/:userId/:role | Dashboard data |
| POST | /api/portal/enroll | Enroll in course |
| POST | /api/portal/apply-internship | Apply for internship |
| POST | /api/portal/submit-project | Submit project |
| POST | /api/portal/review-project | Mentor review project |

---

## Contact

**DreamsGuider**
- Phone: +91 7499109845
- Email: pawarsuyog781@gmail.com
- Location: Loni, Rahata Taluka, Ahilyanagar, Maharashtra, India

© 2026 DreamsGuider. All Rights Reserved.
