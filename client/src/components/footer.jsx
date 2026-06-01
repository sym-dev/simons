import React from "react";

const Footer = () => {
  return (
    <div className="w-full border-t border-gray-200 bg-[#f5f4ef]">
     
      <div className="mx-auto max-w-5xl flex flex-col sm:flex-row items-center justify-between gap-4 px-6 py-6 sm:py-4 text-sm text-gray-500 text-center sm:text-left">
        <p>&copy; {new Date().getFullYear()} Simon Kubwa. Give the boy some work.</p>
      
        {/* Right: links */}
        <nav className="flex items-center gap-6">
          <a href="/privacy" className="hover:text-gray-800 transition-colors">
            Privacy
          </a>
          <a href="#top" className="hover:text-gray-800 transition-colors">
            Back to top ↑
          </a>
        </nav>
      </div>
    </div>
  );
};

export default Footer;