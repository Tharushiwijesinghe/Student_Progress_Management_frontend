import React from 'react';

const StdLecView = () => {
  return (
    <div>
      <h1 className="text-2xl font-semibold mb-4 text-[#a78bfa]">Dashboard</h1>
      <iframe
        title="Power BI Dashboard"
        width="100%"
        height="600"
        src="https://app.powerbi.com/view?r=YOUR_REPORT_ID_HERE"
        allowFullScreen
      ></iframe>
    </div>
  );
};

export default StdLecView;
