import React from "react";
import { FiGithub, FiLinkedin, FiMail, FiInstagram } from "react-icons/fi";

function Footer() {
  return (
    <footer className="bg-neutral text-neutral-content py-10 px-6">
      <div className="max-w-5xl mx-auto flex flex-col items-center gap-6">
        
      
        <div className="text-center">
          <h2 className="text-lg font-semibold">
            Arjun Kumar Pandey
          </h2>
          
        </div>

        
        <div className="flex gap-6">
          <a
            href="https://github.com/arjunkumarpandey45"
            target="_blank"
            rel="noreferrer"
            className="hover:text-primary transition"
          >
            <FiGithub size={20} />
          </a>

          <a
            href="https://www.linkedin.com/in/arjun-kumar-pandey-b2a24a330/"
            target="_blank"
            rel="noreferrer"
            className="hover:text-primary transition"
          >
            <FiLinkedin size={20} />
          </a>

          <a
            href="https://www.instagram.com/ig_arjunpandit45/?hl=en/"
            target="_blank"
            rel="noreferrer"
            className="hover:text-primary transition"
          >
            <FiInstagram size={20} />
          </a>

          <a
            href="mailto:arjun7236201798@gmail.com"
            className="hover:text-primary transition"
          >
            <FiMail size={20} />
          </a>
        </div>

        {/* Bottom Text */}
        <p className="text-xs text-neutral-content/50 text-center">
          © {new Date().getFullYear()} Arjun Kumar Pandey 
        </p>
      </div>
    </footer>
  );
}

export default Footer;
