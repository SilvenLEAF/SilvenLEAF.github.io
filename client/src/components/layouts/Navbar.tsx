import M from 'materialize-css'
// import './../../styles/Navbar.scss'

import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { consumeJourney, useJourneyVisibility } from '../roadmap/visibility'



function Navbar() {
  const showJourney = useJourneyVisibility();
  useEffect(()=>{
    M.AutoInit();
  }, [])


  return (
    <nav id="myNavbar" className="nav nav-wrapper scrollspy">
      <div className="container">

        <Link to= "/" className= "brand-logo">$ilvenLEAF</Link>
        <button type="button" className="sidenav-trigger hide-on-large-only" data-target="mobilenav" id="myHam" aria-label="Open navigation menu">
            <span className="menu-mark" aria-hidden="true"><span></span><span></span><span></span></span>
        </button>




        <ul className="sidenav" id="mobilenav">
          <li><a href="#mySkills" className="sidenav-close" ><i className="fa fa-cogs"></i>Skills</a></li>
          <li><a href="#myProjects" className="sidenav-close" ><i className="fa fa-laptop-code"></i>Works</a></li>
          <li><a href="#experienceSection" className="sidenav-close" ><i className="fa fa-graduation-cap"></i>Experience</a></li>
          <li className="hide-on-small-only"><a href="#myContact" className="sidenav-close" ><i className="fa fa-envelope"></i>Contact Me</a></li>
          <li className="hide-on-med-and-up" ><a href="#myMobileContact" className="sidenav-close" ><i className="fa fa-envelope"></i>Contact Me</a></li>
          {showJourney && <li><a href="/?roadmap" className="sidenav-close" onClick={consumeJourney}><i className="fas fa-lock"></i>My Dream</a></li>}
          <li><a href="#myAbout" className="sidenav-close" ><i className="fa fa-info-circle"></i>About Me</a></li>
          <li><a href="#" className="sidenav-close" ><span className="copyrightLi">&copy; SilvenLEAF All rights reserved { new Date().getFullYear() }</span></a></li>
        </ul>





        <ul className="PCNav right hide-on-med-and-down">
          <li><a href="#mySkills">Skills</a></li>
          <li><a href="#myProjects">Works</a></li>           
          <li><a href="#experienceSection">Experience</a></li>           
          <li><a href="#myContact">Contact Me</a></li>           
          <li><a href="#myAbout">About Me</a></li>
          {showJourney && <li className="roadmap-nav-item"><a href="/?roadmap" className="roadmap-nav-link" onClick={consumeJourney}><span className="roadmap-nav-icon" aria-hidden="true"><i className="fas fa-lock"></i></span><span>My Dream</span><span className="roadmap-nav-arrow" aria-hidden="true">↗</span></a></li>}
        </ul>



      </div>
    </nav>
  )
}

export default Navbar
