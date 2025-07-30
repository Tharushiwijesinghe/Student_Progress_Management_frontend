import React, { useState } from 'react';

const AddMarks = () => {
  const [formData, setFormData] = useState({
    academicYear: '',
    degree: '',
    pathway: '',
    yearSemester: '', // NEW field
    sid: '',
    name: '',
    attempt1: '',
    attempt2: '',
    attempt3: '',
    attempt4: '',
    finalMarks: '',
    status: '',
  });

  const [submittedData, setSubmittedData] = useState([]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmittedData([...submittedData, formData]);
    setFormData({
      academicYear: '',
      degree: '',
      pathway: '',
      yearSemester: '', // reset new field
      sid: '',
      name: '',
      attempt1: '',
      attempt2: '',
      attempt3: '',
      attempt4: '',
      finalMarks: '',
      status: '',
    });
  };

  return (
    <div className="max-w-6xl mx-auto p-6 bg-white shadow rounded-lg">
      <h2 className="text-2xl font-bold mb-6 text-blue-600">Add Student Marks</h2>

      {/* Form */}
      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">

        {/* Academic Year */}
        <div>
          <label className="block mb-1 font-medium">Academic Year</label>
          <select
            name="academicYear"
            value={formData.academicYear}
            onChange={handleChange}
            required
            className="w-full border px-3 py-2 rounded"
          >
            <option value="">Select Year</option>
            <option value="2023/2024">2023/2024</option>
            <option value="2024/2025">2024/2025</option>
          </select>
        </div>

        {/* Degree Name */}
        <div>
          <label className="block mb-1 font-medium">Degree Name</label>
          <select
            name="degree"
            value={formData.degree}
            onChange={handleChange}
            required
            className="w-full border px-3 py-2 rounded"
          >
            <option value="">Select Degree</option>
            <option value="BSc (Hons) in Computing">BSc (Hons) in Computing</option>
            <option value="BSc in Information Systems">BSc in Information Systems</option>
          </select>
        </div>

        {/* Pathway */}
        <div>
          <label className="block mb-1 font-medium">Pathway</label>
          <select
            name="pathway"
            value={formData.pathway}
            onChange={handleChange}
            required
            className="w-full border px-3 py-2 rounded"
          >
            <option value="">Select Pathway</option>
            <option value="Artificial Intelligence">Artificial Intelligence</option>
            <option value="Business Analytics">Business Analytics</option>
          </select>
        </div>

        {/* Year & Semester */}
        <div>
          <label className="block mb-1 font-medium">Year & Semester</label>
          <select
            name="yearSemester"
            value={formData.yearSemester}
            onChange={handleChange}
            required
            className="w-full border px-3 py-2 rounded"
          >
            <option value="">Select Year & Semester</option>
            <option value="1st Yr 1st Sem">1st Yr 1st Sem</option>
            <option value="1st Yr 2nd Sem">1st Yr 2nd Sem</option>
            <option value="2nd Yr 1st Sem">2nd Yr 1st Sem</option>
            <option value="2nd Yr 2nd Sem">2nd Yr 2nd Sem</option>
            <option value="3rd Yr 1st Sem">3rd Yr 1st Sem</option>
            <option value="3rd Yr 2nd Sem">3rd Yr 2nd Sem</option>
          </select>
        </div>

        {/* SID */}
        <div>
          <label className="block mb-1 font-medium">Student ID (SID)</label>
          <input
            type="text"
            name="sid"
            value={formData.sid}
            onChange={handleChange}
            required
            className="w-full border px-3 py-2 rounded"
            placeholder="e.g., CS2025001"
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

        {/* Attempts */}
        <div>
          <label className="block mb-1 font-medium">1st Attempt</label>
          <input
            type="text"
            name="attempt1"
            value={formData.attempt1}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded"
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">2nd Attempt</label>
          <input
            type="text"
            name="attempt2"
            value={formData.attempt2}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded"
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">3rd Attempt</label>
          <input
            type="text"
            name="attempt3"
            value={formData.attempt3}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded"
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">4th Attempt</label>
          <input
            type="text"
            name="attempt4"
            value={formData.attempt4}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded"
          />
        </div>

        {/* Final Marks */}
        <div>
          <label className="block mb-1 font-medium">Final Marks</label>
          <input
            type="text"
            name="finalMarks"
            value={formData.finalMarks}
            onChange={handleChange}
            required
            className="w-full border px-3 py-2 rounded"
          />
        </div>

        {/* Status */}
        <div>
          <label className="block mb-1 font-medium">Pass / Fail</label>
          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            required
            className="w-full border px-3 py-2 rounded"
          >
            <option value="">Select</option>
            <option value="Pass">Pass</option>
            <option value="Fail">Fail</option>
          </select>
        </div>

        {/* Submit */}
        <div className="md:col-span-2">
          <button
            type="submit"
            className="bg-blue-600 text-white px-6 py-2 mt-2 rounded hover:bg-blue-700"
          >
            Submit Marks
          </button>
        </div>
      </form>

      {/* Table Display */}
      {submittedData.length > 0 && (
        <div className="mt-10">
          <h3 className="text-xl font-semibold mb-4">Submitted Marks</h3>
          <div className="overflow-x-auto">
            <table className="min-w-full border border-gray-300">
              <thead className="bg-gray-100">
                <tr>
                  <th className="px-3 py-2 border">Year</th>
                  <th className="px-3 py-2 border">Degree</th>
                  <th className="px-3 py-2 border">Pathway</th>
                  <th className="px-3 py-2 border">Year & Semester</th>
                  <th className="px-3 py-2 border">SID</th>
                  <th className="px-3 py-2 border">Name</th>
                  <th className="px-3 py-2 border">1st</th>
                  <th className="px-3 py-2 border">2nd</th>
                  <th className="px-3 py-2 border">3rd</th>
                  <th className="px-3 py-2 border">4th</th>
                  <th className="px-3 py-2 border">Final</th>
                  <th className="px-3 py-2 border">Status</th>
                </tr>
              </thead>
              <tbody>
                {submittedData.map((item, index) => (
                  <tr key={index} className="text-center">
                    <td className="border px-2 py-1">{item.academicYear}</td>
                    <td className="border px-2 py-1">{item.degree}</td>
                    <td className="border px-2 py-1">{item.pathway}</td>
                    <td className="border px-2 py-1">{item.yearSemester}</td>
                    <td className="border px-2 py-1">{item.sid}</td>
                    <td className="border px-2 py-1">{item.name}</td>
                    <td className="border px-2 py-1">{item.attempt1}</td>
                    <td className="border px-2 py-1">{item.attempt2}</td>
                    <td className="border px-2 py-1">{item.attempt3}</td>
                    <td className="border px-2 py-1">{item.attempt4}</td>
                    <td className="border px-2 py-1">{item.finalMarks}</td>
                    <td className="border px-2 py-1">{item.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default AddMarks;
