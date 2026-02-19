import React, { useState } from 'react';
import './App.css';

function App() {
  // 1. The Robot's Memory (State) just got bigger!
  const [resumeData, setResumeData] = useState({
    fullName: '',
    email: '',
    jobTitle: '',
    summary: '',     // Added this!
    experience: ''   // Added this!
  });

  // 2. The memory updater stays exactly the same
  const handleChange = (event) => {
    setResumeData({ 
      ...resumeData, 
      [event.target.name]: event.target.value 
    });
  };

  return (
    <div className="app-container">
      
      {/* LEFT SIDE: The Form */}
      <div className="form-section">
        <h2>📝 Resume Details</h2>
        
        <div className="input-group">
          <label>Full Name:</label>
          <input type="text" name="fullName" onChange={handleChange} placeholder="e.g. Clark Kent" />
        </div>

        <div className="input-group">
          <label>Email Address:</label>
          <input type="email" name="email" onChange={handleChange} placeholder="clark@dailyplanet.com" />
        </div>

        <div className="input-group">
          <label>Target Job Title:</label>
          <input type="text" name="jobTitle" onChange={handleChange} placeholder="e.g. Lead Journalist" />
        </div>

        {/* NEW: The Big Text Boxes! */}
        <div className="input-group">
          <label>Professional Summary:</label>
          <textarea name="summary" onChange={handleChange} rows="4" placeholder="Tell us about yourself..."></textarea>
        </div>

        <div className="input-group">
          <label>Work Experience:</label>
          <textarea name="experience" onChange={handleChange} rows="6" placeholder="Where have you worked?"></textarea>
        </div>

      </div>

      {/* RIGHT SIDE: The Live Preview */}
      <div className="preview-section">
        <h2>📄 Live Preview</h2>
        
        <div className="resume-paper">
          {/* Header section */}
          <div className="resume-header">
            <h1>{resumeData.fullName || 'Your Name Here'}</h1>
            <h3>{resumeData.jobTitle || 'Your Target Job'}</h3>
            <p>{resumeData.email || 'Your Email Address'}</p>
          </div>

          <hr/> {/* A nice line to separate the header */}

          {/* New Summary Section */}
          <div className="resume-body-section">
            <h4>Summary</h4>
            <p>{resumeData.summary || 'Your professional summary will appear here.'}</p>
          </div>

          {/* New Experience Section */}
          <div className="resume-body-section">
            <h4>Experience</h4>
            {/* The 'white-space' trick keeps your paragraph breaks! */}
            <p style={{ whiteSpace: 'pre-wrap' }}>
              {resumeData.experience || 'Your work experience will appear here.'}
            </p>
          </div>

        </div>
      </div>

    </div>
  );
}

export default App;