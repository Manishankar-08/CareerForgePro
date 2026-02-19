import React, { useState } from 'react';
import './App.css';

function App() {
  // 1. Setting up the Robot's Memory (State)
  // It starts totally blank!
  const [resumeData, setResumeData] = useState({
    fullName: '',
    email: '',
    jobTitle: ''
  });

  // 2. The function that updates the memory every time you press a key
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
      </div>

      {/* RIGHT SIDE: The Live Preview */}
      <div className="preview-section">
        <h2>📄 Live Preview</h2>
        
        {/* This looks like a piece of paper! */}
        <div className="resume-paper">
          {/* We tell React to print whatever is in its memory here */}
          <h1>{resumeData.fullName || 'Your Name Here'}</h1>
          <h3>{resumeData.jobTitle || 'Your Target Job'}</h3>
          <p>{resumeData.email || 'Your Email Address'}</p>
        </div>

      </div>

    </div>
  );
}

export default App;