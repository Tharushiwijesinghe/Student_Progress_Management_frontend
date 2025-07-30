import React from 'react';

const Sidebar = () => {
  const user = "Tharushi"; // Replace with actual user state/context

  const handleLogout = () => {
    console.log("Logging out...");
    // Clear auth token, redirect, etc.
  };

  return (
    <aside className="w-64 bg-white border-r p-4 flex flex-col justify-between shadow-sm">
      <div>
        <h2 className="text-xl font-semibold mb-4 text-[#a78bfa]">Menu</h2>
        <ul className="space-y-3">
          <li><a href="/std-lec-view" className="text-gray-700 hover:text-[#a78bfa]">Dashboard</a></li>
          <li><a href="/exam-results" className="text-gray-700 hover:text-[#a78bfa]">Exam Result</a></li>
          <li><a href="/academic-transcript" className="text-gray-700 hover:text-[#a78bfa]">Academic Transcript</a></li>
          <li><a href="/contact" className="text-gray-700 hover:text-[#a78bfa]">Request Recorrection</a></li>
          <li><a href="/stdinfo" className="text-gray-700 hover:text-[#a78bfa]">Student Information</a></li>
          <li><a href="/addmarks" className="text-gray-700 hover:text-[#a78bfa]">Add Marks</a></li>
        </ul>
      </div>

      <div className="pt-4 border-t">
        <p className="text-sm text-gray-600">Logged in as:</p>
        <p className="font-medium text-gray-800">{user}</p>
        <button onClick={handleLogout} className="mt-2 text-sm text-red-600 hover:underline">
          Logout
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
