import React from 'react';

const AcademicTranscript = () => {
  return (
    <div className="bg-gray-100 min-h-screen p-6">
      <div className="max-w-6xl mx-auto bg-white shadow-md rounded-lg p-8">
        <h2 className="text-2xl font-semibold text-[#7338ad] mb-4">Student Results</h2>

        <div className="mb-6 text-sm text-gray-800">
          <p><strong>Student No:</strong> CS/2020/073</p>
          <p><strong>Student Name:</strong> SHASHIKALA H.W.T.</p>
          <p><strong>Degree:</strong> Bachelor of Science Honours in Computer Science</p>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full border text-sm text-left">
            <thead className="bg-gray-200">
              <tr>
                <th className="px-4 py-2 border">Course</th>
                <th className="px-4 py-2 border">1st Attempt</th>
                <th className="px-4 py-2 border">2nd Attempt</th>
                <th className="px-4 py-2 border">3rd Attempt</th>
                <th className="px-4 py-2 border">4th Attempt</th>
                <th className="px-4 py-2 border">GPV</th>
                <th className="px-4 py-2 border">Credits</th>
                <th className="px-4 py-2 border">Value For GPA</th>
              </tr>
            </thead>
            <tbody>
              {/* Sample row */}
              <tr>
                <td className="px-4 py-2 border">CSCI11014 - MATHEMATICS FOR COMPUTER SCIENCE I</td>
                <td className="px-4 py-2 border">B+</td>
                <td className="px-4 py-2 border"></td>
                <td className="px-4 py-2 border"></td>
                <td className="px-4 py-2 border"></td>
                <td className="px-4 py-2 border">3.30</td>
                <td className="px-4 py-2 border">4</td>
                <td className="px-4 py-2 border">13.20</td>
              </tr>
              {/* Repeat rows for other courses... */}
            </tbody>
          </table>
        </div>

        <div className="mt-6 space-y-2 text-gray-700 text-sm">
          <p><strong>Semester Total Credits:</strong> 15</p>
          <p><strong>Semester Total GPV:</strong> 49.20</p>
          <p><strong>Semester GPA:</strong> 3.28</p>
        </div>

        <div className="mt-6 space-y-2 text-gray-700 text-sm">
          <p><strong>Total Credits:</strong> 77</p>
          <p><strong>Total GPV:</strong> 265.60</p>
          <p><strong>Final GPA:</strong> 3.45</p>
        </div>

        <div className="mt-6">
          <h3 className="text-lg font-semibold text-[#7338ad] mb-2">Academic Progression</h3>
          <p><strong>Number of E Grades:</strong> N/A</p>
          <p><strong>Number of D Grades:</strong> N/A</p>
          <p><strong>Number of D+ Grades:</strong> 1</p>
          <p><strong>Number of C- Grades:</strong> N/A</p>
        </div>

        <div className="mt-6 text-xs text-gray-600">
          *Please note that this is not an official result sheet. The hard copy signed by the relevant examiner is the final valid document.
        </div>

        <div className="mt-4 text-center text-xs text-gray-500">
          ©2025 Student Progress Management System. 
        </div>
      </div>
    </div>
  );
};

export default AcademicTranscript;
