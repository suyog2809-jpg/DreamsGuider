/* ==========================================================================
   DREAMSGUIDER PORTAL LOGIC ENGINE
   Dashboard tabs, Auth managers, dynamic table renders, certificate verifications
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // Portal Navigation Tabs (Forms)
  const authTabLogin = document.getElementById('tab-login');
  const authTabSignup = document.getElementById('tab-signup');
  const loginFormView = document.getElementById('view-login');
  const signupFormView = document.getElementById('view-signup');

  if (authTabLogin && authTabSignup) {
    authTabLogin.addEventListener('click', () => {
      authTabLogin.classList.add('active');
      authTabSignup.classList.remove('active');
      loginFormView.classList.add('active');
      signupFormView.classList.remove('active');
    });

    authTabSignup.addEventListener('click', () => {
      authTabSignup.classList.add('active');
      authTabLogin.classList.remove('active');
      signupFormView.classList.add('active');
      loginFormView.classList.remove('active');
    });
  }

  // Dashboard Tab Switching
  const dashboardMenuItems = document.querySelectorAll('.menu-item-btn');
  const panelViews = document.querySelectorAll('.panel-view');

  dashboardMenuItems.forEach(item => {
    item.addEventListener('click', () => {
      dashboardMenuItems.forEach(btn => btn.classList.remove('active'));
      panelViews.forEach(view => view.classList.remove('active'));

      item.classList.add('active');
      const targetPanel = item.dataset.panel;
      const targetEl = document.getElementById(`panel-${targetPanel}`);
      if (targetEl) targetEl.classList.add('active');
    });
  });

  // Certificate Verification Form
  const verifyForm = document.getElementById('verify-form');
  const verifyIdInput = document.getElementById('verify-id-input');
  const verifyResultBox = document.getElementById('verify-result-box');

  if (verifyForm) {
    verifyForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const certId = verifyIdInput.value.trim();
      if (!certId) return;

      verifyResultBox.style.display = 'block';
      verifyResultBox.innerHTML = '<div style="text-align:center;">Checking registry databases...</div>';

      try {
        const res = await fetch(`/api/verify-certificate/${certId}`);
        const data = await res.json();

        if (res.ok && data.verified) {
          verifyResultBox.innerHTML = `
            <div style="background: rgba(16, 185, 129, 0.1); border: 1px solid #10b981; padding: 20px; border-radius: 12px;">
              <h4 style="color:#34d399; margin-bottom:10px;"><i class="fas fa-check-circle"></i> Authenticity Verified</h4>
              <p style="margin-bottom:8px;"><strong>Certificate ID:</strong> ${data.certificateId}</p>
              <p style="margin-bottom:8px;"><strong>Student Name:</strong> ${data.issuedTo}</p>
              <p style="margin-bottom:8px;"><strong>Course Domain:</strong> ${data.courseName}</p>
              <p style="margin-bottom:8px;"><strong>College Affiliation:</strong> ${data.college}</p>
              <p style="margin-bottom:0;"><strong>Date of Issue:</strong> ${new Date(data.issueDate).toLocaleDateString()}</p>
            </div>
          `;
        } else {
          verifyResultBox.innerHTML = `
            <div style="background: rgba(239, 68, 68, 0.1); border: 1px solid #ef4444; padding: 20px; border-radius: 12px; color: #f87171;">
              <h4><i class="fas fa-exclamation-triangle"></i> Verification Failed</h4>
              <p>${data.error || 'No matching registry records found.'}</p>
            </div>
          `;
        }
      } catch (err) {
        verifyResultBox.innerHTML = `
          <div style="background: rgba(239, 68, 68, 0.1); border: 1px solid #ef4444; padding: 20px; border-radius: 12px; color: #f87171;">
            <h4><i class="fas fa-exclamation-triangle"></i> Verification System Offline</h4>
            <p>We are unable to reach the registry nodes at this time.</p>
          </div>
        `;
      }
    });
  }

  // Session & Authentication Handling
  const authShell = document.getElementById('auth-shell');
  const dashboardShell = document.getElementById('dashboard-shell');
  const logoutBtn = document.getElementById('logout-btn');

  // Forms
  const loginForm = document.getElementById('login-form');
  const signupForm = document.getElementById('signup-form');
  const loginStatus = document.getElementById('login-status');
  const signupStatus = document.getElementById('signup-status');

  let currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;

  function initPortalView() {
    if (currentUser) {
      if (authShell) authShell.style.display = 'none';
      if (dashboardShell) dashboardShell.style.display = 'grid';
      
      // Update profile info in sidebar
      const userNameEl = document.getElementById('sidebar-user-name');
      const userRoleEl = document.getElementById('sidebar-user-role');
      const avatarEl = document.getElementById('sidebar-avatar');

      if (userNameEl) userNameEl.textContent = currentUser.fullName;
      if (userRoleEl) userRoleEl.textContent = currentUser.role;
      if (avatarEl) avatarEl.textContent = currentUser.fullName.charAt(0);

      // Hide panels based on role
      document.querySelectorAll('.role-specific').forEach(el => el.style.display = 'none');
      document.querySelectorAll(`.${currentUser.role}-only`).forEach(el => el.style.display = 'block');

      // Click the first active tab in sidebar menu
      const firstActiveBtn = document.querySelector(`.menu-item-btn.${currentUser.role}-only`);
      if (firstActiveBtn) firstActiveBtn.click();

      loadDashboardData();
    } else {
      if (authShell) authShell.style.display = 'block';
      if (dashboardShell) dashboardShell.style.display = 'none';
    }
  }

  // Handle Login Submit
  if (loginForm) {
    loginForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const email = document.getElementById('login-email').value;
      const password = document.getElementById('login-password').value;

      if (loginStatus) {
        loginStatus.style.display = 'block';
        loginStatus.textContent = 'Verifying credentials...';
      }

      try {
        const res = await fetch('/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, password })
        });
        const data = await res.json();

        if (res.ok) {
          currentUser = data.user;
          localStorage.setItem('currentUser', JSON.stringify(currentUser));
          initPortalView();
          
          // Check if there was a pending enrollment request in url
          const urlParams = new URLSearchParams(window.location.search);
          const pendingEnroll = urlParams.get('enroll');
          if (pendingEnroll) {
            triggerCourseEnroll(pendingEnroll);
          }
        } else {
          if (loginStatus) loginStatus.textContent = data.error || 'Authentication failed.';
        }
      } catch (err) {
        if (loginStatus) loginStatus.textContent = 'Server connection error. Please try again.';
      }
    });
  }

  // Handle Signup Submit
  if (signupForm) {
    signupForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const signupData = {
        fullName: document.getElementById('signup-name').value,
        email: document.getElementById('signup-email').value,
        mobile: document.getElementById('signup-mobile').value,
        password: document.getElementById('signup-password').value,
        college: document.getElementById('signup-college').value,
        course: document.getElementById('signup-course').value,
        semester: document.getElementById('signup-semester').value,
        skills: document.getElementById('signup-skills').value
      };

      if (signupStatus) {
        signupStatus.style.display = 'block';
        signupStatus.textContent = 'Creating registry node...';
      }

      try {
        const res = await fetch('/api/auth/signup', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(signupData)
        });
        const data = await res.json();

        if (res.ok) {
          signupStatus.textContent = 'Signup successful! Auto-logging in...';
          currentUser = data.user;
          localStorage.setItem('currentUser', JSON.stringify(currentUser));
          setTimeout(() => {
            initPortalView();
          }, 800);
        } else {
          if (signupStatus) signupStatus.textContent = data.error || 'Signup failed.';
        }
      } catch (err) {
        if (signupStatus) signupStatus.textContent = 'Server connection error.';
      }
    });
  }

  // Handle Logout
  if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
      currentUser = null;
      localStorage.removeItem('currentUser');
      initPortalView();
    });
  }

  // Load Dashboard Summaries via API
  async function loadDashboardData() {
    if (!currentUser) return;

    try {
      const res = await fetch(`/api/portal/dashboard-summary/${currentUser.id}/${currentUser.role}`);
      const data = await res.json();

      if (currentUser.role === 'student') {
        renderStudentDashboard(data);
      } else if (currentUser.role === 'mentor') {
        renderMentorDashboard(data);
      } else if (currentUser.role === 'admin') {
        renderAdminDashboard(data);
      }
    } catch (err) {
      console.warn("Failed to load dashboard metrics.");
    }
  }

  // Student Dashboard Renderer
  function renderStudentDashboard(data) {
    const studentProfile = data.profile;
    
    // Set Student Details
    const studentIdEl = document.getElementById('student-id-display');
    const studentCollegeEl = document.getElementById('student-college-display');
    const studentCourseEl = document.getElementById('student-course-display');
    if (studentIdEl) studentIdEl.textContent = studentProfile.studentId;
    if (studentCollegeEl) studentCollegeEl.textContent = studentProfile.college;
    if (studentCourseEl) studentCourseEl.textContent = studentProfile.courseName;

    // Fill Metrics
    const courseCount = document.getElementById('student-courses-count');
    const internCount = document.getElementById('student-intern-count');
    const certCount = document.getElementById('student-cert-count');
    
    if (courseCount) courseCount.textContent = data.enrollments.length;
    if (internCount) internCount.textContent = data.applications.length;
    if (certCount) certCount.textContent = data.certificates.length;

    // List Enrollments
    const enrollmentsList = document.getElementById('student-enrollments-list');
    if (enrollmentsList) {
      enrollmentsList.innerHTML = '';
      if (data.enrollments.length === 0) {
        enrollmentsList.innerHTML = '<p style="color:var(--text-muted);">Not enrolled in any learning path. Visit Homepage to view domains.</p>';
      } else {
        data.enrollments.forEach(e => {
          const item = document.createElement('div');
          item.className = 'progress-list-item glass-card';
          // Find Course name
          const courseIdName = e.courseId === 'c2' ? 'MERN Stack Development' : 'Artificial Intelligence & Machine Learning';
          item.innerHTML = `
            <div class="item-info">
              <span class="item-title">${courseIdName}</span>
              <span style="font-size:0.8rem; color:var(--text-muted);">Enrolled on: ${new Date(e.enrollmentDate).toLocaleDateString()}</span>
            </div>
            <div class="progress-track-wrapper">
              <div class="progress-bar-bg">
                <div class="progress-bar-fill" style="width: ${e.progress}%"></div>
              </div>
              <div class="progress-text">${e.progress}% Complete</div>
            </div>
          `;
          enrollmentsList.appendChild(item);
        });
      }
    }

    // List Applications
    const applicationsList = document.getElementById('student-applications-list');
    if (applicationsList) {
      applicationsList.innerHTML = '';
      if (data.applications.length === 0) {
        applicationsList.innerHTML = '<p style="color:var(--text-muted);">No internship applications found.</p>';
      } else {
        data.applications.forEach(a => {
          const item = document.createElement('div');
          item.className = 'progress-list-item glass-card';
          const domainName = a.internshipId === 'i1' ? 'Full Stack MERN Developer' : 'AI & ML Engineer';
          item.innerHTML = `
            <div class="item-info">
              <span class="item-title">${domainName}</span>
              <span style="font-size:0.8rem; color:var(--text-muted);">Applied: ${new Date(a.applicationDate).toLocaleDateString()}</span>
            </div>
            <div>
              <span class="status-badge status-${a.status.replace(' ', '')}">${a.status}</span>
            </div>
          `;
          applicationsList.appendChild(item);
        });
      }
    }

    // List Certificates
    const certsList = document.getElementById('student-certs-list');
    if (certsList) {
      certsList.innerHTML = '';
      if (data.certificates.length === 0) {
        certsList.innerHTML = '<p style="color:var(--text-muted);">Certificates are issued once your final project is evaluated and approved.</p>';
      } else {
        data.certificates.forEach(c => {
          const item = document.createElement('div');
          item.className = 'progress-list-item glass-card';
          item.innerHTML = `
            <div class="item-info">
              <span class="item-title" style="color:var(--accent-blue); font-family:monospace;">${c.certificateId}</span>
              <span style="font-size:0.8rem; color:var(--text-muted);">Issued: ${new Date(c.issueDate).toLocaleDateString()}</span>
            </div>
            <div>
              <a href="/verify/${c.certificateId}" class="btn btn-primary" style="padding:6px 12px; font-size:0.8rem;" target="_blank"><i class="fas fa-external-link-alt"></i> Verify</a>
            </div>
          `;
          certsList.appendChild(item);
        });
      }
    }

    // List Projects
    const projectsList = document.getElementById('student-projects-list');
    if (projectsList) {
      projectsList.innerHTML = '';
      if (data.projects.length === 0) {
        projectsList.innerHTML = '<p style="color:var(--text-muted);">No submitted projects found.</p>';
      } else {
        data.projects.forEach(p => {
          const item = document.createElement('div');
          item.className = 'progress-list-item glass-card';
          item.innerHTML = `
            <div class="item-info">
              <span class="item-title">${p.projectName}</span>
              <a href="${p.githubLink}" target="_blank" style="color:var(--accent-blue); font-size:0.8rem; text-decoration:none;"><i class="fab fa-github"></i> View GitHub Link</a>
            </div>
            <div>
              <span class="status-badge status-${p.status}">${p.status}</span>
            </div>
          `;
          projectsList.appendChild(item);
        });
      }
    }

    // Render Notifications Feed
    const feed = document.getElementById('notifications-feed');
    if (feed) {
      feed.innerHTML = '';
      if (data.notifications.length === 0) {
        feed.innerHTML = '<p style="color:var(--text-muted);">No notifications yet.</p>';
      } else {
        data.notifications.forEach(n => {
          const card = document.createElement('div');
          card.className = `notification-card glass-card ${n.isRead ? '' : 'unread'}`;
          card.innerHTML = `
            <div class="notification-icon-wrapper">
              <i class="${n.type === 'success' ? 'fas fa-check-circle' : 'fas fa-info-circle'}"></i>
            </div>
            <div class="notification-details">
              <h5>${n.title}</h5>
              <p>${n.message}</p>
              <div class="notification-time">${new Date(n.createdAt).toLocaleTimeString()}</div>
            </div>
          `;
          feed.appendChild(card);
        });
      }
    }
  }

  // Mentor Dashboard Renderer
  function renderMentorDashboard(data) {
    const listBody = document.getElementById('mentor-pending-list');
    
    // Mentor Stats
    const totalStudentsEl = document.getElementById('mentor-students-active');
    const pendingCountEl = document.getElementById('mentor-pending-count');
    if (totalStudentsEl) totalStudentsEl.textContent = data.activeStudents;
    if (pendingCountEl) pendingCountEl.textContent = data.pendingProjects.length;

    if (listBody) {
      listBody.innerHTML = '';
      if (data.pendingProjects.length === 0) {
        listBody.innerHTML = '<tr><td colspan="4" style="text-align:center; color:var(--text-muted); padding:30px;">All projects evaluated! Great job.</td></tr>';
        return;
      }

      data.pendingProjects.forEach(p => {
        const row = document.createElement('tr');
        row.innerHTML = `
          <td><strong>${p.projectName}</strong><br><span style="font-size:0.75rem; color:var(--text-muted);">${p.description}</span></td>
          <td><a href="${p.githubLink}" target="_blank" style="color:var(--accent-blue); text-decoration:none;"><i class="fab fa-github"></i> Repository</a></td>
          <td><span class="status-badge status-review">${p.status}</span></td>
          <td>
            <div class="action-buttons-group">
              <button class="action-btn action-approve" data-id="${p.id}">Approve</button>
              <button class="action-btn action-reject" data-id="${p.id}">Reject</button>
            </div>
          </td>
        `;
        listBody.appendChild(row);
      });

      // Hook Button Triggers
      listBody.querySelectorAll('.action-approve').forEach(btn => {
        btn.addEventListener('click', () => reviewProject(btn.dataset.id, 'approved'));
      });
      listBody.querySelectorAll('.action-reject').forEach(btn => {
        btn.addEventListener('click', () => reviewProject(btn.dataset.id, 'rejected'));
      });
    }
  }

  async function reviewProject(projectId, status) {
    try {
      const res = await fetch('/api/portal/review-project', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ projectId, status })
      });
      if (res.ok) {
        loadDashboardData();
      }
    } catch (err) {
      console.error('Project evaluation submission failed.', err);
    }
  }

  // Admin Dashboard Renderer
  function renderAdminDashboard(data) {
    // Admin Stats
    const totalUsersEl = document.getElementById('admin-total-users');
    const totalEnrollmentsEl = document.getElementById('admin-total-enrollments');
    const totalApplicationsEl = document.getElementById('admin-total-applications');
    const totalPlacementsEl = document.getElementById('admin-total-placements');

    if (totalUsersEl) totalUsersEl.textContent = data.stats.totalStudents;
    if (totalEnrollmentsEl) totalEnrollmentsEl.textContent = data.stats.totalEnrollments;
    if (totalApplicationsEl) totalApplicationsEl.textContent = data.stats.totalApplications;
    if (totalPlacementsEl) totalPlacementsEl.textContent = data.stats.totalPlacements;

    // Render Contact Messages
    const msgList = document.getElementById('admin-messages-list');
    if (msgList) {
      msgList.innerHTML = '';
      if (data.contactMessages.length === 0) {
        msgList.innerHTML = '<p style="color:var(--text-muted);">No inquiries submitted yet.</p>';
      } else {
        data.contactMessages.forEach(m => {
          const card = document.createElement('div');
          card.className = 'progress-list-item glass-card';
          card.innerHTML = `
            <div class="item-info">
              <span class="item-title">${m.name} (${m.phone})</span>
              <span style="font-size:0.8rem; color:var(--accent-blue);">${m.email}</span>
              <p style="font-size:0.85rem; margin-top:5px; color:var(--text-color);">${m.message}</p>
            </div>
            <div style="font-size:0.75rem; color:var(--text-muted);">${new Date(m.sentAt).toLocaleTimeString()}</div>
          `;
          msgList.appendChild(card);
        });
      }
    }

    // Render System Users
    const usersContainer = document.getElementById('admin-users-list');
    if (usersContainer) {
      usersContainer.innerHTML = '';
      data.usersList.forEach(u => {
        const item = document.createElement('div');
        item.className = 'progress-list-item glass-card';
        item.innerHTML = `
          <div class="item-info">
            <span class="item-title">${u.name}</span>
            <span style="font-size:0.8rem; color:var(--text-muted);">${u.email}</span>
          </div>
          <div>
            <span class="user-role-badge">${u.role}</span>
          </div>
        `;
        usersContainer.appendChild(item);
      });
    }
  }

  // Trigger Automatic Course Enrollment
  async function triggerCourseEnroll(courseId) {
    if (!currentUser || currentUser.role !== 'student') return;

    try {
      // Find Student ID
      const res = await fetch(`/api/portal/dashboard-summary/${currentUser.id}/student`);
      const data = await res.json();
      const studentId = data.profile.studentId;

      const enrollRes = await fetch('/api/portal/enroll', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ studentId, courseId })
      });
      const enrollData = await enrollRes.json();
      alert(enrollData.message || enrollData.error);
      loadDashboardData();
    } catch (err) {
      console.warn("Failed to complete automatic enrollment trigger.");
    }
  }

  // Student Dashboard Application forms
  const projectSubmitForm = document.getElementById('project-submit-form');
  if (projectSubmitForm) {
    projectSubmitForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      
      const projectName = document.getElementById('project-name').value;
      const githubLink = document.getElementById('project-github').value;
      const description = document.getElementById('project-desc').value;

      try {
        const profileRes = await fetch(`/api/portal/dashboard-summary/${currentUser.id}/student`);
        const profileData = await profileRes.json();
        const studentId = profileData.profile.studentId;

        const res = await fetch('/api/portal/submit-project', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ studentId, projectName, githubLink, description })
        });
        const data = await res.json();
        alert(data.message || data.error);
        
        if (res.ok) {
          projectSubmitForm.reset();
          loadDashboardData();
        }
      } catch (err) {
        alert("Failed to submit project.");
      }
    });
  }

  const applyInternshipBtn = document.getElementById('apply-intern-btn');
  if (applyInternshipBtn) {
    applyInternshipBtn.addEventListener('click', async () => {
      const selection = document.getElementById('internship-selection');
      if (!selection) return;
      const internshipId = selection.value;

      try {
        const profileRes = await fetch(`/api/portal/dashboard-summary/${currentUser.id}/student`);
        const profileData = await profileRes.json();
        const studentId = profileData.profile.studentId;

        const res = await fetch('/api/portal/apply-internship', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ studentId, internshipId })
        });
        const data = await res.json();
        alert(data.message || data.error);
        
        if (res.ok) {
          loadDashboardData();
        }
      } catch (err) {
        alert("Failed to submit internship application.");
      }
    });
  }

  initPortalView();
});
