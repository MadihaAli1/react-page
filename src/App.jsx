  import React from 'react';
import { Sparkles, LayoutGrid, Home, Rocket, ChevronRight } from 'lucide-react';

// Main App component
const App = () => {
  // Placeholder data for the navigation
  const navItems = [
    { name: 'Home', icon: Home, isActive: true },
    { name: 'Project Management', icon: LayoutGrid, isActive: false },
  ];

  // Placeholder image URL
  const placeholderImageUrl = "https://placehold.co/600x400/4c1d95/ffffff?text=Team+Success+Icon";

  // --- Global CSS Styles (Embedded) ---
  const GlobalStyles = `
    /* Import Inter Font (Professional) */
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@100..900&display=swap');
    
    :root {
      --color-darkest: #0a0a0a; /* Main Background */
      --color-dark: #1f1f2e; /* Card/Navbar Background */
      --color-purple-light: #d8b4fe; /* Cutesy/Highlight Purple */
      --color-purple-main: #a78bfa; /* Primary Accent Purple */
      --color-purple-gradient-start: #9333ea;
      --color-purple-gradient-end: #6366f1;
      --color-gray-text: #e5e7eb;
      --color-gray-soft: #9ca3af;
    }

    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    .font-sans {
      font-family: 'Inter', sans-serif;
    }

    /* --- General Layout --- */
    .app-container {
      min-height: 100vh;
      display: flex;
      flex-direction: column;
      background-color: var(--color-darkest);
    }
    
    .content-container {
      max-width: 1280px;
      margin-left: auto;
      margin-right: auto;
      padding-left: 1rem;
      padding-right: 1rem;
      width: 100%;
    }

    /* --- Header --- */
    .header {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      z-index: 10;
      background-color: rgba(26, 26, 26, 0.9);
      backdrop-filter: blur(5px);
      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.2);
      height: 80px;
      display: flex;
      align-items: center;
    }

    .header-content {
      display: flex;
      justify-content: space-between;
      align-items: center;
      width: 100%;
    }

    .logo-text {
      font-size: 1.5rem;
      font-weight: 800;
      color: white;
      letter-spacing: 0.05em;
      margin-left: 0.5rem;
    }

    .nav-item {
      padding: 0.5rem 0.75rem;
      border-radius: 0.5rem;
      transition: all 0.2s ease-in-out;
      display: flex;
      align-items: center;
      text-decoration: none;
      font-size: 0.875rem;
      font-weight: 500;
      color: var(--color-gray-soft);
      margin-left: 0.5rem;
    }

    .nav-item:hover {
      color: var(--color-purple-main);
      background-color: var(--color-dark);
    }
    
    .nav-item-active {
      color: var(--color-purple-light) !important;
      background-color: var(--color-dark) !important;
    }
    
    .nav-item span {
      display: none;
      margin-left: 0.5rem;
    }
    
    /* Responsive: Show text on wider screens */
    @media (min-width: 640px) {
      .nav-item span {
        display: inline;
      }
    }

    /* --- Home Content (Hero) --- */
    .hero-wrapper {
      flex-grow: 1;
      padding-top: 7rem; /* Space for fixed header */
      padding-bottom: 4rem;
      display: flex;
      flex-direction: column;
      justify-content: center;
    }

    .hero-section {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 3rem;
    }

    .hero-text-content {
      text-align: center;
    }

    .hero-title {
      font-size: 3rem;
      font-weight: 800;
      line-height: 1.1;
      color: white;
      margin-bottom: 0.5rem;
    }
    
    @media (min-width: 640px) {
      .hero-title {
        font-size: 4.5rem;
      }
    }

    .hero-title-accent {
      color: var(--color-purple-main);
    }

    .hero-paragraph {
      font-size: 1.125rem;
      color: var(--color-gray-soft);
      max-width: 42rem;
      margin: 0 auto 2.5rem;
    }
    
    /* Responsive: Desktop layout */
    @media (min-width: 1024px) {
      .hero-section {
        flex-direction: row;
        text-align: left;
      }
      .hero-text-content {
        width: 50%;
        text-align: left;
      }
      .hero-paragraph {
        margin-left: 0;
        margin-right: 0;
      }
    }
    
    /* --- Button --- */
    .start-button {
      padding: 1rem 2.5rem;
      font-size: 1.25rem;
      font-weight: 700;
      color: white;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      background: linear-gradient(to right, var(--color-purple-gradient-start), var(--color-purple-gradient-end));
      border-radius: 1.5rem;
      border: none;
      cursor: pointer;
      box-shadow: 0 10px 15px rgba(167, 139, 250, 0.5); 
      transition: transform 0.3s ease, box-shadow 0.3s ease;
      display: flex;
      align-items: center;
      justify-content: center;
      margin-left: auto;
      margin-right: auto;
    }

    .start-button:hover {
      transform: scale(1.05);
      box-shadow: 0 15px 20px rgba(167, 139, 250, 0.7);
    }
    
    @media (min-width: 1024px) {
      .start-button {
        margin-left: 0;
      }
    }

    .start-button-icon {
      width: 1.5rem;
      height: 1.5rem;
      margin-left: 0.5rem;
    }
    
    .status-text {
        margin-top: 2rem;
        color: var(--color-gray-soft);
        font-size: 0.875rem;
        font-weight: 600;
        display: flex;
        align-items: center;
        justify-content: center;
    }

    @media (min-width: 1024px) {
      .status-text {
        justify-content: flex-start;
      }
    }

    /* --- Image Card --- */
    .image-card-wrapper {
      padding: 1rem;
    }
    
    @media (min-width: 1024px) {
      .image-card-wrapper {
        width: 50%;
      }
    }

    .image-card {
      background-color: var(--color-dark);
      padding: 1.5rem;
      border-radius: 2.5rem; /* Rounded Cutesy Corners */
      box-shadow: 0 20px 25px rgba(0, 0, 0, 0.5), 0 0 0 2px rgba(76, 29, 149, 0.5); /* Shadow and border */
      transition: transform 0.5s ease;
    }
    
    .image-card:hover {
      transform: scale(1.01);
    }

    .card-image {
      width: 100%;
      height: auto;
      border-radius: 1.5rem;
      object-fit: cover;
    }

    /* --- Footer --- */
    .footer {
      background-color: var(--color-dark);
      border-top: 1px solid rgba(76, 29, 149, 0.5);
      padding: 1.5rem 0;
      text-align: center;
      color: var(--color-gray-soft);
      font-size: 0.875rem;
    }

    .footer a {
      color: var(--color-purple-main);
      text-decoration: none;
      transition: color 0.2s;
    }
    .footer a:hover {
      color: var(--color-purple-light);
    }
  `;

  // --- Components ---

  const Header = () => (
    <header className="header">
      <div className="content-container">
        <div className="header-content">
          
          {/* Logo/Site Name */}
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <Sparkles className="h-8 w-8" color={navItems[0].isActive ? '#d8b4fe' : '#a78bfa'} style={{ width: '2rem', height: '2rem' }} />
            <span className="logo-text font-sans">
              ProjectNexus
            </span>
          </div>

          {/* Navigation */}
          <nav style={{ display: 'flex', gap: '1.5rem' }}>
            {navItems.map((item) => (
              <a
                key={item.name}
                href="#"
                className={`nav-item ${item.isActive ? 'nav-item-active' : ''}`}
              >
                <item.icon style={{ width: '1.25rem', height: '1.25rem' }} />
                <span className="font-sans">{item.name}</span>
              </a>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );

  const Footer = () => (
    <footer className="footer font-sans">
      <div className="content-container">
        <p>&copy; {new Date().getFullYear()} ProjectNexus. All rights reserved.</p>
        <p style={{ marginTop: '0.25rem' }}>Designed for collaborative success. | <a href="#">Privacy</a></p>
      </div>
    </footer>
  );

  const HomeContent = () => (
    <div className="hero-wrapper">
      <div className="content-container">
        <div className="hero-section">
          
          {/* Text Content */}
          <div className="hero-text-content">
            <h1 className="hero-title font-sans">
              <span className="hero-title-accent">Collaborate</span> with Joy.
            </h1>
            <h1 className="hero-title font-sans" style={{ marginBottom: '2rem' }}>
              Deliver with <span className="hero-title-accent">Ease</span>.
            </h1>
            
            <p className="hero-paragraph font-sans">
              Your central hub for managing group projects, keeping tasks organized, and fostering seamless teamwork. Professional results with a cutesy, enjoyable interface.
            </p>

            {/* Start Button */}
            <button
             className="start-button font-sans"
            onClick={() => window.open('https://portfolio-custom-css-smoky.vercel.app/', '_blank')} // Opens in a new tab
            > 
             Get Started
            <ChevronRight className="start-button-icon" />
            </button>
            
            <div className="status-text font-sans">
                <Rocket style={{ width: '1.25rem', height: '1.25rem', marginRight: '0.5rem', color: '#f472b6' }} />
                No credit card required. Free forever plan available.
            </div>
          </div>

          {/* Image/Visual */}
          <div className="image-card-wrapper">
            <div className="image-card">
                <img
                    src={placeholderImageUrl}
                    alt="/assets/team-success-icon.png"
                    className="card-image"
                />
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  // --- Main Render ---

  return (
    <>
      {/* Embed Global CSS Styles */}
      <style>{GlobalStyles}</style>

      <div className="app-container font-sans">
        <Header />
        <HomeContent />
        <Footer />
      </div>
    </>
  );
};

export default App;