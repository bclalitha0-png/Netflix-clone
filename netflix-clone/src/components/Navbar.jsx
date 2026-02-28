import React, { useState, useEffect } from 'react';

/**
 * Navbar Component
 * Displays the Netflix logo and profile icon
 * The navbar becomes black when scrolled down
 */
function Navbar() {
  // State to track if user has scrolled down
  const [scrolled, setScrolled] = useState(false);

  // Effect to detect scrolling and change navbar appearance
  useEffect(() => {
    const handleScroll = () => {
      // If scrolled more than 100px, change the state
      if (window.scrollY > 100) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    // Add scroll event listener
    window.addEventListener('scroll', handleScroll);

    // Clean up the event listener when component unmounts
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    // Add 'nav__black' class when scrolled for dark background
    <nav className={`nav ${scrolled ? 'nav__black' : ''}`}>
      <div className="nav__contents">
        {/* Netflix Logo */}
        <img 
          className="nav__logo"
          src="https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg"
          alt="Netflix Logo"
        />
        
        {/* Profile Icon */}
        <img 
          className="nav__avatar"
          src="https://upload.wikimedia.org/wikipedia/commons/0/0b/Netflix-avatar.png"
          alt="Profile"
        />
      </div>
    </nav>
  );
}

// Export the Navbar component
export default Navbar;
