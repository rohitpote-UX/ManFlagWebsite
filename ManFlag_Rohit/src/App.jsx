import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Home from "./components/Pages/Home";
import AboutPage from "./components/Pages/AboutPage";
import Cursor from "./components/3d/Cursor";
import SmoothScroll from "./components/3d/SmoothScroll";
import Work from "./components/Pages/Work";
import { Contact } from "./components/Pages/Contact";
import BookCall from "./components/Contact/BookCall";
import Gallery from './components/Pages/Gallery'


const App = () => {
  return (
    <Router>
      <div className="min-h-screen bg-black text-white">
        {/* Global Components */}
        {/* <Cursor /> */}
        <SmoothScroll />

        {/* Routes */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="works" element={<Work/>}/>
          <Route path="Gallery" element={<Gallery/>}/>
          <Route path="/contact" element={<Contact/>}/>
          <Route path="BookCall" element={<BookCall/>}/>
        </Routes>
      </div>
    </Router>
  );
};

export default App;