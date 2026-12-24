import 'materialize-css/dist/css/materialize.min.css'



import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';


import FallingLeaves from './components/atmosphere/FallingLeaves'
import Navbar from './components/layouts/Navbar'
import Footer from './components/layouts/Footer'
import MobileFooterNav from './components/mobileFooterNav/MobileFooterNav'



import Home from './components/home/Home'
import { lazy, Suspense } from 'react'
const Roadmap = lazy(() => import('./components/roadmap/Roadmap')); 


function App() {
  const isRoadmap = new URLSearchParams(window.location.search).has('roadmap');
  if (isRoadmap) return <Suspense fallback={null}><Roadmap /></Suspense>;
  return (
    <BrowserRouter basename="/">
      <div className="App">
        <FallingLeaves />
        <Navbar />
        <div id="myWrapper">
          <Routes>
            <Route path="/" element={<Home />} />
          </Routes>
          {
            /* -------------------------------
              In React Router Dom V6
              path="/" means exact path="/"
              path="/*" means path="/"
            ------------------------------- */
          }
        </div>

        <div id="myFooter">
          <Footer />
        </div>

        <MobileFooterNav />

      </div>
    </BrowserRouter>
  );
}

export default App;
