import React from 'react'
import { HiOutlineDownload  } from "react-icons/hi";
import CV from '../assets/CV_Kubwa.pdf';

const Navbar = () => {
  const [isOpen, setIsOpen] = React.useState(false);

  // Handle CV download
  const handleDownloadCV = () => {
    const link = document.createElement('a');
    link.href = CV;
    link.download = 'Simon_Kubwa_CV.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Handle smooth scroll to section
  const handleNavClick = (sectionId) => {
    setIsOpen(false);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navLinks = [
    { label: 'about', sectionId: 'home' },
    { label: 'work', sectionId: 'jobs' },
    { label: 'experience', sectionId: 'experience' },
    { label: 'contact', sectionId: 'contact' }
  ];

  return (
    <div className='sticky top-0 z-10 border-b border-black'>
      <nav className="bg-white shadow">
        <div className="px-4 py-4">
          {/* Desktop Layout */}
          <div className="hidden md:flex items-center justify-between">
            <div className="text-2xl font-semibold text-gray-800 cursor-pointer" onClick={() => handleNavClick('home')}>simons.</div>
            <ul className="flex items-center gap-6">
                {navLinks.map((link) => (
                  <li 
                    key={link.sectionId}
                    onClick={() => handleNavClick(link.sectionId)}
                    className={`hover:text-gray-800 cursor-pointer text-sm transition ${
                      link.sectionId === 'about' ? 'border-b border-black' : ''
                    }`}
                  >
                    {link.label}
                  </li>
                ))}
            </ul>
            <button 
              onClick={handleDownloadCV}
              className="text-black outline-1 px-4 py-1 rounded-xl hover:bg-blue-600 hover:text-white items-center flex justify-between cursor-pointer text-sm transition"
            >
              Resume<HiOutlineDownload className="ml-2"/>
            </button>
          </div>

          {/* Mobile Layout */}
          <div className="flex md:hidden items-center justify-between">
            <div className="text-xl font-semibold text-gray-800 cursor-pointer" onClick={() => handleNavClick('home')}>simons.</div>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-800 text-xl"
            >
              {isOpen ? "✕" : "☰"}
            </button>
          </div>

          {/* Mobile Menu */}
          {isOpen && (
            <div className="md:hidden mt-4 pb-4">
              <ul className="flex flex-col gap-3">
                {navLinks.map((link) => (
                  <li 
                    key={link.sectionId}
                    onClick={() => handleNavClick(link.sectionId)}
                    className={`hover:text-gray-800 cursor-pointer py-2 transition ${
                      link.sectionId === 'about' ? 'border-b border-black' : ''
                    }`}
                  >
                    {link.label}
                  </li>
                ))}
              </ul>
              <button 
                onClick={handleDownloadCV}
                className="w-full text-black outline-1 px-4 py-2 rounded-xl hover:bg-blue-600 hover:text-white items-center flex justify-center cursor-pointer mt-3 text-sm transition"
              >
                Resume<HiOutlineDownload className="ml-2"/>
              </button>
            </div>
          )}
        </div>
      </nav>
    </div>
  )
}

export default Navbar
