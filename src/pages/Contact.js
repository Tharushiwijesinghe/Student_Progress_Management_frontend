import React, { useState } from 'react';

const RequestRecorrection = () => {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    jobRole: '',
    reason: '',
  });

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value});
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submit logic here (e.g., send to backend)
    alert('Request sent!');
    // Reset form if needed
    setFormData({ username: '', email: '', jobRole: '', reason: '' });
  };

  return (
    <div style={{ padding: '2rem', backgroundColor: '#f9f9f9', minHeight: '100vh' }}>
      <h1 style={{ textAlign: 'center', marginBottom: '1rem' }}>Contact Us</h1>
      <div style={{ maxWidth: '500px', margin: '2rem auto', padding: '1rem', border: '1px solid #ccc', borderRadius: '8px' }}>
        <form onSubmit={handleSubmit}>
          <label>
            Username:<br />
            <input
              type="text"
              name="username"
              value={formData.username}
              onChange={handleChange}
              required
              style={{ width: '100%', padding: '8px', margin: '6px 0', border: '1px solid #ccc', borderRadius: '4px' }}
            />
          </label>

          <label>
            Email:<br />
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              style={{ width: '100%', padding: '8px', margin: '6px 0', border: '1px solid #ccc', borderRadius: '4px' }}
            />
          </label>

          <label>
            Job Role:<br />
            <input
              type="text"
              name="jobRole"
              value={formData.jobRole}
              onChange={handleChange}
              style={{ width: '100%', padding: '8px', margin: '6px 0', border: '1px solid #ccc', borderRadius: '4px' }}
            />
          </label>

          <label>
            Reason:<br />
            <textarea
              name="reason"
              value={formData.reason}
              onChange={handleChange}
              required
              rows={4}
              style={{ width: '100%', padding: '8px', margin: '6px 0', border: '1px solid #ccc', borderRadius: '4px' }}
            />
          </label>

          <button
            type="submit"
            style={{ backgroundColor: '#0f0529', color: 'white', padding: '10px 20px', border: 'none', borderRadius: '4px', cursor: 'pointer', marginTop: '1rem', width: '100%' }}
          >
            Send
          </button>
        </form>
      </div>
    </div>
  );
};

export default RequestRecorrection;
