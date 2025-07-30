import React from 'react';

const ViewInfo = () => {
  // Sample data — you can fetch this from your backend/API later
  const students = [
    {
      academicYear: '2024/2025',
      department: 'Computer Science',
      degree: 'BSc (Hons) in Computing',
      pathway: 'Artificial Intelligence',
      studentId: 'CS2025001',
      name: 'Tharushi Wijesinghe',
      attempt: 'First',
    },
    {
      academicYear: '2024/2025',
      department: 'Information Systems',
      degree: 'BSc in Information Systems',
      pathway: 'Business Analytics',
      studentId: 'IS2025002',
      name: 'Kasun Perera',
      attempt: 'Second',
    },
  ];

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6 text-purple-600">Information of Students</h1>
      
      <div className="overflow-x-auto">
        <table className="min-w-full border border-gray-300 text-sm text-left">
          <thead className="bg-gray-100">
            <tr>
              <th className="border px-4 py-2">Academic Year</th>
              <th className="border px-4 py-2">Department</th>
              <th className="border px-4 py-2">Degree Name</th>
              <th className="border px-4 py-2">Pathway</th>
              <th className="border px-4 py-2">Student ID</th>
              <th className="border px-4 py-2">Name</th>
              <th className="border px-4 py-2">Attempt</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student, index) => (
              <tr key={index} className="hover:bg-gray-50">
                <td className="border px-4 py-2">{student.academicYear}</td>
                <td className="border px-4 py-2">{student.department}</td>
                <td className="border px-4 py-2">{student.degree}</td>
                <td className="border px-4 py-2">{student.pathway}</td>
                <td className="border px-4 py-2">{student.studentId}</td>
                <td className="border px-4 py-2">{student.name}</td>
                <td className="border px-4 py-2">{student.attempt}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ViewInfo;
