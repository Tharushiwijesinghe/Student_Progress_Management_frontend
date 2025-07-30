import React from 'react';

const ExamResults = () => {
  const student = {
    number: 'CS/2020/073',
    name: 'SHASHIKALA H.W.T.',
    degree: 'Bachelor of Science Honours in Computer Science Degree',
  };

  const results = [
    {
      level: 'Level 1',
      semester: 'Semester 1',
      courses: [
        { year: '2020/2021', code: 'CSCI11014', name: 'MATHEMATICS FOR COMPUTER SCIENCE I', grade: 'B+', status: '', comments: '' },
        { year: '2020/2021', code: 'CSCI11023', name: 'FUNDAMENTALS OF STATISTICS', grade: 'A', status: '', comments: '' },
        { year: '2020/2021', code: 'CSCI11032', name: 'STRUCTURED PROGRAMMING - I', grade: 'C', status: '', comments: '' },
        { year: '2020/2021', code: 'CSCI11042', name: 'FUNDAMENTALS OF DIGITAL ELECTRONICS', grade: 'B', status: '', comments: '' },
        { year: '2020/2021', code: 'CSCI11052', name: 'WEB FUNDAMENTALS', grade: 'A-', status: '', comments: '' },
        { year: '2020/2021', code: 'CSCI11062', name: 'INTRO TO DATABASE MANAGEMENT SYSTEMS', grade: 'B+', status: '', comments: 'Inc-(CA-TH) CA: E | TH: E' },
        { year: '2020/2021', code: 'CSCI11072', name: 'FOUNDATIONS IN COMPUTER SCIENCE', grade: 'Inc', status: '', comments: '' },
        { year: '2021/2022', code: 'CSCI11072', name: 'FOUNDATIONS IN COMPUTER SCIENCE', grade: 'Inc', status: 'REPEAT', comments: 'Inc-(CA) CA: E' },
      ],
    },
    {
      level: 'Level 1',
      semester: 'Semester 2',
      courses: [
        { year: '2020/2021', code: 'CSCI12013', name: 'MATHEMATICS FOR COMPUTER SCIENCE - II', grade: 'B+', status: '', comments: '' },
        { year: '2020/2021', code: 'CSCI12022', name: 'PROBABILITY DISTRIBUTION AND APPLICATIONS', grade: 'B-', status: '', comments: '' },
        { year: '2020/2021', code: 'CSCI12033', name: 'COMPUTER ARCHITECTURE & DESIGN', grade: 'B+', status: '', comments: '' },
        { year: '2020/2021', code: 'CSCI12042', name: 'STRUCTURED PROGRAMMING - II', grade: 'B', status: '', comments: '' },
        { year: '2020/2021', code: 'CSCI12052', name: 'FUNDAMENTALS OF OPERATING SYSTEMS', grade: 'B', status: '', comments: '' },
        { year: '2020/2021', code: 'CSCI12063', name: 'WEB PROGRAMMING', grade: 'A-', status: '', comments: '' },
        { year: '2020/2021', code: 'DELT13302', name: 'ENGLISH FOR COMPUTING AND TECHNOLOGY', grade: 'A', status: '', comments: '' },
      ],
    },
  ];

  return (
    <div className="max-w-6xl mx-auto p-6 bg-gray-50 min-h-screen">
      <div className="bg-white p-6 rounded shadow border">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold text-[#a78bfa]">Student Results</h2>
          <button
            onClick={() => window.print()}
            className="px-4 py-2 bg-[#a78bfa] text-white rounded hover:bg-[#6f3fd4]"
          >
            Print
          </button>
        </div>

        <div className="text-gray-700 mb-6">
          <p><strong>Student No:</strong> {student.number} | <strong>Student Name:</strong> {student.name} | <strong>Degree:</strong> {student.degree}</p>
        </div>

        {results.map((semester, index) => (
          <div key={index} className="mb-6">
            <h3 className="font-semibold text-lg mb-2 text-[#7338ad]">{semester.level} | {semester.semester}</h3>
            <div className="overflow-x-auto">
              <table className="w-full border border-gray-300 text-sm">
                <thead className="bg-[#a78bfa] text-white">
                  <tr>
                    <th className="border p-2">Academic Year</th>
                    <th className="border p-2">Course</th>
                    <th className="border p-2">Grade</th>
                    <th className="border p-2">Exam Status</th>
                    <th className="border p-2">Comments</th>
                  </tr>
                </thead>
                <tbody>
                  {semester.courses.map((course, idx) => (
                    <tr key={idx} className="bg-white hover:bg-gray-100">
                      <td className="border p-2">{course.year}</td>
                      <td className="border p-2">{course.code} - {course.name}</td>
                      <td className="border p-2">{course.grade}</td>
                      <td className="border p-2">{course.status}</td>
                      <td className="border p-2">{course.comments}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ExamResults;
