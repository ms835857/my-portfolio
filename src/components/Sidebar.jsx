import React, { useState } from 'react';

const Sidebar = ({ isProjectMode, projects, activeProjectIndex, onProjectSelect, activeDomain = 'dev', onDomainChange }) => {
  const [isActive, setIsActive] = useState(false);

  const activeProject = isProjectMode && projects ? projects[activeProjectIndex] : null;

  return (
    <aside className={`sidebar ${isActive ? 'active' : ''}`} data-sidebar>
      <div className="sidebar-info">
        <figure className={`avatar-box ${isProjectMode ? 'project-avatar' : ''}`}>
          <img 
            src={isProjectMode ? activeProject?.img : "./assets/images/avatar-1.png"} 
            alt={isProjectMode ? activeProject?.title : "Muhammad Saad"} 
            width="80" 
          />
        </figure>

        <div className="info-content">
          <p className="name" title={isProjectMode ? activeProject?.title : "Muhammad Saad"}>
            {isProjectMode ? activeProject?.title : "Muhammad Saad"}
          </p>
          <p className="title">{isProjectMode ? activeProject?.category : "Full Stack Developer"}</p>

          {!isProjectMode && onDomainChange && (
            <div className="sidebar-domain-switcher">
              <button 
                className={`domain-pill ${activeDomain === 'dev' ? 'active' : ''}`}
                onClick={() => onDomainChange('dev')}
                title="Developer View"
              >
                <ion-icon name="code-slash-outline"></ion-icon>
                <span>Dev</span>
              </button>
              <button 
                className={`domain-pill ${activeDomain === 'sales' ? 'active' : ''}`}
                onClick={() => onDomainChange('sales')}
                title="Sales & Marketing View"
              >
                <ion-icon name="trending-up-outline"></ion-icon>
                <span>Sales</span>
              </button>
              <button 
                className={`domain-pill ${activeDomain === 'all' ? 'active' : ''}`}
                onClick={() => onDomainChange('all')}
                title="View All Content"
              >
                <ion-icon name="grid-outline"></ion-icon>
                <span>All</span>
              </button>
            </div>
          )}
        </div>

        <button className="info_more-btn" onClick={() => setIsActive(!isActive)} data-sidebar-btn>
          <span>{isProjectMode ? 'Show Projects' : 'Show Contacts'}</span>
          <ion-icon name="chevron-down"></ion-icon>
        </button>
      </div>

      <div className="sidebar-info_more">
        <div className="separator"></div>

        {isProjectMode ? (
          <ul className="project-nav-list">
            {projects?.map((project, index) => (
              <li key={index} className={`project-nav-item ${index === activeProjectIndex ? 'active' : ''}`}>
                <button onClick={() => {
                  onProjectSelect(index);
                  // Fixed: Scroll back to top of the detail container on project switch
                  const scroller = document.querySelector('.world-back .side-content');
                  if (scroller) scroller.scrollTo({ top: 0, behavior: 'smooth' });
                }}>
                  {project.title}
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <ul className="contacts-list">
            <li className="contact-item">
              <div className="icon-box">
                <ion-icon name="mail-outline"></ion-icon>
              </div>
              <div className="contact-info">
                <p className="contact-title">Email</p>
                <a href="mailto:ms835857@gmail.com" className="contact-link">ms835857@gmail.com</a>
              </div>
            </li>

            <li className="contact-item">
              <div className="icon-box">
                <ion-icon name="phone-portrait-outline"></ion-icon>
              </div>
              <div className="contact-info">
                <p className="contact-title">Phone</p>
                <a href="tel:+923267671152" className="contact-link">+92 326 7671152</a>
              </div>
            </li>
          </ul>
        )}

        {!isProjectMode && (
          <>
            <div className="separator"></div>
            <ul className="social-list">
              <li className="social-item">
                <a className="social-link" href="https://x.com/ms18833" rel="me" aria-label="Muhammad Saad on X" title="Dev_Handyman on X">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.9 2H22l-7.5 8.6L23.3 22h-6.9L11 15l-6.1 7H1.7l7.8-8.9L1 2h7.1l4.9 6.5L18.9 2Zm-1.1 18h1.9L7 3.9H5L17.8 20Z"/></svg>
                </a>
              </li>
              <li className="social-item"><a className="social-link" aria-label="Dev_Handyman on Instagram" href="https://www.instagram.com/dev_handyman/"><ion-icon name="logo-instagram"></ion-icon></a></li>
              <li className="social-item"><a className="social-link" aria-label="DevHandyman on Facebook" href="https://www.facebook.com/profile.php?id=61597915295888"><ion-icon name="logo-facebook"></ion-icon></a></li>
              <li className="social-item">
                <a href="https://www.linkedin.com/in/muhammad-saad-webdev/" target="_blank" rel="noopener noreferrer" className="social-link" title="LinkedIn"><ion-icon name="logo-linkedin"></ion-icon></a>
              </li>
              <li className="social-item">
                <a href="https://github.com/ms835857" target="_blank" rel="noopener noreferrer" className="social-link" title="GitHub"><ion-icon name="logo-github"></ion-icon></a>
              </li>
              <li className="social-item">
                <a href="https://wa.me/923267671152" target="_blank" rel="noopener noreferrer" className="social-link" title="WhatsApp"><ion-icon name="logo-whatsapp"></ion-icon></a>
              </li>
            </ul>
          </>
        )}
      </div>
    </aside>
  );
};

export default Sidebar;
