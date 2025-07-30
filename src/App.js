import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './component/Navbar';
import Footer from './component/Footer';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register'; 
import StdLecView from './pages/StdLecView'; 
import ExmResults from './pages/ExmResults';
import AcademicTranscript from './pages/AcademicTranscript';
import Contact from './pages/Contact';
import StdInfo from './pages/StdInfo';
import AddMarks from './pages/AddMarks'; // Importing the AddMarks component
import ViewInfo from './pages/ViewInfo'; // Assuming this is the correct import for the ViewInfo component
import Layout from './component/Layout';
import './App.css';

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/contact" element={<Contact />} />


        {/* Routes that use Layout */}
        <Route element={<Layout />}>
          <Route path="/std-lec-view" element={<StdLecView />} />
          <Route path="/exam-results" element={<ExmResults />} />
          <Route path="/academic-transcript" element={<AcademicTranscript />} />
          <Route path="/stdinfo" element={<StdInfo />} />
          <Route path="/viewinfo" element={<ViewInfo />} />
          <Route path="/addmarks" element={<AddMarks />} /> {/* Route for AddMarks */}
        </Route>
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
  