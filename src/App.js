import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './component/Navbar'; // Import the Navbar component
import Footer from './component/Footer'; // Import the Footer component
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register'; // Import the Register component
import './App.css';

function App() {
  return (
   <Router>
      <Navbar/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
      </Routes>
      <Footer/>
    </Router>
  );
}

export default App;
