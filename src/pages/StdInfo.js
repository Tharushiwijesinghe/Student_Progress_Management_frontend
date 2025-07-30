import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const StdInfo = () => {
  const [formData, setFormData] = useState({
    academicYear: '',
    department: '',
    degree: '',
    pathway: '',
    studentId: '',
    name: '',
    attempt: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
    alert('Student Information Submitted!');
    // You can send the formData to the backend here
    setFormData({
      academicYear: '',
      department: '',
      degree: '',
      pathway: '',
      studentId: '',
      name: '',
      attempt: '',
    });
  };

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white shadow rounded-lg">
      <h2 className="text-2xl font-bold mb-6 text-purple-600">Information of Students</h2>
      
      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Academic Year */}
        <div>
          <label className="block mb-1 font-medium">Academic Year</label>
          <select name="academicYear" value={formData.academicYear} onChange={handleChange} required className="w-full border px-3 py-2 rounded">
            <option value="">Select Year</option>
            <option value="2023/2024">2023/2024</option>
            <option value="2024/2025">2024/2025</option>
          </select>
        </div>

        {/* Department */}
        <div>
          <label className="block mb-1 font-medium">Department</label>
          <select name="department" value={formData.department} onChange={handleChange} required className="w-full border px-3 py-2 rounded">
            <option value="">Select Department</option>
            <option value="Computer Science">Computer Science</option>
            <option value="Information Systems">Information Systems</option>
          </select>
        </div>

        {/* Degree Name */}
        <div>
          <label className="block mb-1 font-medium">Degree Name</label>
          <select name="degree" value={formData.degree} onChange={handleChange} required className="w-full border px-3 py-2 rounded">
            <option value="">Select Degree</option>
            <option value="BSc (Hons) in Computing">BSc (Hons) in Computing</option>
            <option value="BSc in Information Systems">BSc in Information Systems</option>
          </select>
        </div>

        {/* Pathway */}
        <div>
          <label className="block mb-1 font-medium">Pathway (Selection)</label>
          <select name="pathway" value={formData.pathway} onChange={handleChange} required className="w-full border px-3 py-2 rounded">
            <option value="">Select Pathway</option>
            <option value="Artificial Intelligence">Artificial Intelligence</option>
            <option value="Business Analytics">Business Analytics</option>
          </select>
        </div>

        {/* Student ID */}
        <div>
          <label className="block mb-1 font-medium">Student ID</label>
          <input
            type="text"
            name="studentId"
            value={formData.studentId}
            onChange={handleChange}
            required
            className="w-full border px-3 py-2 rounded"
            placeholder="e.g., CS202501"
          />
        </div>

        {/* Name */}
        <div>
          <label className="block mb-1 font-medium">Student Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full border px-3 py-2 rounded"
            placeholder="e.g., Tharushi Wijesinghe"
          />
        </div>

        {/* Attempt */}
        <div className="md:col-span-2">
          <label className="block mb-1 font-medium">Attempt</label>
          <input
            type="text"
            name="attempt"
            value={formData.attempt}
            onChange={handleChange}
            required
            className="w-full border px-3 py-2 rounded"
            placeholder="e.g., First"
          />
        </div>

        {/* Submit Button */}
        <div className="md:col-span-2">
          <button type="submit" className="bg-purple-600 text-white px-6 py-2 rounded hover:bg-purple-700">
            Submit
          </button>
          <Link to={"/viewinfo"} className="ml-4">
          <button type="submit" className="bg-purple-600 text-white px-6 py-2 rounded hover:bg-purple-700">
            View
          </button>
          </Link>
        </div>
      </form>
    </div>
  );
};

export default StdInfo;
