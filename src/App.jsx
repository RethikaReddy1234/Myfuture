import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar";
import Home from "./Pages/Home";
import About from "./Pages/About";
import TarotCards from "./Pages/TarotCards";
import Astrologist from "./Pages/Astrologist";
import Predict from "./Pages/Predict";
import SpinWheel from "./Pages/SpinWheel";
import LoveCalculator from "./Pages/LoveCalculator";
import Testimonials from "./Pages/Testimonials";
import Login from "./Pages/Login";
import SignUp from "./Pages/Signup";

import './App.css';

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/home" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/tarotcards" element={<TarotCards />} />
        <Route path="/astrologist" element={<Astrologist />} />
        <Route path="/predict" element={<Predict />} />
        <Route path="/spinwheel" element={<SpinWheel />} />
        <Route path="/LoveCalculator" element={<LoveCalculator />} />
        <Route path="/testimonials" element={<Testimonials />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
      </Routes>
    </Router>
  );
}

export default App;
