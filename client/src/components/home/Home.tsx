import M from 'materialize-css'
import '../../styles/Home.scss';

import React, { lazy, Suspense, useEffect, useState } from 'react'


import Landing from '../landing/Landing';
import SectionTitle from '../common/SectionTitle';
import BackToTop from '../common/BackToTop';
import Projects from '../projects/Projects';
import Skills from '../skills/Skills';
import Contact from '../contact/Contact';
import About from '../about/About';
const Slider = lazy(() => import('../mobileLanding/Slider'));
import MobileContact from '../contact/MobileContact';
import Xperience from '../xperience/Xperience';





function Home() {
  const [showMobileSlider, setShowMobileSlider] = useState(() => window.matchMedia?.('(max-width: 600px)').matches ?? false);
  useEffect(() => {
    const query = window.matchMedia?.('(max-width: 600px)');
    if (!query) return;
    const update = () => setShowMobileSlider(query.matches);
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);
  useEffect(() => {
    M.AutoInit();
  }, [])




  return (
    <>
      <Landing />
      {showMobileSlider && <div className="mobile-project-preview"><div className="mobile-preview-heading"><span>SELECTED WORK</span><a href="#myProjects">View all <span aria-hidden="true">↗</span></a></div><Suspense fallback={null}><Slider /></Suspense></div>}


      <div className="container myHomeSectionTitleHolder">
        <SectionTitle>$kills</SectionTitle>
      </div>
      <Skills />




      <Xperience />


      <div className="container myHomeSectionTitleHolder">
        <SectionTitle>爪y Works</SectionTitle>
      </div>
      <Projects />



      <div className="container myHomeSectionTitleHolder myContactMeTitleHolder">
        <SectionTitle>Kontact Me</SectionTitle>
      </div>
      <Contact />
      <MobileContact />





      <div className="container myHomeSectionTitleHolder">
        <SectionTitle>@bout Me</SectionTitle>
      </div>
      <About />


      <BackToTop aboveMobileNav />
    </>
  )
}

export default Home
