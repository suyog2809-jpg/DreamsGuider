const express = require('express');
const router = express.Router();
const path = require('path');
const mockDb = require('./mockDb');

// Serve Landing Page
router.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/index.html'));
});

// Serve Dashboard Portal
router.get('/portal', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/portal.html'));
});

// Verify Route - page overlay verification display
router.get('/verify/:certId', (req, res) => {
  const { certId } = req.params;
  const cert = mockDb.certificates.find(c => c.certificateId.toLowerCase() === certId.trim().toLowerCase());
  
  if (!cert) {
    return res.status(404).send(`
      <html>
        <head>
          <title>Verification Failed | DreamsGuider</title>
          <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;800&display=swap" rel="stylesheet">
          <style>
            body { font-family: 'Outfit', sans-serif; background: #080710; color: #fff; display: flex; align-items: center; justify-content: center; height: 100vh; margin: 0; text-align: center; }
            .card { background: rgba(255, 255, 255, 0.05); border: 1px solid rgba(255, 255, 255, 0.1); padding: 40px; border-radius: 20px; box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.37); backdrop-filter: blur(10px); max-width: 400px; }
            h1 { color: #ff4a4a; margin-bottom: 10px; }
            a { color: #3b82f6; text-decoration: none; display: inline-block; margin-top: 20px; font-weight: 600; }
          </style>
        </head>
        <body>
          <div class="card">
            <h1>Invalid Certificate ID</h1>
            <p>We could not locate a signed certificate matching ID: <strong>${certId}</strong> in our verification registry.</p>
            <a href="/">← Go back to DreamsGuider</a>
          </div>
        </body>
      </html>
    `);
  }

  const studentObj = mockDb.students.find(s => s.id === cert.studentId);
  const userObj = mockDb.users.find(u => u.id === studentObj.userId);
  const courseObj = mockDb.courses.find(c => c.id === cert.courseId);

  res.send(`
    <html>
      <head>
        <title>Certificate Verified | DreamsGuider</title>
        <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;800&display=swap" rel="stylesheet">
        <style>
          body { font-family: 'Outfit', sans-serif; background: #080710; color: #fff; display: flex; align-items: center; justify-content: center; height: 100vh; margin: 0; }
          .card { background: rgba(255, 255, 255, 0.05); border: 1px solid rgba(255, 255, 255, 0.1); padding: 40px; border-radius: 20px; box-shadow: 0 8px 32px 0 rgba(0,0,0,0.37); backdrop-filter: blur(10px); max-width: 500px; text-align: center; position: relative; overflow: hidden; }
          .card::before { content: ''; position: absolute; top: -50%; left: -50%; width: 200%; height: 200%; background: radial-gradient(circle, rgba(139, 92, 246, 0.15) 0%, transparent 60%); z-index: -1; }
          h1 { color: #00f2fe; margin-bottom: 20px; font-weight: 800; font-size: 2.2rem; }
          .badge { display: inline-block; padding: 8px 16px; background: rgba(16, 185, 129, 0.2); border: 1px solid rgb(16, 185, 129); color: #34d399; border-radius: 50px; font-weight: 600; margin-bottom: 20px; font-size: 0.9rem; letter-spacing: 1px; }
          .info-row { display: flex; justify-content: space-between; border-bottom: 1px solid rgba(255, 255, 255, 0.08); padding: 12px 0; font-size: 1.05rem; }
          .info-label { color: #9ca3af; }
          .info-val { font-weight: 600; color: #f3f4f6; }
          a { color: #3b82f6; text-decoration: none; display: inline-block; margin-top: 30px; font-weight: 600; transition: color 0.3s; }
          a:hover { color: #60a5fa; }
        </style>
      </head>
      <body>
        <div class="card">
          <div class="badge">SECURELY VERIFIED</div>
          <h1>DreamsGuider Registry</h1>
          <p style="color: #9ca3af; margin-bottom: 30px;">This certificate hash is authentic and registered in the DreamsGuider educational systems database.</p>
          
          <div class="info-row">
            <span class="info-label">Certificate ID:</span>
            <span class="info-val" style="font-family: monospace; color: #00f2fe;">${cert.certificateId}</span>
          </div>
          <div class="info-row">
            <span class="info-label">Recipient Name:</span>
            <span class="info-val">${userObj.fullName}</span>
          </div>
          <div class="info-row">
            <span class="info-label">Course:</span>
            <span class="info-val">${courseObj.courseName}</span>
          </div>
          <div class="info-row">
            <span class="info-label">College Affiliation:</span>
            <span class="info-val">${studentObj.college}</span>
          </div>
          <div class="info-row">
            <span class="info-label">Issue Date:</span>
            <span class="info-val">${new Date(cert.issueDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
          </div>

          <a href="/">← Go back to DreamsGuider</a>
        </div>
      </body>
    </html>
  `);
});

module.exports = router;
