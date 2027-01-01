import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

const About = ({ activeDomain = 'all' }) => {
  const containerRef = useRef(null);
  const heroRef = useRef(null);
  const textRef = useRef(null);
  const servicesRef = useRef(null);
  const whyWorkRef = useRef(null);

  useGSAP(() => {
    if (!containerRef.current) return;

    gsap.from(heroRef.current, {
      y: -40,
      opacity: 0,
      duration: 0.9,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: containerRef.current,
        scroller: '.side-content',
        start: 'top 80%',
      },
    });

    gsap.from(servicesRef.current?.querySelectorAll('.service-item') || [], {
      y: 50,
      opacity: 0,
      scale: 0.9,
      duration: 0.6,
      stagger: 0.15,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: servicesRef.current,
        scroller: '.side-content',
        start: 'top 80%',
      },
    });

    gsap.from(whyWorkRef.current?.querySelectorAll('.why-card') || [], {
      x: -50,
      opacity: 0,
      duration: 0.7,
      stagger: 0.2,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: whyWorkRef.current,
        scroller: '.side-content',
        start: 'top 80%',
      },
    });
  }, { dependencies: [activeDomain], revertOnUpdate: true });

  const services = [
    {title:'Business websites and portfolios',url:'./web-development.html',text:'Build a responsive React interface, add a lead form or repair a broken checkout.',icon:'./assets/images/icon-design.svg',category:'dev'},
    {title:'Mobile app development',url:'./mobile-app-development.html',text:'Build a mobile app around the task your customers need most, from signing in to tracking an order.',icon:'./assets/images/icon-app.svg',category:'dev'},
    {title:'Python automation',url:'./workflow-automation.html',text:'Move data between files, APIs and reports. Flag unexpected records so you can review them.',icon:'./assets/images/icon-dev.svg',category:'dev'},
    {title:'Reverse engineering',url:'./reverse-engineering.html',text:'Recreate a feature when the documentation is gone. I trace the original behaviour and test the rebuild against your examples.',icon:'./assets/images/icon-dev.svg',category:'dev'},
    {title:'Integration and repair',text:'Trace a failing request across the interface and backend, then add a test for the fix.',icon:'./assets/images/icon-dev.svg',category:'dev'},
    {title:'Sales workflows',text:'Map how inquiries reach your team and design a follow-up process around the tools you already use.',icon:'./assets/images/icon-app.svg',category:'sales'}
  ];

  const filteredServices = activeDomain === 'all'
    ? services
    : services.filter(s => s.category === activeDomain || s.category === 'both');

  const whyWorkWithMe = [
    {title:'Define the result',badge:'01',text:'We agree on a user action, the expected result and a price for the first milestone.'},
    {title:'Try a working version',badge:'02',text:'You test the main workflow on your device and highlight what needs to change.'},
    {title:'Own the handoff',badge:'03',text:'Get the agreed source files, setup steps and a checklist for verifying the result.'}
  ];

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="about" ref={containerRef}>
      {/* 1. HERO SECTION */}
      <header className="hero-landing" ref={heroRef}>
        <div className="hero-badge-tag">Muhammad Saad · Dev_Handyman</div>
        <h1 className="h1 hero-main-title">
          Websites, mobile apps and workflow automation
        </h1>
        <p className="hero-subheadline">
          I’m a freelance web developer in Islamabad, Pakistan. I build mobile apps and automate repetitive work with Python and APIs. <strong>Available for remote projects worldwide.</strong>
        </p>
        <div className="hero-cta-group">
          <button className="btn-hero-primary" onClick={() => scrollToSection('portfolio')}>
            <ion-icon name="briefcase-outline"></ion-icon>
            <span>View projects →</span>
          </button>
          <button className="btn-hero-secondary" onClick={() => scrollToSection('contact')}>
            <ion-icon name="paper-plane-outline"></ion-icon>
            <span>Request a quote</span>
          </button>
        </div>
      </header>

      {/* 2. ABOUT / INTRO SECTION */}
      <div className="about-intro-block" ref={textRef} style={{ marginBottom: '40px' }}>
        <h2 className="h3 service-title">Explore my projects</h2>
        <div className="demo-links">
          <a href="./facebook-bot.html">Facebook Page bot · In development ↗</a>
          <a href="https://ms835857.github.io/z-tour/">Z-Tour travel explorer ↗</a>
        </div>
        <h2 className="h3 service-title" style={{marginTop: '24px'}}>Research and technical articles</h2>
        <div className="demo-links"><a href="./research.html">Research library · Z-Tour report and engineering notes →</a></div>
        <div className="demo-links">
          <a href="./workflow-automation.html#ai-automation">When to use AI automation →</a>
          <a href="./devhandyman-crm/">How I track proposal replies in Gmail →</a>
          <a href="./ai-draft-review.html">AI draft review · Facebook Page Bot →</a>
          <a href="./testing-draft-classifier.html">Testing the draft classifier →</a>
          <a href="./website-lead-automation.html">Website leads to CRM · Live demo →</a>
          <a href="./form-to-private-crm.html">Keeping enquiries during a CRM outage →</a>
          <a href="./flutter-checkout.html">Testing a Flutter checkout →</a>
          <a href="./z-tour-threejs.html">Filtering a 3D travel graph →</a>
          <a href="./facebook-automation.html">Automating Facebook approvals →</a>
        </div>
      </div>

      {/* 3. ENGINEERED SOLUTIONS */}
      <div className="service" ref={servicesRef}>
        <h2 className="h3 service-title">How I can help</h2>
        <ul className="service-list">
          {filteredServices.map((service, index) => (
            <li key={index} className="service-item">
              <div className="service-icon-box">
                <img src={service.icon} alt={service.title} width="40" />
              </div>
              <div className="service-content-box">
                <h3 className="h4 service-item-title">{service.title}</h3>
                <p className="service-item-text">{service.text}</p>
                {service.url && <a className="service-page" href={service.url}>Explore {service.title} →</a>}
              </div>
            </li>
          ))}
        </ul>
      </div>

      {/* 4. WHY WORK WITH ME */}
      <div className="why-work-with-me" ref={whyWorkRef} style={{ marginTop: '40px' }}>
        <h2 className="h3 service-title">Working together</h2>
        <ul className="why-list" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: '20px', padding: 0 }}>
          {whyWorkWithMe.map((item, index) => (
            <li key={index} className="why-card content-card" style={{ padding: '24px', background: 'var(--border-gradient-onyx)', borderRadius: '16px', border: '1px solid var(--jet)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                <h3 className="h4" style={{ color: 'var(--white-2)', fontSize: '1.1rem' }}>{item.title}</h3>
                <span className="service-badge" style={{ background: 'rgba(245,158,11,0.15)', color: 'var(--orange-yellow-crayola)', fontSize: '0.75rem', padding: '4px 10px', borderRadius: '20px' }}>{item.badge}</span>
              </div>
              <p className="service-item-text" style={{ fontSize: '0.9rem', color: 'var(--light-gray-70)', lineHeight: '1.6' }}>
                {item.text}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default About;
